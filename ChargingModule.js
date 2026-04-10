"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.FastChargingSlot = exports.BasicSlot = void 0;
var BasicSlot = /** @class */ (function () {
    function BasicSlot(id, vehicleNumber, chargingType, SlotMeta) {
        this.id = id;
        this.vehicleNumber = vehicleNumber;
        this.chargingType = chargingType;
        this.SlotMeta = SlotMeta;
    }
    BasicSlot.prototype.getSummary = function () {
        return " ID NUMBER: ".concat(this.id, " \n VEHICLE NUMBER: ").concat(this.vehicleNumber, " \n CHARGING TYPE: ").concat(this.chargingType, " \n DATE : ").concat(this.SlotMeta[0], " \n STATION LOCATION : ").concat(this.SlotMeta[1], " ");
    };
    return BasicSlot;
}());
exports.BasicSlot = BasicSlot;
var FastChargingSlot = /** @class */ (function (_super) {
    __extends(FastChargingSlot, _super);
    function FastChargingSlot(id, vehicleNumber, chargingType, SlotMeta, chargingSpeed) {
        var _this = _super.call(this, id, vehicleNumber, chargingType, SlotMeta) || this;
        _this.chargingSpeed = chargingSpeed;
        return _this;
    }
    FastChargingSlot.prototype.getSummary = function () {
        return _super.prototype.getSummary.call(this) + "\n CHARGING SPEED : ".concat(this.chargingSpeed);
    };
    return FastChargingSlot;
}(BasicSlot));
exports.FastChargingSlot = FastChargingSlot;
