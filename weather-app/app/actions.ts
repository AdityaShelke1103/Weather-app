"use server";

import { WeatherData } from "@/types/weather";
import { z } from "zod";

const weatherSchema = z.object({
  name: z.string(),

  main: z.object({
    temp: z.number(),
    humidity: z.number(),
    feels_like: z.number(),
  }),

  weather: z.array(
    z.object({
      main: z.string(),
      description: z.string(),
      icon: z.string(),
    })
  ),

  wind: z.object({
    speed: z.number(),
    deg: z.number(),
  }),
});

type WeatherResponse = {
  data: WeatherData | null;
  error: string | null;
};

export async function getWeatherData(
  city: string
): Promise<WeatherResponse> {
  try {
    if (!city.trim()) {
      return {
        data: null,
        error: "City name is required",
      };
    }

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${process.env.OPENWEATHERMAP_API_KEY}`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      return {
        data: null,
        error: "City not found",
      };
    }

    const rawData = await res.json();
    const data = weatherSchema.parse(rawData);

    return {
      data,
      error: null,
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        data: null,
        error: "Invalid weather data",
      };
    } else {
      return {
        data: null,
        error: "Error 40404040404040",
      };
    }
  }
}
