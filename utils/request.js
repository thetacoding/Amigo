// utils/request.js
const BASE_URL = 'http://111.229.215.64:9082'; // 建议先用 IP 测试，排除域名解析问题

export const request = (options) => {
    return new Promise((resolve, reject) => {
        uni.request({
            url: BASE_URL + options.url,
            method: options.method || 'GET',
            data: options.data || {},
            header: options.header || {},
            success: (res) => {
				console.log("📡 [Request] 收到响应:", JSON.stringify(res));
                if (res.data.code === 0) {
                    resolve(res.data.data); // 直接返回核心数据
                } else {
                    uni.showToast({ title: res.data.msg || '请求失败', icon: 'none' });
                    reject(res.data);
                }
            },
            fail: (err) => {
                uni.showToast({ title: '网络连接异常', icon: 'none' });
                reject(err);
            }
        });
    });
};