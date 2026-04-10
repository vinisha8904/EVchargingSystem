export interface IChargingSlot{
    id:number;
    vehicleNumber:string;
    chargingType:string;
    SlotMeta:[string,string];
  }
  
  export class BasicSlot implements IChargingSlot{
      constructor(
         public id:number,
         public vehicleNumber:string,
         public chargingType:string,
         public SlotMeta:[string,string]
      ){}
      getSummary():string{
          return ` ID NUMBER: ${this.id} \n VEHICLE NUMBER: ${this.vehicleNumber} \n CHARGING TYPE: ${this.chargingType} \n DATE : ${this.SlotMeta[0]} \n STATION LOCATION : ${this.SlotMeta[1]} `;
      }
  }
  
  export class FastChargingSlot extends BasicSlot{
      constructor(
          id:number,
          vehicleNumber:string,
          chargingType:string,
          SlotMeta:[string,string],
          public chargingSpeed:string
      ){super(id,vehicleNumber,chargingType,SlotMeta)}
  
      override getSummary():string {
          return super.getSummary() + `\n CHARGING SPEED : ${this.chargingSpeed}`;
      }
  }