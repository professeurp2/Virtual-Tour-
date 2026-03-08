# Virtual Tour | Instructions de lancement

Ce projet est une application web statique qui utilise des vues à 360° et des modèles 3D. Pour charger correctement les données (CORS), il doit être exécuté via un serveur local.

## Option 1 : VS Code (Recommandé)
1. Installez l'extension **Live Server**.
2. Cliquez sur le bouton **Go Live** en bas à droite de VS Code.
3. Votre navigateur s'ouvrira automatiquement sur l'application.

## Option 2 : Node.js (Terminal)
Si vous avez Node.js installé :
```bash
npx serve
```
Puis ouvrez [http://localhost:3000](http://localhost:3000).

## Option 3 : Python (Terminal)
Si vous avez Python :
```bash
python -m http.server 8000
```
Puis ouvrez [http://localhost:8000](http://localhost:8000).

## Option 4 : Script de secours
Si aucune des options ci-dessus ne fonctionne, lancez simplement :
```bash
node server.js
```
Puis ouvrez [http://localhost:3000](http://localhost:3000).
