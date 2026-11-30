# ZHANG Yongsen’s cv

这是张咏森的简历

# 工作经历

## 本地预览

需要先安装 Node.js，然后在项目目录执行：

```bash
npm start
```

浏览器访问 `http://localhost:3000`。

## 内容更新

所有简历内容集中在 `content.js` 的 `resumeContent` 对象中：

- `profile`：姓名、职位、联系方式和页脚信息。
- `tracks`：章节标题、时长和章节内容。当前简历包含 01–07 共七个章节。

`render.js` 为 01–06 生成原创矢量分镜；`script.js` 负责章节切换、音乐播放、滚动逐帧和作品集阅览器。修改已有章节内容通常只需编辑 `content.js`，新增章节类型时还需在 `render.js` 中添加对应布局。