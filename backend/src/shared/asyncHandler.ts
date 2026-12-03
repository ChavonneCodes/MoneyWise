//errors thrown inn an async route handlers can escape Express' error handling. Wrapper forwards it to next so the central error handler catches it
import {Request,Response,NextFunction} from 'express';

//asynchronous express handler fn  that returns a promise which may carry out one or more asynchronous operations in it
export const asyncHandler=
//fn mustreturn a promise
(fn:(req:Request,res:Response,next:NextFunction)=>Promise<unknown>)=>(req:Request,res:Response,next:NextFunction)=>{
    fn(req,res,next).catch(next);//forwards error to express.If Promise fails call next function and give it the error
};

//returns a new function to use by preparing the fn function passed in
/*export function asyncHandler(
    fn:(req:Request,res:Response,next:NextFunction)=>Promise<unknown>){
        return function(
            req:Request,
            res:Response,
            next:NextFunction
        ){
            const promise=fn(req,res,next);
            promise.catch(function(error){
                next(error);
            });
        };
    }*/