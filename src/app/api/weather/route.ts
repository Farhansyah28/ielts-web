export type EdinburghWeatherKind =
  | 'clear'
  | 'cloudy'
  | 'fog'
  | 'rain'
  | 'snow'
  | 'storm';

export interface EdinburghWeatherPayload {
  condition: EdinburghWeatherKind;
  label: string;
  tempC: number | null;
  live: boolean;
}

function mapWmoCode(code: number): { condition: EdinburghWeatherKind; label: string } {
  if (code === 0 || code === 1) return { condition: 'clear', label: 'Clear Sky' };
  if (code === 2 || code === 3) return { condition: 'cloudy', label: 'Overcast' };
  if (code === 45 || code === 48) return { condition: 'fog', label: 'Edinburgh Haar' };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { condition: 'rain', label: code < 60 ? 'Light Drizzle' : 'Rain' };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { condition: 'snow', label: 'Snow' };
  }
  if (code >= 95) return { condition: 'storm', label: 'Thunderstorm' };
  return { condition: 'cloudy', label: 'Overcast' };
}

export async function GET() {
  try {
    const res = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=55.9533&longitude=-3.1883&current=weather_code,temperature_2m',
      {
        next: { revalidate: 900 },
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) throw new Error(`Open-Meteo HTTP ${res.status}`);
    const data = (await res.json()) as {
      current?: { weather_code?: number; temperature_2m?: number };
    };
    const code = data.current?.weather_code ?? 3;
    const temp =
      typeof data.current?.temperature_2m === 'number'
        ? Math.round(data.current.temperature_2m)
        : null;
    const mapped = mapWmoCode(code);
    const payload: EdinburghWeatherPayload = {
      condition: mapped.condition,
      label: mapped.label,
      tempC: temp,
      live: true,
    };
    return Response.json(payload);
  } catch {
    return Response.json({
      condition: 'cloudy',
      label: 'Edinburgh Mist',
      tempC: null,
      live: false,
    } satisfies EdinburghWeatherPayload);
  }
}
