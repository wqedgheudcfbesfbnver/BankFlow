# Etapa 11 - Autentificare JWT

## Obiectiv

BankFlow are acum înregistrare, autentificare JWT și separarea conturilor bancare după utilizator.

## Modificări

- Am adăugat `bcryptjs` și `jsonwebtoken` în backend.
- Secretul JWT este generat local în `backend/.env`, nu este afișat sau urmărit de Git, iar serverul refuză pornirea fără un secret de minimum 32 de caractere.
- Schema utilizatorilor conține email și hash bcrypt. Migrarea `database/migrate-etapa-11.sql` actualizează utilizatorul existent și adaugă utilizatorul Bogdan fără ștergerea datelor.
- Am creat rutele `/auth/register`, `/auth/login` și `/auth/me`.
- Am creat middleware-ul `requireAuth` și am eliminat utilizarea utilizatorului demo hardcodat din rutele conturilor.
- Toate operațiile asupra conturilor folosesc `req.user.id`, inclusiv GET, POST, PATCH și DELETE.
- Frontendul are `AuthProvider`, `ProtectedRoute`, paginile Login și Register, logout, verificarea sesiunii după refresh și tratarea răspunsurilor 401.
- Tema dark/light, căutarea, filtrarea, sortarea și funcționalitățile CRUD au fost păstrate.

## Verificări executate

- Login pentru Ana și Bogdan a reușit.
- Accesul la `/conturi` fără token a returnat 401.
- Tokenul invalid a returnat 401.
- Parola greșită și emailul inexistent au returnat ambele 401.
- Conturile Ana și Bogdan au fost separate, iar accesul lui Bogdan la contul Ana a returnat 404.
- Un `user_id` trimis de client a fost ignorat, iar contul a fost creat pentru utilizatorul din token.
- Înregistrarea și emailul duplicat au fost verificate, cu 409 pentru duplicat.
- Containerul MariaDB a rămas pe portul 3310 și volumul existent nu a fost șters.
- `npm run lint` și `npm run build` frontend au fost executate cu succes.

## Limitări

Etapa 12 nu este implementată. Nu s-au făcut commit sau push.
