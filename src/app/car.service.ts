import { Injectable,EventEmitter } from "@angular/core";



@Injectable()
export class carService {
    getmecslist() {
        return["Rama","Arjuna","Bima"] ;
       }



       getresturntlist(){
        return["cRC","AHA","KFC"]
       }

       
    getavalibleslots(){
        let mrngtime="10am-12pm";
        let evngtime="4pm-8pm";
        return[mrngtime,evngtime];
    }



    paymentMessanger=new EventEmitter<string>();
     
    paymentDetails(amount:any){
        this.paymentMessanger.emit(amount);
    }

}