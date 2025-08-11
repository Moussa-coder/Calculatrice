// les variables dont on n'a besoin
var sp, btn_start, btn_stop, t, ms, s, mn, h;

// fonction pour initialiser les variables quand la page est charge
window.onload = function(){
    sp = document.getElementsByTagName("span");
    btn_start = document.getElementById("start");
    btn_stop = document.getElementById("stop");
    t;
    ms = 0;
    s = 0;
    mn = 0;
    h = 0;
}
// mettre en place le compteur 
function update_chrono(){
    ms+= 1;
    if(ms == 10){
        ms= 1;
        s += 1;
    }
    if(s == 60){
        s = 0;
        mn += 1;
    }
    if(mn == 60){
        mn = 0;
        h += 1;
    }
    // insertion des valeurs dans les spans
    sp[0].innerHTML = h + "h";
    sp[1].innerHTML = mn + "min";
    sp[2].innerHTML = s + "s";
    sp[3].innerHTML = ms + "ms";
}
// mettre en place la fonction du boutton start
function start(){
    t = setInterval(update_chrono,100);
    btn_start.disabled = true;
}

// mettre en place la fonction du button stop
function stop(){
    clearInterval(t);
    btn_start.disabled = false;
}

// mettre en place la fonction du button reset 
function reset(){
    clearInterval(t);
    btn_start.disabled = false;
    ms =0, s = 0, mn = 0, h = 0;
    // remise a zero des variables
    sp[0].innerHTML = h + "h";
    sp[1].innerHTML = mn + "min";
    sp[2].innerHTML = s + "s";
    sp[3].innerHTML = ms + "ms";

}