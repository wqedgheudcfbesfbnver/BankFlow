# Etapa 10 - Persistență și CRUD complet cu MariaDB

## Obiectiv

Datele conturilor BankFlow sunt persistente în MariaDB 11.4, iar backendul Express oferă CRUD complet și lista categoriilor.

## Modificări

- Am adăugat `docker-compose.yml`, volumul `db_data`, healthcheck-ul MariaDB și portul local 3310.
- Am creat `database/schema.sql` cu tabelele `users`, `categorii` și `conturi`, relațiile cerute și datele demo.
- Am adăugat poolul `mysql2/promise`, încărcarea dotenv și verificarea `SELECT 1` înainte de pornirea serverului.
- Am mutat operațiile pentru conturi pe interogări parametrizate și am adăugat ruta `GET /categorii`.
- Am păstrat compatibilitatea răspunsurilor cu câmpurile `category` și `user` și am adăugat `created_at`.
- Am actualizat frontendul pentru categorii, opțiunea fără categorie, căutare, filtrare, sortare, editare și ștergere din pagina de detalii.
- Am păstrat atributele `data-testid` existente și am adăugat `detail-edit` și `detail-delete`.
- Am actualizat README-ul și `tw.json`.

## Verificări executate

- Containerul MariaDB 11.4 a pornit healthy pe `127.0.0.1:3310`.
- API-ul a fost verificat pentru listare, creare, editare, schimbare de status și ștergere.
- A fost verificat un cont fără categorie, returnat cu `category: null`.
- După repornirea containerului și a backendului, lista a rămas persistentă cu 7 conturi.
- Build-ul și lint-ul frontendului au fost rulate după modificările frontend.

## Limitări

Autentificarea JWT și Etapa 11 nu sunt implementate. Nu s-au făcut commit sau push.
