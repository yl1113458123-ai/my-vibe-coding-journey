# AI数字分身安全部署指南

## 问题：API密钥安全风险

**⚠️ 重要安全警告**：
当前你的 `index.html` 文件中第506行硬编码了API密钥：
```javascript
const API_KEY = 'YOUR_DEEPSEEK_API_KEY_HERE';
```

这种方式会将你的API密钥暴露给所有访问者，可能导致：
- **未经授权的API使用**：他人可以使用你的API密钥
- **高额费用风险**：他人可以消耗你的API额度
- **密钥泄露**：一旦泄露，需要重新生成新的API密钥

## 解决方案：使用Vercel Serverless Function代理

我已经为你实现了安全的代理方案：

### 1. 已创建的文件

```
/api/chat.js                # Vercel Serverless Function代理
/package.json               # Node.js项目配置
/index.html                 # 已修改为使用代理模式
```

### 2. 工作原理

```
前端 (浏览器) → 代理 (/api/chat) → DeepSeek API
      ↓               ↓               ↓
   用户输入    →   转发请求    →   返回响应
```

- **前端**：发送聊天消息到 `/api/chat`
- **代理**：接收请求，添加API密钥，转发到DeepSeek
- **DeepSeek**：处理请求，返回AI响应
- **代理**：接收响应，返回给前端
- **前端**：显示AI回复

### 3. 部署步骤

#### 步骤1：获取DeepSeek API密钥
1. 访问 [DeepSeek平台](https://platform.deepseek.com/)
2. 注册/登录账号
3. 在API Keys页面创建新的API密钥
4. 复制生成的API密钥

#### 步骤2：在Vercel设置环境变量
1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 选择你的项目 `my-vibe-coding-journey`
3. 进入 **Settings** → **Environment Variables**
4. 添加新环境变量：
   - **Name**: `DEEPSEEK_API_KEY`
   - **Value**: 粘贴你的DeepSeek API密钥
   - **Environment**: 选择 `Production`（生产环境）
5. 点击 **Save**

#### 步骤3：重新部署项目
1. 在Vercel项目页面，点击 **Deployments**
2. 找到最新的部署，点击 **•••** (三个点)
3. 选择 **Redeploy**
4. 或者推送代码到GitHub触发自动部署：
   ```bash
   git add .
   git commit -m "添加安全代理功能"
   git push origin master
   ```

### 4. 本地测试

#### 方法1：使用Vercel CLI（推荐）
```bash
# 安装Vercel CLI
npm install -g vercel

# 登录Vercel
vercel login

# 链接项目
vercel link

# 设置本地环境变量
vercel env pull .env.local

# 运行本地开发服务器
vercel dev
```

#### 方法2：手动设置环境变量
1. 在项目根目录创建 `.env.local` 文件：
   ```
   DEEPSEEK_API_KEY=你的API密钥
   ```
2. 安装依赖并运行：
   ```bash
   npm install
   npm run dev
   ```

### 5. 验证部署

#### 检查代理是否工作：
1. 打开浏览器开发者工具（F12）
2. 进入 **Network** 标签页
3. 在聊天机器人中输入消息并发送
4. 查看网络请求：
   - 应该看到请求发送到 `/api/chat`
   - 不应该看到 `Authorization: Bearer` 头包含你的API密钥
   - 响应状态应该是 `200 OK`

#### 测试不同环境：
- **本地开发**：`http://localhost:3000`
- **Vercel部署**：`https://my-vibe-coding-journey.vercel.app`
- **GitHub Pages**：`https://yl1113458123-ai.github.io/my-vibe-coding-journey/`

### 6. 故障排除

#### 问题1：代理返回500错误
**原因**：环境变量未设置或API密钥无效
**解决**：
1. 检查Vercel环境变量设置
2. 确认API密钥正确
3. 重新部署项目

#### 问题2：代理返回403错误
**原因**：请求来源不被允许
**解决**：
1. 检查 `/api/chat.js` 中的 `allowedOrigins` 数组
2. 添加你的域名到白名单

#### 问题3：聊天没有响应
**原因**：网络问题或API限制
**解决**：
1. 检查浏览器控制台错误
2. 确认DeepSeek账户有可用额度
3. 检查网络连接

### 7. 安全建议

1. **定期轮换API密钥**：每3-6个月更换一次
2. **监控API使用**：定期检查DeepSeek平台的使用量
3. **设置使用限额**：在DeepSeek平台设置月度限额
4. **日志监控**：检查Vercel Function日志异常请求

### 8. 代码更新

如果你需要修改代理逻辑：
1. 编辑 `/api/chat.js` 文件
2. 测试本地功能：`vercel dev`
3. 提交并推送更改：
   ```bash
   git add api/chat.js
   git commit -m "更新代理逻辑"
   git push origin master
   ```

## 总结

✅ **已实现的安全特性**：
- API密钥存储在服务器端环境变量
- 前端代码不包含敏感信息
- CORS保护，只允许指定来源
- 错误处理和友好提示
- 支持本地开发和线上部署

现在你的AI数字分身可以安全地在公网上使用了！