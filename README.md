# Mini Tools — 轻量级 HTML 实用工具箱

[![CI](https://github.com/solcat1007/mini-tools/actions/workflows/ci.yml/badge.svg)](https://github.com/solcat1007/mini-tools/actions/workflows/ci.yml)
![Tools](https://img.shields.io/badge/tools-29-black)
![PWA](https://img.shields.io/badge/PWA-offline%20ready-success)
![License](https://img.shields.io/badge/license-MIT-green)

> 纯原生 HTML/CSS/JS 浏览器端工具集，零外部依赖，打开即用。
> 29 个工具覆盖日常开发高频需求：编解码 / 颜色 / 正则 / 哈希 / 二维码 / 密码生成 / Emoji / 进制转换等。

## 快速开始

1. 下载 `index.html` 在浏览器打开，即可使用所有内置工具
2. 或直接打开 `apps/` 目录下的单个工具 HTML 文件
3. 无需安装任何依赖，零配置，零构建

## 工具列表

### 文本处理
- **Markdown 编辑器** — 左右分屏实时预览，支持 GFM 语法 + 代码高亮 + 一键导出 HTML
- **JSON 格式化工具** — 格式化/压缩/校验/转义，语法高亮树形折叠，错误定位一键修复
- **Base64 编解码** — 文本/图片双向转换，UTF-8 中文支持，URL 安全编码
- **HTML 实体编解码** — 特殊字符 ↔ 实体名称/编号双向转换
- **URL 编解码** — 完整 URL / 组件编码，中文 ↔ 百分号编码
- **Unicode 查询** — 字符码点互查，UTF-8/UTF-16 编码字节显示
- **命名风格转换** — camelCase / PascalCase / snake_case 等七种风格互转
- **文本排序去重** — 升序/降序/随机/去重，忽略大小写，行号显示
- **文本统计** — 中英文计数/字节统计/阅读时间估算，实时统计

### 数据与代码
- **正则测试器** — 实时匹配高亮，捕获组显示，替换模式，内置常用正则库
- **哈希计算器** — MD5/SHA-1/SHA-256/384/512，文件哈希，HMAC 带密钥
- **进制转换** — 二/八/十/十六进制互转，浮点数/大整数支持，位运算辅助
- **文本差异对比** — 行级/词级 diff，并排 + 统一双视图，中文友好

### 颜色与 CSS
- **颜色拾取器** — HEX/RGB/HSL/HSV 实时转换，收藏色板，取色器模式
- **颜色格式转换** — HEX/RGB/HSL/HSV/CMYK 五向互转，调色板预览
- **CSS 渐变生成器** — 线性/径向渐变可视化编辑，12 组预设模板
- **CSS 阴影生成器** — box-shadow 多层叠加编辑，text-shadow 支持

### 生成与实用
- **二维码生成器** — 文本/URL/名片/WiFi，自定义颜色 Logo，PNG/SVG 导出
- **UUID 生成器** — UUID v4 批量生成，无连字符格式，随机字符串
- **密码生成器** — 高度可定制密码，强度/熵值评估，批量生成
- **Lorem Ipsum 生成器** — 段落/句子/单词三种模式，一键复制
- **表格生成器** — 可视化行列编辑，合并单元格，导出 HTML/Markdown

### 图像与工具
- **图片压缩** — 质量滑块调节，实时预览对比，Canvas 前端处理
- **截图笔记** — 粘贴截图并标注画笔，选区裁剪，PNG 下载
- **Emoji 查找** — 分类浏览 + 关键词搜索，点击复制，Unicode 码点显示
- **摩斯电码** — 文字 ↔ 摩斯码互转，音频播放，闪灯模拟

### 计时与转换
- **正计时/倒计时** — 倒计时/秒表/番茄钟三合一，圈次记录
- **秒表** — 毫秒精度，Lap 圈次，Space 键启停
- **罗马数字转换** — 数字 ↔ 罗马数字双向转换，语法校验，批处理

## v2.0 更新说明

- **首页导航升级**：新增「🧰 全部工具」Tab，29 个独立工具一站直达，按 6 大类分组；支持关键词搜索与 `/` 快捷聚焦；Tab 下划线滑动动效。
- **密码生成器**：新增「保证每类字符至少 1 个」选项与「☠ 彩蛋模式：嵌入 solcat」。
- **罗马数字转换器**：新增**批量转换**（每行一条，自动识别数字/罗马数字方向）与复制结果。
- **命名风格转换**：新增 dot.case / Train-Case / 首字母缩写 / 字符反转 四种风格，以及「复制全部结果」。
- **彩蛋引擎 v2.0**：首页与全部 29 个工具页注入统一彩蛋协议，每个工具附带专属彩蛋提示。

## 彩蛋秘籍

所有页面（首页 + 每个工具页）通用的隐藏入口：

| 操作 | 效果 |
|------|------|
| `↑ ↑ ↓ ↓ ← → ← → B A` | 全屏彩带烟花，并触发当前工具的**专属彩蛋** |
| 连点标题 5 次 | 打开 SOLCAT 开发者模式面板 |
| 输入 `solcat` + 回车 / `Ctrl+Shift+T` | 切换赛博朋克隐藏主题 |
| 打开控制台 | 查看 ASCII 署名与解锁提示 |

各工具专属彩蛋示例：

- 密码生成器：Konami 后自动开启「彩蛋模式」，生成的密码内嵌 `solcat`
- Base64：提示 `SOLCAT` 的编码 `U09MQ0FU`
- 进制转换：提示 `SOLCAT` 的十六进制 `534F4C434154`
- 摩斯电码：显示 `SOLCAT` 的摩斯码
- 正则测试器：彩蛋正则 `/solcat/g`
- 其余工具也都有各自的隐藏提示，等待你去发现

## 项目结构

```
mini-tools/
  index.html          # 工具箱总入口（含 Markdown/JSON/Color/Timer 内置工具）
  README.md           # 本文件
  apps/
    README.md         # 详细开发说明和快捷键汇总
    *.html            # 29 个独立工具，每个可单独运行
```

## 技术栈

- **纯原生 HTML/CSS/JavaScript**：无任何外部依赖
- **零构建步骤**：无需 npm、webpack、vite，打开即用
- **白色极简主题**：统一 UI 风格，黑色边框 + 白色底色
- **完全离线可用**：所有逻辑在浏览器端执行，无后端请求

## 兼容性

| 浏览器 | 支持情况 |
|--------|----------|
| Chrome 90+ | 完全支持 |
| Firefox 88+ | 完全支持 |
| Safari 14+ | 完全支持 |
| Edge 90+ | 完全支持 |

## 许可证

MIT (c) solcat1007


## 14 个纯前端小工具 / 小游戏（`miniapps/`）

> 原 14 个独立仓库的全部文件（每个 7 个文件：`index.html`、`README.md`、`.gitignore`、`icon.svg`、`manifest.webmanifest`、`sw.js`、`firmware/*.ino`）已原样迁入本仓库 `miniapps/<名称>/`，逐字节校验一致；原独立仓库已删除。

| 项目 | 类型 | 文件数 |
| :--- | :--- | ---: |
| [2048-game](miniapps/2048-game/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [breathing-exercise](miniapps/breathing-exercise/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [day-counter](miniapps/day-counter/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [memory-game](miniapps/memory-game/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [note-helper](miniapps/note-helper/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [note-pad](miniapps/note-pad/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [password-generator](miniapps/password-generator/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [pixel-draw](miniapps/pixel-draw/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [pomodoro](miniapps/pomodoro/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [quick-calculator](miniapps/quick-calculator/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [snake-game](miniapps/snake-game/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [todo-list](miniapps/todo-list/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [typing-speed](miniapps/typing-speed/index.html) | PWA 单页小工具 / 小游戏 | 7 |
| [unit-converter](miniapps/unit-converter/index.html) | PWA 单页小工具 / 小游戏 | 7 |

每个子目录自带 PWA 清单、Service Worker 与 `firmware/` 固件源码，可单独复制出去使用或部署；本仓库不提供线上体验站点。
