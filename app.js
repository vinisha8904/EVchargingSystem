"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ChargingModule_1 = require("./ChargingModule");
var e1 = new ChargingModule_1.BasicSlot(1, 'TN37J1377', 'BIKE', ['06.04.2026', 'CHENNAI']);
var e2 = new ChargingModule_1.BasicSlot(2, 'TN13K2922', 'CAR', ['08.04.2026', 'MADURAI']);
var e3 = new ChargingModule_1.FastChargingSlot(3, 'TN14A1606', 'CAR', ['09.04.2026', 'SALEM'], '30MINS');
var slot = [e1, e2, e3];
function calculateTotalSlots() {
    var total = 0;
    for (var e in slot) {
        total++;
    }
    return total;
}
slot.forEach(function (slot) {
    console.log(slot.getSummary());
});
console.log("The Total Number of slots Booked is : ", calculateTotalSlots());
