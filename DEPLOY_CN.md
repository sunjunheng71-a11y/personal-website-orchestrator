# 中国大陆静态网站部署方案

项目路径：

```text
C:\Users\29121\Documents\Projects\personal-website-orchestrator
```

当前结论：这是纯静态网站，不是 React/Vite 项目。项目根目录没有 `package.json`、`vite.config.*` 或 `src/`，当前站点源码在 `prototype/`，部署产物在 `deploy/`。

## 当前目录

```text
prototype/
  index.html
  styles.css
  script.js
  pages/
    about.html
    contact.html
    projects.html
    thoughts.html
  assets/
    images/
      *.png
      *.svg
      photos/*.JPG
      photos_original/*.JPG

deploy/
  index.html
  styles.css
  script.js
  pages/
  assets/images/
```

`prototype/assets/images/photos_original/` 是原始照片备份，不进入 `deploy/`。正式上传云厂商时只上传 `deploy/` 里的内容。

## 本地预览

不要只用 `file:///` 打开。用本地 HTTP 服务器预览，能更接近 OSS/COS/Vercel 的真实访问方式。

```powershell
cd "C:\Users\29121\Documents\Projects\personal-website-orchestrator"
python -m http.server 4173 --directory deploy
```

浏览器打开：

```text
http://127.0.0.1:4173/
```

检查这些页面：

```text
http://127.0.0.1:4173/
http://127.0.0.1:4173/pages/about.html
http://127.0.0.1:4173/pages/projects.html
http://127.0.0.1:4173/pages/thoughts.html
http://127.0.0.1:4173/pages/contact.html
```

## 临时测试：Vercel

用途：快速拿一个公网链接给同学、朋友、合作方预览。不建议作为面向国内长期访问的唯一方案。

官方依据：Vercel 支持 Git、CLI、Deploy Hooks、REST API 多种部署方式；每次部署会生成可预览的唯一 URL。Vercel CLI 也支持 `--cwd [path-to-project]` 指定部署目录。

步骤：

1. 安装 Node.js 和 Vercel CLI。

```powershell
npm i -g vercel
```

2. 从项目根目录部署 `deploy/`。

```powershell
cd "C:\Users\29121\Documents\Projects\personal-website-orchestrator"
vercel --cwd deploy
```

3. 如果只是临时预览，使用 Vercel 输出的 Preview URL。

4. 如果要发正式临时链接：

```powershell
vercel --cwd deploy --prod
```

注意：Vercel 在中国大陆访问速度和稳定性不保证，所以只作为临时测试。

参考：

- https://vercel.com/docs/deployments
- https://vercel.com/docs/cli/deploy

## 国内正式方案 A：阿里云 OSS 静态网站托管

适合：长期个人名片站、希望使用阿里云域名、备案、OSS、CDN 一套体系。

官方依据：

- 阿里云 OSS 静态网站托管支持发布 HTML、CSS、JavaScript 等静态文件，不支持 PHP、Python、Java 等服务器端动态语言。
- 使用 OSS Bucket 域名访问 HTML 文件时，浏览器可能强制下载；要正常浏览网页，需要绑定自定义域名。
- 若 Bucket 位于中国内地，绑定的域名需要完成 ICP 备案。
- 生产环境建议启用 HTTPS 和 CDN 加速。

步骤：

1. 注册或准备域名。

建议使用简单、长期可用的个人域名，例如：

```text
sunjunheng.com
sunjulian.cn
sunjulian.com.cn
```

2. 完成域名实名认证。

3. 在阿里云准备备案条件。

阿里云备案通常需要：

- 阿里云账号
- 已实名认证域名
- 中国内地节点的阿里云备案服务资源
- 个人身份证等备案材料
- 与网站内容一致的网站名称和网站说明

4. 提交 ICP 备案。

备案通过前，不要把国内正式域名直接解析到国内 OSS/CVM 对外长期访问。

5. 创建 OSS Bucket。

建议：

- 地域选择靠近主要访问人群，例如华东 1（杭州）、华东 2（上海）、华南 1（深圳）
- Bucket 用于公开静态站，不要放隐私文件

6. 开启静态网站托管。

配置：

```text
默认首页: index.html
默认 404 页: 可以先不配置；如后续做单页应用再考虑 index.html + 200
```

当前网站是多 HTML 文件，不是 SPA，所以正常上传 `pages/*.html` 即可。

7. 上传 `deploy/` 目录内容到 Bucket 根目录。

上传后 Bucket 内应该像这样：

```text
index.html
styles.css
script.js
pages/about.html
pages/contact.html
pages/projects.html
pages/thoughts.html
assets/images/...
```

8. 设置访问权限。

只公开网站必需文件。不要把 `prototype/`、`photos_original/`、`.git/`、`.codex/`、工作文档上传。

9. 绑定自定义域名。

在 OSS 绑定已备案域名，例如：

```text
www.sunjulian.cn
```

然后在 DNS 里添加 CNAME 到 OSS 给出的目标。

10. 配置 HTTPS。

绑定证书后开启 HTTPS，建议强制 HTTPS。

11. 可选：接入阿里云 CDN。

访问量不大时可先不用 CDN。正式作为个人名片长期使用时，建议 CDN 加速 OSS 静态资源。

参考：

- https://help.aliyun.com/zh/oss/user-guide/hosting-static-websites
- https://help.aliyun.com/zh/icp-filing/basic-icp-service/user-guide/icp-filing-application-overview
- https://help.aliyun.com/zh/oss/user-guide/cdn-acceleration

## 国内正式方案 B：腾讯云 COS 静态网站托管

适合：长期个人名片站、希望使用腾讯云域名、备案、COS、CDN 一套体系。

官方依据：

- 腾讯云 COS 支持静态网站托管，适合 HTML 和客户端脚本，不支持服务器端脚本。
- 腾讯云 COS 静态网站实践包含注册域名与备案、创建存储桶并上传内容、绑定自定义域名、测试验证。
- 2024 年 1 月 1 日后创建的存储桶，使用默认域名访问文件不支持预览，建议开启静态网站后配置自定义域名，并通过自定义域名访问。
- 腾讯云 ICP 备案本身免费，但需要购买符合备案条件的腾讯云资源。

步骤：

1. 注册或准备域名。

2. 完成域名实名认证。

3. 准备腾讯云备案条件。

腾讯云备案通常需要：

- 腾讯云账号
- 已实名认证域名
- 符合备案条件的腾讯云资源
- 个人身份证等备案材料
- 与网站内容一致的网站信息

4. 提交 ICP 备案。

5. 创建 COS 存储桶。

建议：

- 地域选择靠近主要访问人群，例如北京、上海、广州、成都
- 存储桶只放公开静态资源

6. 开启静态网站。

在 COS 控制台：

```text
存储桶列表 -> 目标存储桶 -> 配置管理 -> 基础配置 -> 静态网站
```

配置：

```text
当前状态: 开启
索引文档: index.html
错误文档: 可先不配置
```

7. 上传 `deploy/` 目录内容到存储桶根目录。

8. 绑定自定义源站域名。

在 COS：

```text
域名与传输管理 -> 自定义源站域名 -> 添加域名
源站类型: 静态网站源站
```

9. 配置 DNS CNAME。

把你的域名 CNAME 到 COS 给出的 CNAME 记录。

10. 配置 HTTPS 证书。

需要 HTTPS 访问时，绑定证书并开启 HTTPS。

11. 可选：接入腾讯云 CDN。

腾讯云 CDN 可加速 COS 上的静态资源，包括图片、脚本、样式等。

参考：

- https://cloud.tencent.com/document/product/436/9512
- https://cloud.tencent.com/document/product/436/14984
- https://cloud.tencent.com/document/product/243/45097
- https://cloud.tencent.cn/document/product/228/38087

## 域名和备案注意事项

长期个人名片站建议流程：

```text
先定内容 -> 买域名 -> 域名实名认证 -> 买备案资源 -> 提交 ICP 备案 -> 备案通过 -> 解析域名 -> 上传 deploy -> HTTPS/CDN
```

备案信息要和网站内容一致。这个站是个人作品、个人介绍、项目展示，备案网站名称和简介不要写成公司、平台、电商、新闻、论坛、金融等不符合个人备案范围的内容。

备案通过后，通常需要在网站首页底部展示备案号，并链接到工信部备案系统。当前页面还没有备案号，拿到备案号后再加，例如：

```html
<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">蜀ICP备XXXXXXXX号-X</a>
```

如所在地要求公安联网备案，也按当地要求补充公安备案号和链接。

## CDN 加速建议

当前网站图片较多，正式上线后建议：

1. 开启 HTTPS。
2. 图片、CSS、JS 开 CDN 缓存。
3. HTML 缓存时间设短一些，避免改了首页但用户迟迟看不到。
4. 图片可以设较长缓存。
5. 当前文件名没有 hash，更新图片或 CSS 后需要手动刷新 CDN 缓存。
6. 后续如果频繁更新，可考虑给 `styles.css`、`script.js` 加版本号，例如：

```html
<link rel="stylesheet" href="styles.css?v=20260524">
<script src="script.js?v=20260524" defer></script>
```

## 上线后检查清单

上传 `deploy/` 后检查：

1. 首页能打开。

```text
https://你的域名/
```

2. 子页面能打开。

```text
https://你的域名/pages/about.html
https://你的域名/pages/projects.html
https://你的域名/pages/thoughts.html
https://你的域名/pages/contact.html
```

3. CSS 加载正常。

浏览器开发者工具 Network 里确认：

```text
styles.css -> 200
script.js -> 200
```

4. 图片加载正常。

重点检查：

```text
assets/images/bg-page-home.png
assets/images/contact-creation-hands.png
assets/images/photos/IMG_0980.JPG
```

5. 页面跳转正常。

检查：

- 首页入口到 Works/About/Beyond/Contact
- 子页面顶部导航
- About 页唱片点击跳转 B 站搜索
- Contact 页 GitHub 和邮件链接

6. 移动端检查。

用手机访问正式域名，检查：

- 首屏加载速度
- 图片是否变形
- 文字是否溢出
- 导航是否可点击

7. 备案检查。

备案通过后确认首页底部备案号显示正确，并能跳转到：

```text
https://beian.miit.gov.cn/
```

## 当前推荐

你这个网站准备长期作为个人名片，推荐优先走：

```text
腾讯云 COS 或阿里云 OSS
  + 自己的域名
  + ICP 备案
  + HTTPS
  + 后续按需开 CDN
```

Vercel 只用于临时让别人预览和收反馈，不作为国内长期正式入口。
