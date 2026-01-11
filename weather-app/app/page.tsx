"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Droplet, Droplets, Search, Thermometer, Wind } from "lucide-react";
import { getWeatherData } from "./actions";
import { useState } from "react";
import { WeatherData } from "@/types/weather";
import { CardContent } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { useFormStatus } from "react-dom";
import { motion } from "framer-motion"

export function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type = "submit" disabled={pending}>
      <Search className= {`w-4 h-4 ${pending ? "animate-spin": ""}`}/>
    </Button>
  )
}
export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string>("");
  const handleSearch = async (formData: FormData) => {
    const city = formData.get("city") as string;
    const { data, error: weatherError } = await getWeatherData(city);
    if(data){
      setWeather(data);
      setError("");
    }
    if(weatherError){
      setWeather(null);
      setError(weatherError);
    }
  };
  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from sky-400 to to-blue-500 p-4 flex items-center justify-center">
        <div className="w-full max-w-md space-y-4">
          <form action={handleSearch} className="flex gap-1">
            <Input
              name="city"
              type="text"
              placeholder="Enter city name..."
              className="bg-white/90"
              required
            />
            <SubmitButton />
          </form>
          {error && (
            <motion.div
            initial = {{opacity:0, y : 10}}
            animate = {{opacity:1, y: 0}}
            exit = {{opacity:0}}
             className="bg-red-400 text-2xl font-bold text-center">{error}</motion.div>
          )}
          {weather && (
            <motion.div
            initial = {{opacity:0, y : 10}}
            animate = {{opacity:1, y: 0}}
            exit = {{opacity:0}}
            transition={{duration:0.3}}
            >
              <Card className="bg-white/50 backdrop-blur">
                <CardContent>
                
                <div className="text-center mb-4">
                <div className="font-bold text-2xl">
                  {weather.name}
                </div>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <img
  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
  alt={weather.weather[0].description}
  width={128}
  height={128}
/>
                    <div className="text-4xl font-bold">{Math.round(weather.main.temp)}C</div>
                  </div>
                  <div className="text-3xl capitalize">{weather.weather[0].description}</div>
                </div>
                 <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="text-center">
                    <Thermometer className="w-6 h-6 text-orange-500 mx-auto" />
                    <div className="mt-2">
                        Feels like
                    </div>
                    <div className="font-semibold">{Math.round(weather.main.feels_like)}</div>
                  </div>
                  <div className="text-center">
                    <Droplets className="w-6 h-6 text-orange-500 mx-auto" />
                    <div className="mt-2">
                        HUmidity
                    </div>
                    <div className="font-semibold">{Math.round(weather.main.humidity)}</div>
                  </div>
                  <div className="text-center">
                    <Wind className="w-6 h-6 text-orange-500 mx-auto" />
                    <div className="mt-2">
                        Wind Speed
                    </div>
                    <div className="font-semibold">{Math.round(weather.wind.speed)} m/s</div>
                  </div>
                  </div> 
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
