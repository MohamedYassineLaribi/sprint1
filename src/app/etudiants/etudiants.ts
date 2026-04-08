import { Component, OnInit } from '@angular/core';
import { Etudiant } from '../model/etudiant.model';
import { CommonModule } from '@angular/common';
import { EtudiantService } from '../services/etudiant';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-etudiants',
  imports: [CommonModule, RouterLink],
  templateUrl: './etudiants.html',
  styleUrl: './etudiants.css'
})
export class Etudiants implements OnInit {
  etudiants: Etudiant[] = [];
  errorMessage: string = '';

  constructor(private etudiantService: EtudiantService) {}

  ngOnInit(): void {
    this.loadEtudiants();
  }

  loadEtudiants(): void {
    this.etudiantService.listeEtudiants().subscribe({
      next: (data) => this.etudiants = data,
      error: (err) => this.errorMessage = 'Erreur lors du chargement des étudiants : ' + err.message
    });
  }

  supprimerEtudiant(etud: Etudiant): void {
    const conf = confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ?');
    if (conf && etud.idEtudiant) {
      this.etudiantService.supprimerEtudiant(etud.idEtudiant).subscribe({
        next: () => this.loadEtudiants(),
        error: (err) => this.errorMessage = 'Erreur lors de la suppression : ' + err.message
      });
    }
  }
}
