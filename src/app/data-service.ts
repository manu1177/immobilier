import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class DataService{

  constructor (private monservice: HttpClient){}
 
    getQui () {
      return this.monservice.get('http://api-immobilier.osengo-tpdwwm-moulins.fr/article.php?id=1', {
        responseType: 'text'
      })
    }

    getOffres () {
      return this.monservice.get('http://api-immobilier.osengo-tpdwwm-moulins.fr/offres.php', {
        responseType: 'text'
      })
  }
    getTypes () {
      return this.monservice.get('http://api-immobilier.osengo-tpdwwm-moulins.fr/types.php', {
        responseType: 'text'
      })
  }
    getVilles () {
      return this.monservice.get('http://api-immobilier.osengo-tpdwwm-moulins.fr/villes.php', {
        responseType: 'text'
      })
  }

    postFormData(formValues: FormData) {
    return this.monservice.post('http://api-immobilier.osengo-tpdwwm-moulins.fr/contact.php', formValues, {
      responseType: 'text'
    });

  }
}




