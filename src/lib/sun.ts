// NOAA Solar Calculator — simplified sunrise/sunset
// https://gml.noaa.gov/grad/solcalc/

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}
function toDeg(rad: number) {
  return (rad * 180) / Math.PI;
}

function dayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / 86400000);
}

export interface SunTimes {
  sunrise: Date;
  sunset: Date;
  dayLength: string;
}

export function calcSun(lat: number, lng: number, date: Date): SunTimes {
  const doy = dayOfYear(date);
  const year = date.getFullYear();

  const gamma = ((2 * Math.PI) / (year % 4 === 0 ? 366 : 365)) * (doy - 1 + 0.5);

  const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) - 0.014615 * Math.cos(2 * gamma) - 0.04089 * Math.sin(2 * gamma));

  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const latRad = toRad(lat);
  const cosHa = Math.cos(toRad(90.833)) / (Math.cos(latRad) * Math.cos(decl)) - Math.tan(latRad) * Math.tan(decl);

  if (cosHa > 1) {
    const noon = calcNoon(eqTime, lng, date);
    return { sunrise: noon, sunset: noon, dayLength: '00:00' };
  }
  if (cosHa < -1) {
    const noon = calcNoon(eqTime, lng, date);
    return { sunrise: noon, sunset: noon, dayLength: '24:00' };
  }

  const ha = toDeg(Math.acos(cosHa));

  const sunriseMin = 720 - 4 * (lng + ha) - eqTime;
  const sunsetMin = 720 - 4 * (lng - ha) - eqTime;

  const sunrise = minutesToDate(sunriseMin, date);
  const sunset = minutesToDate(sunsetMin, date);

  const dayLenMin = sunsetMin - sunriseMin;
  const dlH = Math.floor(dayLenMin / 60);
  const dlM = Math.round(dayLenMin % 60);

  return {
    sunrise,
    sunset,
    dayLength: `${String(dlH).padStart(2, '0')}:${String(dlM).padStart(2, '0')}`,
  };
}

function calcNoon(eqTime: number, lng: number, date: Date): Date {
  const noonMin = 720 - 4 * lng - eqTime;
  return minutesToDate(noonMin, date);
}

function minutesToDate(minutes: number, date: Date): Date {
  const d = new Date(date);
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCMinutes(Math.round(minutes));
  return d;
}
