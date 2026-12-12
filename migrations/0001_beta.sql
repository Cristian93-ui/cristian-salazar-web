-- Programa beta de AVC Suite (Audiovisual Code)
CREATE TABLE testers (
  id TEXT PRIMARY KEY,
  token TEXT NOT NULL UNIQUE,          -- enlace personal (descarga y cuestionario), sin contraseña
  nombre TEXT NOT NULL,
  correo TEXT NOT NULL UNIQUE,
  pais TEXT, ciudad TEXT, whatsapp TEXT,
  daw TEXT, otros_daws TEXT, sistema TEXT, dedica TEXT, plugins_actuales TEXT, como_supo TEXT, comentario TEXT,
  estado TEXT NOT NULL DEFAULT 'pendiente',   -- pendiente | aprobado | rechazado
  creado TEXT NOT NULL,
  aprobado_en TEXT, vence TEXT, clave TEXT, licencia_id TEXT, avisado_en TEXT
);
CREATE TABLE respuestas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tester_id TEXT NOT NULL REFERENCES testers(id),
  semana INTEGER NOT NULL,
  creado TEXT NOT NULL,
  datos TEXT NOT NULL,                  -- JSON con las respuestas
  UNIQUE (tester_id, semana)
);
CREATE TABLE descargas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tester_id TEXT NOT NULL REFERENCES testers(id),
  creado TEXT NOT NULL,
  pais TEXT
);
CREATE INDEX idx_testers_estado ON testers(estado);
