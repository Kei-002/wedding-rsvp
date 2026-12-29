INSERT INTO events VALUES('other','Second fixture',4102444800);
UPDATE events SET deadline=4102444800;
INSERT INTO members VALUES('wedding','editor@example.invalid','editor'),('other','other@example.invalid','editor'),('wedding','viewer@example.invalid','viewer');
INSERT INTO households(event,id,label,email,category,archived) VALUES('other','private','Other household','','',0);
