//connects Angular frontend to the error handling system built in the Express Backend
//HttpErrorResponse wraps a failure in this type of object when an HTTP request fails. It has information about the failure such as status, error, message,url
/*HttpInterceptorFn allows you to define a functional HTTP interceptor. 
interceptor ssits  in the path of HTTP requeests and responses  so you can intercept, inspect or modify requests and  handles responses or errors as they pass through the HTTP system.
we use the interceptor to handle errors centrrally rather than writing the same error-handling logic in every service that makes an HTTP request*/
import {HttpErrorResponse,HttpInterceptorFn} from '@angular/common/http';
/*catchError operator that intercepts errors that occur in an Observable stream and decides what do with them
The observable stream would be the HTTP request and response stream. If an error occurs in the stream, catchError allows you to handle it gracefully instead of letting it propagate and potentially crash the application.
HTTP requests return observables*/
/*throwError is a rxjs function that creates an Observable which emits an error rather than a normal value*/
import {catchError,throwError} from 'rxjs';

/*structure API error should be expected to have*/

export interface ApiError{
    code: string;
    message:string;
    details: unknown[];
}

//req is the HTTP request that Angular is about to send. next is a function that passes the request to the next interceptor in the chain or sends it to the server if there are no more interceptors. The pipe method allows you to chain multiple operators together, in this case, catchError is used to handle any errors that occur during the HTTP request.
export const errorInterceptor: HttpInterceptorFn=(req,next)=>
    //pass HTTP request along to next step(function) in HTTP pipeline
//evenntuually reaches the server(backend) and returns an observable of the HTTP response. If an error occurs during this process, catchError operator is invoked to handle the error.
//if no error response goes through pipeline as normal and is returned to the caller of the HTTP request
    next(req).pipe(
        catchError((err:HttpErrorResponse)=>{
            //?. access property wwithout casing an error if value before it is null or undefined
            const apiError: ApiError=err.error?.error??{
                //0 is a network level failure like failing  to reach the server, connection blocked or requestt fails before noral HTTP response. Angular code 0 meaning.
                code: err.status===0?'NETWORK_ERROR':'UNKNOWN_ERROR',
                message: 
                    err.status===0
                    ?'Cannot reach the server. Is the API running?'
                    :'Something went wrong',
                details: [],
            };
            //thowError creates an Observable apiError that emits an error notification to the subscriber. The subscriber can then handle the error appropriately, such as displaying an error message to the user or logging the error for debugging purposes.
            return throwError(()=>apiError)
            })
    );