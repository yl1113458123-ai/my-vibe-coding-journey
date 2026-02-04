// Vercel Serverless Function - DeepSeek API代理
// 此函数作为前端和DeepSeek API之间的安全代理
// API密钥存储在Vercel环境变量中，不会暴露给客户端

export default async function handler(req, res) {
  // 只允许POST请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: '只支持POST请求' });
  }

  // 检查请求来源（可选增强安全性）
  const origin = req.headers.origin || req.headers.referer;
  const allowedOrigins = [
    'https://my-vibe-coding-journey.vercel.app',
    'https://yl1113458123-ai.github.io',
    'http://localhost:3000',
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://127.0.0.1:3000'
  ];

  // 如果设置了允许的来源，检查来源
  if (origin && allowedOrigins.length > 0) {
    const isAllowed = allowedOrigins.some(allowedOrigin =>
      origin.startsWith(allowedOrigin)
    );
    if (!isAllowed) {
      console.warn(`请求被拒绝: 来源 ${origin} 不在白名单中`);
      return res.status(403).json({ error: '来源不被允许' });
    }
  }

  try {
    // 从请求中获取消息数据
    const { messages, max_tokens = 500, temperature = 0.7 } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: '缺少 messages 参数' });
    }

    // 从环境变量获取API密钥
    const API_KEY = process.env.DEEPSEEK_API_KEY;

    if (!API_KEY) {
      console.error('DEEPSEEK_API_KEY 环境变量未设置');
      return res.status(500).json({
        error: '服务器配置错误',
        message: 'API密钥未配置，请联系网站管理员'
      });
    }

    // DeepSeek API端点
    const API_URL = 'https://api.deepseek.com/v1/chat/completions';

    // 准备请求数据
    const requestData = {
      model: 'deepseek-chat',
      messages: messages,
      max_tokens: max_tokens,
      temperature: temperature,
      stream: false
    };

    // 调用DeepSeek API
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
        'User-Agent': 'Vercel-Serverless-Function/1.0'
      },
      body: JSON.stringify(requestData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('DeepSeek API错误:', response.status, errorText);
      return res.status(response.status).json({
        error: 'API请求失败',
        status: response.status,
        message: errorText
      });
    }

    const data = await response.json();

    // 返回响应给客户端
    return res.status(200).json({
      success: true,
      response: data
    });

  } catch (error) {
    console.error('代理服务器错误:', error);
    return res.status(500).json({
      error: '服务器内部错误',
      message: error.message
    });
  }
}

// 配置CORS头
export const config = {
  runtime: 'edge', // 使用Vercel Edge Runtime以获得更好性能
  regions: ['sin1'], // 新加坡区域，适合亚洲用户
};