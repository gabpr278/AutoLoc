# AutoLoc – Site de location de voitures
## Projet INFRA Ynov Bachelor 1 – Étape 2

---

## Structure du projet

```
carrental/
├── app.js              ← Serveur Node.js (Express)
├── package.json
└── public/
    ├── index.html      ← Page d'accueil
    ├── voitures.html   ← Catalogue avec filtres
    ├── reservation.html← Formulaire de réservation
    ├── contact.html    ← Page contact
    └── style.css       ← Styles complets
```

---

## Déploiement sur la VM Ubuntu Server

### 1. Copier les fichiers sur la VM
```bash
# Depuis ta machine (remplace l'IP)
scp -r carrental/ user@192.168.50.10:/var/www/nodeapp/
```

### 2. Installer les dépendances
```bash
cd /var/www/nodeapp/carrental
npm install
```

### 3. Lancer avec PM2
```bash
pm2 start app.js --name autoloc
pm2 save
pm2 startup
```

### 4. Vérifier que ça tourne
```bash
pm2 status
curl http://localhost:3000
```

---

## Routes disponibles

| Route | Description |
|-------|-------------|
| GET / | Page d'accueil |
| GET /voitures | Catalogue des véhicules |
| GET /reservation | Formulaire de réservation |
| GET /contact | Page de contact |
| GET /api/voitures | API JSON – liste des voitures |
| POST /api/reservation | API – soumettre une réservation |

---

## Configuration Nginx (reverse proxy)

Fichier : `/etc/nginx/sites-available/nodeapp`

```nginx
server {
    listen 443 ssl;
    server_name app.monentreprise.local;

    ssl_certificate     /etc/nginx/ssl/monentreprise.crt;
    ssl_certificate_key /etc/nginx/ssl/monentreprise.key;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

server {
    listen 80;
    server_name app.monentreprise.local;
    return 301 https://$host$request_uri;
}
```

---

## Accès depuis le réseau

Ajoute dans `C:\Windows\System32\drivers\etc\hosts` :
```
192.168.50.10   app.monentreprise.local
192.168.50.10   wordpress.monentreprise.local
```

Puis accède à :
- https://app.monentreprise.local → Site AutoLoc (Node.js)
- https://wordpress.monentreprise.local → WordPress
