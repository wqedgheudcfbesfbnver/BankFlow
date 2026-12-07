CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) COLLATE utf8mb4_bin NOT NULL,
  email VARCHAR(254) COLLATE utf8mb4_bin NOT NULL UNIQUE,
  parola_hash VARCHAR(60) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE conturi (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  accountName VARCHAR(100) NOT NULL,
  active BOOLEAN NOT NULL DEFAULT FALSE,
  accountType ENUM('Current', 'Savings', 'Deposit') NOT NULL DEFAULT 'Current',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_conturi_user FOREIGN KEY (user_id)
    REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_conturi_categorie FOREIGN KEY (categorie_id)
    REFERENCES categorii (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO users (id, name, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@bankflow.local', '$2b$10$1bF78gDWA6f6JJXTj5R/f.BFNCCP0sp/T/WA/IUrS6bk/KDoGCw0i'),
  (2, 'Bogdan Demo', 'bogdan@bankflow.local', '$2b$10$tysA8I63OFna9u3EnJ/CNuAl7fUMc5elxlmQ3vXm4ME50ZV2vefe6');

INSERT INTO categorii (id, name) VALUES
  (1, 'Personal'),
  (2, 'Salary'),
  (3, 'Savings');

INSERT INTO conturi (id, user_id, categorie_id, accountName, active, accountType) VALUES
  (1, 1, 1, 'Cont curent', TRUE, 'Current'),
  (2, 1, 3, 'Cont economii', TRUE, 'Savings'),
  (3, 1, 3, 'Depozit vacanta', FALSE, 'Deposit'),
  (4, 1, 2, 'Cont salariu', TRUE, 'Current'),
  (5, 1, 1, 'Depozit pentru masina', FALSE, 'Deposit'),
  (6, 1, 1, 'Cont test etapa 7', FALSE, 'Savings'),
  (7, 1, NULL, 'Cont cheltuieli ocazionale', FALSE, 'Current'),
  (8, 2, 1, 'Cont curent Bogdan', TRUE, 'Current'),
  (9, 2, 3, 'Economii Bogdan', TRUE, 'Savings');
