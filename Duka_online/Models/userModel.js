import pool from "../Db/db.js"
//get all users
export const getAllUsersModel = async () => {
    const result = await pool.query(
        `SELECT * FROM users`
    );

    return result.rows[0]
}

//get user profile /One user
export const getOneUserModel = async (id) => {
    const result = await pool.query(
        `SELECT * FROM users WHERE id = $1`, [id]
    )

    return result.rows[0]
}

//create new user
export const createUserModel = async (fullname, email, passwordhash, role) => {
    const result = await pool.query(
        `INSERT INTO users 
        (fullname,  email, passwordhash, role)
        VALUES($1, $2, $3, $4)
        RETURNING *`,
        [fullname, email, passwordhash, role]
    )

    return result.rows[0]
}


//update user
export const updateUserModel = async (fullname, email, role, id) => {
     const result = await pool.query(
        `UPDATE users 
        SET fullname = $1,
        email = $2,
        role = $3
        WHERE id = $4
        RETURNING * `,
        [fullname, email, role, id]
     )

     return result.rows[0]
}


//Delete User

export const deleteUserModel = async (id) => {
    const result = await pool.query(
        `DELETE FROM users WHERE id = $1 RETURNING *`, [id]
    )

    return result.rows[0]
}


