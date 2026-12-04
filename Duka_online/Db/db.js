import pg from "pg"; //package for postgres
import chalk from "chalk";
import dotenv from "dotenv" 

dotenv.config()

const { Pool } = pg /*Pool manages multiple database connections so that your Express application can handle multiple 
                    requests without creating a new database connection for every query*/

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD
})

pool.on("connect", () => {
    console.log(chalk.green("Postgres connected successfully"))
})

pool.on("error", () => {
    console.log(chalk.red("Connectionto Postgres Failed!!"))
})

export default pool;