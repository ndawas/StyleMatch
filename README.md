# StyleMatch — Proxy Perfect Corp API

## Pourquoi ce proxy ?
L'API Perfect Corp bloque les appels directs depuis un navigateur (CORS).
Ce proxy Node.js tourne en local et relaie les requêtes côté serveur.

## Lancement (30 secondes)

### Prérequis
- Node.js installé (vérifiez avec `node -v`)
- Si pas installé : https://nodejs.org

### Démarrer le proxy
```bash
node server.js
```
Vous verrez :
```
✅ StyleMatch Proxy démarré sur http://localhost:3001
```

### Puis ouvrez index.html dans votre navigateur
L'app StyleMatch détectera automatiquement le proxy et l'utilisera.

## Comment ça marche
Toutes les requêtes vers l'API Perfect Corp passent par :
```
Browser → http://localhost:3001/proxy?path=/s2s/v1.0/... → perfectcorp.com
```

## Arrêter
Ctrl+C dans le terminal.
