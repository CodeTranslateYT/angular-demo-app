import { Component, signal } from '@angular/core';
import { email, form, minLength, required, Field } from '@angular/forms/signals';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Field],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('new-app-name');
  loginModel = signal({
    email: '',
    password:''
  });

  loginForm = form(this.loginModel, (schemaPath) =>({
    email: [
      required(schemaPath.email, {message: 'Email is required'}),
      email(schemaPath.email, {message: 'Valid email is required'})
    ],
    password: [
      required(schemaPath.password, {message: 'Password is required'}),
      minLength(schemaPath.password, 6, {message: 'Password can not be less than 6 characters'})
    ]        
  }));

  onSubmit(event: Event){
    event.preventDefault();
    console.log('form value:', this.loginForm().value());
  }

  loginData(){
    this.loginModel.set({
      email: 'jerry@email.com',
      password: 'Tom123'
    });
  }
}
