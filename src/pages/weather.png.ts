import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = async () => {
  const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
  forecastUrl.searchParams.set("latitude", "-38.1387");
  forecastUrl.searchParams.set("longitude", "176.2452");
  forecastUrl.searchParams.set("timezone", "Pacific/Auckland");
  forecastUrl.searchParams.set("forecast_hours", "1");
  forecastUrl.searchParams.set("hourly", "weather_code,is_day");

  const forecastRes = await fetch(forecastUrl);
  const data = await forecastRes.json();
  const code = data.hourly.weather_code[0] as keyof typeof ICON_MAPPINGS;
  const isDay = !!data.hourly.is_day[0];

  const iconUrl = new URL("https://openweathermap.org/img/wn/");
  iconUrl.pathname += ICON_MAPPINGS[code] + (isDay ? "d" : "n") + "@2x.png";

  const iconRes = await fetch(iconUrl);

  return new Response(iconRes.body, {
    status: iconRes.status,
    headers: {
      "Content-Type": iconRes.headers.get("Content-Type") ?? "image/png",
      "Cache-Control": "public, max-age=300, s-maxage=900, stale-while-revalidate=60",
    },
  });
};

const ICON_MAPPINGS = {
  0: "01",
  1: "01",
  2: "02",
  3: "02",
  45: "50",
  48: "50",
  51: "09",
  53: "09",
  55: "09",
  56: "09",
  57: "09",
  61: "10",
  63: "10",
  65: "10",
  66: "10",
  67: "10",
  71: "13",
  73: "13",
  75: "13",
  77: "13",
  80: "09",
  81: "09",
  82: "09",
  85: "13",
  86: "13",
  95: "11",
  96: "11",
  99: "11",
};
