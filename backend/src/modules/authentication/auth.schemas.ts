//validation rules for a user registering for MoneyWise
//using zod library to check data coming  from the frontend before backend processes it 
//also normalises name and email
import {z}  from 'zod';

//zod schema that validates data at runtime
//value must be an object with specified properties name, email etc.
export const registerSchema=z.object({
    name:z.string().trim().min(1,'Name is required').max(80,'Name must be at  most 80 characters'),
    email:z.string().trim().toLowerCase().email('Email format is invalid'),
    password: z.string().min(8,'Password must be at least 8 characters').max(72,'Password must be at most 72 characters').regex(/[A-Za-z]/,'Password must contain a letter').regex(/[0-9]/,'Password must contain a number'),
});

//creates a type RegisterInput that describes the data registerSchema expects
//checks your code at compile time
export type RegisterInput=z.infer<typeof registerSchema>;