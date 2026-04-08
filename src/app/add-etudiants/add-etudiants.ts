import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Etudiant, Classe } from '../model/etudiant.model';
import { EtudiantService } from '../services/etudiant';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-add-etudiants',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './add-etudiants.html',
  styleUrl: './add-etudiants.css'
})
export class AddEtudiants implements OnInit {
  newEtudiant: Etudiant = { classe: new Classe() };
  classes: Classe[] = [];
  errorMessage: string = '';

  constructor(private etudiantService: EtudiantService, private router: Router) {}

  ngOnInit(): void {
    this.etudiantService.listeClasses().subscribe({
      next: (data) => this.classes = data,
      error: (err) => this.errorMessage = 'Impossible de charger les classes : ' + err.message
    });
  }

  addEtudiant(): void {
    this.etudiantService.ajouterEtudiant(this.newEtudiant).subscribe({
      next: () => this.router.navigate(['/etudiants']),
      error: (err) => this.errorMessage = 'Erreur lors de l\'ajout : ' + err.message
    });
  }
}
