<#
.SYNOPSIS
  Aktualizator cen i promocji dla SzySzka Perfum -> zapisuje plik prices.json.
.DESCRIPTION
  Obsługuje oficjalne feedy XML/CSV (np. Awin, TradeTracker, Ceneo) lub listę
  bezpośrednich linków do produktów (z danymi strukturalnymi JSON-LD schema.org/Offer).
  Uwaga: Sklepy z ochroną antybotową (np. Cloudflare) mogą blokować bezpośrednie
  zapytania HTTP — do pełnej automatyzacji zalecany jest feed afiliacyjny XML/CSV.
#>

param(
  [string]$FeedXmlUrl = "",
  [string]$OutFile = (Join-Path $PSScriptRoot "prices.json")
)

$ErrorActionPreference = "Stop"

# Przykładowa mapa: id perfum -> URL produktu (można dopisać własne lub użyć feedu XML)
$ProductUrls = @{
  # 'lattafa-khamrah' = 'https://www.notino.pl/...'
}

$items = @{}

if (Test-Path $OutFile) {
  try {
    $existing = Get-Content $OutFile -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($existing.items) {
      foreach ($prop in $existing.items.PSObject.Properties) {
        $items[$prop.Name] = $prop.Value
      }
    }
  } catch {}
}

function Get-JsonLdPrice {
  param([string]$Url)
  $headers = @{
    "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
    "Accept-Language" = "pl-PL,pl;q=0.9"
  }
  $resp = Invoke-WebRequest -Uri $Url -Headers $headers -UseBasicParsing -TimeoutSec 15
  $matches = [regex]::Matches($resp.Content, '(?s)<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>')
  foreach ($m in $matches) {
    try {
      $json = $m.Groups[1].Value | ConvertFrom-Json
      $nodes = if ($json -is [System.Array]) { $json } else { @($json) }
      foreach ($n in $nodes) {
        if ($n.'@type' -eq 'Product' -and $n.offers) {
          $offer = if ($n.offers -is [System.Array]) { $n.offers[0] } else { $n.offers }
          if ($offer.price) {
            return [double]$offer.price
          }
        }
      }
    } catch {}
  }
  return $null
}

# 1. Jeśli podano feed XML z sieci afiliacyjnej, parsujemy oferty
if ($FeedXmlUrl) {
  Write-Host "Pobieranie feedu XML: $FeedXmlUrl"
  [xml]$xml = (Invoke-WebRequest -Uri $FeedXmlUrl -UseBasicParsing -TimeoutSec 30).Content
  foreach ($node in $xml.SelectNodes("//product | //offer | //item")) {
    $idNode = $node.SelectSingleNode("id | slug")
    $priceNode = $node.SelectSingleNode("price | sale_price")
    $oldPriceNode = $node.SelectSingleNode("old_price | regular_price | price_before_discount")
    if ($idNode -and $priceNode) {
      $id = $idNode.InnerText.Trim()
      $price = [double]($priceNode.InnerText -replace ',', '.' -replace '[^0-9.]', '')
      $oldPrice = if ($oldPriceNode -and $oldPriceNode.InnerText) {
        [double]($oldPriceNode.InnerText -replace ',', '.' -replace '[^0-9.]', '')
      } else { $null }
      $items[$id] = @{
        price = $price
        oldPrice = $oldPrice
      }
    }
  }
}

# 2. Bezpośrednie linki produktowe (JSON-LD)
foreach ($id in $ProductUrls.Keys) {
  try {
    $p = Get-JsonLdPrice -Url $ProductUrls[$id]
    if ($p) {
      $items[$id] = @{ price = $p }
      Write-Host "OK: $id -> $p zł"
    }
  } catch {
    Write-Warning "Pominięto $id ($($_.Exception.Message))"
  }
}

$output = [ordered]@{
  updatedAt = (Get-Date).ToString("dd.MM.yyyy HH:mm")
  source    = "Notino, Douglas, Sephora, Hebe, Rossmann"
  items     = $items
}

$jsonText = $output | ConvertTo-Json -Depth 6
[System.IO.File]::WriteAllText($OutFile, $jsonText, [System.Text.UTF8Encoding]::new($false))
Write-Host "Zapisano $OutFile (zaktualizowano: $($output.updatedAt))"
