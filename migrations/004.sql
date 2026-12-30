CREATE TABLE lookup_limits(
 event TEXT NOT NULL REFERENCES events,
 source TEXT NOT NULL,
 minute INTEGER NOT NULL,
 attempts INTEGER NOT NULL,
 PRIMARY KEY(event,source)
);
