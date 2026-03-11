/*Analyse du probleme

Entree : tableau d'entier

Sortie : min et max du tableau

Conception :
    - parcourir le tableau du debut a la fin, mettre le premier nombre dans un tab et remplacer si le chiffre est inferieur ou superieur au nombre selon utilisation (tab[0] pour min et tab[1] pour max)

Pseudo-code
Debut
    Declarer tab : tableau d'entier;
    Declarer result : tableau d'entier;

    Lire tab;
    result = [tab[0], tab[0]]

    POUR i = 1 jusqu'a tab.length
        SI result[0] > tab[i]
            result[0] = tab[i]
        FIN SI
        SI result[1] < tab[i]
            result[1] = tab[i]
        FIN SI
    FIN POUR
    
Fin*/

function getMinMaxIntger (tab) {
    let rslt = [tab[0], tab[0]];

    for (let i = 1; i < tab.length; i++) {
        if (rslt[0] > tab[i]) {
            rslt[0] = tab[i];
        }
        if (rslt[1] < tab[i]) {
            rslt[1] = tab[i];
        }       
    }

    return rslt;
}

let tab1 = [1,7,6,9,14,0];
let tab2 = [0,0,0,0,0];
let tab3 = [2,102,1,4,8,5,0,999,1];

console.log(getMinMaxIntger(tab1));
console.log(getMinMaxIntger(tab2));
console.log(getMinMaxIntger(tab3));