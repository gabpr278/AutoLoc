const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/voitures', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'voitures.html'));
});

app.get('/reservation', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'reservation.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Base de données simulée enrichie
const voitures = [
  { id: 1, nom: 'Peugeot 208', categorie: 'Citadine', prix: 35, places: 5, boite: 'Manuelle', carburant: 'Essence', image: 'p208',
    description: 'Citadine dynamique et polyvalente, parfaite pour la ville et les escapades du week-end. Elle offre un confort moderne et une faible consommation.',
    equipements: ['Climatisation', 'Bluetooth', 'Régulateur de vitesse', 'Apple CarPlay'],
    kilometrage: '25 000 km', puissance: '100 ch' },
  { id: 2, nom: 'Renault Clio', categorie: 'Citadine', prix: 32, places: 5, boite: 'Manuelle', carburant: 'Essence', image: 'clio',
    description: 'La référence des citadines françaises. Spacieuse, confortable et dotée des dernières technologies de sécurité. Idéale pour vos trajets quotidiens.',
    equipements: ['Climatisation', 'Bluetooth', 'Radars de recul', 'Écran tactile'],
    kilometrage: '18 000 km', puissance: '90 ch' },
  { id: 3, nom: 'BMW Série 3', categorie: 'Berline', prix: 75, places: 5, boite: 'Automatique', carburant: 'Diesel', image: 'bmw3',
    description: 'Berline premium offrant un plaisir de conduite exceptionnel. Finitions haut de gamme, insonorisation parfaite et motorisation puissante.',
    equipements: ['Intérieur Cuir', 'GPS Intégré', 'Caméra 360°', 'Sièges chauffants', 'Boîte Auto 8 rapports'],
    kilometrage: '45 000 km', puissance: '190 ch' },
  { id: 4, nom: 'Mercedes Classe C', categorie: 'Berline', prix: 85, places: 5, boite: 'Automatique', carburant: 'Diesel', image: 'mercc',
    description: 'L\'élégance et le confort à l\'état pur. Cette berline vous assure des voyages en toute sérénité avec ses aides à la conduite de pointe.',
    equipements: ['Intérieur Cuir', 'Toit ouvrant panoramique', 'Système audio Burmester', 'Conduite semi-autonome'],
    kilometrage: '32 000 km', puissance: '194 ch' },
  { id: 5, nom: 'Dacia Duster', categorie: 'SUV', prix: 55, places: 5, boite: 'Manuelle', carburant: 'Diesel', image: 'duster',
    description: 'Le SUV robuste et accessible. Son habitabilité généreuse et sa garde au sol surélevée en font le compagnon idéal pour l\'aventure.',
    equipements: ['Climatisation automatique', 'Caméra de recul', 'Apple CarPlay / Android Auto', 'Barres de toit'],
    kilometrage: '55 000 km', puissance: '115 ch' },
  { id: 6, nom: 'Tesla Model 3', categorie: 'Électrique', prix: 95, places: 5, boite: 'Automatique', carburant: 'Électrique', image: 'tesla3',
    description: 'La révolution électrique par excellence. Accélération fulgurante, silence absolu et autonomie généreuse pour un confort inégalé.',
    equipements: ['Autopilot', 'Écran 15 pouces', 'Toit vitré panoramique', 'Accès Superchargeurs', 'Intérieur Premium blanc'],
    kilometrage: '12 000 km', puissance: '325 ch' },
];

app.get('/voiture/:id', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'details.html'));
});

// API - liste des voitures
app.get('/api/voitures', (req, res) => {
  res.json(voitures);
});

// API - détails d'une voiture
app.get('/api/voitures/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const voiture = voitures.find(v => v.id === id);
  if (voiture) {
    res.json(voiture);
  } else {
    res.status(404).json({ success: false, message: 'Voiture introuvable' });
  }
});

// API - réservation
app.post('/api/reservation', (req, res) => {
  const { nom, email, voiture, dateDebut, dateFin } = req.body;
  if (!nom || !email || !voiture || !dateDebut || !dateFin) {
    return res.status(400).json({ success: false, message: 'Tous les champs sont requis.' });
  }
  console.log(`Réservation reçue : ${nom} – ${voiture} du ${dateDebut} au ${dateFin}`);
  res.json({ success: true, message: `Réservation confirmée pour ${nom} !`, reference: 'REF-' + Date.now() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`AutoLoc server running on http://localhost:${PORT}`);
});
