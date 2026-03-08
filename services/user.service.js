import {db} from '../db/index.js'
import {userTable} from '../models/user.model.js'
import { eq } from 'drizzle-orm'
import {hashPassword} from "../utils/hash.js"
export async function getUserNyEmail(email){
   const [existingUser]=await db.select({
        id:userTable.id,
        email:userTable.email,
        firstname:userTable.firstname,
        lastname:userTable.lastname,
        password:userTable.password,
        salt:userTable.salt
    }).from(userTable).where(eq(userTable.email,email))
    return existingUser;
}
export async function createUser(email,firstname,lastName,password){
 const { hashedPassword, salt } = hashPassword(password)
    const [user]=await db.insert(userTable).values({
        email,firstname,lastName, password: hashedPassword,salt
    }).returning({id:userTable.id})
    return user
}
