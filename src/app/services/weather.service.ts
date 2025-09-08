import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private apiKey = '45f8d6a48ac2279c8954243037bb47b8';
  private geoUrl = 'https://api.openweathermap.org/geo/1.0/direct';
  private weatherUrl = `https://api.openweathermap.org/data/2.5/weather`;
  private forecastUrl = 'https://api.openweathermap.org/data/2.5/forecast';
  

  constructor(private http: HttpClient) {}

  // Busca as cidades com a string para preencher o autocomplete da Search Bar
  searchCities(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.geoUrl}?q=${query}&limit=5&appid=${this.apiKey}`);
  }

  // Busca o clima atual pelas coordenadas
  getForecastByCoordinates(lat: number, lon: number): Observable<any> {
    return this.http.get<any>(`${this.weatherUrl}?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric&lang=pt_br`);
  }

  // Busca a previsão do tempo pelas coordenadas
  getForecastNextDays(lat: number, lon: number) {
    const url = `${this.forecastUrl}?lat=${lat}&lon=${lon}&units=metric&appid=${this.apiKey}&lang=pt_br`;
    return this.http.get<any>(url);
  }

  // Busca o video de fundo de acordo com o clima (Ids da API)
  getBackgroundVideo(weatherData?: any): string {
    if(weatherData){
      const weatherId = weatherData.weather[0].id;
      const isDaytime = this.isDaytime(weatherData);
    
      if (weatherId >= 200 && weatherId <= 232) {
        return 'assets/videos/thunderstorm.mp4';
      } else if (weatherId >= 300 && weatherId <= 531) {
        return 'assets/videos/rain.mp4';
      } else if (weatherId >= 600 && weatherId <= 622) {
        return 'assets/videos/snow.mp4';
      } else if (weatherId >= 701 && weatherId <= 781) {
        return 'assets/videos/mist.mp4';
      } else if (weatherId === 800) {
        return isDaytime ? 'assets/videos/clear_day.mp4' : 'assets/videos/clear_night.mp4';
      } else if (weatherId >= 801 && weatherId <= 804) {
        return 'assets/videos/clouds.mp4';
      }
    
      // Fallback genérico
      return isDaytime ? 'assets/videos/clear_day.mp4' : 'assets/videos/clear_night.mp4';
    }else{
      return 'assets/videos/clouds.mp4'
    }
    
  }
  
  // Verifica o periodo do dia, caso seja dia ou noite, para o video de fundo ser correspondente
  private isDaytime(weatherData: any): boolean {
    const currentTime = weatherData.dt;
    return currentTime >= weatherData.sys.sunrise && currentTime < weatherData.sys.sunset;
  }
}