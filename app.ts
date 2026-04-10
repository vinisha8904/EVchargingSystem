import { BasicSlot,FastChargingSlot } from "./ChargingModule";
let e1=new BasicSlot(1,'TN37J1377','BIKE',['06.04.2026','CHENNAI']);
let e2=new BasicSlot(2,'TN13K2922','CAR',['08.04.2026','MADURAI']);
let e3=new FastChargingSlot(3,'TN14A1606','CAR',['09.04.2026','SALEM'],'30MINS');
let slot=[e1,e2,e3];

function calculateTotalSlots():number{
    let total=0;
    for(let e in slot){
        total++;
    }
    return total;
}
slot.forEach(slot => {
    console.log(slot.getSummary());
    
});
console.log(`The Total Number of slots Booked is : `,calculateTotalSlots());