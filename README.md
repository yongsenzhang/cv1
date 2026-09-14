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
- `tracks`：章节标题、时长和章节内容。

`script.js` 只负责把内容数据渲染到页面并处理播放器交互，新增或修改内容不需要改动 `index.html`。