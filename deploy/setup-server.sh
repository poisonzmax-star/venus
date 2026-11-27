#!/usr/bin/env bash
set -euo pipefail

ARCHIVE_PATH="${1:-/tmp/portfolio-site.tar.gz}"
NGINX_CONF_SRC="${2:-/tmp/portfolio-nginx.conf}"
DOMAIN="${3:-}"
TARGET_DIR="/var/www/wangzongze-portfolio/site"

if [ ! -f "$ARCHIVE_PATH" ]; then
  echo "ERROR: 找不到上传包 $ARCHIVE_PATH" >&2
  exit 1
fi

SUDO=""
if [ "$(id -u)" -ne 0 ]; then
  SUDO="sudo"
fi

echo "[1/5] 检查并安装 Nginx..."
if ! command -v nginx >/dev/null 2>&1; then
  if command -v apt-get >/dev/null 2>&1; then
    $SUDO apt-get update -y
    $SUDO apt-get install -y nginx
  elif command -v dnf >/dev/null 2>&1; then
    $SUDO dnf install -y nginx
  elif command -v yum >/dev/null 2>&1; then
    $SUDO yum install -y nginx
  else
    echo "ERROR: 未识别的包管理器，请先在服务器安装 Nginx。" >&2
    exit 1
  fi
fi

echo "[2/5] 解压网站与 WebGL 包体到 $TARGET_DIR ..."
$SUDO mkdir -p "$TARGET_DIR"
$SUDO rm -rf "${TARGET_DIR:?}/"*
$SUDO tar -xzf "$ARCHIVE_PATH" -C "$TARGET_DIR"
$SUDO chmod -R a+rX "$TARGET_DIR"

echo "[3/5] 写入 Nginx 安全配置..."
if [ -n "$DOMAIN" ] && grep -q "ssl_certificate" "$NGINX_CONF_SRC"; then
  if [ ! -f "/etc/nginx/ssl/${DOMAIN}/fullchain.pem" ] || [ ! -f "/etc/nginx/ssl/${DOMAIN}/privkey.pem" ]; then
    echo "WARN: 未在 /etc/nginx/ssl/${DOMAIN}/ 检测到 SSL 证书，将先生成绑定域名 ${DOMAIN} 的 HTTP 安全配置，避免 nginx -t 报错；签发证书后可再切换 HTTPS 配置。"
    cat > /tmp/portfolio-http-domain.conf <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};
    server_tokens off;
    root /var/www/wangzongze-portfolio/site;
    index index.html;
    charset utf-8;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "geolocation=(), microphone=(), camera=(), payment=()" always;
    add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self' blob: data:; frame-src 'self'; worker-src 'self' blob:; object-src 'none'; base-uri 'self';" always;
    location ~ /\.(?!well-known) { deny all; return 404; }
    location = /index.html { add_header Cache-Control "no-cache, no-store, must-revalidate"; }
    location ~ ^/webgl-demo/Build/.+\.wasm\.unityweb\$ { types { } default_type application/wasm; add_header Content-Encoding gzip always; add_header Cache-Control "public, max-age=2592000, immutable"; }
    location ~ ^/webgl-demo/Build/.+\.framework\.js\.unityweb\$ { types { } default_type application/javascript; add_header Content-Encoding gzip always; add_header Cache-Control "public, max-age=2592000, immutable"; }
    location ~ ^/webgl-demo/Build/.+\.data\.unityweb\$ { types { } default_type application/octet-stream; add_header Content-Encoding gzip always; add_header Cache-Control "public, max-age=2592000, immutable"; }
    location ^~ /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; gzip on; gzip_types text/css application/javascript image/svg+xml; }
    location / { try_files \$uri \$uri/ /index.html; }
}
EOF
    NGINX_CONF_SRC="/tmp/portfolio-http-domain.conf"
  else
    sed -i "s/your-domain\.cn/${DOMAIN}/g" "$NGINX_CONF_SRC"
  fi
fi

if [ -d /etc/nginx/sites-available ] && [ -d /etc/nginx/sites-enabled ]; then
  $SUDO cp "$NGINX_CONF_SRC" /etc/nginx/sites-available/wangzongze-portfolio
  $SUDO ln -sf /etc/nginx/sites-available/wangzongze-portfolio /etc/nginx/sites-enabled/wangzongze-portfolio
  $SUDO rm -f /etc/nginx/sites-enabled/default
else
  $SUDO mkdir -p /etc/nginx/conf.d
  $SUDO cp "$NGINX_CONF_SRC" /etc/nginx/conf.d/wangzongze-portfolio.conf
  $SUDO rm -f /etc/nginx/conf.d/default.conf
fi

echo "[4/5] 校验并重载 Nginx..."
$SUDO nginx -t
$SUDO systemctl enable nginx >/dev/null 2>&1 || true
$SUDO systemctl restart nginx

echo "[5/5] 清理临时文件并自检..."
rm -f "$ARCHIVE_PATH" "$NGINX_CONF_SRC" /tmp/portfolio-nginx.conf /tmp/portfolio-http-domain.conf
curl -sI http://127.0.0.1/ | head -n 8 || true
echo "DEPLOY_SUCCESS"
