#!/usr/bin/env pwsh
# Apply all exercise upgrades
# Usage: .\apply_all_upgrades.ps1

$baseDir = 'f:\ag'
$indexFile = Join-Path $baseDir 'index.js'

# Function to replace exercise
function Update-Exercise {
    param($id, $text, $sample, [ref]$content)
    
    $escapedId = [regex]::Escape($id)
    
    # Find pattern and replace
    $pattern = "id:\s*`"$escapedId`"[^}]*?text:\s*`"([^`"]*?)`"([^}]*?)sample:\s*`"([^`"]*?)`""
    
    if ($content.Value -match $pattern) {
        $newText = $text -replace '"', '\"'
        $newSample = $sample -replace '"', '\"'
        
        $content.Value = $content.Value -replace $pattern, "id: `"$id`"`$2text: `"$newText`"`$2sample: `"$newSample`""
        return $true
    }
    return $false
}

# Load upgrades
$upgrades = @{}

@('upgrades_week2.json', 'upgrades_week3.json', 'upgrades_week4_6.json', 'upgrades_week7_8.json') | ForEach-Object {
    $path = Join-Path $baseDir $_
    if (Test-Path $path) {
        $data = Get-Content $path -Raw | ConvertFrom-Json
        foreach ($key in $data.PSObject.Properties.Name) {
            $upgrades[$key] = $data.$key
        }
        Write-Host "✓ Loaded $_"
    }
}

# Read index.js
$content = Get-Content $indexFile -Raw -Encoding UTF8

$updated = 0
foreach ($id in $upgrades.Keys) {
    if ($content -like "*id: `"$id`"*") {
        # Simple replacement using -replace
        $escId = [regex]::Escape($id)
        $pattern = "id:\s*`"$escId`"[^}]*?text:\s*`"([^`"]*?)`"([^}]*?)sample:\s*`"([^`"]*?)`""
        
        $newText = $upgrades[$id].text -replace '"', '\"'
        $newSample = $upgrades[$id].sample -replace '"', '\"'
        $newText = $newText -replace '\\n', '\n'
        $newSample = $newSample -replace '\\n', '\n'
        
        $content = $content -replace $pattern, "id: `"$id`"`$2text: `"$newText`"`$2sample: `"$newSample`""
        Write-Host "✓ $id"
        $updated++
    }
}

# Save
Set-Content -Path $indexFile -Value $content -Encoding UTF8
Write-Host "`n✓✓✓ Updated $updated exercises"
Write-Host "✓ Saved to index.js"
