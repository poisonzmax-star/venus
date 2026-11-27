# 一键生成《未完的回忆》两套可下载试玩压缩包：
#   1. 未完的回忆_轻量一键启动包_WebGL.zip   (~197 MiB，内置零依赖本地服务器，双击 .bat 自动开浏览器玩)
#   2. 未完的回忆_Win64_免安装完整版.zip    (剔除调试备份目录，解压后双击 UnfinishedMemories.exe 直接玩)
# 输出目录：D:\ElementRogueDemo\PortfolioRelease\Builds\ReleasePackages\

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$webglSrc = "D:\ElementRogueDemo\PortfolioRelease\Builds\WebGL"
$winSrc = "D:\ElementRogueDemo\PortfolioRelease\Builds\Windows"
$outDir = "D:\ElementRogueDemo\PortfolioRelease\Builds\ReleasePackages"
$stageWebgl = "$outDir\_stage_webgl"

New-Item -ItemType Directory -Force -Path $outDir | Out-Null
if (Test-Path $stageWebgl) { Remove-Item -Recurse -Force $stageWebgl }
New-Item -ItemType Directory -Force -Path $stageWebgl | Out-Null

Write-Host "[1/4] 正在准备 WebGL 轻量一键启动包..." -ForegroundColor Cyan
Copy-Item -Recurse -Force "$webglSrc\*" $stageWebgl

$serverPs1 = @'
param(
    [string]$RootDir = $PSScriptRoot,
    [int]$StartPort = 18573,
    [switch]$NoBrowser
)

$ErrorActionPreference = "Stop"
$RootFull = [System.IO.Path]::GetFullPath($RootDir)

$mimeMap = @{
    ".html"     = "text/html; charset=utf-8"
    ".js"       = "application/javascript; charset=utf-8"
    ".css"      = "text/css; charset=utf-8"
    ".wasm"     = "application/wasm"
    ".data"     = "application/octet-stream"
    ".json"     = "application/json; charset=utf-8"
    ".png"      = "image/png"
    ".jpg"      = "image/jpeg"
    ".jpeg"     = "image/jpeg"
    ".ico"      = "image/x-icon"
    ".txt"      = "text/plain; charset=utf-8"
    ".unityweb" = "application/octet-stream"
}

$listener = $null
$port = $StartPort
for ($p = $StartPort; $p -lt ($StartPort + 25); $p++) {
    try {
        $tryL = New-Object System.Net.HttpListener
        $tryL.Prefixes.Add("http://127.0.0.1:$p/")
        $tryL.Start()
        $listener = $tryL
        $port = $p
        break
    } catch {
        if ($tryL) { $tryL.Close() }
    }
}

if (-not $listener) {
    Write-Host "无法绑定本地端口 ($StartPort..$($StartPort+24))，请关闭占用后重试。" -ForegroundColor Red
    Read-Host "按回车退出"
    exit 1
}

$url = "http://127.0.0.1:$port/index.html"
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  《未完的回忆》本地试玩服务已启动: $url" -ForegroundColor Green
Write-Host "  游玩期间请勿关闭此窗口；结束游戏直接关闭本窗口即可。" -ForegroundColor Yellow
Write-Host "==========================================================" -ForegroundColor Cyan
if (-not $NoBrowser) { Start-Process $url }

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $res = $ctx.Response
        try {
            $rel = [System.Uri]::UnescapeDataString($req.Url.AbsolutePath.TrimStart('/'))
            if ([string]::IsNullOrWhiteSpace($rel)) { $rel = "index.html" }
            $rel = $rel.Replace('/', [System.IO.Path]::DirectorySeparatorChar)
            $full = [System.IO.Path]::GetFullPath((Join-Path $RootFull $rel))

            if (-not $full.StartsWith($RootFull, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $full -PathType Leaf)) {
                $res.StatusCode = 404
                $res.Close()
                continue
            }

            $ext = [System.IO.Path]::GetExtension($full).ToLowerInvariant()
            $contentType = $mimeMap[$ext]
            if ($ext -eq ".unityweb" -or $ext -eq ".gz") {
                $innerName = $full.Substring(0, $full.Length - $ext.Length)
                $innerExt = [System.IO.Path]::GetExtension($innerName).ToLowerInvariant()
                if ($mimeMap.ContainsKey($innerExt)) {
                    $contentType = $mimeMap[$innerExt]
                }
                $res.AddHeader("Content-Encoding", "gzip")
            }
            if (-not $contentType) { $contentType = "application/octet-stream" }

            $res.ContentType = $contentType
            $res.AddHeader("Cache-Control", "no-cache")
            $fs = [System.IO.File]::OpenRead($full)
            try {
                $res.ContentLength64 = $fs.Length
                $fs.CopyTo($res.OutputStream)
            } finally {
                $fs.Dispose()
            }
            $res.OutputStream.Close()
        } catch {
            try { $res.Abort() } catch {}
        }
    }
} finally {
    if ($listener) { $listener.Stop(); $listener.Close() }
}
'@

$batLauncher = @'
@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 未完的回忆 - 本地试玩启动器
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0_local_server.ps1" -RootDir "%~dp0."
'@

$webglReadme = @'
《未完的回忆》轻量一键启动包（WebGL 绿色版）

【启动方法】
1. 将整个压缩包先完整解压到一个文件夹（不要直接在压缩软件里双击运行）。
2. 双击「双击启动《未完的回忆》.bat」。
3. 程序会自动开启本地小服务并弹出默认浏览器进入游戏（约 1-3 秒加载）。
4. 游玩过程中请保持弹出的黑色控制台窗口开启，玩完直接关闭该窗口即可。

注：切勿直接双击 index.html 打开（浏览器安全策略禁止 file:// 协议加载 .unityweb 资源）。
'@

[System.IO.File]::WriteAllText("$stageWebgl\_local_server.ps1", $serverPs1, (New-Object System.Text.UTF8Encoding($true)))
[System.IO.File]::WriteAllText("$stageWebgl\双击启动《未完的回忆》.bat", $batLauncher, (New-Object System.Text.UTF8Encoding($false)))
[System.IO.File]::WriteAllText("$stageWebgl\游玩说明.txt", $webglReadme, (New-Object System.Text.UTF8Encoding($true)))

Write-Host "[2/4] 正在冒烟验证 WebGL 独立启动服务脚本..." -ForegroundColor Cyan
$proc = Start-Process -FilePath "powershell.exe" -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$stageWebgl\_local_server.ps1`" -RootDir `"$stageWebgl`" -StartPort 18595 -NoBrowser" -PassThru -WindowStyle Hidden
Start-Sleep -Seconds 2
try {
    $rHtml = Invoke-WebRequest -Uri "http://127.0.0.1:18595/index.html" -UseBasicParsing
    $rFw = Invoke-WebRequest -Uri "http://127.0.0.1:18595/Build/WebGL.framework.js.unityweb" -UseBasicParsing
    Write-Host "  Smoke check -> index=$($rHtml.StatusCode), framework=$($rFw.StatusCode), Content-Encoding=$($rFw.Headers['Content-Encoding'])" -ForegroundColor Green
    if ($rHtml.StatusCode -ne 200 -or $rFw.StatusCode -ne 200 -or $rFw.Headers['Content-Encoding'] -ne 'gzip') {
        throw "WebGL 本地服务冒烟验证失败"
    }
} finally {
    Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
}

$webglZip = "$outDir\未完的回忆_轻量一键启动包_WebGL.zip"
if (Test-Path $webglZip) { Remove-Item -Force $webglZip }
$stageRoot = (Resolve-Path $stageWebgl).Path
$zipW = [System.IO.Compression.ZipFile]::Open($webglZip, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($f in Get-ChildItem $stageRoot -Recurse -File) {
        $rel = $f.FullName.Substring($stageRoot.Length + 1).Replace('\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zipW, $f.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
} finally {
    $zipW.Dispose()
}
Remove-Item -Recurse -Force $stageWebgl

Write-Host "[3/4] 正在打包 Windows 免安装完整版（剔除调试备份目录）..." -ForegroundColor Cyan
$winZip = "$outDir\未完的回忆_Win64_免安装完整版.zip"
if (Test-Path $winZip) { Remove-Item -Force $winZip }
$winRoot = (Resolve-Path $winSrc).Path
$readmeWinTemp = "$outDir\开始游戏说明.txt"
$winReadme = @'
《未完的回忆》Windows 免安装完整试玩版

【启动方法】
1. 将压缩包全部解压到任意不含特殊权限限制的文件夹。
2. 双击 UnfinishedMemories.exe 即可开始游戏。
'@
[System.IO.File]::WriteAllText($readmeWinTemp, $winReadme, (New-Object System.Text.UTF8Encoding($true)))

$zipWin = [System.IO.Compression.ZipFile]::Open($winZip, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zipWin, $readmeWinTemp, "开始游戏说明.txt", [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    foreach ($f in Get-ChildItem $winRoot -Recurse -File) {
        if ($f.FullName -match "UnfinishedMemories_BackUpThisFolder_ButDontShipItWithYourGame") { continue }
        $rel = $f.FullName.Substring($winRoot.Length + 1).Replace('\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zipWin, $f.FullName, $rel, [System.IO.Compression.CompressionLevel]::Fastest) | Out-Null
    }
} finally {
    $zipWin.Dispose()
}
Remove-Item -Force $readmeWinTemp -ErrorAction SilentlyContinue

Write-Host "[4/4] 打包完成！" -ForegroundColor Green
Get-ChildItem $outDir -Filter "*.zip" | ForEach-Object {
    Write-Host ("  - {0}  ({1:N2} MiB)" -f $_.FullName, ($_.Length / 1MB)) -ForegroundColor Green
}
