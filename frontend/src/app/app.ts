import { Component, OnInit, inject, signal } from '@angular/core';
//provides location in HTML where Angular can diplay the cmponent associated with the current route
import { RouterOutlet } from '@angular/router';
import {HealthService,HealthResponse} from './core/services/health.service';
import {ApiError} from './core/interceptors/error.interceptor';

//class below should be treated as a component by Angular. It is the root component of the application and serves as the entry point for the app's UI. The @Component decorator provides metadata about the component, such as its selector, template, and styles.
@Component({
  //can use RouterOutlet in its temmplate
  imports: [RouterOutlet],
  //HTML tag to place component into another HTML file
  selector: 'app-root',
  //where CSS styling for this component is located
  styleUrl: './app.css',
  //where HTML template for the component is located. How the data  is displayed and in this file we have the logic and data
  templateUrl: './app.html',
})

//class that represents the root component of the Angular application. It implements the OnInit interface, which means it has a lifecycle hook method called ngOnInit that is called after the component is initialized. The class uses dependency injection to obtain an instance of HealthService, which is used to fetch health information from the backend API. It also defines two signals, result and error, to hold the health response data and any API errors that may occur during the HTTP request.
//manage component's data, logic and behaviour
export class App implements OnInit{
  //can now use it to get access to heath endpoint data
  private healthService=inject(HealthService);
  //store successful response from the backend. If it changes angular can detect the change and update parts  of the template that depends on that  signal.
  //initial value is null and it can be null or of type HealthResponse
  protected result=signal<HealthResponse|null>(null);
  //error initally null and can be of  type ApiError or null.
  protected error=signal<ApiError|null>(null);

  //initiates health check
  ngOnInit(){
    //Health service returns an observable with the HTTP request using HttpClient.
    //subscribe because asynchronous operation and we want to be notified when the data is available or if an error occurs. The subscribe method takes an object with next and error callbacks. The next callback is called when the HTTP request is successful, and it sets the result signal with the received data. The error callback is called when an error occurs during the HTTP request, and it sets the error signal with the received ApiError.
    this.healthService.getHealth().subscribe({
      //data is the HealthResponse object returned from the backend Api
      next:(data)=>this.result.set(data),
      //err is the ApiError object returned from the backened when there is an error
      error: (err:ApiError) => this.error.set(err),
    })
  }
}

