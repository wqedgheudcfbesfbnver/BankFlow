# Etapa 9 – BankFlow – Backend propriu cu Node.js și Express

## Obiectivul etapei

Înlocuirea serverului json-server cu un backend propriu, realizat folosind Node.js și Express, pentru gestionarea conturilor bancare din aplicația BankFlow.

## Utilizarea inteligenței artificiale

**Instrument utilizat:** ChatGPT

**Prompt utilizat:**  
Ajută-mă să implementez etapa 9 a proiectului BankFlow, conform ghidului, folosind Node.js și Express și păstrând funcționalitățile etapelor anterioare.

## Modificări implementate

- Crearea folderului backend.
- Instalarea pachetelor Express și CORS.
- Implementarea celor cinci rute REST.
- Validarea datelor conturilor bancare pe server.
- Generarea automată a identificatorilor.
- Tratarea centralizată a erorilor.
- Configurarea CORS.
- Implementarea rutei /health.
- Adaptarea fișierului api.js pentru afișarea mesajelor de eroare primite de la server.
- Eliminarea json-server și a fișierului db.json.

## Fișiere create

- backend/package.json
- backend/package-lock.json
- backend/.gitignore
- backend/.env.example
- backend/src/server.js
- backend/src/app.js
- backend/src/validation.js
- backend/src/routes/conturi.js

## Fișiere modificate

- frontend/src/api.js
- frontend/package.json
- frontend/package-lock.json

## Testare

Au fost verificate operațiile GET, POST, PATCH și DELETE, validarea datelor, mesajele de eroare și comunicarea dintre frontend și backend.

Codurile HTTP urmărite:

- 200 – operație reușită.
- 201 – cont creat.
- 204 – cont șters.
- 400 – date invalide.
- 404 – cont sau rută inexistentă.
- 500 – eroare internă a serverului.

## Contribuție personală

Am adaptat și integrat codul în proiectul BankFlow, am verificat funcționarea serverului, am testat rutele API și am verificat funcționalitățile aplicației în browser.

## Concluzie

Aplicația BankFlow utilizează acum un backend propriu realizat cu Express. Datele sunt stocate temporar în memoria serverului și vor fi transferate într-o bază de date MariaDB în etapa următoare.