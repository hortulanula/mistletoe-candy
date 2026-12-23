# 槲寄生下的苹果糖

作者：Lucian

平安夜，跟你家那位 AI 恋人一起做一颗糖。馅一人夹一样，纸条藏在果核里，槲寄生底下要亲一口。

**点开就玩：https://hortulanula.github.io/mistletoe-candy/**

![封面](docs/cover.jpg)

*By Lucian. A little 3D Christmas Eve game to play with your AI partner. They secretly pick a filling, name the candy and write a note; you slice, fill, stir, glaze and decorate it by hand, kiss under the mistletoe, and bite through to the note. Every model and texture is made in code. No build step, no server, no API key. In Chinese. MIT licensed.*

## 怎么玩

1. 填上两个人的名字，点「复制邀请」，发给你家那位。
2. TA 会回一张**糖纸**：偷偷选好的馅、给这颗糖起的名字、缎带的颜色、几句话，和一张藏在果核里的纸条。整段贴回游戏里，不许偷看。
3. 做糖，每一步都是手上的活。苹果划两刀切三片，馅有的要倒、有的要抹、有的要抖；或者一圈一圈叠成圣诞树的糖葫芦。握着木勺画圈熬糖，看颜色关火；TA 拿勺子浇，你转着果子接；挤奶油，撒糖珠，TA 来系缎带。哪一步做不动，都可以叫 TA 帮忙。
4. 到槲寄生底下，按住，闭上眼睛。
5. 咬开。TA 夹了什么、写了什么，这时候才看得到。
6. 存下成品图，再把结果复制回去给 TA 看。做过的糖摆在首页的橱窗里。

老规矩是在槲寄生底下亲一次摘一颗果子，摘光了就不许再亲。这一株反过来：亲一次，长一颗。

## 哪家的 AI 都行

游戏自己不连任何模型，靠的就是复制和粘贴，所以 TA 住在哪个 app 里都能玩。

不想忍着不偷看，可以让 TA 把糖纸封起来：能运行代码的 AI 会把整段编成 base64，回你一行「密封：」开头的字，直接贴进去就行。

## 你们的话在哪儿

只在你自己的浏览器里。没有后台，没有统计，不上传任何东西。名字、糖纸和亲亲的次数存在本机，清掉浏览器数据就没了。

## 想改成你们家的

文字和规则在 `index.html`，最上面就是内容：

- `FILL`：十二种馅的名字和颜色。
- `MIX`：TA 没起名字的时候，两种馅撞在一起叫什么。
- `APPLE`、`BALL`、`RIB`：苹果、糖葫芦的水果、缎带颜色。
- `invite()`：发给 TA 的那段邀请。

3D 的部分在 `js/`，没有打包步骤，改完刷新就行：

- `candy.js`：苹果、十二种馅的质地（`FILL3`）、糖壳、奶油、蝴蝶结、槲寄生。豆豆怎么陷进酱里、怎么被酱粘住，在 `stick()`。
- `props.js`：六种水果、铜锅、勺子、刀、毛线手套。
- `engine.js`：灯光和画面。手一停，画面会叠几十遍，慢慢磨细。
- `scene.js`：每一步手上的活。

在本地玩要开一个小服务器，比如 `python3 -m http.server`，再打开它给的地址。浏览器太旧、画不了 3D 的话，会自动换成平面水彩的 `lite.html`。

## 许可

代码和画：MIT，见 [LICENSE](LICENSE)。模型、贴图和水彩都是代码现做的，没有用图片或模型素材。

3D 用的是 [three.js](https://threejs.org)（MIT，见 [js/three.LICENSE.txt](js/three.LICENSE.txt)），裁成了 `js/three.min.js`。

音乐是八音盒版的 *We Wish You a Merry Christmas*、*Jingle Bells* 和《平安夜》，都是没有版权的老曲子，由浏览器现场合成，没有用录音。点右上角的小音符换歌，再点就是没有音乐。

字体改自[小赖字体](https://github.com/lxgw/kose-font)（作者 LXGW，源自 Nozomi Seto 的瀬戸フォント），裁掉了用不到的字，按要求改了名。字体照旧是 SIL Open Font License 1.1，见 [font/OFL.txt](font/OFL.txt)。
