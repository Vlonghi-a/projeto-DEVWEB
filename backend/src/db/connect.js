import Database from 'better-sqlite3';

const db = new Database('./src/db/criticalmedia.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS user (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL, 
        username TEXT NOT NULL UNIQUE,
        email TEXT NOT NULL,
        password TEXT NOT NULL,
        bio TEXT,
        profpic TEXT
    );  

    CREATE TABLE IF NOT EXISTS review(
         id INTEGER PRIMARY KEY AUTOINCREMENT,
         titulo TEXT NOT NULL,
         conteudo TEXT NOT NULL,
         data DATETIME,
         obra TEXT, 
         user_id INTEGER, 
         FOREIGN KEY (user_id) REFERENCES user(id)
    );
    CREATE TABLE IF NOT EXISTS comment(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        texto TEXT NOT NULL,
        data DATETIME
        user_id INTEGER,
        FOREIGN KEY (user_id) REFERENCES user(id)
        review_id INTEGER,
        FOREIGN KEY (review_id) REFERENCES review_id
    );
`); 

export default db;