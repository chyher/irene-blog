// 旅行模块类型定义

export interface Province {
  id: string;           // 省份代码，如 "sc"
  name: string;         // 简称，如 "四川"
  fullName: string;     // 全称，如 "四川省"
  center: [number, number]; // 省会经纬度 [lng, lat]
  description: string;   // 一句话简介
  tags: string[];       // 标签
  cityLevel: CityLevel; // 城市等级
}

export interface Attraction {
  id: string;
  provinceId: string;
  name: string;
  description: string;
  image: string;
  ticketPrice: number;
  rating: number;
  tags: string[];
  coordinates?: [number, number]; // [lng, lat] 经纬度
}

export interface City {
  id: string;
  name: string;
  province: string;
  level: CityLevel;
  center: [number, number]; // 经纬度
}

export type CityLevel = 'tier1' | 'newTier1' | 'tier2' | 'tourism';
export type TransportType = 'train' | 'plane' | 'car';
export type HotelLevel = 'budget' | 'standard' | 'luxury';

export interface TransportOption {
  type: TransportType;
  price: number;
  duration: number; // 分钟
}

export interface BudgetResult {
  transport: number;
  hotel: number;
  tickets: number;
  food: number;
  total: number;
  distance: number;
  transportDetails: TransportOption[];
}
