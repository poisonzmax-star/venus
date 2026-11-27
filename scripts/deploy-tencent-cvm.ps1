<#
.SYNOPSIS
    一键推送并部署作品集与 Unity 6 WebGL 到腾讯云轻量应用服务器 / CVM
.EXAMPLE
    powershell -NoProfile -ExecutionPolicy Bypass -File "d:\personal site\scripts\deploy-tencent-cvm.ps1" -ServerIp "1.2.3.4" -User "lighthouse"
#>
param(
    [Parameter(Mandatory = $true)]
    [string]$ServerIp,

    [string]$User = "ubuntu",
    [int]$Port = 22,
    [string]$KeyPath = "",
    [string]$Domain = ""
)

$ErrorActionPreference = "Stop"
$projectRoot = "d:\personal site"
$releaseSite = "$projectRoot\release-cn\site"
$archivePath = "$projectRoot\release-cn\portfolio-site.tar.gz"
$setupScript = "$projectRoot\deploy\setup-server.sh"
$nginxConf = if ([string]::IsNullOrWhiteSpace($Domain)) {
    "$projectRoot\deploy\nginx-cn-ip-http.conf"
} else {
    "$projectRoot\deploy\nginx-cn.conf"
}

if (-not (Test-Path "$releaseSite\index.html")) {
    Write-Host "[0/4] 未检测到 release-cn/site，正在先执行打包..." -ForegroundColor Cyan
    [System.IO.File]::ReadAllText("$projectRoot\scripts\package-cn-deploy.ps1", [System.Text.Encoding]::UTF8) | Invoke-Expression
}

Write-Host "[1/4] 正在将静态站点与 WebGL 包体打包为单文件 tar.gz（加速上传）..." -ForegroundColor Cyan
if (Test-Path $archivePath) { Remove-Item -Force $archivePath }
tar -czf $archivePath -C $releaseSite .
if ($LASTEXITCODE -ne 0) { throw "tar 打包失败" }

$sshOpts = @("-o", "StrictHostKeyChecking=accept-new", "-p", "$Port")
$scpOpts = @("-o", "StrictHostKeyChecking=accept-new", "-P", "$Port")
if (-not [string]::IsNullOrWhiteSpace($KeyPath)) {
    $sshOpts += @("-i", $KeyPath)
    $scpOpts += @("-i", $KeyPath)
}

$target = "${User}@${ServerIp}"
Write-Host "[2/4] 正在上传构建包与服务器脚本至 $target ..." -ForegroundColor Cyan
& scp @scpOpts $archivePath "${target}:/tmp/portfolio-site.tar.gz"
if ($LASTEXITCODE -ne 0) { throw "scp 上传压缩包失败" }

& scp @scpOpts $nginxConf "${target}:/tmp/portfolio-nginx.conf"
if ($LASTEXITCODE -ne 0) { throw "scp 上传 Nginx 配置失败" }

& scp @scpOpts $setupScript "${target}:/tmp/setup-portfolio.sh"
if ($LASTEXITCODE -ne 0) { throw "scp 上传安装脚本失败" }

Write-Host "[3/4] 正在远程安装配置 Nginx 并校验服务..." -ForegroundColor Cyan
$remoteCmd = "sed -i 's/\r$//' /tmp/setup-portfolio.sh /tmp/portfolio-nginx.conf && bash /tmp/setup-portfolio.sh /tmp/portfolio-site.tar.gz /tmp/portfolio-nginx.conf '$Domain' && rm -f /tmp/setup-portfolio.sh"
& ssh @sshOpts $target $remoteCmd
if ($LASTEXITCODE -ne 0) { throw "远程部署命令执行失败" }

Remove-Item -Force $archivePath -ErrorAction SilentlyContinue
Write-Host "[4/4] 部署完成！" -ForegroundColor Green
if ([string]::IsNullOrWhiteSpace($Domain)) {
    Write-Host "请确保腾讯云轻量防火墙 / CVM 安全组已放行 TCP 80 端口，然后访问：http://$ServerIp/" -ForegroundColor Green
} else {
    Write-Host "已写入域名 $Domain HTTPS 配置；请在腾讯云确保已放行 80/443 并放置 SSL 证书后访问：https://$Domain/" -ForegroundColor Green
}
