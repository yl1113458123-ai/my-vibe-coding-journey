// Vercel Serverless Function - DeepSeek API代理
// 此函数作为前端和DeepSeek API之间的安全代理
// API密钥存储在Vercel环境变量中，不会暴露给客户端

export default async function handler(req, res) {
  // 设置CORS头
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // 处理OPTIONS请求（预检请求）
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 只允许POST请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: '只支持POST请求' });
  }

  try {
    // 解析请求体 - 处理不同运行时的req.body
    let requestBody;
    if (typeof req.body === 'string') {
      requestBody = JSON.parse(req.body);
    } else if (req.body && typeof req.body === 'object') {
      requestBody = req.body;
    } else {
      // 尝试读取流数据
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(chunk);
      }
      const body = Buffer.concat(chunks).toString();
      requestBody = JSON.parse(body);
    }

    const { messages, max_tokens = 500, temperature = 0.7 } = requestBody;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({
        success: false,
        error: '缺少 messages 参数',
        message: '请求必须包含 messages 数组'
      });
    }

    // 从环境变量获取API密钥
    const API_KEY = process.env.DEEPSEEK_API_KEY;

    if (!API_KEY) {
      console.error('DEEPSEEK_API_KEY 环境变量未设置');
      return res.status(500).json({
        success: false,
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

      // 尝试解析错误响应为JSON
      let errorData;
      try {
        errorData = JSON.parse(errorText);
      } catch {
        errorData = { error: errorText };
      }

      return res.status(response.status).json({
        success: false,
        error: 'API请求失败',
        status: response.status,
        message: errorData.error || errorText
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

    // 确保返回有效的JSON响应
    return res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '未知错误'
    });
  }
}