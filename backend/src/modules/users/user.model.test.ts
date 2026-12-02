//unit test for User model

;//Imports User model to interact with User table
import {User} from './user.model'

describe('User model validation',()=>{
    //JavaScript Object containing data that should represent a valid user
    const valid={name: 'Chavonne',email:'Test@Example.com',passwordHash:'x'.repeat(60)};

    it('accepts a valid user',()=>{
        //create a User document using the data in the valid object
        //validateSync checks against rules in the schema
        //if data is valid it returns undefined cause no validation error occured
        expect(new User(valid).validateSync()).toBeUndefined();
    });

    it('requires a name',()=>{
        //copy valid object into new object but make name empty and check
        const err=new User({...valid,name:''}).validateSync();
        //must be  defined cause an error is defined
        expect(err?.errors.name).toBeDefined();
    });

    it('requires an email',()=>{
        const err=new User({...valid,email:undefined}).validateSync();
        expect(err?.errors.email).toBeDefined();
    });

    it('rejects an invalid email format',()=>{
        const err=new User({...valid,email:'not-an-email'}).validateSync();
        expect(err?.errors.email).toBeDefined();
    });

    it('requires a password hash',()=>{
        const err=new User({...valid,passwordHash:undefined}).validateSync();
        //access error associated with passwordHash field
        expect(err?.errors.passwordHash).toBeDefined();
    });

    it('lowercases the email',()=>{
        expect(new User(valid).email).toBe('test@example.com');
    });

    it('removes passwordHash from JSON output',()=>{
        const json=new User(valid).toJSON();
        expect(json).not.toHaveProperty('passwordHash');
    });
});