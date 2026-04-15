import type { Pizza, Categorie } from '@/types';

export const categories: Categorie[] = [
  'Tomate Fromage',
  'Tomate Poisson',
  'Tomate Viande & Charcuterie',
  'Tomate Légumes',
  'Crème Fraîche',
  'Dessert'
];

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

export const pizzas: Pizza[] = [
  {
    id: 'margherita',
    nom: 'Margherita',
    categorie: 'Tomate Fromage',
    description: 'La classique italienne, simple et généreuse.',
    ingredients: ['Sauce tomate', 'Mozzarella', 'Basilic frais', "Huile d'olive"],
    image: img('1574071318508-1cdbab80d002'),
    tailles: [{ taille: 'Moyenne 29cm', prix: 10 }, { taille: 'Grande 33cm', prix: 13 }],
    populaire: true,
    vegetarienne: true
  },
  {
    id: 'reine',
    nom: 'Reine',
    categorie: 'Tomate Viande & Charcuterie',
    description: 'Jambon et champignons, le duo intemporel.',
    ingredients: ['Sauce tomate', 'Mozzarella', 'Jambon', 'Champignons'],
    image: img('1565299624946-b28f40a0ae38'),
    tailles: [{ taille: 'Moyenne 29cm', prix: 12 }, { taille: 'Grande 33cm', prix: 15 }],
    populaire: true
  },
  {
    id: 'quatre-fromages',
    nom: '4 Fromages',
    categorie: 'Tomate Fromage',
    description: 'Un quatuor fondant pour amateurs de fromage.',
    ingredients: ['Sauce tomate', 'Mozzarella', 'Chèvre', 'Bleu', 'Emmental'],
    image: img('1513104890138-7c749659a591'),
    tailles: [{ taille: 'Moyenne', prix: 13 }, { taille: 'Grande', prix: 16 }],
    vegetarienne: true
  },
  {
    id: 'anchois',
    nom: 'Anchois',
    categorie: 'Tomate Poisson',
    description: 'Anchois, olives noires, un goût méditerranéen marqué.',
    ingredients: ['Sauce tomate', 'Mozzarella', 'Anchois', 'Olives noires', 'Câpres'],
    image: img('1604382354936-07c5d9983bd3'),
    tailles: [{ taille: 'Moyenne', prix: 12 }, { taille: 'Grande', prix: 15 }]
  },
  {
    id: 'saumon',
    nom: 'Saumon',
    categorie: 'Tomate Poisson',
    description: 'Saumon fumé, crème et aneth frais.',
    ingredients: ['Base tomate', 'Mozzarella', 'Saumon fumé', 'Aneth', 'Citron'],
    image: img('1571997478779-2adcbbe9ab2f'),
    tailles: [{ taille: 'Moyenne', prix: 14 }, { taille: 'Grande', prix: 17 }]
  },
  {
    id: 'chorizo',
    nom: 'Chorizo',
    categorie: 'Tomate Viande & Charcuterie',
    description: 'Chorizo piquant et poivrons grillés.',
    ingredients: ['Sauce tomate', 'Mozzarella', 'Chorizo', 'Poivrons', 'Oignons'],
    image: img('1590947132387-155cc02f3212'),
    tailles: [{ taille: 'Moyenne', prix: 13 }, { taille: 'Grande', prix: 16 }],
    epicee: true
  },
  {
    id: 'bolognaise',
    nom: 'Bolognaise',
    categorie: 'Tomate Viande & Charcuterie',
    description: 'Viande de bœuf mijotée façon maison.',
    ingredients: ['Sauce tomate', 'Mozzarella', 'Bœuf haché', 'Oignons', 'Herbes'],
    image: img('1628840042765-356cda07504e'),
    tailles: [{ taille: 'Moyenne', prix: 13 }, { taille: 'Grande', prix: 16 }]
  },
  {
    id: 'vegetarienne',
    nom: 'Végétarienne',
    categorie: 'Tomate Légumes',
    description: 'Légumes du marché grillés et mozzarella.',
    ingredients: ['Sauce tomate', 'Mozzarella', 'Courgettes', 'Aubergines', 'Poivrons', 'Oignons'],
    image: img('1593560708920-61dd98c46a4e'),
    tailles: [{ taille: 'Moyenne', prix: 12 }, { taille: 'Grande', prix: 15 }],
    vegetarienne: true,
    populaire: true
  },
  {
    id: 'chevre-miel',
    nom: 'Chèvre Miel',
    categorie: 'Crème Fraîche',
    description: 'Crème fraîche, chèvre chaud, filet de miel et noix.',
    ingredients: ['Crème fraîche', 'Mozzarella', 'Chèvre', 'Miel', 'Noix'],
    image: img('1571066811602-716837d681de'),
    tailles: [{ taille: 'Moyenne', prix: 13 }, { taille: 'Grande', prix: 16 }],
    vegetarienne: true,
    populaire: true
  },
  {
    id: 'savoyarde',
    nom: 'Savoyarde',
    categorie: 'Crème Fraîche',
    description: 'Reblochon, lardons et pommes de terre.',
    ingredients: ['Crème fraîche', 'Mozzarella', 'Reblochon', 'Lardons', 'Pommes de terre', 'Oignons'],
    image: img('1548369937-47519962c11a'),
    tailles: [{ taille: 'Moyenne', prix: 14 }, { taille: 'Grande', prix: 17 }]
  },
  {
    id: 'nutella',
    nom: 'Nutella',
    categorie: 'Dessert',
    description: 'Pâte à pizza moelleuse et Nutella fondant.',
    ingredients: ['Pâte', 'Nutella', 'Sucre glace'],
    image: img('1626700051175-6818013e1d4f'),
    tailles: [{ taille: 'Moyenne', prix: 9 }, { taille: 'Grande', prix: 12 }],
    vegetarienne: true
  },
  {
    id: 'nutella-banane',
    nom: 'Nutella Banane',
    categorie: 'Dessert',
    description: 'Gourmandise Nutella et banane fraîche.',
    ingredients: ['Pâte', 'Nutella', 'Banane', 'Sucre glace'],
    image: img('1586985289906-406988974504'),
    tailles: [{ taille: 'Moyenne', prix: 10 }, { taille: 'Grande', prix: 13 }],
    vegetarienne: true
  }
];
