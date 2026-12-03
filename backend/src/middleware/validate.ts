//validates the request body using a Zod schema
import {Request,Response,NextFunction} from 'express';
import {z} from 'zod';
import{AppError} from '../shared/AppError';

//takes data sent by the frontend and checks it against a schema allowing the request to continue or sends it to the error handler
export const validateBody=
    (schema:z.ZodType)=>(req: Request, _res:Response,next:NextFunction)=>{
        //check whether it satisfies the schema rules
        const result=schema.safeParse(req.body);
        if(!result.success){
            //map goes through every itemm in an array in this case errors returned in an array 
            //makes it readable so frontend can identify which fields failed validation
            const details=result.error.issues.map((i)=>({
                field: i.path.join('.'),
                issue: i.message,
            }));
            //pass error to express and errorHandler middleware will handle and send response to the front end
            return next(new AppError(400,'VALIDATION_ERROR',details[0]?.issue??'Invalid input',details));
        }
        req.body=result.data;//cleaned version trimmed and  lowercased
        //continue to next middleware or route handler
        next();
    }