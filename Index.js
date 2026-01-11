// --- FUNZIONE PER L'AREA DEL CERCHIO ---
// Questa funzione accetta un raggio (numero) e restituisce l'area (numero)
function calcolaAreaCerchio(raggio) {
    var pi = 3.14159;
    return pi * (Math.pow(raggio, 2));
}
// --- UTILIZZO DELLA FUNZIONE ---
var raggioA = 15;
var raggioB = 20;
var areaA = calcolaAreaCerchio(raggioA);
var areaB = calcolaAreaCerchio(raggioB);
console.log("Area del cerchio A (raggio ".concat(raggioA, "): ").concat(areaA.toFixed(2)));
console.log("Area del cerchio B (raggio ".concat(raggioB, "): ").concat(areaB.toFixed(2)));
// Esempio di confronto
if (areaB > areaA) {
    console.log("Il cerchio B è più grande del cerchio A");
}
// --- PARTE SPESA ---
var totaleSpesa = 110;
var sogliaSconto = 100;
if (totaleSpesa > sogliaSconto) {
    console.log("\nSpesa di \u20AC".concat(totaleSpesa, ": Hai diritto allo sconto!"));
}
