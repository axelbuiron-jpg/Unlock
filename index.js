let temps = 3600;
let compteur_penalite = 0;
let liste_indice_vue = [];
let liste_message_indice_vue = []
let num_page_revoir_indice = 0

const ecran = document.getElementById("ecran");
let saisie = "";


const timerElement = document.getElementById("timer");
timerElement.innerText = temps;
let minutes = parseInt(temps / 60, 10);
let secondes = parseInt(temps % 60, 10);
if(temps>0){
    timer.style.color = "black";
    if(secondes.toString().length<2 && minutes.toString().length>1){
        timerElement.innerText = minutes + ":0" + secondes;
    }else if(minutes.toString().length<2 && secondes.toString().length<2){
        timerElement.innerText = "0" + minutes + ":0" + secondes;
    }else if(minutes.toString().length<2 && secondes.toString().lenght>1){
        timerElement.innerText ="0" + minutes + ":" + secondes;
    }else{
        timerElement.innerText = minutes + ":" + secondes;
    }
}else{
    timer.style.color = "red";
    if((Math.abs(minutes)).toString().length>1 && (Math.abs(secondes)).toString().length<2){
        timerElement.innerText = Math.abs(minutes) + ":0" + Math.abs(secondes);
    }else if((Math.abs(minutes)).toString().length<2 && (Math.abs(secondes)).toString().length<2){
        timerElement.innerText = "0" + Math.abs(minutes) + ":0" + Math.abs(secondes);
    }else if((Math.abs(minutes)).toString().length<2 && (Math.abs(secondes)).toString().lenght>1){
        timerElement.innerText ="0" + Math.abs(minutes) + ":" + Math.abs(secondes);
    }else{
        timerElement.innerText = Math.abs(minutes) + ":" + Math.abs(secondes);
    }
}

function diminuer_temps() {
                let minutes = parseInt(temps / 60, 10);
                let secondes = parseInt(temps % 60, 10);
                if(temps>0){
                    timer.style.color = "black";
                    if(secondes.toString().length<2 && minutes.toString().length>1){
                        timerElement.innerText = minutes + ":0" + secondes;
                    }else if(minutes.toString().length<2 && secondes.toString().length<2){
                        timerElement.innerText = "0" + minutes + ":0" + secondes;
                    }else if(minutes.toString().length<2 && secondes.toString().lenght>1){
                        timerElement.innerText ="0" + minutes + ":" + secondes;
                    }else{
                        timerElement.innerText = minutes + ":" + secondes;
                    }
                }else{
                    timer.style.color = "red";
                    if((Math.abs(minutes)).toString().length>1 && (Math.abs(secondes)).toString().length<2){
                        timerElement.innerText = Math.abs(minutes) + ":0" + Math.abs(secondes);
                    }else if((Math.abs(minutes)).toString().length<2 && (Math.abs(secondes)).toString().length<2){
                        timerElement.innerText = "0" + Math.abs(minutes) + ":0" + Math.abs(secondes);
                    }else if((Math.abs(minutes)).toString().length<2 && (Math.abs(secondes)).toString().lenght>1){
                        timerElement.innerText ="0" + Math.abs(minutes) + ":" + Math.abs(secondes);
                    }else{
                        timerElement.innerText = Math.abs(minutes) + ":" + Math.abs(secondes);
                    }
                }

                
                temps--;
}


function action(){
    document.getElementById("start").classList.add("hidden");
    setInterval(diminuer_temps, 1000)
    document.getElementById("acceuil").classList.remove("hidden");

}

function enlever_temps(bouton){
    compteur_penalite ++;
    temps = temps-(compteur_penalite*60);

}

function machine(bouton){
    saisie=""
    ecran.textContent=saisie;
    document.getElementById("acceuil").classList.add("hidden");

    document.getElementById("digicode").classList.remove("hidden");
    document.getElementById("touche_ok").onclick = () => machine_ok();

}

function ajouter_chiffre_digicode(valeur) {
    if(valeur=='c'){
        saisie="";
        ecran.textContent=saisie;
    }else{
        saisie+=valeur;
        ecran.textContent=saisie;
    }
}


function machine_ok(){
    if(saisie=="90"){
        document.getElementById("digicode").classList.add("hidden");
        document.getElementById("machine_90").classList.remove("hidden");
        document.getElementById("bouton_machine_90_1").classList.remove("hidden");
        document.getElementById("bouton_machine_90_2").classList.remove("hidden");
        document.getElementById("bouton_machine_90_3").classList.remove("hidden");
        document.getElementById("bouton_machine_90_ok").classList.remove("hidden");
    }else{
        ouvrirPopup(("La machine n°"+saisie+" n'existe pas !"));
        saisie="";
        ecran.textContent=saisie;
    }
}

function ouvrirPopup(message) {
    document.getElementById("popup_message").textContent = message;
    document.getElementById("popup").style.display = "flex";
}


function fermer_popup(){
    document.getElementById("popup").style.display = "none";
}

function passage_machine_90(button){
    bouton_machine_90_1.classList.remove("active")
    bouton_machine_90_2.classList.remove("active")
    bouton_machine_90_3.classList.remove("active")
    button.classList.add("active")
}

function passage_machine_90_ok(){
    if(bouton_machine_90_1.classList.contains("active")){
        document.getElementById("acceuil").classList.remove("hidden");

        document.getElementById("machine_90").classList.add("hidden");
        document.getElementById("bouton_machine_90_1").classList.add("hidden");
        document.getElementById("bouton_machine_90_2").classList.add("hidden");
        document.getElementById("bouton_machine_90_3").classList.add("hidden");
        document.getElementById("bouton_machine_90_ok").classList.add("hidden");
        ouvrirPopup(("Parfait vous avez pris le bon chemin ! Vous vous dirigez maintenant vers le Styx ! \nPrenez la carte 48."));
        saisie="";
        ecran.textContent=saisie;
    }else if(bouton_machine_90_2.classList.contains("active") || bouton_machine_90_3.classList.contains("active")){
        ouvrirPopup(("Aïe vous n'avez pas pris le bon chemin... \nVous perdez 2 minutes..."));
        saisie="";
        ecran.textContent=saisie;
        temps=temps-120
    }
}

function retour_digicode(){
    document.getElementById("acceuil").classList.remove("hidden");
    document.getElementById("digicode").classList.add("hidden");
    saisie="";
    ecran.textContent=saisie;
}

function demander_indice(){
    document.getElementById("acceuil").classList.add("hidden");
    document.getElementById("digicode").classList.remove("hidden");
    document.getElementById("touche_ok").onclick = () => indice_ok();
}

function indice_ok(){
    if (saisie=="90"){
        let message = "L'ombre nous montre le chemin."
        ouvrirPopup(message);
        if ( !liste_indice_vue.includes(saisie)){
            liste_indice_vue.push(saisie)
            liste_message_indice_vue.push(message)
        }
    }else{
        ouvrirPopup(("Cette carte n'existe pas!"));
    }
    saisie=""
    ecran.textContent=saisie;
}

function entrer_code(){
    document.getElementById("acceuil").classList.add("hidden");
    document.getElementById("digicode").classList.remove("hidden");
    document.getElementById("touche_ok").onclick = () => code_ok();
}

function code_ok(){

}

function revoir_indice(num_page){
    document.getElementById("acceuil").classList.add("hidden");
    document.getElementById("zone_bouton_revoir_indice").classList.remove("hidden");
    num_page_revoir_indice = num_page
    if (num_page==0){
        document.getElementById("touche_indice_gauche").classList.add("hidden_visi");
    }else{
        document.getElementById("touche_indice_gauche").classList.remove("hidden_visi");
    }
    for (i=0; i<9; i++){
        if((num_page*9+i+1) <= liste_indice_vue.length){
            document.querySelector(`#clavier_revoir_indice :nth-child(${i + 1})`).textContent = liste_indice_vue[i];
        }else{
            document.querySelector(`#clavier_revoir_indice :nth-child(${i + 1})`).textContent = "?";
        }
    }
}

function page_suivante_revoir_indice(){
    revoir_indice(num_page_revoir_indice+1)
}

function page_precedente_revoir_indice(){
    revoir_indice(num_page_revoir_indice-1)
}

function retour_revoir_indice(){
    document.getElementById("acceuil").classList.remove("hidden");
    document.getElementById("zone_bouton_revoir_indice").classList.add("hidden");
}

function bouton_revoir_indice(bouton){
    let numero = bouton.textContent
    if(numero!="?"){
        let compteur = 0
        let message_trouve = false
        while (message_trouve == false){
            if (liste_indice_vue[compteur] == numero){
                message_trouve = true
            }else{
                compteur++
            }
        }
        ouvrirPopup(liste_message_indice_vue[compteur])
    }
}