import { City, Province, TransportType, HotelLevel, BudgetResult, TransportOption, CityLevel } from '../types/travel';

// 城市等级到酒店均价映射 (每晚)
const hotelPriceMap: Record<CityLevel, { budget: number; standard: number; luxury: number }> = {
  tier1: { budget: 250, standard: 500, luxury: 1000 },
  newTier1: { budget: 180, standard: 350, luxury: 700 },
  tier2: { budget: 120, standard: 250, luxury: 500 },
  tourism: { budget: 150, standard: 300, luxury: 600 }
};

// 计算两点间球面距离（公里）
export function calculateDistance(from: [number, number], to: [number, number]): number {
  const R = 6371; // 地球半径
  const dLat = toRad(to[1] - from[1]);
  const dLon = toRad(to[0] - from[0]);
  const lat1 = toRad(from[1]);
  const lat2 = toRad(to[1]);

  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}

// 计算交通费用
export function calculateTransportCost(distance: number, type: TransportType): TransportOption {
  let price: number;
  let duration: number;

  switch (type) {
    case 'train':
      // 高铁：0.35-0.55元/公里，距离越远单价越低
      price = distance < 500
        ? Math.round(distance * 0.55)
        : Math.round(500 * 0.55 + (distance - 500) * 0.35);
      duration = Math.round(distance / 250 * 60); // 高铁250km/h
      break;
    case 'plane':
      // 飞机：0.8-1.2元/公里，短距离有起步价
      price = Math.max(200, Math.round(distance * 0.9));
      duration = Math.round(distance / 800 * 60 + 40); // 飞800km/h + 40min起降
      break;
    case 'car':
      // 自驾：0.5-0.8元/公里（含油费过路费）
      price = Math.round(distance * 0.65);
      duration = Math.round(distance / 80 * 60); // 高速80km/h
      break;
  }

  return { type, price, duration };
}

// 计算酒店费用
export function calculateHotelCost(cityLevel: CityLevel, days: number, level: HotelLevel): number {
  const priceMap = hotelPriceMap[cityLevel];
  const pricePerNight = priceMap[level];
  return pricePerNight * (days - 1); // 第一天到达不含住宿
}

// 计算总预算
export function calculateBudget(
  departureCity: City,
  destinationProvince: Province,
  days: number,
  transportType: TransportType,
  hotelLevel: HotelLevel
): BudgetResult {
  // 计算距离
  const distance = calculateDistance(departureCity.center, destinationProvince.center);

  // 计算交通费用（往返）
  const transportDetails: TransportOption[] = [
    calculateTransportCost(distance, 'train'),
    calculateTransportCost(distance, 'plane'),
    calculateTransportCost(distance, 'car')
  ];
  const transport = calculateTransportCost(distance, transportType).price * 2;

  // 计算酒店费用
  const hotel = calculateHotelCost(destinationProvince.cityLevel, days, hotelLevel);

  // 估算门票（按3个景点算）
  const tickets = Math.round(100 * 3);

  // 估算餐饮（每天100元）
  const food = days * 100;

  const total = transport + hotel + tickets + food;

  return {
    transport,
    hotel,
    tickets,
    food,
    total,
    distance: Math.round(distance),
    transportDetails
  };
}

// 格式化时长
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}分钟`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}小时${mins}分钟` : `${hours}小时`;
}
