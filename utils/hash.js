import { randomBytes, createHmac } from 'crypto';

export function hashPassword(password, salt=undefined) {
    // 1. ONLY generate a new salt if one wasn't provided (Signup)
    const userSalt = salt || randomBytes(16).toString('hex');

    // 2. Actually run the HMAC hash using the salt
    const hashedPassword = createHmac('sha256', userSalt)
        .update(password)
        .digest('hex');

    // 3. Return both clearly
    return { 
        hashedPassword: hashedPassword, 
        salt: userSalt 
    };
}