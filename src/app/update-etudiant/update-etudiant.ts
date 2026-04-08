import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Etudiant, Classe } from '../model/etudiant.model';
import { EtudiantService } from '../services/etudiant';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-update-etudiant',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './update-etudiant.html',
  styleUrl: './update-etudiant.css'
})
export class UpdateEtudiant implements OnInit {
  currentEtudiant: Etudiant = {};
  classes: Classe[] = [];
  errorMessage: string = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private etudiantService: EtudiantService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.activatedRoute.snapshot.params['id']);

    // Charger les classes disponibles
    this.etudiantService.listeClasses().subscribe({
      next: (data) => this.classes = data,
      error: (err) => this.errorMessage = 'Impossible de charger les classes : ' + err.message
    });

    // Charger l'étudiant à modifier
    this.etudiantService.consulterEtudiant(id).subscribe({
      next: (data) => {
        this.currentEtudiant = data;
        // Convertir dateNaissance en format yyyy-MM-dd pour l'input date
        if (data.dateNaissance) {
          this.currentEtudiant.dateNaissance = data.dateNaissance.toString().substring(0, 10);
        }
      },
      error: (err) => this.errorMessage = 'Étudiant introuvable : ' + err.message
    });
  }

  updateEtudiant(): void {
    if (this.currentEtudiant && this.currentEtudiant.idEtudiant) {
      this.etudiantService.updateEtudiant(this.currentEtudiant.idEtudiant, this.currentEtudiant).subscribe({
        next: () => this.router.navigate(['/etudiants']),
        error: (err) => this.errorMessage = 'Erreur lors de la mise à jour : ' + err.message
      });
    }
  }
}
