import { Component } from '@angular/core';
import { carService } from '../car.service';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent {
  Mecslist:string[]=[];
  Resturntlist:string[]=[];
  constructor(public carSErvice:carService){ 

  }

  getmecslist(){
    this.Mecslist=this.carSErvice.getmecslist();
    console.log(this.Mecslist);

  }
  getresturntlist(){
    this.Resturntlist=this.carSErvice.getresturntlist();
    console.log(this.Resturntlist);
  }



    paymentTrasaction(){
      let amount=5000;
      this.carSErvice.paymentDetails(amount);




}
}
