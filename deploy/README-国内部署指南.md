# 《王宗泽个人作品集 & 未完的回忆》国内安全部署指南

由于 Unity 6 WebGL 完整包体（`WebGL.data.unityweb` 等三件套）总计约 197 MiB，且需要正确的 `Content-Encoding: gzip` 与同源安全策略才能在浏览器秒开直玩，推荐使用以下两种国内全合规、高安全部署方案：

---

## 方案一：国内轻量云 + 1Panel / 宝塔 + Nginx + CDN/WAF（最稳妥 · 一站全托管）

**适用平台**：腾讯云轻量应用服务器（国内地域） / 阿里云 ECS（配合域名 ICP 备案）

1. **一键打包产物**
   在项目根目录运行：
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File "d:\personal site\scripts\package-cn-deploy.ps1"
   ```
   会在 `d:\personal site\release-cn\` 生成完整静态目录 `site/`（含主站与 `/webgl-demo/`）以及预配置好的 `nginx-cn.conf`。

2. **上传与部署**
   - 将 `release-cn/site` 上传至服务器 `/var/www/wangzongze-portfolio/site`。
   - 将 `release-cn/nginx-cn.conf` 导入 Nginx / 1Panel 站点配置，并将 `your-domain.cn` 与 SSL 证书路径替换为实际域名与证书。
   - **关键点已内置**：
     - 强制 HTTPS + HSTS + TLS 1.2/1.3
     - 屏蔽隐藏文件、开启 `X-Frame-Options: SAMEORIGIN` 与 `nosniff`
     - `Content-Security-Policy` 精确收敛脚本来源并放行同源 Unity WebGL `wasm-unsafe-eval` 与 `blob:`
     - 对 `/webgl-demo/Build/*.unityweb` 自动附加 `Content-Encoding: gzip` 和 `application/wasm` MIME

3. **前置安全防护**
   - 开启云服务器安全组（仅开放 80/443 与运维白名单 SSH 端口）。
   - 若担心 185 MiB WebGL 包体被刷下行流量，可在阿里云/腾讯云接入 **CDN / EdgeOne 边缘安全加速**，设置：
     - **单 IP 频次限流** 与 **Referer 防盗链（仅允许你的主域名）**
     - **用量封顶告警**（如单日带宽/流量阈值自动熔断或降级）

---

## 方案二：主站静态托管 + 对象存储 OSS/COS（零服务器运维）

1. **主站**：托管至腾讯云 EdgeOne Pages 或阿里云 ESA Pages（自带免费 HTTPS 与边缘防火墙）。
2. **WebGL 游戏包体**：单独上传 `D:\ElementRogueDemo\PortfolioRelease\Builds\WebGL\` 至同账号下的 **腾讯云 COS** 或 **阿里云 OSS**，绑定同主域子域名（如 `game.your-domain.cn`）并配：
   - 对 `Build/*.unityweb` 文件元信息设置 `Content-Encoding: gzip`；
   - 配置 CORS 允许 `https://your-domain.cn`；
   - 开启 CDN 防盗链与流量上限保护；
   - 前端构建前在 `.env.production` 设置 `VITE_WEBGL_DEMO_URL=https://game.your-domain.cn/index.html`（`.env*` 已列入 `.gitignore`，不会泄漏配置）。
