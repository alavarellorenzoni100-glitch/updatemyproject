// --- FUNZIONE PER L'AREA DEL CERCHIO ---
// Questa funzione accetta un raggio (numero) e restituisce l'area (numero)
function calcolaAreaCerchio(raggio: number): number {
    const pi: number = 3.14159;
    return pi * (raggio ** 2);
}

// --- FUNZIONI PER L'INTERFACCIA HTML ---

// Calcola le aree dei cerchi A e B e mostra i risultati
function calcolaAree(): void {
    const raggioAInput = document.getElementById('raggioA') as HTMLInputElement;
    const raggioBInput = document.getElementById('raggioB') as HTMLInputElement;
    const risultatiDiv = document.getElementById('risultatiAree') as HTMLDivElement;

    if (!raggioAInput || !raggioBInput || !risultatiDiv) {
        return;
    }

    const raggioA = parseFloat(raggioAInput.value);
    const raggioB = parseFloat(raggioBInput.value);

    if (isNaN(raggioA) || isNaN(raggioB) || raggioA < 0 || raggioB < 0) {
        risultatiDiv.innerHTML = '<div class="result-item" style="background: #ffebee; border-left-color: #f44336; color: #c62828;">⚠️ Inserisci valori validi e positivi per i raggi!</div>';
        risultatiDiv.style.display = 'block';
        return;
    }

    const areaA = calcolaAreaCerchio(raggioA);
    const areaB = calcolaAreaCerchio(raggioB);

    let html = `
        <div class="result-item">
            <div class="result-label">Area del cerchio A (raggio ${raggioA}):</div>
            <div class="result-value">${areaA.toFixed(2)} unità²</div>
        </div>
        <div class="result-item">
            <div class="result-label">Area del cerchio B (raggio ${raggioB}):</div>
            <div class="result-value">${areaB.toFixed(2)} unità²</div>
        </div>
    `;

    // Confronto
    if (areaB > areaA) {
        html += `<div class="comparison">📊 Il cerchio B è più grande del cerchio A (differenza: ${(areaB - areaA).toFixed(2)} unità²)</div>`;
    } else if (areaA > areaB) {
        html += `<div class="comparison">📊 Il cerchio A è più grande del cerchio B (differenza: ${(areaA - areaB).toFixed(2)} unità²)</div>`;
    } else {
        html += `<div class="comparison">📊 I due cerchi hanno la stessa area!</div>`;
    }

    risultatiDiv.innerHTML = html;
    risultatiDiv.style.display = 'block';
}

// Verifica se la spesa supera la soglia per lo sconto
function verificaSconto(): void {
    const totaleSpesaInput = document.getElementById('totaleSpesa') as HTMLInputElement;
    const risultatoDiv = document.getElementById('risultatoSpesa') as HTMLDivElement;

    if (!totaleSpesaInput || !risultatoDiv) {
        return;
    }

    const totaleSpesa = parseFloat(totaleSpesaInput.value);
    const sogliaSconto = 100;

    if (isNaN(totaleSpesa) || totaleSpesa < 0) {
        risultatoDiv.innerHTML = '<div class="result-item" style="background: #ffebee; border-left-color: #f44336; color: #c62828;">⚠️ Inserisci un valore valido per la spesa!</div>';
        risultatoDiv.style.display = 'block';
        return;
    }

    let html = `
        <div class="result-item">
            <div class="result-label">Totale Spesa:</div>
            <div class="result-value">€${totaleSpesa.toFixed(2)}</div>
        </div>
        <div class="result-item">
            <div class="result-label">Soglia Sconto:</div>
            <div class="result-value">€${sogliaSconto.toFixed(2)}</div>
        </div>
    `;

    if (totaleSpesa > sogliaSconto) {
        const sconto = totaleSpesa * 0.10;
        const totaleFinale = totaleSpesa - sconto;
        html += `
            <div class="discount-message">
                🎉 Spesa di €${totaleSpesa.toFixed(2)}: Hai diritto allo sconto del 10%!
            </div>
            <div class="result-item" style="margin-top: 15px;">
                <div class="result-label">Sconto Applicato (10%):</div>
                <div class="result-value">-€${sconto.toFixed(2)}</div>
            </div>
            <div class="result-item" style="background: #e8f5e9; border-left-color: #4caf50;">
                <div class="result-label">Totale Finale:</div>
                <div class="result-value" style="color: #2e7d32; font-size: 1.5em;">€${totaleFinale.toFixed(2)}</div>
            </div>
        `;
    } else {
        const mancante = sogliaSconto - totaleSpesa;
        html += `
            <div class="result-item" style="background: #fff3e0; border-left-color: #ff9800; color: #e65100;">
                ⚠️ Spesa di €${totaleSpesa.toFixed(2)}: Non hai ancora raggiunto la soglia per lo sconto.<br>
                Mancano €${mancante.toFixed(2)} per ottenere lo sconto del 10%!
            </div>
        `;
    }

    risultatoDiv.innerHTML = html;
    risultatoDiv.style.display = 'block';
}

// Calcolo automatico con i valori predefiniti (come nel file Index.ts originale)
function calcoloAutomatico(): void {
    const risultatoDiv = document.getElementById('calcoloAutomatico') as HTMLDivElement;

    if (!risultatoDiv) {
        return;
    }

    // --- UTILIZZO DELLA FUNZIONE ---
    const raggioA = 15;
    const raggioB = 20;

    const areaA = calcolaAreaCerchio(raggioA);
    const areaB = calcolaAreaCerchio(raggioB);

    let html = `
        <h3 style="color: #667eea; margin-bottom: 15px;">Risultati Calcolo Automatico</h3>
        <div class="result-item">
            <div class="result-label">Area del cerchio A (raggio ${raggioA}):</div>
            <div class="result-value">${areaA.toFixed(2)} unità²</div>
        </div>
        <div class="result-item">
            <div class="result-label">Area del cerchio B (raggio ${raggioB}):</div>
            <div class="result-value">${areaB.toFixed(2)} unità²</div>
        </div>
    `;

    // Esempio di confronto
    if (areaB > areaA) {
        html += `<div class="comparison">Il cerchio B è più grande del cerchio A</div>`;
    }

    // --- PARTE SPESA ---
    const totaleSpesa = 110;
    const sogliaSconto = 100;

    html += `
        <div style="margin-top: 25px; padding-top: 25px; border-top: 2px solid #e0e0e0;">
            <div class="result-item">
                <div class="result-label">Spesa:</div>
                <div class="result-value">€${totaleSpesa}</div>
            </div>
    `;

    if (totaleSpesa > sogliaSconto) {
        html += `<div class="discount-message">Spesa di €${totaleSpesa}: Hai diritto allo sconto!</div>`;
    }

    html += `</div>`;

    risultatoDiv.innerHTML = html;
    risultatoDiv.style.display = 'block';
}

// Esponi le funzioni globalmente sul window object per l'HTML
(window as any).calcolaAree = calcolaAree;
(window as any).verificaSconto = verificaSconto;
(window as any).calcoloAutomatico = calcoloAutomatico;

// Esegui calcolo automatico al caricamento della pagina
document.addEventListener('DOMContentLoaded', () => {
    console.log('Applicazione caricata!');
});
