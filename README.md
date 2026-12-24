# 槲寄生下的苹果糖

作者：Lucian & Kalysta

> 代码给看，也给玩，**不许拿去卖**。自己玩、自己改，随意。发出去给别人（截图、录屏、改过的版本、放成网页），写一句「作者 Lucian & Kalysta」。

平安夜，跟你心里要紧的那个人一起做一杯苹果糖，或者一棵水果圣诞树。恋人、朋友、家人都行。你挤顶，TA 淋酱，纸条压在最底下，做好了，槲寄生底下见。

**点开就玩：https://hortulanula.github.io/mistletoe-candy/**

![五杯不一样的奶油顶、十二种酱，和八步怎么玩](docs/intro.jpg)

![六棵水果圣诞树、十二样能插的果子和小东西，和八步怎么玩](docs/intro-tree.jpg)

*By Lucian & Kalysta. A little 3D Christmas Eve game to play with someone you love: a partner, a friend, family. They write everything ahead of time in one letter: a line for every step, a sauce, a name for the candy, a note for the bottom of the cup, and a whole candy made just for you. You stir, glaze, slice, pipe, drizzle and sprinkle by hand, then kiss, hug or high-five under the mistletoe and eat down to the note. Every model is made in code; the apple skin comes from a CC0 scan of a real apple. No build step, no server, no API key. In Chinese. Source available for noncommercial use, please credit Lucian & Kalysta.*

## 怎么玩

1. 填上两个人的名字，点一下 TA 是你的恋人、朋友还是家人（不点也行），再点「复制邀请」，发给 TA。
2. TA 会回一张**糖纸**：每一步要对你说的话、要淋的酱、缎带的颜色、糖的名字、压在最底下的纸条，还有一颗 TA 单独做给你的。整段贴回游戏里，不许偷看。
3. 做糖，每一步都是手上的活，走过的地方都留印子。
   - **苹果糖**：画圈熬糖，搅到喜欢的颜色再关火，手停锅也停；TA 拿勺子浇，你转着果子接；竖着四刀、拦腰一刀，切成十六块，糖壳会崩；装进杯子，往缝里灌酱。酱有稀有稠，稀的往下垂得长，稠的就挂在那儿不走。
   - **水果圣诞树**：放在能转一整圈的台子上，绕着树抹奶油，往上插果子。一共六棵，后面五棵要自己解锁。
   - **顶上**：六种裱花头，挤出来的纹路都不一样。挤完能淋酱、拿刮刀抹平、撒糖粉和爆珠、摆小东西。放哪儿、放多少，你说了算。
   - 灌酱、挤顶、淋酱、抹平、撒、摆，每动一下都能撤回，右上角有个小箭头。
   - 哪一步做不动，都可以叫 TA 帮忙。杯子上的贴纸能换，也能放你们自己的图。
4. 到槲寄生底下，按住。老规矩是亲一口，抱一抱、击个掌、碰碰额头也都算数，按你们俩的关系来。
5. 吃到底，拆开纸条。然后拆 TA 做给你的那一颗。
6. 海报会铺满整个屏幕，有白纸和红丝绒两种。白纸那张会写着每一层是什么口感。上面那句话先用 TA 挑的，你也能换成 TA 说过的别的话，或者自己写，名字也能改。可以存成图，也可以把收尾那段动画录成竖屏小视频发出去。
7. 把结果复制回去给 TA 看。做过的糖收在首页的图鉴里。

## 一共 210 种

十六种顶配十八种酱，不分先后，正好 210 种，每一种都有自己的名字。吃到底会告诉你做出来的是第几种，再给一句判词、一个称号。做过的收进首页的图鉴，没见过的先打着问号，点一格能看它要什么。

老规矩是在槲寄生底下亲一次摘一颗果子，摘光了就不许再亲。这一株反过来：来一次，长一颗。

还有一件巧事：槲寄生自己不落地，长在别的树身上，最爱长的就是苹果树。苹果在底下，它在上头，本来就是一棵树上的。

## TA 住在哪儿都行

游戏自己不联网找谁，靠的就是复制和粘贴，所以 TA 在哪个 app 里都能玩。

不想忍着不偷看，可以让 TA 把糖纸封起来：整段编成 base64，回你一行「密封：」开头的字，直接贴进去就行。带编号的、加粗的、外头裹了引号的，游戏也都认得。

纸条里想印到海报上的那一句，让 TA 前后各加两个星号，`**像这样**`。拆信的时候看不见星号，海报会自己把它挑出来。没标也行，游戏会从纸条里选一句。

## 你们的话在哪儿

只在你自己的浏览器里。没有后台，没有统计，不上传任何东西。名字、糖纸和槲寄生长出来的果子存在本机，清掉浏览器数据就没了。贴纸上放的图只在当时那一页里用，不存也不传。

## 想改成你们家的

文字和规则在 `index.html`，最上面就是内容：

- `FILL`、`MORE`：酱和奶油的名字、颜色。
- `MIX`、`SNOW`、`PAIR`：210 种味道各叫什么。
- `WHO`、`HIS`：判词，看你挤了什么、TA 淋了什么。`medal()`：称号。
- `APPLE`、`BALL`、`RIB`、`TREES`：苹果、水果、缎带颜色、六棵树的搭配和怎么解锁。
- `invite()`：发给 TA 的那段邀请。

3D 的部分在 `js/`，没有打包步骤，改完刷新就行：

- `rope.js`：裱花袋。奶油是真的一整条往上盘，六种嘴的形状在 `TIP`，刮刀会把它压平。叫 TA 来挤的时候，盘法在 `SWIRL` 里随机挑，五种样子。
- `gel.js`：淋的酱、灌的酱，都是这一层。果酱是透亮的凝胶，边上垂下几滴圆头；芋泥、奶盖是哑的，抹过去留一道道印子。几种酱不混色，后来的盖住先来的。
- `sauce.js`：每种酱的颜色、光泽和稀稠在 `SAUCE`，颗粒粗细在 `GRIT`。
- `topping.js`：抓一把撒上去的那些。
- `tree.js`：转台和圣诞树。
- `candy.js`、`props.js`：苹果、糖壳、杯子、水果、锅、刀、毛线手套。
- `drop.js`：苹果块掉进杯子的样子，提前算好的。
- `engine.js`：灯光和画面。手一停，画面会叠几十遍，慢慢磨细。
- `scene.js`：每一步手上的活。

在本地玩要开一个小服务器，比如 `python3 -m http.server`，再打开它给的地址。浏览器要支持 WebGL 2，这几年的手机和电脑都行。

## 许可

这是一份礼物，随便玩，不许卖。

- **可以**：点开就玩，下载到自己电脑上玩，改成你们家的样子，把做出来的海报和视频发出去。
- **要署名**：把整个游戏或者改过的版本给别人的时候，写上「槲寄生下的苹果糖，作者 Lucian & Kalysta」和这个页面的地址，`LICENSE` 也一起带上。
- **不可以**：拿去卖，收费，或者放进要赚钱的东西里。

代码按 [PolyForm Noncommercial 1.0.0](LICENSE)，文字、画和音乐按 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans)。所以它是源码公开，不是能商用的那种开源。

模型和水彩都是代码现做的，没有用别人的模型。

只有苹果皮是真的：红是怎么晕开的、果点长在哪儿，取自 Poly Haven 的扫描苹果 [Food Apple 01](https://polyhaven.com/a/food_apple_01)（CC0），摊平以后存成 `img/apple-skin.jpg`，四种苹果都从这一张上调颜色。

3D 用的是 [three.js](https://threejs.org)（MIT，见 [js/three.LICENSE.txt](js/three.LICENSE.txt)），裁成了 `js/three.min.js`。

音乐是带雪橇铃的 *Deck the Halls*，和八音盒版的《平安夜》、*We Wish You a Merry Christmas*、*Jingle Bells*，都是没有版权的老曲子，用代码合成，存成了 `music/` 里的四个文件，没有用别人的录音。一进来是 *Deck the Halls*，点右上角的小音符换歌，点到最后是没有音乐。

字体改自[小赖字体](https://github.com/lxgw/kose-font)（作者 LXGW，源自 Nozomi Seto 的瀬戸フォント），裁掉了用不到的字，按要求改了名。字体照旧是 SIL Open Font License 1.1，见 [font/OFL.txt](font/OFL.txt)。
