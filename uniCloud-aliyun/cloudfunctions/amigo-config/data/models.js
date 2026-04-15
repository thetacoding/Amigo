module.exports = [
	{
		provider: 'aliyun',
		providerName: '通义千问',
		models: [
			{ id: 'qwen-turbo', name: 'Qwen Turbo (快速)', desc: '平衡性最佳' },
			{ id: 'qwen-max', name: 'Qwen Max (最强)', desc: '复杂逻辑处理' }
		]
	},
	{
		provider: 'deepseek',
		providerName: 'DeepSeek',
		models: [
			{ id: 'deepseek-chat', name: 'DeepSeek-V3', desc: '性价比之王' },
			{ id: 'deepseek-reasoner', name: 'DeepSeek-R1 (推理)', desc: '擅长数学与编程' }
		]
	}
];