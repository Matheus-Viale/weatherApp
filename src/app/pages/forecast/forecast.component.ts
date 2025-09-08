import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { WeatherService } from '../../services/weather.service';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { CityOption } from '../../utils/navigation';
import { CurrentWeatherCardComponent } from '../../components/current-weather-card/current-weather-card.component';
import { NavButtonComponent } from '../../components/nav-button/nav-button.component';

@Component({
  selector: 'app-forecast',
  standalone: true,
  imports: [SearchBarComponent, CommonModule, CurrentWeatherCardComponent, NavButtonComponent],
  templateUrl: './forecast.component.html',
  styleUrls: ['./forecast.component.css']
})
export class ForecastComponent implements OnInit {
  forecastData: any;
  forecastCity: CityOption | null = null;
  backgroundVideo: string | null = null;
  nextDaysForecast: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private weatherService: WeatherService
  ) {}

  //Pega os parametrôs na URL, busca na API e usa os demais para gerar o nome correto (API retorna nome de bairros/regiões próximas da cidade)
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const lat = params['lat'];
      const lon = params['lon'];
      if (lat && lon) {
        this.weatherService.getForecastByCoordinates(lat, lon).subscribe(data => {
          this.forecastData = data;
          this.backgroundVideo = this.weatherService.getBackgroundVideo(this.forecastData);
          this.forecastCity = {
            name: params['name'],
            state: params['state'],
            country: params['country'],
            lat: +lat,
            lon: +lon
          };
        });
        this.weatherService.getForecastNextDays(lat, lon).subscribe(data => {
          this.processNextDaysForecast(data.list);
        });
      }
    });
  }

  // Ajusta as informações da data e mantém apenas os 5 primeiros dias do retorno da API 
  processNextDaysForecast(forecastList: any[]) {
    const dailyForecast = new Map<string, any[]>();
  
    forecastList.forEach(item => {
      const date = item.dt_txt.split(' ')[0]; // Pega a data YYYY-MM-DD
      if (!dailyForecast.has(date)) {
        dailyForecast.set(date, []);
      }
      dailyForecast.get(date)!.push(item);
    });
  
    // Pega a previsão apenas dos próximos 5 dias
    this.nextDaysForecast = Array.from(dailyForecast.entries()).slice(0, 5).map(([date, values]) => ({
      date: this.formatDate(date),
      main: values[0].main,
      weather: values[0].weather[0]
    }));
  }

  // Formata a data do formato númerico para escrito em pt-br
  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(date);
  }
}
