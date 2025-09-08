import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CityOption } from '../../utils/navigation';

@Component({
  selector: 'app-current-weather-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './current-weather-card.component.html',
  styleUrls: ['./current-weather-card.component.css']
})
export class CurrentWeatherCardComponent {
  @Input() weatherData: any;
  @Input() title: string = 'Clima Atual';
  @Input() forecastCity?: CityOption | null;
}