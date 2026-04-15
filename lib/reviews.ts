export interface Review { nom: string; note: number; date: string; texte: string; }

export const reviews: Review[] = [
  { nom: 'Camille R.', note: 5, date: 'Mars 2026', texte: "Les meilleures pizzas d'Aubignan ! La pâte est fine, croustillante et les ingrédients vraiment frais." },
  { nom: 'Julien M.', note: 5, date: 'Février 2026', texte: "Service rapide, pizzaiolo adorable et la Chèvre Miel est une tuerie. Je recommande les yeux fermés." },
  { nom: 'Sophie L.', note: 5, date: 'Janvier 2026', texte: "On commande chaque vendredi en famille. Toujours impeccable, chaud et généreux." },
  { nom: 'Marc D.', note: 4, date: 'Mars 2026', texte: "Rapport qualité-prix excellent. La Savoyarde est un régal, on sent le vrai reblochon." },
  { nom: 'Élodie B.', note: 5, date: 'Décembre 2025', texte: "Accueil chaleureux et pizzas artisanales. On se croirait en Italie au cœur du Vaucluse." },
  { nom: 'Thomas P.', note: 5, date: 'Novembre 2025', texte: "Livraison à Aubignan en moins de 25 minutes, toujours chaud. La Reine est parfaite." },
  { nom: 'Léa V.', note: 5, date: 'Octobre 2025', texte: "La Margherita simple et parfaite, comme je l'aime. Bravo à toute l'équipe d'AubiPizza !" },
  { nom: 'Kevin T.', note: 4, date: 'Mars 2026', texte: "Très bonnes pizzas, pâte à tomber. Juste un peu d'attente le samedi soir mais ça vaut le coup." }
];
