'use strict';
const models = require('./data/models.js');
const characters = require('./data/characters.js');
const skills = require('./data/skills.js');

exports.main = async (event, context) => {
	const { action } = event;

	switch (action) {
		case 'getModels':
			return { code: 0, data: models };
		case 'getAssets': // 包含角色和技能，供广场页使用
			return { 
				code: 0, 
				data: {
					characters: characters,
					skills: skills
				}
			};
		case 'getAllConfig': // 一次性拉取所有初始配置
			return {
				code: 0,
				data: { models, characters, skills }
			};
		default:
			return { code: 400, msg: '未知的请求指令' };
	}
};