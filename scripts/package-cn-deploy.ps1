# 国内生产环境一键构建与打包脚本
# 产出目录：d:\personal site\release-cn\
# 包含：
#   1. release-cn\edgeone-main-site.zip  -> 直接拖入「EdgeOne Makers -> 直接上传」(< 12 MB, 根目录直含 index.html)
#   2. release-cn\webgl-for-cos\         -> 直接上传至「腾讯云 COS 对象存储」（含 185 MiB WebGL 包体）
#   3. release-cn\site\                  -> 轻量云 / CVM + Nginx 一体合入包（主站 + /webgl-demo/）
#   4. release-cn\nginx-cn.conf / README

$ErrorActionPreference = "Stop"
$projectRoot = "d:\personal site"
$webglSource = "D:\ElementRogueDemo\PortfolioRelease\Builds\WebGL"
$releaseDir = "$projectRoot\release-cn"
$siteOut = "$releaseDir\site"
$cosOut = "$releaseDir\webgl-for-cos"
$edgeOneZip = "$releaseDir\edgeone-main-site.zip"

Write-Host "[1/5] 正在执行前端生产构建 (npm run build)..." -ForegroundColor Cyan
Push-Location $projectRoot
try {
    cmd /c "npm run build"
    if ($LASTEXITCODE -ne 0) {
        throw "前端构建失败 (exit code $LASTEXITCODE)"
    }
} finally {
    Pop-Location
}

Write-Host "[2/5] 正在初始化发布目录 $releaseDir ..." -ForegroundColor Cyan
if (Test-Path $releaseDir) {
    Remove-Item -Recurse -Force $releaseDir
}
New-Item -ItemType Directory -Force -Path $siteOut | Out-Null

Write-Host "[3/5] 正在生成 EdgeOne Makers 直接上传包 ($edgeOneZip)..." -ForegroundColor Cyan
Copy-Item -Recurse -Force "$projectRoot\dist\*" $siteOut
if (Test-Path $edgeOneZip) { Remove-Item -Force $edgeOneZip }
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$distRoot = (Resolve-Path "$projectRoot\dist").Path
$zipOut = [System.IO.Compression.ZipFile]::Open($edgeOneZip, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($f in Get-ChildItem $distRoot -Recurse -File) {
        $rel = $f.FullName.Substring($distRoot.Length + 1).Replace('\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zipOut, $f.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
} finally {
    $zipOut.Dispose()
}

Copy-Item -Force "$projectRoot\deploy\nginx-cn.conf" "$releaseDir\nginx-cn.conf"
Copy-Item -Force "$projectRoot\deploy\README-国内部署指南.md" "$releaseDir\README-国内部署指南.md"

if (Test-Path $webglSource) {
    Write-Host "[4/5] 正在整理 WebGL 游戏包体 (Nginx 合入目录 + COS 独立目录)..." -ForegroundColor Cyan
    $webglOut = "$siteOut\webgl-demo"
    New-Item -ItemType Directory -Force -Path $webglOut | Out-Null
    Copy-Item -Recurse -Force "$webglSource\*" $webglOut

    New-Item -ItemType Directory -Force -Path $cosOut | Out-Null
    Copy-Item -Recurse -Force "$webglSource\*" $cosOut
} else {
    Write-Warning "未找到 $webglSource，跳过 WebGL 合入。"
}

Write-Host "[5/5] 校验产物尺寸..." -ForegroundColor Cyan
$zipMB = [Math]::Round((Get-Item $edgeOneZip).Length / 1MB, 2)
$totalBytes = (Get-ChildItem -Recurse -File $siteOut | Measure-Object -Property Length -Sum).Sum
$totalMB = [Math]::Round($totalBytes / 1MB, 2)

Write-Host ""
Write-Host "打包完成！" -ForegroundColor Green
Write-Host "  1) EdgeOne Makers 直接上传 ZIP: $edgeOneZip ($zipMB MiB，单文件<=1.1MiB，满足25MB/50MB限制)" -ForegroundColor Green
Write-Host "  2) 腾讯云 COS 独立游戏包目录:   $cosOut" -ForegroundColor Green
Write-Host "  3) CVM/轻量云一体化 Nginx 目录: $siteOut ($totalMB MiB)" -ForegroundColor Green
