const utente = document.getElementById('utente-span');
const computer = document.getElementById('cpu-span');
const btn = document.getElementById('gioca');
let risultato = document.getElementById('messaggio');


btn.onclick = function(){
    //console.log('hai fatto click');
    const you = Math.floor(Math.random()*10+1);
    utente.innerHTML = you;
    const cpu = Math.floor(Math.random()*10+1);
    computer.innerHTML = cpu;

    if(you > cpu){
        risultato.innerHTML = 'Complimenti hai vinto';
    }
    else if(you === cpu){
        risultato.innerHTML = 'Partita patta';
    }else{
        risultato.innerHTML = 'Hai perso';
    }
    
    
}