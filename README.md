> 🌐 在线页面：https://xianyu110.github.io/nano-banana-3/

# Nano Banana 3 国内使用渠道汇总

Google 在 2026 年 12 月 8 日发布了新一代图像模型 **Nano Banana 3**，主打"选中一个物体只改它、其余画面不动"、透明背景、图层拆分和多轮编辑不跑偏。很多人的第一反应是：国内到底怎么用？

这篇把能走的路按**API、网页直接用、镜像站 / 代充**三类整理出来，附上快速选择表和常见问题。核对时间：2026-12-09（Asia/Shanghai）。

## Nano Banana 3 是什么

根据 Google 官方发布内容：

- **发布日期**：2026-12-08，官方称"our best and most precise image model yet"。
- **能力**：对象级精确编辑（点选、涂抹或用文字指定某个物体）、图片拆成背景 / 物体 / 文字多个图层、用十六进制色值改色、按字体名重排文字、直接生成透明背景素材；API 里还能请求 **SVG 输出**，得到文字可继续编辑的分层文件。
- **改进**：多轮编辑一致性、人物与商品一致性、文字渲染与多语言翻译、原生 1K / 2K 输出，可放大到 4K / 8K，支持多张参考图保持品牌风格。
- **水印**：生成或编辑的图片带 SynthID 隐形水印和 C2PA 内容凭证。
- **官方入口**：Gemini 应用、Google 搜索、Gemini Notebook；Google AI Pro / Ultra 订阅用户可在 Google Pics、Docs、Slides、Drive 和 Flow 里使用；开发者走 Gemini API 付费档或 Google AI Studio。
- **API 模型 ID**：`gemini-nano-banana-3`。

官方资料：

- [Introducing Nano Banana 3（Google 官方博客）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
- [Nano Banana 3 在 Gemini 应用里的新图像体验](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/)
- [Announcing Nano Banana 3（Google Cloud 博客）](https://cloud.google.com/blog/products/ai-machine-learning/announcing-nano-banana-3)
- [Google DeepMind 模型页](https://deepmind.google/models/nano-banana/nano-banana-3/)
- [Gemini Developer API 价格页](https://aistudio.google.com/docs/pricing)

官方 API 价格页（2026-12-09 查看）写的是：输入 $1.50 / 百万 token，图像输出 $30 / 百万 token，折合约 **$0.0336（1K）/ $0.0504（2K）/ $0.113（4K）/ $0.3402（8K）每张**。这是 Google 官方价，国内第三方渠道的计费方式和价格各不相同，以各站为准。

## 先看结论：谁该选哪条路

| 你的情况 | 推荐渠道 | 特点 |
| --- | --- | --- |
| 开发者，要接进自己的程序、工作流 | **API：TryAllAPI** | 一个 Key 统一接多家模型，适合批量和自动化 |
| 不想折腾，打开网页就出图 | **网页直接用：Nor Canvas / GPT Image 2.6 站** | 无需部署，在浏览器里生成和改图 |
| 想直接用 Gemini 官方界面和多模型对话 | **镜像站：gemini-ultra.top** | 镜像里打开 Gemini，国内网络环境更省事 |
| 想要自己的谷歌账号开 Pro / Ultra | **代充：GPTPro代充 Gemini 页** | 卡密充到你自己的谷歌账号，页面同时有镜像站通行证 |

> 说明：本文列的镜像站、代充和 API 中转都是**第三方服务，不是 Google 官方渠道，也未获得 Google 授权**。新模型是否上架、叫什么名字、怎么计费，以各站实际页面为准。

## 一、API：TryAllAPI

适合要把 Nano Banana 系列接进自己的应用、脚本或 Agent 的用户。

- 注册入口：[TryAllAPI 注册（点这里）](https://tryallapi.com/register?aff=5A6A)
- 官网：[tryallapi.com](https://tryallapi.com)

![TryAllAPI 模型广场](https://upload.maynor1024.live/file/1796775768925_01-tryallapi-model-plaza.png)

*TryAllAPI 模型广场：共 285 个模型，覆盖 OpenAI、Anthropic、Google、Grok（xAI）等，类型分对话、图像、音视频。*

**我今天核对到的情况（2026-12-09）**：TryAllAPI 公开价目里，Google 图像类模型有这几个 ID：

- `gemini-nano-banana-2.1`
- `gemini-3.1-flash-image` / `gemini-3.1-flash-image-preview`
- `gemini-3.1-flash-lite-image`
- `gemini-3-pro-image` / `gemini-3-pro-image-preview`
- `gemini-2.5-flash-image`

**暂时没有看到 `gemini-nano-banana-3`。** 所以现在想在 TryAllAPI 上直接调 Nano Banana 3，还需要等上架，到时以控制台的模型列表为准。想先用起来，可以先用 `gemini-nano-banana-2.1` 或 `gemini-3-pro-image` 这类已有图像模型，等 3 出现后只换模型名即可。

价格和分组倍率以控制台为准。

使用小提示：

1. 注册后在控制台创建 Key，先用小额度试跑一张图，确认输出格式再批量。
2. 同一个模型 ID 可能分在不同分组、不同线路，控制台里按需选择。
3. 接口协议同时支持 Gemini 原生格式和 OpenAI 兼容格式，按你的工具选。

👉 [注册 TryAllAPI，创建 Key](https://tryallapi.com/register?aff=5A6A)

## 二、网页直接用：打开就能生成

不写代码、不装软件，在浏览器里直接生成和改图。

- **Nor Canvas**：[https://norcanvas.com/](https://norcanvas.com/)
- **GPT Image 2.6 站**：[https://gptimage2.asia/](https://gptimage2.asia/)

**Nor Canvas** 是一个无限画布，在同一张画布上放 AI 图片、文字和视频，适合做海报草稿、分镜、素材拼合，生成和改图都在画布里完成。站内能看到 Nano Banana Pro 相关的提示词和案例内容。

**GPT Image 2.6 站**以 GPT Image 2.6 为主，同时有 Nano Banana 2.1、Nano Banana Pro 提示词的相关页面，适合先拿现成提示词练手。

**关于 Nano Banana 3**：我查看这两个站的公开页面，**还没有看到明确写出 Nano Banana 3 的入口**。所以不建议直接说"已经上线"，请自己打开后到模型列表里看实际名称。看到 Nano Banana 3 就直接选；暂时没有的话，用站内已有的 Nano Banana 系列或其他图像模型先做同样的活，提示词思路基本可以复用。

用法建议：

- 对象级编辑这类新能力，写提示词时说清楚"改哪个物体、改成什么、其他保持不变"。
- 要透明背景素材，提示词里直接写"透明背景"，并检查导出格式是否带 alpha 通道。
- 多轮改图时每轮只改一件事，更容易稳住构图。

## 三、镜像站 / 代充：用 Gemini 官方界面

镜像站把官方界面包装成国内能直接打开的网页，登录后和用 Gemini 官网差不多；代充则是把订阅充到你自己的谷歌账号。

### 镜像站：gemini-ultra.top

- 入口：[https://gemini-ultra.top/list/#/home](https://gemini-ultra.top/list/#/home)

在镜像站里打开 Gemini，首页就是 Nano Banana 3 的入口：

![在镜像站里打开 Gemini，首页是 Nano Banana 3 入口](https://upload.maynor1024.live/file/1796775776236_02-gemini-nano-banana-3.png)

*Gemini 界面首页写着 "Nano Banana 3 is here"，下方是提示框和模型选择。*

这个站公开页面只是一个登录前的前端壳，我在未登录状态下看不到完整模型菜单，所以具体能用多少次、限制如何，请登录后以页面和客服说明为准。

### 代充：GPTPro代充 Gemini 页

- 入口：[https://chongzhi.chatgpt-plus.top/gemini/](https://chongzhi.chatgpt-plus.top/gemini/)

页面标题是 **Google Gemini 官方代充 & 镜像站**：

![GPTPro代充 Gemini 官方代充 & 镜像站](https://upload.maynor1024.live/file/1796775771399_03-chongzhi-gemini.png)

页面上写明的内容（2026-12-09 查看，实际以下单页为准）：

- 卡密充到**你自己的谷歌账号**，非家庭组；
- 支持 Gemini Pro、Ultra 5x / 20x；
- 标注支持开票、秒级到账、客服 9:00 至次日 4:00；
- iOS 渠道自助卡密，质保一个月；
- 另有镜像站通行证，整合 GPT、Claude、Gemini、Grok 等多个模型。

页面当天标价：Gemini Pro 165 元 / 月，Ultra 5x 448.5 元 / 月，Ultra 20x 661.25 元 / 月，镜像站 82 元 / 月起。价格可能随时调整，下单前以页面为准。

按 Google 官方说法，Gemini 应用里所有 18 岁以上用户都能用 Nano Banana 3，只是额度因订阅而异；Pro / Ultra 订阅用户可以在 Google Pics、Docs、Slides、Drive 和 Flow 里用，并拿到更高的单次出图数量（官方写的是最多 10 张，普通用户最多 4 张）。想要更多额度，自己的账号开订阅是最直接的办法。

## 常见问题

**Q1：Nano Banana 3 和 Nano Banana Pro、2.1 是一个东西吗？**
不是。Nano Banana 3 是 2026-12-08 发布的新一代模型，API ID 是 `gemini-nano-banana-3`；Nano Banana 2.1、Pro 是此前的型号，各有独立的 ID 和价格。

**Q2：这些站现在都能用 Nano Banana 3 吗？**
我只能确认 Google 官方已经发布，并且镜像站的 Gemini 界面首页有 Nano Banana 3 入口。TryAllAPI 公开价目暂时没有 `gemini-nano-banana-3`；Nor Canvas、GPT Image 2.6 站公开页面也没看到明确写出。第三方站上架有时间差，以登录后的模型列表为准。

**Q3：镜像站、代充、API 中转是官方的吗？**
都不是。它们是第三方服务，不代表 Google，也没有 Google 官方授权。涉及账号安全和付款，请自己评估，重要账号不要冒险，下单前看清售后说明。

**Q4：生成的图能商用吗？**
用什么渠道、什么订阅，条款不同。商用前请查看 Google 对应产品的使用条款，以及你所用第三方站的说明。另外，Nano Banana 3 生成的图带 SynthID 水印和 C2PA 凭证，这是官方设计，不要指望去掉。

**Q5：新手怎么选？**
想最快上手：先用网页直接用的两个站，或者镜像站。想接自己的程序：用 TryAllAPI，先拿 2.1 或 Pro 跑通流程，等 3 上架再切换。想要自己的 Pro / Ultra 订阅：看代充页。

## 最后

Nano Banana 3 刚发布一天，各家第三方站点的上架节奏不一样，名字和入口也可能还会变。我的建议是：

1. **先登录看列表**，别听"已支持"的说法就下单；
2. **API 用户**先用 [TryAllAPI](https://tryallapi.com/register?aff=5A6A) 上已有的 Nano Banana 系列把流程跑通；
3. **想直接动手**就打开 [Nor Canvas](https://norcanvas.com/) 或 [GPT Image 2.6 站](https://gptimage2.asia/)；
4. **想用 Gemini 官方界面**，看 [镜像站](https://gemini-ultra.top/list/#/home) 或 [代充页](https://chongzhi.chatgpt-plus.top/gemini/)。

有新渠道上架 Nano Banana 3，我会再补一版。
