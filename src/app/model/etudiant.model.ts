export class Classe {
  idClasse?: number;
  nomClasse?: string;
}

export class Etudiant {
  idEtudiant?: number;
  nomEtudiant?: string;
  prenomEtudiant?: string;
  email?: string;
  dateNaissance?: string;   // ISO string yyyy-MM-dd (compatible avec input[type=date])
  classe?: Classe;
}