<#
.SYNOPSIS
PowerShell runner for ai-video-translator.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-video-translator'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Translating YouTube videos, courses, ads, or product explainers for AI dubbing (HeyGen Video Translate, ElevenLabs Dubbing, Rask AI)',
    'Adapting scripts where literal translation runs 20-40% longer than the original audio slot',
    'Localizing humor, idioms, units, and cultural references between English and Vietnamese audiences'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Video Translator - Localize video scripts with syllable-matched dubbing timing, cultural adaptation, and lip-sync fit | Dịch thuật và bản địa hóa kịch bản video khớp thời lượng lồng tiếng và ngữ cảnh văn hóa'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
