// Para ejecutar cada función debe ir abajo y descomentarla. Despues ejecutar con node

// ejercicio1
const ejer1 = () => {
    const base = 1;
    const altura = 2; // VALORES DE EJEMPLO! 

    const area = base*altura; //formula del area
    const perimetro = 2*(base*altura); // formula de la altura

    console.log(`El area es ${area} y el perimetro es ${perimetro}`)
}

// ejericio2
const ejer2 = () => {
    const nota1 = 1;
    const nota2= 2;
    const nota3 = 3;
    const promedio = (nota1+nota2+nota3)/3;

    console.log(promedio);
}

// ejercicio3
const ejer3 = () => {
    let contador = 100;
    contador + 25;
    contador - 10;
    contador * 2
    console.log(contador)
}

// ejercicio4
const ejer4 = () => {
    const operacion = (20+10)/5+3*2-4*(20+10)/5+3*2-4*(20+10)/5+3*2-4;

    let operacionCadena = `(20+10)/5+3*2-4(20+10)/5+3*2-4(20+10)/5+3*2-4`

    console.log(`Esta es la operacion: (20+10)/5+3*2-4(20+10)/5+3*2-4(20+10)/5+3*2-4`)
    console.log(`Este es el resultado: ${operacion}`);

    console.log(`Primero se resuelven parentesis: (20+10) y (20+10): ${20+10}/5+3*2-4${20+10}/5+3*2-4${20+10}/5+3*2-4`)

    console.log(`Luego se resuelven multiplicaciones y divisiones: ${(20+10)/5}+${3*2}-4*${(20+10)/5}+${3*2}-4*${(20+10)/5}+${3*2}-4`)

    console.log(`Luego se resuelven sumas y substracciones, y ya estariamos: ${operacion}`)

}

// Descomente el ejercicio que quiere ejecutar

//ejer1();
//ejer2();
//ejer3();
//ejer4()
