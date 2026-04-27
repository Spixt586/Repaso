function mostrar (opcion) {
    switch (opcion) {
        case  1:
            ejercicio1();
            break;
        case 2:
            imprimirCentenas();
            break;
        case 3:
            imprimirCentenasRegresivo();
            break;
        case 4:
            mostrarMensaje1();
            break;
        case 5:
            mostrarMensaje2();
            break;
        case 6:
            mostrarMensaje3();
            break;
        case 7:
            mostrarMensaje4();
            break;
        case 8:
            ImprimirTabla3();    
            break;
        case 9:
            imprimirPares();
            break;
        case 10:
            imprimirLista();
            break;
        case 11:
            imprimirCadena();
            break;
        default:
            break;
    }
}
 
function ejercicio1() {
    for (let i = 1; i <= 5 ; i++) {
        console.log(i);
    }
}

function imprimirCentenas(){
    for (let i = 1200; i < 2400 ; i+=100){
        console.log(i);
    }
}

function imprimirCentenasRegresivo(){
    for(let i = 1700; i>800; i-=100){
        console.log(i)
    }
}

function mostrarMensaje1(){
    for(let i = 5; i < 8; i ++ ){
        console.log(i);
    }
}

function mostrarMensaje2(){
    for(let i = 10;i >= 8; i --){
        console.log(i);
    }
}

function mostrarMensaje3(){
    for(let i = 0; i <= 2; i ++){
        console.log(i);
    }
}

function mostrarMensaje4(){
    for(let i = 8; i < 11; i ++){
        console.log(i);
    }
}


function ImprimirTabla3(){
    for (let i = 1; i <= 10; i++){
        console.log(("3x"+i+"="+(3*i)));
    }
}


function imprimirPares(){
    for(let i=1; i<=20; i++){
        if(i%2==0){
            console.log(i);
        }
    }
}

function imprimirLista(){
    for(let i = 1; i<=10;i++){
        for(let j = 1; j<=10;j++){
            console.log("A" +(i*10)+"-"+j)
        }
    }
}

function imprimirCadena(){
    for(let i = 9; i >= 1; i--){
        let linea = "";

        for(let j = 1; j <= i; j++){
            linea += i;
        }

        console.log(linea);
    }
}