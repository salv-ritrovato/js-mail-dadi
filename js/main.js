console.log('it works');
// PRIMO ESERCIZIO
// - Creo una lista array con dentro le mail degli invitati
// - Chiedo all'utente la sua mail personale
// - Scandaglio l'array in cerca della sua mail
// - SE è presente lo lascio entrare
// - ALTRIMENTI no

const mail = ['salvatore@gmail.com', 'giovanni@gmail.com', 'ezio@gmail.com', 'jsfaschifo@gmail.com', 'ioodiojs@gmail.com']
let amiinvited = prompt('Insert your mail here to check if you are invited');
let youarein = false;
for (let i = 0; i < mail.length; i++) {
    if (amiinvited === mail[i]) {
    youarein = true;
}
}
if (youarein) {
    console.log('You are in!');
} else {
    console.log('Access denied');
}


// SECONDO ESERCIZIO
// - Creo due variabili modificabili (let), una per l'utente, una per il PC
// - Le variabili saranno due numeri generati casualmente (da 1 a 6) da Math.random
// - SE il numero del PC è piu' alto di quello dell'user, il PC vince
// - ALTRIMENTI SE il numero dell'user è piu' alto di quello del PC, l'user vince
// - ALTRIMENTI se il numero è uguale, nessuno vince

let pcnumber = Math.floor(Math.random()* 6 + 1)
let usernumber = Math.floor(Math.random()* 6 + 1)
console.log(pcnumber);
console.log(usernumber);

if (pcnumber > usernumber) {
    console.log('PC won!');
}
else if (pcnumber < usernumber) {
    console.log('User won!');
}
else {
    console.log('Nobody won!');
}


/* 
OPPURE
let pcnumber = Math.floor(Math.random()* 6 + 1)
let usernumber = Math.floor(Math.random()* 6 + 1)
let message

if (pcnumber > usernumber) {
    message = "PC won!"
} else if (pcnumber < usernumber) {
    message = "User won!";
}
else {
    message = "Nobody won";
}
console.log(pcnumber, usernumber, message); 
*/