CREATE TABLE email_jobs(
 event TEXT NOT NULL, house TEXT NOT NULL, template TEXT NOT NULL, request TEXT NOT NULL,
 id TEXT PRIMARY KEY DEFAULT(lower(hex(randomblob(16)))) NOT NULL,
 recipient TEXT NOT NULL, subject TEXT NOT NULL, body TEXT NOT NULL,
 state TEXT DEFAULT 'queued', delivery TEXT DEFAULT 'pending', attempts INTEGER DEFAULT 0,
 due INTEGER DEFAULT(unixepoch()), lease INTEGER, owner TEXT, message TEXT UNIQUE, error TEXT,
 UNIQUE(event,house,template,request), FOREIGN KEY(event,house) REFERENCES households(event,id)
);
CREATE INDEX ready ON email_jobs(event,state,due);
CREATE TABLE throttle(event TEXT PRIMARY KEY, until INTEGER);
CREATE TRIGGER mail_log AFTER UPDATE ON email_jobs BEGIN
 INSERT INTO audit(event,actor,action,entity) VALUES(new.event,'worker',new.state||' '||new.delivery||' #'||new.attempts,new.id);
END;

CREATE TRIGGER reserve_rate AFTER UPDATE OF state ON email_jobs WHEN new.state='sending' BEGIN
 INSERT INTO throttle VALUES(new.event,unixepoch()+60) ON CONFLICT(event) DO UPDATE SET until=excluded.until;
END;
