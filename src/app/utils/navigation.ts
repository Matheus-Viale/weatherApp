import { Router } from '@angular/router';

// Definindo a tipagem CityOption
export interface CityOption {
  name: string;
  state?: string;
  country: string;
  lat: number;
  lon: number;
}

// Função para redirecionar para a rota de forecast utilizando latitude e longitude via queryParams
export function handleCitySearch(router: Router, city: CityOption) {
  router.navigate(['/forecast'], {
    queryParams: {
      lat: city.lat,
      lon: city.lon,
      name: city.name,
      state: city.state,
      country: city.country
    }
  });
}
