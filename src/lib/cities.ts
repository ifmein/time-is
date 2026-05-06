export interface City {
  name: string;
  nameEn: string;
  tz: string;
  country: string;
  lat?: number;
  lng?: number;
}

export const CITIES: City[] = [
  { name: '阿布扎比', nameEn: 'Abu Dhabi', tz: 'Asia/Dubai', country: 'UAE' },
  { name: '阿克拉', nameEn: 'Accra', tz: 'Africa/Accra', country: 'Ghana' },
  { name: '亚的斯亚贝巴', nameEn: 'Addis Ababa', tz: 'Africa/Addis_Ababa', country: 'Ethiopia' },
  { name: '阿拉木图', nameEn: 'Almaty', tz: 'Asia/Almaty', country: 'Kazakhstan' },
  { name: '阿姆斯特丹', nameEn: 'Amsterdam', tz: 'Europe/Amsterdam', country: 'Netherlands' },
  { name: '雅典', nameEn: 'Athens', tz: 'Europe/Athens', country: 'Greece' },
  { name: '亚特兰大', nameEn: 'Atlanta', tz: 'America/New_York', country: 'USA' },
  { name: '奥克兰', nameEn: 'Auckland', tz: 'Pacific/Auckland', country: 'New Zealand' },
  { name: '曼谷', nameEn: 'Bangkok', tz: 'Asia/Bangkok', country: 'Thailand' },
  { name: '巴塞罗那', nameEn: 'Barcelona', tz: 'Europe/Madrid', country: 'Spain' },
  { name: '北京', nameEn: 'Beijing', tz: 'Asia/Shanghai', country: 'China' },
  { name: '柏林', nameEn: 'Berlin', tz: 'Europe/Berlin', country: 'Germany' },
  { name: '波哥大', nameEn: 'Bogota', tz: 'America/Bogota', country: 'Colombia' },
  { name: '波士顿', nameEn: 'Boston', tz: 'America/New_York', country: 'USA' },
  { name: '布鲁塞尔', nameEn: 'Brussels', tz: 'Europe/Brussels', country: 'Belgium' },
  { name: '布宜诺斯艾利斯', nameEn: 'Buenos Aires', tz: 'America/Argentina/Buenos_Aires', country: 'Argentina' },
  { name: '开罗', nameEn: 'Cairo', tz: 'Africa/Cairo', country: 'Egypt' },
  { name: '加尔各答', nameEn: 'Calcutta', tz: 'Asia/Kolkata', country: 'India' },
  { name: '开普敦', nameEn: 'Cape Town', tz: 'Africa/Johannesburg', country: 'South Africa' },
  { name: '芝加哥', nameEn: 'Chicago', tz: 'America/Chicago', country: 'USA' },
  { name: '哥本哈根', nameEn: 'Copenhagen', tz: 'Europe/Copenhagen', country: 'Denmark' },
  { name: '达拉斯', nameEn: 'Dallas', tz: 'America/Chicago', country: 'USA' },
  { name: '达卡', nameEn: 'Dhaka', tz: 'Asia/Dhaka', country: 'Bangladesh' },
  { name: '迪拜', nameEn: 'Dubai', tz: 'Asia/Dubai', country: 'UAE' },
  { name: '都柏林', nameEn: 'Dublin', tz: 'Europe/Dublin', country: 'Ireland' },
  { name: '法兰克福', nameEn: 'Frankfurt', tz: 'Europe/Berlin', country: 'Germany' },
  { name: '广州', nameEn: 'Guangzhou', tz: 'Asia/Shanghai', country: 'China' },
  { name: '赫尔辛基', nameEn: 'Helsinki', tz: 'Europe/Helsinki', country: 'Finland' },
  { name: '河内', nameEn: 'Hanoi', tz: 'Asia/Ho_Chi_Minh', country: 'Vietnam' },
  { name: '香港', nameEn: 'Hong Kong', tz: 'Asia/Hong_Kong', country: 'China' },
  { name: '休斯顿', nameEn: 'Houston', tz: 'America/Chicago', country: 'USA' },
  { name: '伊斯坦布尔', nameEn: 'Istanbul', tz: 'Europe/Istanbul', country: 'Turkey' },
  { name: '雅加达', nameEn: 'Jakarta', tz: 'Asia/Jakarta', country: 'Indonesia' },
  { name: '约翰内斯堡', nameEn: 'Johannesburg', tz: 'Africa/Johannesburg', country: 'South Africa' },
  { name: '喀布尔', nameEn: 'Kabul', tz: 'Asia/Kabul', country: 'Afghanistan' },
  { name: '卡拉奇', nameEn: 'Karachi', tz: 'Asia/Karachi', country: 'Pakistan' },
  { name: '加德满都', nameEn: 'Kathmandu', tz: 'Asia/Kathmandu', country: 'Nepal' },
  { name: '吉隆坡', nameEn: 'Kuala Lumpur', tz: 'Asia/Kuala_Lumpur', country: 'Malaysia' },
  { name: '拉各斯', nameEn: 'Lagos', tz: 'Africa/Lagos', country: 'Nigeria' },
  { name: '利马', nameEn: 'Lima', tz: 'America/Lima', country: 'Peru' },
  { name: '里斯本', nameEn: 'Lisbon', tz: 'Europe/Lisbon', country: 'Portugal' },
  { name: '伦敦', nameEn: 'London', tz: 'Europe/London', country: 'UK' },
  { name: '洛杉矶', nameEn: 'Los Angeles', tz: 'America/Los_Angeles', country: 'USA' },
  { name: '马德里', nameEn: 'Madrid', tz: 'Europe/Madrid', country: 'Spain' },
  { name: '马尼拉', nameEn: 'Manila', tz: 'Asia/Manila', country: 'Philippines' },
  { name: '墨尔本', nameEn: 'Melbourne', tz: 'Australia/Melbourne', country: 'Australia' },
  { name: '墨西哥城', nameEn: 'Mexico City', tz: 'America/Mexico_City', country: 'Mexico' },
  { name: '迈阿密', nameEn: 'Miami', tz: 'America/New_York', country: 'USA' },
  { name: '米兰', nameEn: 'Milan', tz: 'Europe/Rome', country: 'Italy' },
  { name: '明尼阿波利斯', nameEn: 'Minneapolis', tz: 'America/Chicago', country: 'USA' },
  { name: '明斯克', nameEn: 'Minsk', tz: 'Europe/Minsk', country: 'Belarus' },
  { name: '蒙特利尔', nameEn: 'Montreal', tz: 'America/Toronto', country: 'Canada' },
  { name: '莫斯科', nameEn: 'Moscow', tz: 'Europe/Moscow', country: 'Russia' },
  { name: '孟买', nameEn: 'Mumbai', tz: 'Asia/Kolkata', country: 'India' },
  { name: '内罗毕', nameEn: 'Nairobi', tz: 'Africa/Nairobi', country: 'Kenya' },
  { name: '纽约', nameEn: 'New York', tz: 'America/New_York', country: 'USA' },
  { name: '奥斯陆', nameEn: 'Oslo', tz: 'Europe/Oslo', country: 'Norway' },
  { name: '渥太华', nameEn: 'Ottawa', tz: 'America/Toronto', country: 'Canada' },
  { name: '巴黎', nameEn: 'Paris', tz: 'Europe/Paris', country: 'France' },
  { name: '费城', nameEn: 'Philadelphia', tz: 'America/New_York', country: 'USA' },
  { name: '布拉格', nameEn: 'Prague', tz: 'Europe/Prague', country: 'Czech Republic' },
  { name: '里约热内卢', nameEn: 'Rio de Janeiro', tz: 'America/Sao_Paulo', country: 'Brazil' },
  { name: '利雅得', nameEn: 'Riyadh', tz: 'Asia/Riyadh', country: 'Saudi Arabia' },
  { name: '罗马', nameEn: 'Rome', tz: 'Europe/Rome', country: 'Italy' },
  { name: '旧金山', nameEn: 'San Francisco', tz: 'America/Los_Angeles', country: 'USA' },
  { name: '圣地亚哥', nameEn: 'Santiago', tz: 'America/Santiago', country: 'Chile' },
  { name: '圣保罗', nameEn: 'Sao Paulo', tz: 'America/Sao_Paulo', country: 'Brazil' },
  { name: '首尔', nameEn: 'Seoul', tz: 'Asia/Seoul', country: 'South Korea' },
  { name: '上海', nameEn: 'Shanghai', tz: 'Asia/Shanghai', country: 'China' },
  { name: '深圳', nameEn: 'Shenzhen', tz: 'Asia/Shanghai', country: 'China' },
  { name: '新加坡', nameEn: 'Singapore', tz: 'Asia/Singapore', country: 'Singapore' },
  { name: '索非亚', nameEn: 'Sofia', tz: 'Europe/Sofia', country: 'Bulgaria' },
  { name: '斯德哥尔摩', nameEn: 'Stockholm', tz: 'Europe/Stockholm', country: 'Sweden' },
  { name: '悉尼', nameEn: 'Sydney', tz: 'Australia/Sydney', country: 'Australia' },
  { name: '台北', nameEn: 'Taipei', tz: 'Asia/Taipei', country: 'Taiwan' },
  { name: '德黑兰', nameEn: 'Tehran', tz: 'Asia/Tehran', country: 'Iran' },
  { name: '特拉维夫', nameEn: 'Tel Aviv', tz: 'Asia/Jerusalem', country: 'Israel' },
  { name: '东京', nameEn: 'Tokyo', tz: 'Asia/Tokyo', country: 'Japan' },
  { name: '多伦多', nameEn: 'Toronto', tz: 'America/Toronto', country: 'Canada' },
  { name: '温哥华', nameEn: 'Vancouver', tz: 'America/Vancouver', country: 'Canada' },
  { name: '维也纳', nameEn: 'Vienna', tz: 'Europe/Vienna', country: 'Austria' },
  { name: '华沙', nameEn: 'Warsaw', tz: 'Europe/Warsaw', country: 'Poland' },
  { name: '华盛顿', nameEn: 'Washington DC', tz: 'America/New_York', country: 'USA' },
  { name: '苏黎世', nameEn: 'Zurich', tz: 'Europe/Zurich', country: 'Switzerland' },
];

export const FEATURED = CITIES.filter((c) => ['Tokyo', 'Beijing', 'Paris', 'London', 'New York', 'Sydney', 'Dubai', 'Moscow'].includes(c.nameEn));

export function getCityTime(city: City, now: Date) {
  return now.toLocaleTimeString('zh-CN', {
    timeZone: city.tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export function getCityOffset(city: City, now: Date) {
  const utcStr = now.toLocaleString('en-US', { timeZone: 'UTC' });
  const cityStr = now.toLocaleString('en-US', { timeZone: city.tz });
  const diff = (new Date(cityStr).getTime() - new Date(utcStr).getTime()) / 3600000;
  const sign = diff >= 0 ? '+' : '';
  return `UTC${sign}${diff}`;
}
