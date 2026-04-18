#!/usr/bin/env node
/**
 * 下载中国各省份 GeoJSON 数据
 * 数据来源：geoartefacts.com
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

// 省份列表（与 provinces.ts 对应）
const provinces = [
  // 直辖市
  { id: 'bj', name: 'beijing', cnName: '北京' },
  { id: 'tj', name: 'tianjin', cnName: '天津' },
  { id: 'sh', name: 'shanghai', cnName: '上海' },
  { id: 'cq', name: 'chongqing', cnName: '重庆' },
  // 省
  { id: 'he', name: 'hebei', cnName: '河北' },
  { id: 'sx', name: 'shanxi', cnName: '山西' },
  { id: 'ln', name: 'liaoning', cnName: '辽宁' },
  { id: 'jl', name: 'jilin', cnName: '吉林' },
  { id: 'hlj', name: 'heilongjiang', cnName: '黑龙江' },
  { id: 'js', name: 'jiangsu', cnName: '江苏' },
  { id: 'zj', name: 'zhejiang', cnName: '浙江' },
  { id: 'ah', name: 'anhui', cnName: '安徽' },
  { id: 'fj', name: 'fujian', cnName: '福建' },
  { id: 'jx', name: 'jiangxi', cnName: '江西' },
  { id: 'sd', name: 'shandong', cnName: '山东' },
  { id: 'ha', name: 'henan', cnName: '河南' },
  { id: 'hub', name: 'hubei', cnName: '湖北' },
  { id: 'hun', name: 'hunan', cnName: '湖南' },
  { id: 'gd', name: 'guangdong', cnName: '广东' },
  { id: 'gx', name: 'guangxi', cnName: '广西' },
  { id: 'hi', name: 'hainan', cnName: '海南' },
  { id: 'sc', name: 'sichuan', cnName: '四川' },
  { id: 'gz', name: 'guizhou', cnName: '贵州' },
  { id: 'yn', name: 'yunnan', cnName: '云南' },
  { id: 'snx', name: 'shaanxi', cnName: '陕西' },
  { id: 'gs', name: 'gansu', cnName: '甘肃' },
  { id: 'qh', name: 'qinghai', cnName: '青海' },
  { id: 'tw', name: 'taiwan', cnName: '台湾' },
  // 自治区
  { id: 'nmg', name: 'neimenggu', cnName: '内蒙古' },
  { id: 'nx', name: 'ningxia', cnName: '宁夏' },
  { id: 'xj', name: 'xinjiang', cnName: '新疆' },
  { id: 'xz', name: 'xizang', cnName: '西藏' },
  // 特别行政区
  { id: 'hk', name: 'xianggang', cnName: '香港' },
  { id: 'mo', name: 'aomen', cnName: '澳门' },
];

const OUTPUT_DIR = path.join(__dirname, '../public/geo/provinces');

// 确保输出目录存在
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// 下载单个省份 GeoJSON
function downloadProvince(province) {
  return new Promise((resolve, reject) => {
    // 使用 geoartefacts.com 的 API
    const url = `https://geoartefacts.com/geoserver/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=province&outputFormat=application/json&CQL_FILTER=name='${province.name}'`;
    
    console.log(`📥 下载 ${province.cnName} (${province.name})...`);
    
    const req = https.get(url, {
      timeout: 30000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        // 跟随重定向
        const newUrl = res.headers.location;
        console.log(`   跟随重定向到: ${newUrl}`);
        https.get(newUrl, { timeout: 30000 }, (newRes) => {
          handleResponse(newRes, province, resolve, reject);
        }).on('error', reject);
        return;
      }
      handleResponse(res, province, resolve, reject);
    });
    
    req.on('error', (err) => {
      console.error(`   ❌ ${province.cnName} 下载失败:`, err.message);
      reject(err);
    });
    
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('请求超时'));
    });
  });
}

function handleResponse(res, province, resolve, reject) {
  let data = '';
  
  if (res.statusCode !== 200) {
    console.error(`   ❌ ${province.cnName} HTTP ${res.statusCode}`);
    reject(new Error(`HTTP ${res.statusCode}`));
    return;
  }
  
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const geojson = JSON.parse(data);
      
      if (!geojson.features || geojson.features.length === 0) {
        console.warn(`   ⚠️ ${province.cnName} 没有数据`);
        resolve({ success: false, province, reason: 'no_data' });
        return;
      }
      
      // 保存为文件
      const outputPath = path.join(OUTPUT_DIR, `${province.id}.json`);
      fs.writeFileSync(outputPath, JSON.stringify(geojson, null, 2));
      
      console.log(`   ✅ ${province.cnName} 保存成功 (${geojson.features.length} 个要素)`);
      resolve({ success: true, province, features: geojson.features.length });
    } catch (err) {
      console.error(`   ❌ ${province.cnName} 解析失败:`, err.message);
      reject(err);
    }
  });
}

// 主函数
async function main() {
  console.log('🗺️  开始下载中国省份 GeoJSON 数据...\n');
  console.log(`📁 输出目录: ${OUTPUT_DIR}\n`);
  
  const results = {
    success: [],
    failed: [],
    noData: []
  };
  
  // 顺序下载，避免并发过高
  for (const province of provinces) {
    try {
      const result = await downloadProvince(province);
      if (result.success) {
        results.success.push(result);
      } else if (result.reason === 'no_data') {
        results.noData.push(result);
      }
    } catch (err) {
      results.failed.push({ province, error: err.message });
    }
    
    // 延迟 500ms，避免请求过快
    await new Promise(r => setTimeout(r, 500));
  }
  
  // 打印统计
  console.log('\n📊 下载统计');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`✅ 成功: ${results.success.length} 个省份`);
  console.log(`❌ 失败: ${results.failed.length} 个省份`);
  console.log(`⚠️  无数据: ${results.noData.length} 个省份`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  
  if (results.failed.length > 0) {
    console.log('❌ 失败的省份:');
    results.failed.forEach(({ province, error }) => {
      console.log(`   - ${province.cnName} (${province.name}): ${error}`);
    });
    console.log('');
  }
  
  if (results.noData.length > 0) {
    console.log('⚠️  无数据的省份:');
    results.noData.forEach(({ province }) => {
      console.log(`   - ${province.cnName} (${province.name})`);
    });
    console.log('');
  }
  
  console.log('✨ 下载完成！');
}

// 运行主函数
main().catch(err => {
  console.error('💥 程序出错:', err);
  process.exit(1);
});
