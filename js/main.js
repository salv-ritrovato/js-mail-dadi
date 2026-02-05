// PRIMO ESERCIZIO
// - Creo una lista array con dentro le mail degli invitati
// - Chiedo all'utente la sua mail personale
// - Scandaglio l'array in cerca della sua mail
// - SE è presente lo lascio entrare
// - ALTRIMENTI no

console.log('it works');
const mail = ['salvatore@gmail.com', 'giovanni@gmail.com', 'ezio@gmail.com', 'jsfaschifo@gmail.com', 'ioodiojs@gmail.com']
let amiinvited = prompt('Insert your mail here to check if you are invited');
for (i = 0; i <= 5; i++) {
    if (amiinvited === mail[i]) {
    console.log('You are in')
    break
}   
else {
    console.log('Denied access')
} 
}


// SECONDO ESERCIZIO
// - 
// - 
// - 
// - 