/**
 * 模拟后端接口请求
 * @param {Object} options - 请求配置
 * @param {number} [options.page=1] - 当前页码
 * @param {number} [options.limit=10] - 每页显示的数据量
 * @param {Function} [options.itemTemplate] - 列表项模板函数
 * @param {number} [options.totalCount=50] - 总数据量
 * @param {number} [options.delay=1000] - 模拟请求延迟时间(ms)
 * @returns {Promise<Object>} - 返回列表数据和总数
 */
function fetchData({ 
    page = 1, 
    limit = 10, 
    itemTemplate = createDefaultItem, 
    totalCount = 50, 
    delay = 1000 
} = {}) {
    // 参数验证
    if (typeof page !== 'number' || page < 1) {
        return Promise.reject(new Error('页码必须是大于等于1的数字'));
    }
    
    if (typeof limit !== 'number' || limit < 1) {
        return Promise.reject(new Error('每页数量必须是大于等于1的数字'));
    }
    
    if (typeof totalCount !== 'number' || totalCount < 0) {
        return Promise.reject(new Error('总数据量必须是大于等于0的数字'));
    }
    
    if (typeof itemTemplate !== 'function') {
        return Promise.reject(new Error('列表项模板必须是一个函数'));
    }
    
    // 计算当前页数据范围
    const start = (page - 1) * limit + 1;
    const end = Math.min(page * limit, totalCount);
    
    // 如果请求的页码超出范围且没有数据，返回空列表
    if (start > totalCount) {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({ list: [], totalCount: 0 });
            }, delay);
        });
    }
    
    // 生成模拟数据
    const list = [];
    for (let i = start; i <= end; i++) {
        list.push(itemTemplate(i));
    }
    
    // 模拟网络请求延迟
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ 
                list, 
                totalCount,
                page,
                limit,
                pageCount: Math.ceil(totalCount / Math.max(1, limit))
            });
        }, delay);
    });
}

/**
 * 创建默认列表项
 * @param {number} id - 项目ID
 * @returns {Object} - 列表项对象
 */
function createDefaultItem(id) {
    return { 
        id, 
        title: `项目 ${id}`, 
        add_time: new Date().toISOString()
    };
}

export default fetchData;