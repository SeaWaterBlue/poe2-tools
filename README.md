# POE2 Tools

一个面向《Path of Exile 2》的资料查询工具，当前提供技能宝石、辅助宝石和血脉辅助的简体中文、繁体中文与英文名称对照。

## 功能

- 支持简体中文、繁体中文、英文名称查询
- 输入时展示候选词
- 支持键盘方向键选择候选项
- 支持回车直接查询
- 显示宝石图标、类型和多语言名称
- 结果区域按需展开，未查询时保持紧凑
- POE2 风格暗色、金色界面
- 适配桌面端与移动端
- 基于 Cloudflare Workers，可作为轻量静态工具部署

## 界面特点

页面采用深蓝黑背景、金色边框、古典衬线标题和紧凑卡片布局，桌面端使用多列卡片排布，移动端自动切换为单列布局。

工具状态通过右上角按钮打开悬浮面板，不占用主工作区空间。

## 本地运行

需要 Node.js 18 或更高版本。

```bash
npm install
npm start
```

打开：

```text
http://127.0.0.1:8787/
```

## 构建 Worker

```bash
npm run build
```

构建完成后会生成 `worker.js`，可配合 `wrangler.toml` 部署到 Cloudflare Workers。

## Cloudflare 部署

项目使用 Cloudflare Workers Static Assets 配置：

- Worker 入口：`worker.js`
- 静态资源目录：`public`
- 配置文件：`wrangler.toml`

可以使用 Cloudflare Dashboard 或 Wrangler 手动部署。

## 项目结构

```text
poe2-tools/
├── data/          # 宝石数据
├── public/icons/  # 宝石图标
├── scripts/       # 数据构建脚本
├── src/index.js   # Worker API 与路由
├── src/page.js    # 页面 UI
├── worker.js      # 构建后的 Worker 文件
├── wrangler.toml  # Cloudflare 配置
└── package.json
```

## API

### 查询建议

```text
GET /api/suggest?q=Unearth
```

### 名称转换

```text
POST /api/convert
Content-Type: application/json

{"text":"Unearth"}
```

## 数据来源

名称和图标数据整理自 PoE2 相关资料页面，仅用于资料查询和辅助，不代表官方客户端内容。

## License

本项目代码以仓库实际许可为准。游戏名称、图标和相关资料版权归其各自权利人所有。
