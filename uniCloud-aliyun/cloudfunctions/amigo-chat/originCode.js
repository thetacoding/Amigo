// 'use strict';
// const https = require('https');

// exports.main = async (event, context) => {
// 	// 1. 获取前端传来的文字，并做简单的判空处理
// 	const API_KEY = 'sk-8fe87289240545a4a8c767e75895f69a'.trim(); 
// 	const { messages } = event; // 接收前端传来的数组

// 	// 2. 严格构建请求体
// 	const postData = JSON.stringify({
// 		model: 'qwen-turbo',
// 		input: {
// 			messages: [
// 				{ role: 'system', content: '你是一个贴心的 AI 助手，你的名字叫 AmiGo。' },
// 				...messages
// 			]
// 		},
// 		parameters: {
// 			incremental_output: false, // 增量输出
// 			result_format: 'message'
// 		}
// 	});

// 	return new Promise((resolve, reject) => {
// 		const options = {
// 			hostname: 'dashscope.aliyuncs.com',
// 			path: '/api/v1/services/aigc/text-generation/generation',
// 			method: 'POST',
// 			headers: {
// 				'Authorization': 'Bearer ' + API_KEY,
// 				'Content-Type': 'application/json',
// 				'Accept': 'application/json', // 声明接受流
// 				// 'X-DashScope-SSE': 'enable'    // 开启阿里流式开关
// 			}
// 		};

// 		const req = https.request(options, (res) => {
// 			let fullBody = '';
// 			res.setEncoding('utf8');
// 			res.on('data', (chunk) => {
// 				fullBody += chunk
// 			});
// 			res.on('end', () => {
// 				try {
// 					const responseData = JSON.parse(fullBody);
// 					console.log('阿里返回的完整结果:', JSON.stringify(responseData));

// 					// 2. 从阿里的复杂结构中提取出那句“人话”
// 					// 结构通常是：output.choices[0].message.content
// 					if (responseData.output && responseData.output.choices) {
// 						const aiReply = responseData.output.choices[0].message.content;
						
// 						// 3. 将结果返回给前端 (index.uvue)
// 						resolve({
// 							code: 0,
// 							reply: aiReply, 
// 							msg: 'success'
// 						});
// 					} else {
// 						resolve({ code: 500, msg: 'AI 响应格式异常', detail: responseData });
// 					}
// 				} catch (e) {
// 					reject(new Error("解析结果失败: " + e.message));
// 				}
// 			});
// 		});

// 		req.on('error', (e) => {
// 			reject(e);
// 		});

// 		req.write(postData);
// 		req.end();
// 	});
// };