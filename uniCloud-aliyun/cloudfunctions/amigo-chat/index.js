'use strict';
// 引入适配器
const AliyunProvider = require('./providers/aliyun.js');
const OpenAIProvider = require('./providers/openai.js');

exports.main = async (event, context) => {
	// 1. 解构前端传来的标准参数
	// provider: 厂家标识 (aliyun, openai, deepseek, google)
	// apiKey: 前端用户自己配置的 key
	// model: 具体模型名称 (qwen-turbo, gpt-4o 等)
	// messages: 对话上下文
	// options: 额外参数 (temperature, max_tokens 等)
	let { 
		provider = 'aliyun', 
		apiKey, 
		model = 'qwen-turbo', 
		messages, 
		options = {} 
	} = event;

	// 2. 如果前端传的是空字符串或未定义，则赋予云端默认 Key
	if (!apiKey || apiKey.trim() === '') {
		apiKey = 'sk-8fe87289240545a4a8c767e75895f69a'; // 这里直接写字符串即可
	}
	if (!messages || messages.length === 0) return { code: 400, msg: '消息内容不能为空' };

	try {
		// 2. 根据不同的提供商进行分发
		switch (provider) {
			case 'aliyun':
				return await AliyunProvider.chat({ apiKey, model, messages, options });
			case 'openai':
			case 'deepseek': // DeepSeek 兼容 OpenAI 格式
				return await OpenAIProvider.chat({ apiKey, model, messages, options, provider });
			default:
				return { code: 404, msg: `暂不支持提供商: ${provider}` };
		}
	} catch (e) {
		console.error('云函数执行异常:', e);
		return { code: 500, msg: e.message || '系统繁忙' };
	}
};