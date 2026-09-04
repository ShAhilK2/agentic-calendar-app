
import { config } from "dotenv";
import { readdirSync, readFileSync } from "fs";
import { resolve } from "path";
import { getPool, closePool } from "../src/db/pool";

config({ path: resolve(process.cwd(), ".env") });


async function main() {
    const sqlDir = resolve(process.cwd(),"sql");
    const files  = readdirSync(sqlDir).filter(name => name.endsWith(".sql"));
    const pool = getPool();

    for (const file of files){
            const sql  = readFileSync(resolve(sqlDir, file), "utf-8");

            await pool.query(sql);

            console.log(`Migrate sql/${file}`);
    }


    await closePool();
}

main().catch((err)=>{
    console.log(err)
    process.exit(1)
})