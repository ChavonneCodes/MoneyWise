import {User} from '../users/user.model';
import{hashPassword} from '../../shared/password';
import {AppError} from '../../shared/AppError';
import { RegisterInput } from './auth.schemas';

export async  function registerUser(input:RegisterInput){
    const passwordHash=await hashPassword(input.password);
    try{
        return await User.create({
            name:input.name,
            email:input.email,
            passwordHash
        });
    }
    catch(err:any){
        if(err?.code===11000){
            throw new AppError(409,'EMAIL_TAKEN','An account with this email already exists')
        }
        throw err;
    }
}