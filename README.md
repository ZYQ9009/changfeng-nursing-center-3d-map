# 长风社区卫生服务中心 · 护理中心 3D 微缩地图

直接双击 `index.html` 即可打开。页面不依赖网络字体、图片或在线 CDN，Three.js 已放在本地 `vendor/` 目录中。

## 功能

- 参考效果图搭建七个护理分区：换药区、注射区、护理专科治疗室、糖尿病护理门诊、氧疗区、雾化区、输液区。
- 地图模式支持鼠标左键旋转、滚轮缩放、右键或 `Shift + 左键` 平移；触屏支持单指旋转、双指缩放与平移。
- 点击地图标签、底部区域名称或模型中的分区，可突出、抬升并放大该区域，同时从左侧或底部展示区域简介。
- 第一人称漫游支持 `W A S D` / 方向键移动、`Shift` 加速、拖动画面环顾；手机端提供虚拟摇杆与触摸环顾。
- 桌面、平板与手机自适应；竖屏手机会自动改用纵向构图，保证地图、导航和简介完整落在屏幕内。

## 查看方式

1. 直接打开 `index.html`。
2. 如需在苹果手机上访问，将整个 `outputs` 目录部署到任意 HTTPS 静态站点即可。

## 可选网址参数

- `?zone=diabetes`：打开时直接选中指定分区，可用值为 `change`、`injection`、`specialist`、`diabetes`、`oxygen`、`nebulize`、`infusion`。
- `?mode=walk`：打开后直接进入第一人称漫游。
- `?zone=infusion&mode=walk`：从指定区域入口开始漫游。

## 文件说明

- `index.html`：页面结构和界面文案。
- `styles.css`：视觉风格与响应式布局。
- `app.js`：Three.js 场景、分区模型、镜头控制、交互和第一人称漫游。
- `vendor/three.min.js`：本地 Three.js r160 运行库。

Three.js 采用 MIT License，版权归 Three.js 作者所有。
