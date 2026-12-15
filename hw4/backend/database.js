const Pool = require('pg').Pool;
const pool = new Pool({
    user: "postgres",
    password: "postgres",
    database: "hw4",
    host: "localhost",
    port: "5432"
});

// pool.query() borrows a client and gives it back by itself.
// (The old version called pool.connect() and never released the client.)
const execute = async (query) => {
    try {
        await pool.query(query);
        return true;
    } catch (error) {
        console.error(error.stack);
        return false;
    }
};

const createPostTblQuery = `
    CREATE TABLE IF NOT EXISTS "posttable" (
        "id" SERIAL PRIMARY KEY,
        "body" VARCHAR(200) NOT NULL,
        "date" DATE DEFAULT CURRENT_DATE
    );`;

const createUsersTblQuery = `
    CREATE TABLE IF NOT EXISTS "users" (
        "id" SERIAL PRIMARY KEY,
        "email" VARCHAR(200) NOT NULL UNIQUE,
        "password" VARCHAR(200) NOT NULL
    );`;

(async () => {
    if (await execute(createPostTblQuery)) {
        console.log('If does not exists, create the "posttable" table');
    }
    if (await execute(createUsersTblQuery)) {
        console.log('If does not exists, create the "users" table');
    }
})();

module.exports = pool;