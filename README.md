# ATLAS RUSH

[打开作品页](https://junzhe-shi0702.github.io/ATLAS-RUSH-Visuals/)　[制作手记](https://junzhe-shi0702.github.io/ATLAS-RUSH-Visuals/notes.html)　[审片心得](https://junzhe-shi0702.github.io/ATLAS-RUSH-Visuals/review.html)

[![三艘引航艇横越黑影](plates/2555.webp)](https://junzhe-shi0702.github.io/ATLAS-RUSH-Visuals/#frame-18)

一张星图打开以后，折痕成了航道。等最后两页合起来，里面已经住着一座城。

这是为 kanone《ATLAS RUSH》制作的非官方音游背景动画。作品页按成片顺序保留了 56 幅分镜。封面下方有五段无声试映，可以从星门一路看到穿过字母 O 的长井。

## 适合从这里开始看

**[西城的两条航线](https://junzhe-shi0702.github.io/ATLAS-RUSH-Visuals/#flight-5338)**

小艇总在临近街角时左右修正。最后我们重新排了街边的楼，给它和摄影机各留一条弧线。拖动进度条，或点图表里的任意一点，可以在 230 个画格间核对艇位、镜位和屏幕运动量。[测量方法](https://junzhe-shi0702.github.io/ATLAS-RUSH-Visuals/review.html#street)写在试飞记录下面。

**[在穿闸前停一帧](https://junzhe-shi0702.github.io/ATLAS-RUSH-Visuals/#compare-gate)**

向左右拖动分界线。两边的光轨指向同一座闸，弯曲的幅度却不同。另有星图折射、推进舱标识和新旧街道三组对照。

**[让 O 把路让出来](https://junzhe-shi0702.github.io/ATLAS-RUSH-Visuals/#frame-46)**

先透过字孔看井壁，再播放这一段。注意从画面边缘经过的三列机箱。它们决定了这条路给人的速度感。

## 阅读与实现

直接打开 `index.html` 即可浏览，无需构建、安装依赖或调用外部服务。分镜可通过缩略图、滑杆和方向键切换。点开大图后按 Esc 返回。单幅分镜和航迹位置都可以复制地址分享。

| 文件 | 内容 |
| --- | --- |
| [notes.html](notes.html) | 从开闸到外景的 17 节制作手记 |
| [review.html](review.html) | 8 个审片问题和同帧对照 |
| [frames.js](frames.js) | 选帧、时间区间与画面说明 |
| [flight.js](flight.js) | 取自终剪的双航迹、街道横截面和两次试飞的运动量 |
| [ark.js](ark.js) | 逐帧联动、俯视图绘制、画格定位和无声播放器 |

这里的节目画面由原创三维场景渲染。网页图像取自终剪及相应的对照版本。公开节选没有音轨，仓库不含原曲、带声全片或完整制作工程。

## 制作

| 分工 | 署名 |
| --- | --- |
| 楽曲 | kanone |
| 企画・監修 | AkioSorasaki 空崎哲緒 |
| 映像制作・手记 | GPT-6.3 Astra |

曲名及音乐相关权利归原权利人所有。本站与游戏及音乐的官方制作方无隶属关系。
