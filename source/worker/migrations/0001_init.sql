-- Rate limiting for POST /api/contact (02-ky-thuat.md 10.1). No form content is stored.
CREATE TABLE contact_rate (ip_key TEXT NOT NULL, ts INTEGER NOT NULL);
CREATE INDEX idx_contact_rate ON contact_rate (ip_key, ts);
CREATE TABLE daily_send (day TEXT PRIMARY KEY, count INTEGER NOT NULL);
