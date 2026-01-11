"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// ragio del cerchio e cofronti //
let raggiocerchioa = 25;
let raggiocerchiob = 15;
let areacerchioa = 3.14 * raggiocerchioa ** 2;
let areacerchiob = 3.14 * raggiocerchiob ** 2;
// CORREZIONE: ho aggiunto la 'c' mancante in areacerchioa
let areacerchiomaggioreb = areacerchioa > areacerchiob;
console.log("Area Cerchio B:", areacerchiob);
console.log("L'area A è maggiore della B?", areacerchiomaggioreb);
//# sourceMappingURL=area-cerchio.js.map