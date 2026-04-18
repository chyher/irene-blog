import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as echarts from 'echarts';
import { provinces, cities } from '../data/provinces';
import { getAttractionsByProvince } from '../data/attractions';
import { calculateBudget } from '../utils/travel-calculator';
import { Province, City, TransportType, HotelLevel, BudgetResult } from '../types/travel';
import type { ECharts } from 'echarts';
import './Travel.css';
import './BubbleOverlay.css';
import './ProvinceMap.css';

const CHINA_GEO_JSON_URL = '/geo/china.json';
const PROVINCE_GEO_JSON_URL = '/geo/provinces/';
const CITY_GEO_JSON_URL = '/geo/cities/';

const PROVINCE_FILE_MAP: Record<string, string> = {
  bj: 'beijing', tj: 'tianjin', sh: 'shanghai', cq: 'chongqing',
  sd: 'shandong', jx: 'jiangxi', js: 'jiangsu', ah: 'anhui',
  gd: 'guangdong', hl: 'heilongjiang', jl: 'jilin', ly: 'liaoning',
  he: 'hebei', hay: 'henan', hub: 'hubei', hun: 'hunan',
  sc: 'sichuan', yn: 'yunnan', gz: 'guizhou', sn: 'shanxi',
  sa: 'shanxis', gs: 'gansu', qh: 'qinghai', zj: 'zhejiang',
  fj: 'fujian', ha: 'hainan', nmg: 'neimenggu', gx: 'guangxi',
  xz: 'xizang', nx: 'ningxia', xj: 'xinjiang', tw: 'taiwan',
  hk: 'xianggang', am: 'aomen'
};

export default function Travel() {
  const { provinceId } = useParams<{ provinceId?: string }>();
  const navigate = useNavigate();
  const isProvinceMode = !!provinceId;
  
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<ECharts | null>(null);
  
  const [selectedProvince, setSelectedProvince] = useState<Province | null>(null);
  const [departureCity, setDepartureCity] = useState<City>(cities[0]);
  const [transportType, setTransportType] = useState<TransportType>('train');
  const [hotelLevel, setHotelLevel] = useState<HotelLevel>('standard');
  const [days, setDays] = useState(3);
  const [budgetResult, setBudgetResult] = useState<BudgetResult | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const currentProvince = isProvinceMode ? provinces.find(p => p.id === provinceId) : null;

  // 初始化图表
  useEffect(() => {
    if (!chartRef.current) return;
    
    if (chartInstance.current) {
      chartInstance.current.dispose();
    }
    
    const chart = echarts.init(chartRef.current);
    chartInstance.current = chart;
    setMapLoaded(false);

    if (isProvinceMode && provinceId) {
      // 省份地图模式 - 加载市级边界
      const provinceFileName = PROVINCE_FILE_MAP[provinceId] || provinceId;
      const province = provinces.find(p => p.id === provinceId);
      
      fetch(`${CITY_GEO_JSON_URL}${provinceFileName}.json`)
        .then(r => r.json())
        .then(cityData => {
          if (!cityData || !cityData.features) {
            console.error('No city data found for', provinceId);
            setMapLoaded(true);
            return;
          }
          
          echarts.registerMap(provinceId, cityData);
          
          const center = province?.center || [104, 30];
          chart.setOption({
            backgroundColor: '#f0f9ff',
            series: [{
              name: '地级市',
              type: 'map',
              map: provinceId,
              roam: true,
              zoom: 1.0,
              center: center,
              itemStyle: {
                areaColor: '#fed7aa',
                borderColor: '#f97316',
                borderWidth: 1
              },
              emphasis: {
                itemStyle: {
                  areaColor: '#0ea5e9'
                },
                label: { show: true, color: '#333' }
              },
              label: { show: false }
            }]
          });
          setMapLoaded(true);
        })
        .catch(err => {
          console.error('Failed to load city data:', err);
          setMapLoaded(true);
        });
    } else {
      // 全国地图模式
      fetch(CHINA_GEO_JSON_URL)
        .then(res => res.json())
        .then(data => {
          echarts.registerMap('china', data);
          chart.setOption({
            backgroundColor: 'transparent',
            geo: {
              map: 'china',
              roam: true,
              zoom: 1.2,
              center: [105, 36],
              itemStyle: { areaColor: '#e2e8f0', borderColor: '#94a3b8' },
              emphasis: { itemStyle: { areaColor: '#0ea5e9' } }
            },
            series: [{ type: 'map', map: 'china', geoIndex: 0 }]
          });
          setMapLoaded(true);
        });

      // 点击地图省份
      chart.on('click', (params: any) => {
        const province = provinces.find(p => p.name === params.name || p.fullName === params.name);
        if (province) {
          setSelectedProvince(province);
        }
      });
    }

    return () => {
      chart.dispose();
      chartInstance.current = null;
    };
  }, [isProvinceMode, provinceId]);

  // 计算预算
  useEffect(() => {
    const targetProvince = currentProvince || selectedProvince;
    if (targetProvince) {
      const result = calculateBudget(departureCity, targetProvince, days, transportType, hotelLevel);
      setBudgetResult(result);
    } else {
      setBudgetResult(null);
    }
  }, [currentProvince, selectedProvince, departureCity, days, transportType, hotelLevel]);

  const provinceAttractions = (currentProvince || selectedProvince) ? getAttractionsByProvince((currentProvince || selectedProvince)!.id) : [];

  const handleGotoProvince = () => {
    const targetProvince = currentProvince || selectedProvince;
    if (targetProvince) {
      navigate(`/travel/${targetProvince.id}`);
    }
  };

  const handleBackToNational = () => {
    navigate('/travel');
  };

  return (
    <div className="travel-container">
      {/* 左侧：控制面板 */}
      <div className="control-panel">
        <div className="panel-header">
          <h1 className="travel-title">Go! 🗺️</h1>
          <p className="panel-subtitle">地图上的冒泡在召唤你</p>
        </div>

        <div className="control-section">
          <label>出发城市</label>
          <select 
            value={departureCity.id} 
            onChange={e => {
              const city = cities.find(c => c.id === e.target.value);
              if (city) setDepartureCity(city);
            }}
          >
            {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <div className="control-section">
          <label>交通方式</label>
          <div className="transport-btns">
            {(['train', 'plane', 'car'] as TransportType[]).map(t => (
              <button
                key={t}
                className={`transport-btn ${transportType === t ? 'active' : ''}`}
                onClick={() => setTransportType(t)}
              >
                {t === 'train' ? '🚄 高铁' : t === 'plane' ? '✈️ 飞机' : '🚗 自驾'}
              </button>
            ))}
          </div>
        </div>

        <div className="control-section">
          <label>住宿等级</label>
          <div className="hotel-btns">
            {(['budget', 'standard', 'luxury'] as HotelLevel[]).map(h => (
              <button
                key={h}
                className={`hotel-btn ${h} ${hotelLevel === h ? 'active' : ''}`}
                onClick={() => setHotelLevel(h)}
              >
                {h === 'budget' ? '💚 经济' : h === 'standard' ? '💙 标准' : '💜 豪华'}
              </button>
            ))}
          </div>
        </div>

        <div className="control-section">
          <label>游玩天数</label>
          <div className="days-control">
            <button onClick={() => setDays(d => Math.max(1, d - 1))}>−</button>
            <span>{days}天</span>
            <button onClick={() => setDays(d => Math.min(14, d + 1))}>+</button>
          </div>
        </div>

        <div className="control-section">
          <label>快速选择</label>
          <div className="quick-provinces">
            {provinces.map(p => (
              <button
                key={p.id}
                className={`quick-prov-btn ${(currentProvince || selectedProvince)?.id === p.id ? 'active' : ''}`}
                onClick={() => setSelectedProvince(p)}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 中间：地图 */}
      <div className="map-container">
        {isProvinceMode ? (
          <div className="province-map-view">
            <div className="province-map-toolbar">
              <button className="back-to-national-btn" onClick={handleBackToNational}>
                ← 返回全国地图
              </button>
              <span className="province-title">{currentProvince?.fullName}</span>
            </div>
            <div ref={chartRef} key={`map-${provinceId}`} className="china-map" />
          </div>
        ) : (
          <>
            <div ref={chartRef} key="map-china" className="china-map" />
            {!mapLoaded && (
              <div className="map-loading">
                <div className="loading-spinner">🗺️</div>
                <p>加载地图中...</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* 右侧：详情面板 */}
      <div className={`detail-panel ${(currentProvince || selectedProvince) ? 'open' : ''}`}>
        {(currentProvince || selectedProvince) ? (
          <>
            <div className="detail-header">
              <div>
                <h2>{(currentProvince || selectedProvince)!.fullName}</h2>
                <p>{(currentProvince || selectedProvince)!.description}</p>
              </div>
              <button className="close-btn" onClick={() => { setSelectedProvince(null); }}>×</button>
            </div>

            <div className="detail-section">
              <button className="goto-province-btn" onClick={handleGotoProvince}>
                <span className="btn-icon">✈️</span>
                <span>我要去{(currentProvince || selectedProvince)!.name}！</span>
              </button>
            </div>

            <div className="detail-section">
              <h3>🏛️ 热门景点</h3>
              <div className="attractions-list">
                {provinceAttractions.map(att => (
                  <div key={att.id} className="attraction-card">
                    <img src={att.image} alt={att.name} className="attraction-img" />
                    <div className="attraction-info">
                      <div className="attraction-header">
                        <h4>{att.name}</h4>
                        <span className="attraction-rating">⭐ {att.rating}</span>
                      </div>
                      <p className="attraction-desc">{att.description}</p>
                      <div className="attraction-footer">
                        <span className="attraction-price">
                          {att.ticketPrice === 0 ? '免费' : `¥${att.ticketPrice}`}
                        </span>
                        <div className="attraction-tags">
                          {att.tags.slice(0, 2).map(t => (
                            <span key={t} className="att-tag">{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <h3>📊 费用明细</h3>
              <div className="cost-breakdown">
                <div className="cost-row">
                  <span>🚄 交通（往返）</span>
                  <span>¥{budgetResult?.transport || 0}</span>
                </div>
                <div className="cost-row">
                  <span>🏨 住宿（{days - 1}晚）</span>
                  <span>¥{budgetResult?.hotel || 0}</span>
                </div>
                <div className="cost-row">
                  <span>🎫 门票（估算）</span>
                  <span>¥{budgetResult?.tickets || 0}</span>
                </div>
                <div className="cost-row">
                  <span>🍜 餐饮</span>
                  <span>¥{budgetResult?.food || 0}</span>
                </div>
                <div className="cost-row total">
                  <span>💰 总计</span>
                  <span>¥{budgetResult?.total || 0}</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🗺️</div>
            <h2>选择一个目的地</h2>
            <p>点击地图上的省份<br/>或使用左侧快速选择</p>
          </div>
        )}
      </div>
    </div>
  );
}
