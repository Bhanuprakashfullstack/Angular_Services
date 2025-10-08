import { Component } from '@angular/core';
import { carService } from '../car.service';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.css']
})
export class CompBComponent {
  constructor(public carSErvice:carService){


    this.carSErvice.paymentMessanger.subscribe((result)=>{
      console.log(result);
    })
  }
    avalibleslots:string[]=[];
    getavalibleslots(){
      this.avalibleslots=this.carSErvice.getavalibleslots();
      console.log(this.avalibleslots);

    

}
}