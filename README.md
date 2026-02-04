# 我的 Vibe Coding 之旅

一个全屏PPT式个人展示网页，讲述作者从零基础小白到完成作品的故事。

## 🚀 项目特点

- **全屏PPT式幻灯片**：6个全屏章节，平滑滚动切换
- **AI数字分身**：右下角聊天机器人，使用DeepSeek API
- **响应式设计**：适配桌面和移动设备
- **苹果风设计**：极简、高级、视觉冲击力强

## 📁 项目结构

```
第八课展示页/
├── index.html          # 主展示页面
├── project.html        # 产品体验页面（占位）
├── README.md           # 项目说明文档
├── DEPLOYMENT_GUIDE.md # 安全部署指南
├── package.json        # Node.js项目配置
├── api/
│   └── chat.js         # Vercel Serverless Function代理
└── assets/             # 图片资源
    ├── profile.jpg          # 个人形象照
    ├── struggle.jpg         # 困境图片
    ├── collaboration.jpg    # 协作图片
    ├── product-mockup.png   # 产品截图
    └── success.jpg          # 成功图片
```

## 🎨 页面内容

### 幻灯片章节

1. **封面 - 破局者**：个人介绍和旅程起点
2. **起点 - 困境与渴望**：转型背景和初期困难
3. **觉醒 - Vibe Coding 的力量**：思维转变和学习方法
4. **成果 - 办公室3分钟充电站**：第一个产品展示
5. **成就 - 创造的快乐**：从0到1的成就感
6. **未来 - 与我的AI分身对话**：互动交流和联系方式

### AI数字分身功能

    - 右下角固定聊天机器人图标
    - 使用DeepSeek API进行对话
    - 预设Chris雷的人物设定和背景
    - 回答关于作者经历、学习路径、产品的问题

## 🔧 技术栈

- HTML5
- CSS3 (Tailwind CSS via CDN)
- 原生JavaScript
- DeepSeek API (通过安全代理)
- Vercel Serverless Functions (API代理和安全存储)
- Node.js (运行时环境)

## 🚀 快速开始

1. 克隆项目到本地
2. 在浏览器中打开 `index.html`
3. 如需使用AI聊天功能，请参考 [安全部署指南](DEPLOYMENT_GUIDE.md) 配置安全的API代理

## 🔒 安全部署 (推荐)

为了保护你的API密钥不被泄露，项目已配置了安全的代理方案：

### 核心安全特性
- ✅ **API密钥零暴露**：密钥存储在服务器端环境变量
- ✅ **Vercel Serverless Function代理**：保护敏感信息
- ✅ **CORS保护**：只允许指定来源访问
- ✅ **错误处理**：友好的用户提示和安全日志

### 部署步骤
1. 在Vercel设置环境变量 `DEEPSEEK_API_KEY`
2. 重新部署项目
3. 验证代理功能

详细步骤请查看 [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

## 🌐 在线部署

此项目已部署到 Vercel：https://my-vibe-coding-journey.vercel.app

## 📝 作者

**Chris雷** - 33岁宝爸，前7年武术运动员，前10年烧烤店老板，现在是热情的AI编程学习者。

## 📄 许可证

此项目仅供个人展示使用。