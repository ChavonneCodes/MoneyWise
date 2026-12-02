//test the password helpers
import {hashPassword,verifyPassword} from './password';

describe('password helpers',()=>{
    it('does not return the plain password',async()=>{
        const hash=await hashPassword('Secret123!');
        expect(hash).not.toBe('Secret123!');
    });

    it('verifies a correct password',async()=>{
        const hash=await hashPassword('Secret123!');
        expect(await verifyPassword('Secret123!',hash)).toBe(true);
    });

    it('rejects a wrong password',async()=>{
        const hash=await hashPassword('Secret123!');
        expect(await verifyPassword('Wrong',hash)).toBe(false);
    });

    it('produces different hashes for the same password(salting)',async()=>{
        const a=await hashPassword('Secret123!');
        const b=await hashPassword('Secret123!');
        expect(a).not.toBe(b);
    });
});