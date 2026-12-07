# Etapa 10 - BankFlow - Persistență și CRUD complet cu MariaDB

## Obiectivul etapei

Înlocuirea stocării în memoria serverului cu MariaDB și păstrarea operațiilor CRUD pentru conturile bancare din aplicația BankFlow.

## Utilizarea inteligenței artificiale

**Instrument utilizat:** ChatGPT

**Prompturi utilizate:**

- Analiza proiectului BankFlow finalizat până la Etapa 9 și implementarea primei părți din Etapa 10 cu MariaDB, Docker Compose, schemă SQL și CRUD persistent.
- Continuarea implementării Etapei 10 cu ruta pentru categorii, interogări parametrizate, categorii nullable, editare și ștergere din pagina de detalii, verificări și documentație.

## Răspunsurile și contribuția AI

AI a analizat structura existentă, valorile din `constants.js` și `validation.js`, contractul REST și componentele React. A propus și a integrat configurația Docker, schema relațională, poolul de conexiuni, interogările parametrizate, răspunsurile compatibile cu câmpurile `category` și `user` și actualizările frontend necesare pentru CRUD persistent.

## Modificări implementate

- Am creat `docker-compose.yml` cu MariaDB 11.4, serviciul `db`, volumul `db_data`, healthcheck și portul local 3310.
- Am creat `database/schema.sql` cu tabelele `users`, `categorii` și `conturi`.
- Tabela `conturi` are chei primare și străine, `ON DELETE CASCADE` pentru utilizator, `ON DELETE SET NULL` pentru categorie, `BOOLEAN` pentru `active`, ENUM pentru tipul contului și `created_at`.
- Am adăugat categoriile `Personal`, `Salary` și `Savings`, utilizatorul demo și conturi fictive, inclusiv un cont fără categorie.
- Am adăugat poolul `mysql2/promise` în `backend/src/db.js` și verificarea `SELECT 1` înainte de pornirea serverului.
- Am înlocuit stocarea în memorie cu interogări SQL parametrizate pentru GET, POST, PATCH și DELETE.
- Lista conturilor folosește `LEFT JOIN` pentru numele categoriei și păstrează compatibilitatea răspunsurilor API.
- Am adăugat `GET /categorii`.
- Am actualizat formularul React pentru categorie, opțiunea fără categorie, status și editare.
- Am păstrat căutarea, filtrarea, sortarea, tema dark/light și atributele `data-testid`.

## Fișiere create

- `docker-compose.yml`
- `.env.example`
- `.gitignore`
- `database/schema.sql`
- `backend/src/db.js`
- `backend/src/routes/categorii.js`

## Fișiere modificate

- `backend/.env.example`
- `backend/.gitignore`
- `backend/package.json`
- `backend/package-lock.json`
- `backend/src/app.js`
- `backend/src/routes/conturi.js`
- `backend/src/server.js`
- `backend/src/validation.js`
- `frontend/src/api.js`
- `frontend/src/components/ContCard.jsx`
- `frontend/src/components/ContCard.module.css`
- `frontend/src/components/ContForm.jsx`
- `frontend/src/components/ContForm.module.css`
- `frontend/src/pages/ContDetaliuPage.jsx`
- `frontend/src/pages/ContDetaliuPage.module.css`
- `frontend/src/pages/ConturiPage.jsx`
- `frontend/src/pages/ConturiPage.module.css`
- `tw.json`
- `README.md`

## Configurarea Docker și MariaDB

MariaDB rulează în serviciul `db`, pe portul local 3310, cu utilizator dedicat aplicației. Volumul `db_data` păstrează datele între repornirile containerului. Fișierele `.env` reale sunt excluse din Git, iar `.env.example` păstrează doar valori demonstrative.

## Schema bazei de date

Schema definește relațiile dintre utilizatori, categorii și conturi. `categorie_id` poate fi NULL, astfel încât API-ul poate returna `category: null` pentru un cont fără categorie.

## Testarea efectuată

- Containerul MariaDB 11.4 a pornit cu status healthy pe `127.0.0.1:3310`.
- Au fost verificate operațiile GET, POST, PATCH și DELETE.
- A fost verificat un cont fără categorie.
- A fost verificată persistența după repornirea backendului și a containerului.
- Au fost rulate build-ul și lint-ul frontendului.

## Contribuția personală

Am integrat modificările în proiectul BankFlow, am păstrat contractele existente pentru frontend și am documentat configurația și verificările etapei în README și în acest jurnal.

## Concluzie

Etapa 10 mută datele BankFlow în MariaDB, păstrează operațiile CRUD și adaugă relația cu categoriile prin `LEFT JOIN`. Aplicația este pregătită pentru etapa de autentificare JWT.
