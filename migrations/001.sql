CREATE TABLE events(id TEXT PRIMARY KEY NOT NULL, title TEXT NOT NULL, deadline INTEGER NOT NULL);
CREATE TABLE members(event TEXT REFERENCES events NOT NULL, email TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('editor','viewer')), PRIMARY KEY(event,email));
CREATE TABLE households(
 event TEXT NOT NULL REFERENCES events, id TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 1,
 label TEXT NOT NULL, email TEXT NOT NULL, category TEXT NOT NULL, archived INTEGER NOT NULL CHECK(archived IN (0,1)),
 token TEXT UNIQUE CHECK(length(token)=64), PRIMARY KEY(event,id)
);
CREATE TABLE guests(
 event TEXT NOT NULL, house TEXT NOT NULL, id TEXT NOT NULL, name TEXT NOT NULL, diet TEXT NOT NULL,
 companion INTEGER NOT NULL CHECK(companion IN (0,1)), archived INTEGER NOT NULL CHECK(archived IN (0,1)),
 answer TEXT NOT NULL DEFAULT 'pending' CHECK(answer IN ('pending','accepted','declined')),
 PRIMARY KEY(event,id), FOREIGN KEY(event,house) REFERENCES households(event,id)
);
CREATE INDEX roster ON guests(event,house);
CREATE TABLE history(
 event TEXT NOT NULL, house TEXT NOT NULL, version INTEGER NOT NULL, actor TEXT NOT NULL,
 snapshot TEXT NOT NULL CHECK(json_valid(snapshot)), note TEXT NOT NULL, created INTEGER DEFAULT(unixepoch()),
 PRIMARY KEY(event,house,version), FOREIGN KEY(event,house) REFERENCES households(event,id)
);
CREATE TABLE audit(event TEXT NOT NULL REFERENCES events, actor TEXT NOT NULL, action TEXT NOT NULL, entity TEXT NOT NULL, created INTEGER DEFAULT(unixepoch()));
CREATE VIEW accepted AS SELECT g.* FROM guests g JOIN households h ON g.event=h.event AND g.house=h.id
 WHERE g.answer='accepted' AND g.archived=0 AND h.archived=0;
-- An optimistic write must update exactly one row or abort the entire batch.
CREATE TABLE assertions(ok INTEGER NOT NULL CHECK(ok=1));
