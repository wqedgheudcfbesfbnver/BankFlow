# Etapa 11 - BankFlow - Autentificare JWT

## Obiectivul etapei

Adăugarea autentificării utilizatorilor cu JWT și bcrypt și separarea conturilor bancare în funcție de utilizatorul autentificat.

## Utilizarea inteligenței artificiale

**Instrument utilizat:** ChatGPT

**Prompt utilizat:**

Realizarea completă a Etapei 11 pentru BankFlow, cu bcryptjs, jsonwebtoken, rutele de autentificare, middleware JWT, regula proprietății datelor, AuthContext, ProtectedRoute, paginile Login și Register și documentația aferentă.

## Răspunsurile și contribuția AI

AI a analizat implementarea Etapei 10 și a integrat autentificarea peste structura existentă. A adăugat schema și migrarea utilizatorilor, hash-uirea parolelor, tokenurile JWT, verificarea sesiunii, protejarea rutelor și fluxurile React pentru login, înregistrare și logout, păstrând tema și operațiile CRUD.

## Modificări implementate

- Am instalat `bcryptjs` și `jsonwebtoken` în backend.
- Am configurat `JWT_SECRET` în `backend/.env`, `JWT_EXPIRES_IN=2h` și verificarea unui secret de minimum 32 de caractere la pornirea serverului.
- Am adăugat coloanele `email` și `parola_hash` în tabela `users` și migrarea SQL nedistructivă `database/migrate-etapa-11.sql`.
- Am adăugat utilizatorii demo Ana Demo și Bogdan Demo, cu parolele stocate exclusiv ca hash bcrypt cu cost 10.
- Am creat `POST /auth/register`, `POST /auth/login` și `GET /auth/me`.
- Înregistrarea validează numele, emailul, lungimea parolei și limita bcrypt de 72 bytes.
- Autentificarea compară parola cu `bcrypt.compare` și folosește un mesaj generic pentru date greșite.
- Am creat middleware-ul `requireAuth`, care verifică `Authorization: Bearer TOKEN`, semnătura și expirarea JWT.
- Am eliminat utilizatorul demo hardcodat din rutele conturilor. Operațiile GET, POST, PATCH și DELETE folosesc exclusiv `req.user.id`.
- Am creat `AuthProvider`, `ProtectedRoute`, paginile Login și Register și stilurile comune de autentificare.
- Frontendul salvează tokenul sub cheia `bankflow_token`, verifică `/auth/me` după refresh și închide sesiunea la logout sau 401.
- Headerul afișează utilizatorul autentificat, butonul `Ieșire` și linkurile publice pentru vizitatori.

## Fișiere create

- `backend/src/routes/auth.js`
- `backend/src/middleware/auth.js`
- `database/migrate-etapa-11.sql`
- `frontend/src/auth/AuthContext.jsx`
- `frontend/src/auth/ProtectedRoute.jsx`
- `frontend/src/auth/context.js`
- `frontend/src/auth/useAuth.js`
- `frontend/src/pages/LoginPage.jsx`
- `frontend/src/pages/RegisterPage.jsx`
- `frontend/src/pages/AuthForm.module.css`

## Fișiere modificate

- `backend/.env.example`
- `backend/package.json`
- `backend/package-lock.json`
- `backend/src/app.js`
- `backend/src/routes/conturi.js`
- `backend/src/server.js`
- `database/schema.sql`
- `frontend/src/App.jsx`
- `frontend/src/api.js`
- `frontend/src/components/Layout.jsx`
- `frontend/src/components/Layout.module.css`
- `frontend/src/main.jsx`
- `README.md`

## Utilizatori demonstrativi

- `ana@bankflow.local`
- `bogdan@bankflow.local`
- Parola demonstrativă: `parola123`

Parolele reale, tokenurile și valoarea `JWT_SECRET` nu sunt publicate în acest jurnal.

## Testarea efectuată

- Login pentru Ana și Bogdan a reușit.
- Accesul la `/conturi` fără token a returnat 401.
- Tokenul invalid a returnat 401.
- Parola greșită și emailul inexistent au returnat ambele 401.
- Emailul duplicat la înregistrare a returnat 409.
- Conturile celor doi utilizatori au fost separate.
- Citirea unui cont al altui utilizator a returnat 404.
- Un `user_id` trimis de client a fost ignorat, iar contul a fost atribuit utilizatorului din token.
- Serverul a refuzat pornirea cu un secret JWT prea scurt.
- `npm run lint` și `npm run build` frontend au fost executate cu succes.

## Contribuția personală

Am integrat autentificarea în proiectul BankFlow, am păstrat designul și funcționalitățile Etapei 10 și am verificat fluxurile API și separarea conturilor înainte de actualizarea documentației.

## Concluzie

Etapa 11 adaugă autentificare JWT, parole protejate cu bcrypt și proprietate izolată asupra conturilor. Paginile publice și private sunt separate prin rutare, iar sesiunea este păstrată la reîncărcarea aplicației.
