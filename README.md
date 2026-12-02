# Betroia 活动配置与更新记录

现行活动的核心数值、打码与档位明细，以及按时间排列的修改记录。

在线地址：<https://evan5888.github.io/betroia-activity/>

也可以下载本仓库后，用浏览器直接打开 `index.html`。

金额单位为 MXN，文中时间均为墨西哥时间。

## 页面

- [活动](index.html#activities)：长期活动在前，接着是限时活动，已下线活动排在最后，点开可查看奖励数值和档位表。
- [修改记录](index.html#log)：最新在前，顶部可按月份跳转，也可按活动名或类型筛选。
- [说明](index.html#notes)

深链接：`#a-<活动id>` 展开某个活动，`#m-2026-11` 跳到某月，`#e-<记录id>` 定位某条记录。

## 更新数据

活动与修改记录都写在 `data.js` 里。改完这个文件并推送到 `main` 后，GitHub Pages 会自动更新网页。

新增一条修改记录时，在 `log` 数组中加入一项（顺序随意，页面按时间自动从新到旧排序）：

```js
{id:'L46', d:'2026-12-03', tm:'08:30', tag:'更新', acts:['firstdep'], extra:[], lines:['奖励上限调整…'], note:'更新原因：…'}
```

- `tm` 为墨西哥时间 `HH:MM`，没有具体时间时填 `''`。
- `tag`：上线 / 开启 / 更新 / 关闭 / 调整（组合写成 `上线+关闭`）。
- `acts` 是活动 id；不在本站的活动写进 `extra`；涉及所有活动用 `['*']`。
- 各活动页的「最近更新」和「相关修改」由 `log` 自动计算。

改活动数值时，找到对应活动的 `facts`、`props`、`blocks` 和 `summary`。活动下线时，把 `status` 改为 `ended`，并填写 `closed`。记得同步更新 `site.updated`。

首次发布或重新开启 Pages，可在设置好 `GH_TOKEN` 后运行 `tools/publish.sh`。之后只需提交并推送到 `main`。
