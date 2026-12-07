ALTER TABLE users
  ADD COLUMN email VARCHAR(254) COLLATE utf8mb4_bin NULL,
  ADD COLUMN parola_hash VARCHAR(60) NULL;

UPDATE users
SET name = 'Ana Demo',
    email = 'ana@bankflow.local',
    parola_hash = '$2b$10$1bF78gDWA6f6JJXTj5R/f.BFNCCP0sp/T/WA/IUrS6bk/KDoGCw0i'
WHERE id = 1;

INSERT INTO users (id, name, email, parola_hash)
VALUES (2, 'Bogdan Demo', 'bogdan@bankflow.local', '$2b$10$tysA8I63OFna9u3EnJ/CNuAl7fUMc5elxlmQ3vXm4ME50ZV2vefe6')
ON DUPLICATE KEY UPDATE
  name = VALUES(name), email = VALUES(email), parola_hash = VALUES(parola_hash);

ALTER TABLE users
  MODIFY email VARCHAR(254) COLLATE utf8mb4_bin NOT NULL,
  MODIFY parola_hash VARCHAR(60) NOT NULL,
  ADD UNIQUE KEY uq_users_email (email);

INSERT INTO conturi (user_id, categorie_id, accountName, active, accountType)
SELECT 2, 1, 'Cont curent Bogdan', TRUE, 'Current'
WHERE NOT EXISTS (
  SELECT 1 FROM conturi WHERE user_id = 2 AND accountName = 'Cont curent Bogdan'
);

INSERT INTO conturi (user_id, categorie_id, accountName, active, accountType)
SELECT 2, 3, 'Economii Bogdan', TRUE, 'Savings'
WHERE NOT EXISTS (
  SELECT 1 FROM conturi WHERE user_id = 2 AND accountName = 'Economii Bogdan'
);
