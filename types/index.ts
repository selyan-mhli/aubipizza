export type Categorie =
  | 'Tomate Fromage'
  | 'Tomate Poisson'
  | 'Tomate Viande & Charcuterie'
  | 'Tomate Légumes'
  | 'Crème Fraîche'
  | 'Dessert';

export interface Taille { taille: string; prix: number; }

export interface Pizza {
  id: string;
  nom: string;
  categorie: Categorie;
  description: string;
  ingredients: string[];
  image: string;
  tailles: Taille[];
  populaire?: boolean;
  vegetarienne?: boolean;
  epicee?: boolean;
}

export interface CartItem {
  id: string;
  pizzaId: string;
  nom: string;
  taille: string;
  prix: number;
  quantite: number;
  image: string;
}
