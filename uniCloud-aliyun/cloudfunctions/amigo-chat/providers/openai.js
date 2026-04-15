// providers/openai.js 伪代码
async function chat({ apiKey, model, messages, options, provider }) {
    // 自动适配 BaseURL
    const baseURL = provider === 'deepseek' 
                    ? 'https://api.deepseek.com/chat/completions' 
                    : 'https://api.openai.com/v1/chat/completions';
    
    // 构造 OpenAI 标准格式 (role, content...)
    // 然后发起请求并返回结果...
}