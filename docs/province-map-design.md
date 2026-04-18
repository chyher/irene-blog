# 省份地图功能技术设计文档

## 1. 需求概述

### 1.1 功能目标
- 在现有全国地图基础上，为每个省份添加独立地图展示
- 交互流程：点击省份 → 弹出弹窗 → 弹窗上显示"我要去这里！"按钮
- 技术栈：HTML5 + CSS3 + Vanilla JS（与现有项目一致）

### 1.2 当前架构
- 使用 ECharts 渲染中国地图
- GeoJSON 数据源：`/public/geo/china.json`
- 省份数据：`/src/data/provinces.ts`
- 景点数据：`/src/data/attractions.ts`

---

## 2. 技术方案

### 2.1 省份地图数据来源

#### 方案对比

| 方案 | 优点 | 缺点 | 推荐度 |
|------|------|------|--------|
| **DataV GeoJSON** | 数据完整，定期更新，免费 | 需要网络请求 | ⭐⭐⭐⭐⭐ |
| **ECharts 官方地图** | 与 ECharts 兼容好 | 需要单独注册 | ⭐⭐⭐⭐ |
| **阿里云 DataV** | API 稳定，支持多级下钻 | 可能有调用限制 | ⭐⭐⭐⭐ |
| **本地 GeoJSON** | 离线可用，加载快 | 文件体积大(34个文件) | ⭐⭐⭐ |

#### 推荐方案：DataV GeoJSON 在线服务

```
数据源: https://geo.datav.aliyun.com/areas_v3/bound/{adcode}.json

中国行政区划代码 (adcode):
- 北京市: 110000
- 天津市: 120000
- 上海市: 310000
- 广东省: 440000
- 四川省: 510000
- ... (共34个省级行政区)
```

**数据映射表** (在 `provinces.ts` 中添加 adcode 字段):

```typescript
export interface Province {
  id: string;           // 简写如 "sc"
  name: string;         // 如 "四川"
  fullName: string;     // 如 "四川省"
  adcode: string;       // 行政区划代码如 "510000" ⭐新增
  center: [number, number];
  description: string;
  tags: string[];
  cityLevel: CityLevel;
}
```

### 2.2 弹窗组件设计方案

#### 组件结构

```
ProvinceMapModal (省份地图弹窗)
├── ModalHeader (标题栏)
│   ├── ProvinceName (省份名称)
│   ├── CloseButton (关闭按钮)
│   └── MiniMapToggle (迷你地图切换 - 可选)
├── ModalBody (内容区)
│   ├── ProvinceMap (省份地图 - ECharts)
│   ├── AttractionsList (景点列表)
│   └── QuickActions (快速操作区)
└── ModalFooter (底部栏)
    ├── BudgetEstimate (预算估算)
    ├── GoButton ("我要去这里！"按钮) ⭐核心
    └── ShareButton (分享按钮 - 可选)
```

#### 交互流程图

```
用户点击地图省份
       ↓
触发 onProvinceClick(provinceId)
       ↓
加载省份 GeoJSON (DataV API)
       ↓
显示 ProvinceMapModal 弹窗
       ↓
渲染省份地图 + 景点标记
       ↓
用户点击 "我要去这里！"
       ↓
触发 onGoToProvince(province)
       ↓
① 关闭弹窗
② 打开右侧详情面板
③ 显示预算计算
④ 高亮省份 (可选动画)
```

### 2.3 省份高亮和交互逻辑

#### 状态管理

```typescript
// 新增状态
const [provinceModalOpen, setProvinceModalOpen] = useState(false);
const [modalProvince, setModalProvince] = useState<Province | null>(null);
const [provinceGeoJSON, setProvinceGeoJSON] = useState<any>(null);
const [isLoadingMap, setIsLoadingMap] = useState(false);

// 预加载的省份边界缓存
const provinceGeoCache = useRef<Map<string, any>>(new Map());
```

#### 核心交互函数

```typescript
// 1. 点击省份打开弹窗
const handleProvinceClick = async (province: Province) => {
  setModalProvince(province);
  setProvinceModalOpen(true);
  setIsLoadingMap(true);
  
  try {
    // 检查缓存
    if (provinceGeoCache.current.has(province.adcode)) {
      setProvinceGeoJSON(provinceGeoCache.current.get(province.adcode));
    } else {
      // 从 DataV 加载
      const response = await fetch(
        `https://geo.datav.aliyun.com/areas_v3/bound/${province.adcode}.json`
      );
      const geoJSON = await response.json();
      
      // 缓存
      provinceGeoCache.current.set(province.adcode, geoJSON);
      setProvinceGeoJSON(geoJSON);
    }
  } catch (error) {
    console.error('加载省份地图失败:', error);
    // 降级：显示省份信息卡片
  } finally {
    setIsLoadingMap(false);
  }
};

// 2. 点击"我要去这里！"
const handleGoToProvince = () => {
  if (!modalProvince) return;
  
  // 关闭弹窗
  setProvinceModalOpen(false);
  
  // 设置选中的省份（会打开右侧详情面板）
  setSelectedProvince(modalProvince);
  
  // 可选：在全国地图上高亮该省份
  highlightProvinceOnMap(modalProvince);
};

// 3. 在地图上高亮省份
const highlightProvinceOnMap = (province: Province) => {
  if (!chartInstance.current) return;
  
  chartInstance.current.dispatchAction({
    type: 'highlight',
    seriesIndex: 0,
    name: province.name
  });
  
  // 3秒后取消高亮
  setTimeout(() => {
    chartInstance.current?.dispatchAction({
      type: 'downplay',
      seriesIndex: 0,
      name: province.name
    });
  }, 3000);
};
```

---

## 3. 代码结构规划

### 3.1 文件变更清单

#### 修改文件

| 文件路径 | 变更类型 | 说明 |
|---------|---------|------|
| `/src/data/provinces.ts` | 修改 | 添加 `adcode` 字段到 Province 接口和数据 |
| `/src/pages/Travel.tsx` | 修改 | 添加弹窗状态、交互函数，集成 ProvinceMapModal |
| `/src/pages/Travel.css` | 修改 | 添加弹窗样式、响应式布局 |

#### 新增文件

| 文件路径 | 说明 |
|---------|------|
| `/src/components/ProvinceMapModal.tsx` | 省份地图弹窗组件 |
| `/src/components/ProvinceMapModal.css` | 弹窗样式 |
| `/src/hooks/useProvinceGeoJSON.ts` | 加载省份 GeoJSON 的 Hook |
| `/src/utils/mapCache.ts` | 地图数据缓存工具 |

### 3.2 组件详细设计

#### ProvinceMapModal 组件

```typescript
// /src/components/ProvinceMapModal.tsx
import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { Province } from '../types/travel';
import { getAttractionsByProvince } from '../data/attractions';
import './ProvinceMapModal.css';

interface ProvinceMapModalProps {
  province: Province | null;
  geoJSON: any;
  isOpen: boolean;
  isLoading: boolean;
  onClose: () => void;
  onGo: () => void;
}

export default function ProvinceMapModal({
  province,
  geoJSON,
  isOpen,
  isLoading,
  onClose,
  onGo
}: ProvinceMapModalProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  // 初始化/更新图表
  useEffect(() => {
    if (!isOpen || !chartRef.current || !geoJSON || !province) return;

    // 注册地图
    echarts.registerMap(province.id, geoJSON);

    // 初始化图表
    chartInstance.current = echarts.init(chartRef.current);

    // 获取景点数据
    const attractions = getAttractionsByProvince(province.id);
    const attractionsWithCoords = attractions.filter(a => a.coordinates);

    const option = {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => {
          if (params.seriesType === 'scatter') {
            const data = params.data;
            return `<strong>${data.name}</strong><br/>⭐ ${data.rating}<br/>${data.price === 0 ? '免费' : '¥' + data.price}`;
          }
          return params.name;
        }
      },
      geo: {
        map: province.id,
        roam: true,
        zoom: 1.2,
        itemStyle: {
          areaColor: '#e2e8f0',
          borderColor: '#94a3b8',
          borderWidth: 1
        },
        emphasis: {
          itemStyle: {
            areaColor: '#0ea5e9'
          }
        }
      },
      series: [
        {
          type: 'scatter',
          coordinateSystem: 'geo',
          data: attractionsWithCoords.map(a => ({
            name: a.name,
            value: a.coordinates,
            rating: a.rating,
            price: a.ticketPrice
          })),
          symbolSize: 12,
          itemStyle: {
            color: '#f97316'
          }
        }
      ]
    };

    chartInstance.current.setOption(option);

    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
      chartInstance.current = null;
    };
  }, [isOpen, geoJSON, province]);

  if (!isOpen || !province) return null;

  return (
    <div className="province-modal-overlay" onClick={onClose}>
      <div className="province-modal" onClick={e => e.stopPropagation()}>
        <div className="province-modal-header">
          <div className="province-modal-title">
            <h2>{province.fullName}</h2>
            <p>{province.description}</p>
          </div>
          <button className="province-modal-close" onClick={onClose}>×</button>
        </div>

        <div className="province-modal-body">
          {isLoading ? (
            <div className="province-modal-loading">
              <div className="loading-spinner">🗺️</div>
              <p>加载省份地图中...</p>
            </div>
          ) : (
            <div ref={chartRef} className="province-map-chart" />
          )}
        </div>

        <div className="province-modal-footer">
          <div className="province-tags">
            {province.tags.map(tag => (
              <span key={tag} className="province-tag">{tag}</span>
            ))}
          </div>
          <button className="province-go-btn" onClick={onGo}>
            🚀 我要去这里！
          </button>
        </div>
      </div>
    </div>
  );
}
```

#### 弹窗样式 (ProvinceMapModal.css)

```css
/* /src/components/ProvinceMapModal.css */

/* 遮罩层 */
.province-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 弹窗容器 */
.province-modal {
  background: white;
  border-radius: 16px;
  width: 100%;
  max-width: 800px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { 
    opacity: 0;
    transform: translateY(30px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}

/* 头部 */
.province-modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 24px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
}

.province-modal-title h2 {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 4px 0;
}

.province-modal-title p {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

.province-modal-close {
  width: 36px;
  height: 36px;
  border: none;
  background: #f3f4f6;
  border-radius: 10px;
  font-size: 20px;
  color: #6b7280;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.province-modal-close:hover {
  background: #e5e7eb;
  color: #374151;
}

/* 内容区 */
.province-modal-body {
  flex: 1;
  overflow: hidden;
  position: relative;
  min-height: 400px;
}

.province-map-chart {
  width: 100%;
  height: 100%;
  min-height: 400px;
}

/* 加载状态 */
.province-modal-loading {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: white;
}

.loading-spinner {
  font-size: 48px;
  animation: bounce 1s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.province-modal-loading p {
  margin-top: 16px;
  color: #6b7280;
  font-size: 14px;
}

/* 底部 */
.province-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px 24px;
  border-top: 1px solid #e5e7eb;
  gap: 16px;
}

.province-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  flex: 1;
}

.province-tag {
  font-size: 12px;
  padding: 4px 10px;
  background: #f3f4f6;
  color: #4b5563;
  border-radius: 12px;
  white-space: nowrap;
}

/* "我要去这里！" 按钮 */
.province-go-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, #0ea5e9, #0284c7);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4);
  transition: all 0.2s;
  white-space: nowrap;
}

.province-go-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(14, 165, 233, 0.5);
}

.province-go-btn:active {
  transform: translateY(0);
}

/* 响应式适配 */
@media (max-width: 768px) {
  .province-modal {
    max-width: 100%;
    max-height: 100%;
    border-radius: 0;
  }
  
  .province-modal-overlay {
    padding: 0;
  }
  
  .province-modal-header {
    padding: 16px;
  }
  
  .province-modal-title h2 {
    font-size: 20px;
  }
  
  .province-modal-footer {
    flex-direction: column;
    gap: 12px;
  }
  
  .province-go-btn {
    width: 100%;
    justify-content: center;
  }
  
  .province-tags {
    justify-content: center;
  }
}

/* 动画优化 */
@media (prefers-reduced-motion: reduce) {
  .province-modal-overlay,
  .province-modal,
  .province-go-btn,
  .province-modal-close {
    animation: none;
    transition: none;
  }
}
```

---

## 3. 代码结构规划

### 3.1 文件变更详情

#### 3.1.1 `/src/data/provinces.ts` - 添加 adcode 字段

```typescript
// 在 Province 接口中添加
export interface Province {
  id: string;
  name: string;
  fullName: string;
  adcode: string;  // ⭐ 新增：行政区划代码
  center: [number, number];
  description: string;
  tags: string[];
  cityLevel: CityLevel;
}

// 在每个省份数据中添加 adcode
export const provinces: Province[] = [
  {
    id: 'bj',
    name: '北京',
    fullName: '北京市',
    adcode: '110000',  // ⭐ 新增
    center: [116.4, 39.9],
    description: '千年古都，现代都市',
    tags: ['历史', '文化', '都市'],
    cityLevel: 'tier1'
  },
  // ... 其他省份
];
```

#### 3.1.2 `/src/hooks/useProvinceGeoJSON.ts` - 新增 Hook

```typescript
import { useState, useEffect, useCallback, useRef } from 'react';

interface UseProvinceGeoJSONOptions {
  adcode: string | null;
  enabled?: boolean;
}

interface UseProvinceGeoJSONResult {
  geoJSON: any | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

// 简单的内存缓存
const geoCache = new Map<string, any>();

export function useProvinceGeoJSON({
  adcode,
  enabled = true
}: UseProvinceGeoJSONOptions): UseProvinceGeoJSONResult {
  const [geoJSON, setGeoJSON] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchGeoJSON = useCallback(async () => {
    if (!adcode) return;

    // 检查缓存
    if (geoCache.has(adcode)) {
      setGeoJSON(geoCache.get(adcode));
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://geo.datav.aliyun.com/areas_v3/bound/${adcode}.json`
      );

      if (!response.ok) {
        throw new Error(`Failed to load province data: ${response.status}`);
      }

      const data = await response.json();

      // 存入缓存
      geoCache.set(adcode, data);
      setGeoJSON(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
      setGeoJSON(null);
    } finally {
      setIsLoading(false);
    }
  }, [adcode]);

  useEffect(() => {
    if (enabled && adcode) {
      fetchGeoJSON();
    }
  }, [enabled, adcode, fetchGeoJSON]);

  return {
    geoJSON,
    isLoading,
    error,
    refetch: fetchGeoJSON
  };
}
```

#### 3.1.3 `/src/components/ProvinceMapModal.tsx` - 弹窗组件

```typescript
import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { Province } from '../types/travel';
import { getAttractionsByProvince } from '../data/attractions';
import './ProvinceMapModal.css';

interface ProvinceMapModalProps {
  province: Province | null;
  geoJSON: any;
  isOpen: boolean;
  isLoading: boolean;
  onClose: () => void;
  onGo: () => void;
}

export default function ProvinceMapModal({
  province,
  geoJSON,
  isOpen,
  isLoading,
  onClose,
  onGo
}: ProvinceMapModalProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!isOpen || !chartRef.current || !geoJSON || !province) return;

    // 注册地图
    echarts.registerMap(province.id, geoJSON);

    // 初始化图表
    chartInstance.current = echarts.init(chartRef.current);

    // 获取景点数据
    const attractions = getAttractionsByProvince(province.id);
    const attractionsWithCoords = attractions.filter(a => a.coordinates);

    const option = {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => {
          if (params.seriesType === 'scatter') {
            const data = params.data;
            return `<strong>${data.name}</strong><br/>⭐ ${data.rating}<br/>${data.price === 0 ? '免费' : '¥' + data.price}`;
          }
          return params.name;
        }
      },
      geo: {
        map: province.id,
        roam: true,
        zoom: 1.2,
        itemStyle: {
          areaColor: '#e2e8f0',
          borderColor: '#94a3b8',
          borderWidth: 1
        },
        emphasis: {
          itemStyle: {
            areaColor: '#0ea5e9'
          }
        }
      },
      series: [
        {
          type: 'scatter',
          coordinateSystem: 'geo',
          data: attractionsWithCoords.map(a => ({
            name: a.name,
            value: a.coordinates,
            rating: a.rating,
            price: a.ticketPrice
          })),
          symbolSize: 12,
          itemStyle: {
            color: '#f97316'
          }
        }
      ]
    };

    chartInstance.current.setOption(option);

    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
      chartInstance.current = null;
    };
  }, [isOpen, geoJSON, province]);

  if (!isOpen || !province) return null;

  return (
    <div className="province-modal-overlay" onClick={onClose}>
      <div className="province-modal" onClick={e => e.stopPropagation()}>
        <div className="province-modal-header">
          <div className="province-modal-title">
            <h2>{province.fullName}</h2>
            <p>{province.description}</p>
          </div>
          <button className="province-modal-close" onClick={onClose}>×</button>
        </div>

        <div className="province-modal-body">
          {isLoading ? (
            <div className="province-modal-loading">
              <div className="loading-spinner">🗺️</div>
              <p>加载省份地图中...</p>
            </div>
          ) : (
            <div ref={chartRef} className="province-map-chart" />
          )}
        </div>

        <div className="province-modal-footer">
          <div className="province-tags">
            {province.tags.map(tag => (
              <span key={tag} className="province-tag">{tag}</span>
            ))}
          </div>
          <button className="province-go-btn" onClick={onGo}>
            🚀 我要去这里！
          </button>
        </div>
      </div>
    </div>
  );
}
```

### 3.2 Travel.tsx 集成修改

```typescript
// /src/pages/Travel.tsx - 新增和修改部分

// ... 现有 imports ...
import ProvinceMapModal from '../components/ProvinceMapModal';
import { useProvinceGeoJSON } from '../hooks/useProvinceGeoJSON';

export default function Travel() {
  // ... 现有状态 ...
  
  // ⭐ 新增：省份地图弹窗状态
  const [provinceModalOpen, setProvinceModalOpen] = useState(false);
  const [modalProvince, setModalProvince] = useState<Province | null>(null);
  
  // ⭐ 新增：使用 Hook 加载 GeoJSON
  const { geoJSON, isLoading, error } = useProvinceGeoJSON({
    adcode: modalProvince?.adcode || null,
    enabled: provinceModalOpen
  });

  // ... 现有代码 ...

  // ⭐ 新增：处理省份点击（打开弹窗）
  const handleProvinceClickForModal = useCallback((province: Province) => {
    setModalProvince(province);
    setProvinceModalOpen(true);
  }, []);

  // ⭐ 新增：处理"我要去这里！"
  const handleGoToProvince = useCallback(() => {
    if (!modalProvince) return;
    
    // 关闭弹窗
    setProvinceModalOpen(false);
    
    // 打开右侧详情面板
    setSelectedProvince(modalProvince);
    
    // 可选：高亮地图上的省份
    if (chartInstance.current) {
      chartInstance.current.dispatchAction({
        type: 'highlight',
        seriesIndex: 0,
        name: modalProvince.name
      });
      
      setTimeout(() => {
        chartInstance.current?.dispatchAction({
          type: 'downplay',
          seriesIndex: 0,
          name: modalProvince.name
        });
      }, 3000);
    }
  }, [modalProvince]);

  // ... 现有代码 ...

  // ⭐ 修改：地图点击事件处理
  useEffect(() => {
    if (!chartInstance.current) return;

    const chart = chartInstance.current;

    const handleClick = (params: any) => {
      const name = params.data?.name || params.name;
      const province = provinces.find(p => 
        p.name === name || p.fullName === name || name?.includes(p.name)
      );
      if (province) {
        // ⭐ 修改：打开弹窗而不是直接打开右侧面板
        handleProvinceClickForModal(province);
      }
    };

    chart.on('click', handleClick);

    return () => {
      chart.off('click', handleClick);
    };
  }, [handleProvinceClickForModal]);

  // ... 现有 return 代码 ...

  return (
    <div className="travel-container">
      {/* ... 现有左侧控制面板 ... */}
      
      {/* ... 现有中间地图 ... */}
      
      {/* ... 现有右侧详情面板 ... */}
      
      {/* ⭐ 新增：省份地图弹窗 */}
      <ProvinceMapModal
        province={modalProvince}
        geoJSON={geoJSON}
        isOpen={provinceModalOpen}
        isLoading={isLoading}
        onClose={() => setProvinceModalOpen(false)}
        onGo={handleGoToProvince}
      />
    </div>
  );
}
```

---

## 4. 实施计划

### 4.1 开发顺序

| 阶段 | 任务 | 预计时间 | 产出 |
|------|------|---------|------|
| 1 | 更新 Province 类型和省份数据 | 30min | provinces.ts |
| 2 | 创建 useProvinceGeoJSON Hook | 45min | useProvinceGeoJSON.ts |
| 3 | 创建 ProvinceMapModal 组件 | 2h | ProvinceMapModal.tsx/css |
| 4 | 集成到 Travel.tsx | 1h | Travel.tsx 修改 |
| 5 | 测试和优化 | 1h | 功能验证 |

### 4.2 测试要点

1. **地图加载**：各省份 GeoJSON 能正确加载
2. **弹窗交互**：点击省份 → 弹窗打开 → 显示地图
3. **按钮功能**："我要去这里！" 能正确跳转
4. **响应式**：移动端适配正常
5. **缓存**：重复打开省份时从缓存读取
6. **错误处理**：网络失败时有降级方案

### 4.3 依赖项

- **DataV GeoJSON API**: https://geo.datav.aliyun.com/areas_v3/bound/{adcode}.json
- **echarts**: 已存在项目依赖中
- **React hooks**: useState, useEffect, useCallback, useRef

---

## 5. 附录

### 5.1 省份行政区划代码表

| 省份 | adcode | 省份 | adcode |
|------|--------|------|--------|
| 北京市 | 110000 | 湖南省 | 430000 |
| 天津市 | 120000 | 广东省 | 440000 |
| 河北省 | 130000 | 广西 | 450000 |
| 山西省 | 140000 | 海南省 | 460000 |
| 内蒙古 | 150000 | 重庆市 | 500000 |
| 辽宁省 | 210000 | 四川省 | 510000 |
| 吉林省 | 220000 | 贵州省 | 520000 |
| 黑龙江 | 230000 | 云南省 | 530000 |
| 上海市 | 310000 | 西藏 | 540000 |
| 江苏省 | 320000 | 陕西省 | 610000 |
| 浙江省 | 330000 | 甘肃省 | 620000 |
| 安徽省 | 340000 | 青海省 | 630000 |
| 福建省 | 350000 | 宁夏 | 640000 |
| 江西省 | 360000 | 新疆 | 650000 |
| 山东省 | 370000 | 台湾省 | 710000 |
| 河南省 | 410000 | 香港 | 810000 |
| 湖北省 | 420000 | 澳门 | 820000 |

### 5.2 参考资料

1. **DataV GeoJSON 服务**: https://geo.datav.aliyun.com/
2. **ECharts 地图文档**: https://echarts.apache.org/zh/option.html#geo
3. **中国行政区划代码**: https://www.mca.gov.cn/n152/n165/n178/c/201911/t/20191129_51366.html

---

**文档版本**: v1.0  
**创建日期**: 2026-04-17  
**作者**: AI 架构师助手
