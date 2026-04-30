-- Jalankan file ini di PostgreSQL untuk membuat tabel tasks
-- Caranya: psql -U postgres -d nama_database -f schema.sql

CREATE TABLE IF NOT EXISTS tasks (
  id           SERIAL PRIMARY KEY,
  title        VARCHAR(255) NOT NULL,
  description  TEXT,
  is_completed BOOLEAN DEFAULT false,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
