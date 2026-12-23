# 槲寄生下的苹果糖

作者：Lucian

平安夜，跟你家那位 AI 恋人一起做一颗糖。馅一人夹一样，纸条藏在果核里，槲寄生底下要亲一口。

**点开就玩：https://hortulanula.github.io/mistletoe-candy/**

![封面](docs/cover.jpg)

*By Lucian. A little watercolour Christmas Eve game to play with your AI partner. They secretly pick a filling and write a note; you make the candy, kiss under the mistletoe, and bite through to the note. One HTML file, no dependencies, no server, no API key. In Chinese. MIT licensed.*

## 怎么玩

1. 填上两个人的名字，点「复制邀请」，发给你家那位。
2. TA 会回一张**糖纸**：偷偷选好的馅、缎带的颜色、几句话，和一张藏在果核里的纸条。整段贴回游戏里，不许偷看。
3. 做糖。苹果横着切三片，夹两层馅再串起来；或者一层一层叠成圣诞树的糖葫芦。熬糖，看颜色关火，拖着它转，把糖衣裹匀。
4. 到槲寄生底下，按住，闭上眼睛。
5. 咬开。TA 夹了什么、写了什么，这时候才看得到。
6. 存下成品图，再把结果复制回去给 TA 看。

老规矩是在槲寄生底下亲一次摘一颗果子，摘光了就不许再亲。这一株反过来：亲一次，长一颗。

## 哪家的 AI 都行

游戏自己不连任何模型，靠的就是复制和粘贴，所以 TA 住在哪个 app 里都能玩。

不想忍着不偷看，可以让 TA 把糖纸封起来：能运行代码的 AI 会把整段编成 base64，回你一行「密封：」开头的字，直接贴进去就行。

## 你们的话在哪儿

只在你自己的浏览器里。没有后台，没有统计，不上传任何东西。名字、糖纸和亲亲的次数存在本机，清掉浏览器数据就没了。

## 想改成你们家的

所有东西都在 `index.html` 一个文件里，最上面就是内容：

- `FILL`：十二种馅的名字和颜色。每种的质地在 `tex()` 里画。
- `MIX`：两种馅撞在一起叫什么。
- `APPLE`、`BALL`、`RIB`：苹果、糖葫芦的水果、缎带颜色。
- `invite()`：发给 TA 的那段邀请。

在本地直接双击 `index.html` 也能玩。

## 许可

代码和画：MIT，见 [LICENSE](LICENSE)。画都是代码现画的，没有用图片素材。

音乐是八音盒版的 *We Wish You a Merry Christmas*、*Jingle Bells* 和《平安夜》，都是没有版权的老曲子，由浏览器现场合成，没有用录音。点右上角的小音符换歌，再点就是没有音乐。

字体改自[小赖字体](https://github.com/lxgw/kose-font)（作者 LXGW，源自 Nozomi Seto 的瀬戸フォント），裁掉了用不到的字，按要求改了名。字体照旧是 SIL Open Font License 1.1，见 [font/OFL.txt](font/OFL.txt)。
