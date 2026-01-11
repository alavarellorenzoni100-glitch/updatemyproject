// Funzione universale per le operazioni
function eseguiCalcolo(a: number, b: number, operazione: string): string {
    let risultato: number;

    switch (operazione) {
        case "+":
            risultato = a + b;
            return `Somma: ${a} + ${b} = ${risultato}`;
        case "-":
            risultato = a - b;
            return `Sottrazione: ${a} - ${b} = ${risultato}`;
        case "*":
            risultato = a * b;
            return `Moltiplicazione: ${a} * ${b} = ${risultato}`;
        case "/":
            if (b === 0) return "Errore: Impossibile dividere per zero!";
            risultato = a / b;
            return `Divisione: ${a} / ${b} = ${risultato.toFixed(2)}`;
        default:
            return "Operazione non valida";
    }
}

// Testiamo la calcolatrice con diversi valori
console.log("--- Lab Calcolatrice ---");
console.log(eseguiCalcolo(10, 5, "+"));
console.log(eseguiCalcolo(20, 4, "/"));
console.log(eseguiCalcolo(7, 3, "*"));
console.log(eseguiCalcolo(10, 0, "/")); // Test errore
console.log("------------------------");
