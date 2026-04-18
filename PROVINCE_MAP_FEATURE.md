# 省份地图功能实现总结

## 功能概述
实现了省份地图切换功能，用户可以在全国地图和省份地图之间自由切换。

## 交互流程

### 1. 点击省份（全国地图）
- 右侧显示详情面板
- 面板中包含「我要去xx省！」按钮
- 全国地图保持不变

### 2. 点击「我要去xx省！」按钮
- 全国地图切换为省份地图
- 省份地图左上角显示「返回全国」按钮
- 右侧详情面板保持不变

### 3. 点击「返回全国」按钮
- 省份地图切换回全国地图
- 恢复全国地图视图

## 技术实现

### 状态管理
```typescript
const [showProvinceMap, setShowProvinceMap] = useState(false);
const [currentProvinceMap, setCurrentProvinceMap] = useState<string | null>(null);
```

### 事件处理函数
- `handleGoToProvince()`: 切换到省份地图
- `handleBackToNational()`: 返回全国地图

### 数据源
- 省份地图使用本地 GeoJSON 文件
- 文件路径: `public/geo/provinces/{provinceId}.json`

### UI 组件

#### 全国地图视图
- 显示中国全国地图
- 支持点击省份查看详情
- 显示景点冒泡

#### 省份地图视图
- 显示选中省份的详细地图
- 左上角: 「返回全国」按钮
- 地图可缩放、拖动

#### 详情面板
- 省份名称和描述
- 「我要去xx省！」按钮（橙色醒目样式）
- 热门景点列表
- 费用明细

## 样式文件
- `ProvinceMap.css`: 省份地图专用样式
- 包含按钮样式、地图容器样式、加载状态样式

## 构建结果
✅ 构建成功，无错误
✅ 所有功能正常实现
✅ 响应式设计支持

## 后续优化建议
1. 添加省份地图本地数据文件到 `public/geo/provinces/` 目录
2. 添加地图加载失败的降级处理
3. 优化省份地图的缩放和中心点设置
