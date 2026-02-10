import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DataService } from '../../data-service';

@Component({
  selector: 'app-footer-component',
  imports: [ReactiveFormsModule],
  templateUrl: './footer-component.html',
  styleUrl: './footer-component.scss',
})
export class FooterComponent {


formulaire: FormGroup;

  constructor(private fb: FormBuilder, private dataService: DataService) {
    this.formulaire = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      prenom: ['', [Validators.required, Validators.minLength(3)]],
      telephone: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

soumettre(): void {
    if (this.formulaire.valid) {
      console.log('Formulaire valide !');
      console.log(this.formulaire.value);
      const formData = new FormData();
      for(const key in this.formulaire.value) {
        formData.append(key, this.formulaire.value[key]);
      }
      document.getElementById('submitform')?.remove();
      document.getElementById('loader')?.classList.remove('d-none');

      // Pour envoyer mes donnees du formulaire a mon api
      this.dataService.postFormData(formData).subscribe({
        next: (data) => {
          console.log('Succès:', data);
          document.getElementById('loader')?.classList.add('d-none');
          alert('Message envoyé avec succès !');
        },
        error: (error) => {
          console.error('Erreur:', error);
          document.getElementById('loader')?.classList.add('d-none');
          alert('Erreur lors de l\'envoi');
        }
      });

    }
  }




}
