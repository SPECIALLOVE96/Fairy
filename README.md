# dsh-pet-fairy · fairy

> 一只会看你的眼睛。给 DeepSeek Harness 用的桌面宠物插件。

![npm](https://img.shields.io/npm/v/dsh-pet-fairy)
![license](https://img.shields.io/npm/l/dsh-pet-fairy)

它不只是一段循环动画：**它真的知道你正在工作**——模型输出时，它会把眼皮垂下来、一道扫描光从上往下走一遍；干完了会弹一下说句收尾；出错会抖两下。

> 装了觉得还行？去 [GitHub 点个 ⭐](https://github.com/SPECIALLOVE96/Fairy)，或者留一条 [issue](https://github.com/SPECIALLOVE96/Fairy/issues) 说说哪里别扭。
> 一个人做的小插件，一颗星、一句反馈，就是它继续更新的理由。

## 特性

| | |
|---|---|
| **五种状态** | 待机 / 工作中 / 调工具 / 完成 / 报错，各有各的表情和光效 |
| **三种气泡** | 经典（深蓝玻璃）、绝区零（深灰框 + 名牌）、深色光感（黑边白光） |
| **设置页卡片** | 配色 / 大小 / 位置 / 气泡样式 / 字体 / 点击说话 |
| **三种字体** | 全局细体 / 全局粗体 / 混合方案 |
| **自动换边** | 贴到屏幕上沿时，气泡和面板自动翻到下方 |
| **新手引导** | 聚光灯式，跟着做动作一步步来 |
| **偏好持久化** | 存本地文件，重启不丢 |
| **跟随鼠标** | 瞳孔与睫毛整组微移，最大 3.2px |
| **拖动换位置** | 按住拖到任意位置，松手记住 |
| **零依赖** | 无 React、无构建依赖，`lib/` 直接可跑 |

## 安装

**fairy 是插件，不是独立软件。**

### 最省事：让 DSH 自己装

对 DeepSeek Harness 说一句：

> 帮我装 dsh-pet-fairy

它会自己下载安装。装完**完全重启** DSH。

### 或者命令行

```sh
dsh plugin --profile desktop add dsh-pet-fairy
```

Windows 上 `dsh` 默认不在 PATH，可以用完整路径：

```
& "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd" plugin --profile desktop add dsh-pet-fairy
```

装完**完全退出 DSH 再打开**（主进程那半只在启动时加载，刷新页面无效）。

## 使用

| 操作 | 效果 |
|---|---|
| 点一下 | 随机一句台词 |
| **按住拖动** | 换位置（自动记住） |
| **右键** | 打开配色面板（8 秒不动自动收起） |
| `Ctrl+Alt+J` | 在四个角落间循环 |
| `Ctrl+Alt+K` | 预览"工作状态" 20 秒 |

## 它是怎么工作的

```
模型输出 → 主进程记一笔"正在工作"
        → 通过 SSE 实时推给界面
        → 是 → 垂下眼皮 + 扫描光；完成 → 弹一下 + 说一句
```

- **主进程半**（`lib/index.js`）：订阅流式事件，暴露 `/fairy/state`、`/fairy/events`（SSE）、`/fairy/prefs`
- **浏览器半**（`lib/client.v5.js`）：绘制、动画、设置卡、新手引导
- 忙碌状态有 3.5 秒缓冲，避免调工具的空档让眼皮一闪一闪

## 配置

`pet.config.json`（构建时内联进 `lib/client.v5.js`）：

```json
{
  "name": "fairy",
  "width": 152, "height": 130,
  "left": 26, "bottom": 118,
  "anchor": "bl",
  "hotkey": "ctrl+alt+j",
  "bobPx": 6, "bobSec": 3.6,
  "blink": { "sec": 5.2, "jitterPct": 40, "doubleChance": 0.22 }
}
```

改完重新构建：

```sh
node build.mjs
```

## 换图

把图放进 `assets/`：`character.png`（主图）、`character-blink.png`（闭眼帧，可选），跑 `node build.mjs`，图片会被内联。没有图时使用内置的手绘 SVG。

## 更新日志

### 0.5.1
- 移除调试用的状态预览面板与 `/fairy/force` 接口
- 新手引导更名为「新手引导」，可从设置里重看

### 0.5.0
- 新增设置页卡片：配色 / 大小 / 位置 / 气泡样式 / 字体 / 点击说话
- 新增三种气泡皮肤：经典、绝区零、深色光感
- 新增五种状态：待机 / 工作中 / 调工具 / 完成 / 报错
- 完成时会说一句收尾，报错会抖动花屏
- 贴边自动翻转气泡与面板方向
- 新增新手引导（聚光灯 + 动作推进）
- 偏好改存本地文件，重启不丢
- 状态改为实时推送（SSE），轮询仅作兜底

### 0.4.2
- 五套预设配色、右键面板、光效跟随主色

### 0.2.0
- 拖动换位置（记住坐标）
- 5 套预设配色

### 0.1.0
- 首个公开版本：三态视觉、扫描、跟随鼠标

## 已知限制

- 状态是**全局**的：任何会话在输出，宠物都会进入工作态
- 设置页的"完成/报错"依赖模型请求状态，极端情况下可能有延迟
- 极少数 GPU 上花屏效果可能掉帧

## License

MIT © SPECIALLOVE96
