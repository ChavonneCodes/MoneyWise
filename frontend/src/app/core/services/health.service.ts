//services should show data and not kknow URLs or HTTP details
//knows how to arequest health information from the backend
//other part of the  application like components can call the service without needing  to know the URL or how HTTP request work or how the request is made.

//Injectable decorator that marks a class as availble  to Angular's dependency injection system.  Adds metadata to a class.
import {Injectable,inject} from '@angular/core';
//can  make HTTP requests that sends back Observables. Use GET,POST,PUT,PATCH,DELETE
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
//base URL of the backend API.
import {environment} from '../../../environments/environment';

export interface HealthResponse{
    status: string;
    database: string;
    timestamp: string;
}

//one shared instance app-wide, provided at root level of the application so service available throughout the application
//class can participate in depndency injection allowing Angular to manage and provide instances  of the server
@Injectable({providedIn:  'root'})
export class HealthService{
        //inject is a function provided by Anguar that allows you to retrieve an instance of a dependency from Angular's dependency injection system.
        //obtain an instance of HttpClient which is the Angular service responsible for making Http requests
        //Instead of manually creating HTTPClient(dependency) object Angular gives it to you through  dependency injection
        //service can use to make HTTP requests
        private http=inject(HttpClient);
        getHealth():Observable<HealthResponse>{
            //make a GET request to the backend API's health endpoint. The URL is constructed using the base URL from the environment configuration and appending /health to it.
            //returns the data from the backend API as an Observable of type HealthResponse. The Observable allows components that call this method to subscribe to the response and react when the data is available.
            return this.http.get<HealthResponse>(`${environment.apiUrl}/health`);
        }
}
