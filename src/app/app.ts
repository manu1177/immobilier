import { Component, signal } from '@angular/core';

import { HeaderComponent } from './components/header-component/header-component';
import { QuiComponent } from './components/qui-component/qui-component';
import { DataService } from './data-service';
import { AuthService } from './services/auth-service.ts';
import { SliderComponent } from './components/slider-component/slider-component';
import { FooterComponent } from './components/footer-component/footer-component';

@Component({
  selector: 'app-root',
  imports: [ HeaderComponent, QuiComponent, SliderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title : string = 'immobilier';

dataarticle1= signal<any>([]);
dataoffres= signal<any>([]);
datatypes= signal<any>([]);
datavilles= signal<any>([]);




constructor (private data: DataService, private authService: AuthService){

      this.authService.fetchJwtToken().subscribe({
      next: () => {},
      error: (err) => {
      console.error('Impossible de récupérer le JWT');
      console.log(err);
      }
  });



    // On appelle la méthode getJsonData() de mon data-service.ts
    this.data.getQui().subscribe({
      next: (response) => {
        let result = JSON.parse(response);
        // Assignation des valeurs directement avec la clé du tableau JSON
        // Plutôt qu'un push pour qu'Angular détecte bien le changement.
        this.dataarticle1.set(result);
     
      },
      // Si on a eu une erreur lors de la requête HTTP, on log l'erreur en console
      error: (err) => console.error('Erreur API :', err)
    });

    // On appelle la méthode getJsonData() de mon data-service.ts
    this.data.getOffres().subscribe({
      next: (response) => {
        let result = JSON.parse(response);
        // Assignation des valeurs directement avec la clé du tableau JSON
        // Plutôt qu'un push pour qu'Angular détecte bien le changement.
        this.dataoffres.set(result);
     
      },
      // Si on a eu une erreur lors de la requête HTTP, on log l'erreur en console
      error: (err) => console.error('Erreur API :', err)
    });

    // On appelle la méthode getJsonData() de mon data-service.ts
    this.data.getTypes().subscribe({
      next: (response) => {
        let result = JSON.parse(response);
        // Assignation des valeurs directement avec la clé du tableau JSON
        // Plutôt qu'un push pour qu'Angular détecte bien le changement.
        this.datatypes.set(result);
     
      },
      // Si on a eu une erreur lors de la requête HTTP, on log l'erreur en console
      error: (err) => console.error('Erreur API :', err)
    });

    // On appelle la méthode getJsonData() de mon data-service.ts
    this.data.getVilles().subscribe({
      next: (response) => {
        let result = JSON.parse(response);
        // Assignation des valeurs directement avec la clé du tableau JSON
        // Plutôt qu'un push pour qu'Angular détecte bien le changement.
        this.datavilles.set(result);
     
      },
      // Si on a eu une erreur lors de la requête HTTP, on log l'erreur en console
      error: (err) => console.error('Erreur API :', err)
    });

}

}
