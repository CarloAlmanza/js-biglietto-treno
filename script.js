const chilometri = prompt('Salve gentile passeggero, inserisci i km da percorrere');
const numChilometri = parseInt(chilometri);

const eta = prompt("Inserisci l'età del passeggero");
const numEta = parseInt(eta);

const tariffa = 0.21;

const scontoMinorenni = 20 / 100;

const scontoOver65 = 40 / 100;

let messaggio

if (numEta < 18) {
    const prezzoBiglietto = numChilometri * tariffa;
    console.log(prezzoBiglietto);

    const sconto = prezzoBiglietto * scontoMinorenni;
    console.log(sconto);

    const prezzoFinale = prezzoBiglietto - sconto;
    console.log(prezzoFinale);

    const prezzoFinaleDecimale = prezzoFinale.toFixed(2);
    console.log(prezzoFinaleDecimale);

    let messaggio = `Il suo biglietto costa ${prezzoFinaleDecimale} €`;
    console.log(messaggio);

} else if (numEta >= 65) {
    const prezzoBiglietto = numChilometri * tariffa;
    console.log(prezzoBiglietto);

    const sconto = prezzoBiglietto * scontoOver65;
    console.log(sconto);

    const prezzoFinale = prezzoBiglietto - sconto;
    console.log(prezzoFinale);

    const prezzoFinaleDecimale = prezzoFinale.toFixed(2);
    console.log(prezzoFinaleDecimale);

    let messaggio = `Il suo biglietto costa ${prezzoFinaleDecimale} €`;
    console.log(messaggio);

} else {
    const prezzoBiglietto = numChilometri * tariffa;
    console.log(prezzoBiglietto);

    const prezzoFinaleDecimale = prezzoBiglietto.toFixed(2);
    console.log(prezzoFinaleDecimale);

    let messaggio = `Il suo biglietto costa ${prezzoFinaleDecimale} €`;
    console.log(messaggio);
}