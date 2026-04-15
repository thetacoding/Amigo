'use strict';

async function chat({ apiKey, model, messages, options }) {
	const endpoint = 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation';
	
	// 构造阿里特定的请求体
	const payload = {
		model: model || 'qwen-turbo',
		input: {
			messages: [
				{ role: 'system', content: options.systemPrompt || '你是一个贴心的 AI 助手' },
				...messages
			]
		},
		parameters: {
			result_format: 'message',
			incremental_output: false,
			temperature: options.temperature || 0.7,
			top_p: options.top_p || 0.8,
			max_tokens: options.max_tokens || 1500
		}
	};

	// 使用 uniCloud 内置的 httpclient，无需 Promise 包裹
	const res = await uniCloud.httpclient.request(endpoint, {
		method: 'POST',
		contentType: 'json',
		dataType: 'json',
		headers: {
			'Authorization': `Bearer ${apiKey}`
		},
		data: payload,
		timeout: 60000 // 大模型响应慢，设置1分钟超时
	});

	const result = res.data;

	if (result.output && result.output.choices) {
		return {
			code: 0,
			reply: result.output.choices[0].message.content,
			msg: 'success',
			usage: result.usage // 返回 token 消耗情况，方便以后展示
		};
	} else {
		throw new Error(result.message || '阿里接口返回异常');
	}
}

module.exports = { chat };