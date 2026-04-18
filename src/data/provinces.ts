import { Province, City } from '../types/travel';

export const provinces: Province[] = [
  // 4个直辖市
  {
    id: 'bj',
    name: '北京',
    fullName: '北京市',
    center: [116.4, 39.9],
    description: '千年古都，现代都市',
    tags: ['历史', '文化', '都市'],
    cityLevel: 'tier1'
  },
  {
    id: 'tj',
    name: '天津',
    fullName: '天津市',
    center: [117.2, 39.1],
    description: '津门故里，北方港口',
    tags: ['历史', '美食', '港口'],
    cityLevel: 'tier1'
  },
  {
    id: 'sh',
    name: '上海',
    fullName: '上海市',
    center: [121.4, 31.2],
    description: '东方明珠，时尚魔都',
    tags: ['都市', '金融', '美食'],
    cityLevel: 'tier1'
  },
  {
    id: 'cq',
    name: '重庆',
    fullName: '重庆市',
    center: [106.5, 29.5],
    description: '山城雾都，火锅之都',
    tags: ['美食', '夜景', '人文'],
    cityLevel: 'tier1'
  },
  // 5个自治区
  {
    id: 'nmg',
    name: '内蒙古',
    fullName: '内蒙古自治区',
    center: [111.7, 40.8],
    description: '风吹草低，蒙古风情',
    tags: ['草原', '自然', '民族'],
    cityLevel: 'tier2'
  },
  {
    id: 'gx',
    name: '广西',
    fullName: '广西壮族自治区',
    center: [108.3, 22.8],
    description: '桂林山水，壮乡风情',
    tags: ['自然', '民族', '美食'],
    cityLevel: 'tier2'
  },
  {
    id: 'xz',
    name: '西藏',
    fullName: '西藏自治区',
    center: [91.1, 29.6],
    description: '世界屋脊，雪域高原',
    tags: ['信仰', '自然', '高原'],
    cityLevel: 'tier2'
  },
  {
    id: 'nx',
    name: '宁夏',
    fullName: '宁夏回族自治区',
    center: [106.2, 36.0],
    description: '塞上江南，回乡风情',
    tags: ['历史', '民族', '自然'],
    cityLevel: 'tier2'
  },
  {
    id: 'xj',
    name: '新疆',
    fullName: '新疆维吾尔自治区',
    center: [87.6, 43.8],
    description: '丝绸之路，瓜果之乡',
    tags: ['自然', '民族', '美食'],
    cityLevel: 'tier2'
  },
  // 23个省
  {
    id: 'sd',
    name: '山东',
    fullName: '山东省',
    center: [117.0, 36.6],
    description: '齐鲁大地，礼仪之邦',
    tags: ['历史', '文化', '美食'],
    cityLevel: 'tier1'
  },
  {
    id: 'jx',
    name: '江西',
    fullName: '江西省',
    center: [115.9, 27.6],
    description: '红色摇篮，瓷都景德镇',
    tags: ['自然', '文化', '历史'],
    cityLevel: 'tier2'
  },
  {
    id: 'js',
    name: '江苏',
    fullName: '江苏省',
    center: [118.7, 32.0],
    description: '江南水乡，园林之城',
    tags: ['古镇', '园林', '美食'],
    cityLevel: 'tier1'
  },
  {
    id: 'ah',
    name: '安徽',
    fullName: '安徽省',
    center: [117.2, 31.8],
    description: '徽风皖韵，黄山归来',
    tags: ['自然', '古镇', '文房'],
    cityLevel: 'tier2'
  },
  {
    id: 'tw',
    name: '台湾',
    fullName: '台湾省',
    center: [121.5, 25.0],
    description: '宝岛台湾，海峡风情',
    tags: ['自然', '美食', '人文'],
    cityLevel: 'tier1'
  },
  {
    id: 'gd',
    name: '广东',
    fullName: '广东省',
    center: [113.2, 23.1],
    description: '岭南文化，改革开放前沿',
    tags: ['美食', '经济', '都市'],
    cityLevel: 'tier1'
  },
  {
    id: 'hl',
    name: '黑龙江',
    fullName: '黑龙江省',
    center: [126.6, 45.7],
    description: '冰雪之乡，林海雪原',
    tags: ['冰雪', '自然', '森林'],
    cityLevel: 'tier2'
  },
  {
    id: 'jl',
    name: '吉林',
    fullName: '吉林省',
    center: [125.3, 43.8],
    description: '白山松水，雾凇奇观',
    tags: ['冰雪', '自然', '森林'],
    cityLevel: 'tier2'
  },
  {
    id: 'ly',
    name: '辽宁',
    fullName: '辽宁省',
    center: [123.4, 41.8],
    description: '东北重工业基地，冰雪海滨',
    tags: ['历史', '工业', '海鲜'],
    cityLevel: 'tier2'
  },
  {
    id: 'he',
    name: '河北',
    fullName: '河北省',
    center: [114.4, 38.0],
    description: '燕赵大地，京津冀协同',
    tags: ['历史', '自然', '环绕京津'],
    cityLevel: 'tier2'
  },
  {
    id: 'hay',
    name: '河南',
    fullName: '河南省',
    center: [113.6, 33.8],
    description: '中原故里，功夫之乡',
    tags: ['历史', '文化', '少林'],
    cityLevel: 'tier2'
  },
  {
    id: 'hub',
    name: '湖北',
    fullName: '湖北省',
    center: [114.3, 30.5],
    description: '荆楚文化，长江三峡',
    tags: ['自然', '历史', '三峡'],
    cityLevel: 'newTier1'
  },
  {
    id: 'hun',
    name: '湖南',
    fullName: '湖南省',
    center: [112.9, 28.2],
    description: '湘楚文化，伟人故里',
    tags: ['历史', '自然', '美食'],
    cityLevel: 'newTier1'
  },
  {
    id: 'sc',
    name: '四川',
    fullName: '四川省',
    center: [104.0, 30.6],
    description: '天府之国，九寨沟与火锅',
    tags: ['自然', '美食', '世界遗产'],
    cityLevel: 'newTier1'
  },
  {
    id: 'yn',
    name: '云南',
    fullName: '云南省',
    center: [101.5, 25.0],
    description: '彩云之南，四季如春',
    tags: ['民族', '自然', '古镇'],
    cityLevel: 'tier2'
  },
  {
    id: 'gz',
    name: '贵州',
    fullName: '贵州省',
    center: [106.7, 26.6],
    description: '多彩贵州，黄果树瀑布',
    tags: ['自然', '民族', '瀑布'],
    cityLevel: 'tier2'
  },
  {
    id: 'sn',
    name: '山西',
    fullName: '山西省',
    center: [112.5, 37.8],
    description: '华夏文明，晋商故里',
    tags: ['历史', '文化', '古迹'],
    cityLevel: 'tier2'
  },
  {
    id: 'sa',
    name: '陕西',
    fullName: '陕西省',
    center: [108.9, 34.2],
    description: '秦腔古韵，历史悠久',
    tags: ['历史', '古都', '文物'],
    cityLevel: 'tier2'
  },
  {
    id: 'gs',
    name: '甘肃',
    fullName: '甘肃省',
    center: [103.8, 36.0],
    description: '丝绸之路，石窟艺术',
    tags: ['历史', '石窟', '丝路'],
    cityLevel: 'tier2'
  },
  {
    id: 'qh',
    name: '青海',
    fullName: '青海省',
    center: [101.7, 36.5],
    description: '三江之源，青海湖畔',
    tags: ['自然', '高原', '湖泊'],
    cityLevel: 'tier2'
  },
  {
    id: 'zj',
    name: '浙江',
    fullName: '浙江省',
    center: [120.1, 30.2],
    description: '江南水乡，西湖美景',
    tags: ['古镇', '湖泊', '美食'],
    cityLevel: 'newTier1'
  },
  {
    id: 'fj',
    name: '福建',
    fullName: '福建省',
    center: [118.3, 26.0],
    description: '闽南文化，武夷山茶',
    tags: ['自然', '茶文化', '海洋'],
    cityLevel: 'tier1'
  },
  {
    id: 'ha',
    name: '海南',
    fullName: '海南省',
    center: [110.3, 20.0],
    description: '天涯海角，热带风情',
    tags: ['海岛', '沙滩', '热带'],
    cityLevel: 'tier2'
  },
  // 2个特别行政区
  {
    id: 'hk',
    name: '香港',
    fullName: '香港特别行政区',
    center: [114.1, 22.3],
    description: '东方之珠，购物天堂',
    tags: ['都市', '购物', '美食'],
    cityLevel: 'tier1'
  },
  {
    id: 'am',
    name: '澳门',
    fullName: '澳门特别行政区',
    center: [113.5, 22.2],
    description: '东方拉斯维加斯，葡国风情',
    tags: ['美食', '博彩', '历史'],
    cityLevel: 'tier1'
  }
];

export const cities: City[] = [
  { id: 'bj', name: '北京', province: '北京', level: 'tier1', center: [116.4, 39.9] },
  { id: 'sh', name: '上海', province: '上海', level: 'tier1', center: [121.4, 31.2] },
  { id: 'gz', name: '广州', province: '广东', level: 'tier1', center: [113.2, 23.1] },
  { id: 'sz', name: '深圳', province: '广东', level: 'tier1', center: [114.0, 22.5] },
  { id: 'cd', name: '成都', province: '四川', level: 'newTier1', center: [104.0, 30.6] },
  { id: 'hz', name: '杭州', province: '浙江', level: 'newTier1', center: [120.1, 30.2] },
  { id: 'nj', name: '南京', province: '江苏', level: 'newTier1', center: [118.7, 32.0] },
  { id: 'wh', name: '武汉', province: '湖北', level: 'newTier1', center: [114.3, 30.5] },
  { id: 'xa', name: '西安', province: '陕西', level: 'tier2', center: [108.9, 34.2] },
  { id: 'cs', name: '长沙', province: '湖南', level: 'newTier1', center: [112.9, 28.2] },
  { id: 'km', name: '昆明', province: '云南', level: 'tier2', center: [102.7, 25.0] },
  { id: 'dl', name: '大连', province: '辽宁', level: 'tier2', center: [121.6, 38.9] },
  { id: 'sy', name: '沈阳', province: '辽宁', level: 'tier2', center: [123.4, 41.8] },
  { id: 'qd', name: '青岛', province: '山东', level: 'tier2', center: [120.3, 36.0] },
  { id: 'jn', name: '济南', province: '山东', level: 'tier2', center: [116.9, 36.6] },
  { id: 'fz', name: '福州', province: '福建', level: 'tier2', center: [119.3, 26.0] },
  { id: 'xm', name: '厦门', province: '福建', level: 'tier2', center: [118.0, 24.4] },
  { id: 'nc', name: '南昌', province: '江西', level: 'tier2', center: [115.8, 28.6] },
  { id: 'zh', name: '珠海', province: '广东', level: 'tier2', center: [113.5, 22.2] },
  { id: 'fs', name: '佛山', province: '广东', level: 'tier2', center: [113.1, 23.0] },
  { id: 'dg', name: '东莞', province: '广东', level: 'tier2', center: [113.7, 23.0] },
  { id: 'hk', name: '海口', province: '海南', level: 'tier2', center: [110.3, 20.0] },
  { id: 'sj', name: '三亚', province: '海南', level: 'tourism', center: [109.5, 18.2] },
  { id: 'heb', name: '哈尔滨', province: '黑龙江', level: 'tier2', center: [126.6, 45.7] },
  { id: 'cc', name: '长春', province: '吉林', level: 'tier2', center: [125.3, 43.8] },
  { id: 'nn', name: '南宁', province: '广西', level: 'tier2', center: [108.3, 22.8] },
  { id: 'gl', name: '桂林', province: '广西', level: 'tourism', center: [110.2, 25.2] },
  { id: 'lz', name: '兰州', province: '甘肃', level: 'tier2', center: [103.8, 36.0] },
  { id: 'xnn', name: '西宁', province: '青海', level: 'tier2', center: [101.7, 36.5] },
  { id: 'ur', name: '乌鲁木齐', province: '新疆', level: 'tier2', center: [87.6, 43.8] },
  { id: 'hht', name: '呼和浩特', province: '内蒙古', level: 'tier2', center: [111.7, 40.8] },
  { id: 'bt', name: '包头', province: '内蒙古', level: 'tier2', center: [109.8, 40.6] },
  { id: 'ty', name: '太原', province: '山西', level: 'tier2', center: [112.5, 37.8] },
  { id: 'lst', name: '拉萨', province: '西藏', level: 'tier2', center: [91.1, 29.6] },
  { id: 'yinch', name: '银川', province: '宁夏', level: 'tier2', center: [106.2, 36.0] },
  { id: 'tj', name: '天津', province: '天津', level: 'tier1', center: [117.2, 39.1] },
  { id: 'cq', name: '重庆', province: '重庆', level: 'tier1', center: [106.5, 29.5] },
  { id: 'ts', name: '唐山', province: '河北', level: 'tier2', center: [118.1, 39.6] },
  { id: 'zz', name: '郑州', province: '河南', level: 'tier2', center: [113.6, 34.7] },
  { id: 'lf', name: '洛阳', province: '河南', level: 'tourism', center: [112.4, 34.6] },
  { id: 'asus', name: '苏州', province: '江苏', level: 'tier2', center: [120.6, 31.2] },
  { id: 'wx', name: '无锡', province: '江苏', level: 'tier2', center: [120.2, 31.4] },
  { id: 'hf', name: '合肥', province: '安徽', level: 'tier2', center: [117.2, 31.8] },
  { id: 'huang', name: '黄山', province: '安徽', level: 'tourism', center: [118.1, 29.7] },
  { id: 'gy', name: '贵阳', province: '贵州', level: 'tier2', center: [106.7, 26.6] },
  { id: 'lps', name: '荔波', province: '贵州', level: 'tourism', center: [107.8, 25.4] },
  { id: 'dy', name: '大理', province: '云南', level: 'tourism', center: [100.2, 25.6] },
  { id: 'lj', name: '丽江', province: '云南', level: 'tourism', center: [100.2, 26.8] },
  { id: 'gx', name: '桂林', province: '广西', level: 'tourism', center: [110.2, 25.2] },
  { id: 'bh', name: '北海', province: '广西', level: 'tourism', center: [109.1, 21.4] },
  { id: 'hk', name: '香港', province: '香港', level: 'tier1', center: [114.1, 22.3] },
  { id: 'am', name: '澳门', province: '澳门', level: 'tier1', center: [113.5, 22.2] },
  { id: 'tw', name: '台北', province: '台湾', level: 'tier1', center: [121.5, 25.0] },
  { id: 'kch', name: '高雄', province: '台湾', level: 'tier2', center: [120.3, 22.6] }
];

export const getProvinceById = (id: string): Province | undefined => 
  provinces.find(p => p.id === id);

export const getCityById = (id: string): City | undefined => 
  cities.find(c => c.id === id);
