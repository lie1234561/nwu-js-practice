# nwu-js-practice

西北大学官网 JavaScript 实践：图片轮播 + XHR 新闻列表。

## 目录结构

```
├── index.html        # HTML 页面（引入并调用外部 JS）
├── css/style.css     # 样式表
├── js/banner.js      # 图片轮播（自动播放 / 悬停暂停 / 指示点切换）
├── js/news.js        # 新闻列表（XHR 查询，含 JSON 结构描述注释）
├── js/news.json      # 新闻列表 JSON 数据
└── images/           # 轮播图素材
```

## 本地运行

直接双击 `index.html` 即可演示；如需让 XHR 正常读取 `news.json`，可在本目录启动本地服务器：

```powershell
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```
