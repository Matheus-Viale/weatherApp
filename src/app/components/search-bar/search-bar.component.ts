import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, of } from 'rxjs';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatOptionModule } from '@angular/material/core';
import { WeatherService } from '../../services/weather.service';
import { MatButtonModule } from '@angular/material/button';
import { CityOption, handleCitySearch } from '../../utils/navigation';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatInputModule,
    MatOptionModule,
    MatButtonModule
  ],
  templateUrl: './search-bar.component.html'
})
export class SearchBarComponent {
  @Output() search = new EventEmitter<CityOption>();
  cityControl = new FormControl<string | CityOption | null>(null);


  //Chama a API para preencher o autocomplete
  filteredCities$ = this.cityControl.valueChanges.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(value =>
      (typeof value === 'string' && value.length > 2)
        ? this.weatherService.searchCities(value)
        : of([])
    )
  );

  constructor(
    private weatherService: WeatherService,
    private router: Router
  ) {}

  //Ajusta a visualização do nome do local (devido a vir nome de regiões e bairros próximos na API, podendo gerar confusão)
  displayFn(city: CityOption): string {
    return city ? `${city.name}${city.state ? ', ' + city.state : ''} - ${city.country}` : '';
  }
  
  //Chama o handler ao selecionar uma opção no "select" e reseta o campo
  onOptionSelected(option: CityOption) {
    handleCitySearch(this.router, option);
    this.cityControl.reset();
  }
}
