import bcrypt from 'bcrypt';
//for salting so if same password you dont automatically get the same hash
//cost factor, more rounds means more work when hashing and checking passwords
const SALT_ROUNDS=12;

export function hashPassword(plain:string):Promise<string>{
    return bcrypt.hash(plain,SALT_ROUNDS);
}

export function verifyPassword(plain:string,hash:string):Promise<boolean>{
    //dont manually extract the salt or hash the password. salt and const info is in the generated hash string.
    return bcrypt.compare(plain,hash);
}