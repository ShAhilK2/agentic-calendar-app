import { getPool } from "../src/db/pool";


export type CurrentUserRowInfo = {
    id: string;
    auth_user_id: string;
    email: string | null;
    created_at: Date;
};




export async function ensureUser(input : {authUserId: string, email?: string | null}): Promise<CurrentUserRowInfo> {
    const result = await getPool().query(`
       INSERT INTO users (auth_user_id, email)
       VALUES ($1, $2)
       ON CONFLICT (auth_user_id) DO UPDATE
       SET email = COALESCE($2, users.email)
       RETURNING *
    `, [input.authUserId, input.email]);
    
    return result.rows[0];
}