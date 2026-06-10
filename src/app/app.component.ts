import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Employee-leave2';
  
   @ViewChild('EmpForm') EmpForm !: NgForm
  ToValue !: string;
  FromValue !: string;

  onempsubmit(){
    if(this.EmpForm.invalid){
      return this.EmpForm.control.markAllAsTouched()
    }
    console.log(this.EmpForm.value);
    this.EmpForm.reset()
    

  }
}
