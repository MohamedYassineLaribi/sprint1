import { Routes } from '@angular/router';
import { Etudiants } from './etudiants/etudiants';
import { AddEtudiants } from './add-etudiants/add-etudiants';
import { UpdateEtudiant } from './update-etudiant/update-etudiant';
export const routes: Routes = [
    {path : "etudiants", component: Etudiants},
    {path :"add-etudiants", component : AddEtudiants},
    {path : "updateEtudiant/:id", component : UpdateEtudiant},
    {path : "", redirectTo: "etudiants", pathMatch: "full"}
    
];