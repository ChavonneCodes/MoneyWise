//lower level that reports connection problems and the higher level server.ts decides on what to do
//database connection module. Establishes a connction betweeen MoneyWise backend and MongoDB using Mongoose
import mongoose from 'mongoose'; //allows Node.js app to interac with MongoDB
import { env } from './env';

//promise basically tells you its working on it check back later and moves on to the next line of code without waiting
export async function connectDatabase():Promise<void>{
    //event listeners log problems that happen after the first connection

    mongoose.connection.on('disconnected',()=>{
        console.warn('MongoDB disconnected');
    });

    mongoose.connection.on('error',(err)=>{
        console.error('MongoDB connection error:', err);
    });

    //mongoose.connect is asynchronous(takes time and return a Promise), await pauses until it finishes or fails. Dont just move to the next line.
    //try to connect to MongoDB database specified by the URI
    await mongoose.connect(env.mongodbUri, {
        //give up after 10 seconds
        serverSelectionTimeoutMS: 10000,
        //if fails Promise rejects and execution does not continue normally to the next line. The rejection must be handled by whoever calls this function.
        //if it succeeds continue to the next line of code
    });
    console.log('MongoDB connected');
}