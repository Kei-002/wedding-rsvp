-- Keep existing records, history and foreign keys. Only solo invitations qualify.
ALTER TABLE households ADD COLUMN code_hash TEXT;
CREATE UNIQUE INDEX individual_code ON households(event,code_hash);
CREATE VIEW solo AS
 SELECT g.event,g.house,g.id,g.name,g.answer FROM guests g
 WHERE g.archived=0 AND g.companion=0 AND NOT EXISTS (
 SELECT 1 FROM guests other WHERE other.event=g.event AND other.house=g.house
 AND other.archived=0 AND other.id<>g.id);
DROP VIEW accepted;
CREATE VIEW accepted AS
 SELECT g.* FROM guests g JOIN households h ON h.event=g.event AND h.id=g.house
 JOIN solo s ON s.event=g.event AND s.id=g.id
 WHERE g.answer='accepted' AND h.archived=0;
