import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { handleCitySearch, CityOption } from '../../utils/navigation';
import { WeatherService } from '../../services/weather.service';
import { CommonModule } from '@angular/common';
import { CurrentWeatherCardComponent } from '../../components/current-weather-card/current-weather-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, SearchBarComponent, CurrentWeatherCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  localWeather: any = null;
  locationError: string | null = null;
  backgroundVideo: string | null = 'assets/videos/clouds.mp4';
  

  constructor(private router: Router, private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.getUserLocationWeather();
  }

  // Pega a localização do navegador, busca as informações do clima na API e preenche de acordo, retorna erro caso geolocation seja recusada ou erro genérico
  getUserLocationWeather() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        position => {
          const { latitude, longitude } = position.coords;
          this.weatherService.getForecastByCoordinates(latitude, longitude)
            .subscribe(data => {
              this.localWeather = data
              this.backgroundVideo = this.weatherService.getBackgroundVideo(this.localWeather);
            });
        },
        error => {
          this.backgroundVideo = this.weatherService.getBackgroundVideo();
          if (error.code === error.PERMISSION_DENIED) {
            this.locationError = 'Você negou o acesso à sua localização.';
          } else {
            this.locationError = 'Não foi possível obter sua localização.';
          }
        }
      );
    } else {
      this.locationError = 'Geolocalização não é suportada pelo seu navegador.';
    }
  }
}
