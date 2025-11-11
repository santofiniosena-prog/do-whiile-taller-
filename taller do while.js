// 1. Imprimir números del 1 al 10
let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 10);

// 2. Sumar los primeros 10 números
let suma = 0;
let j = 1;
do {
    suma += j;
    j++;
} while (j <= 10);
console.log("La suma de los primeros 10 números es:", suma);

// 3. Tabla de multiplicar de un número dado
function tablaMultiplicar(num) {
    let k = 1;
    do {
        console.log(`${num} x ${k} = ${num * k}`);
        k++;
    } while (k <= 10);
}
tablaMultiplicar(5);

// 4. Contar ocurrencias de 'a' en un texto
function contarA(texto) {
    let contador = 0;
    let l = 0;
    do {
        if (texto[l] === 'a' || texto[l] === 'A') {
            contador++;
        }
        l++;
    } while (l < texto.length);
    console.log(`El texto tiene ${contador} letras 'a'.`);
}
contarA("JavaScript es asombroso");

// 5. Calcular el factorial de un número
function factorial(n) {
    let resultado = 1;
    let m = 1;
    do {
        resultado *= m;
        m++;
    } while (m <= n);
    console.log(`El factorial de ${n} es: ${resultado}`);
}
factorial(5);

// 6. Devolver nuevo array con números pares
function numerosPares(array) {
    let pares = [];
    let n = 0;
    do {
        if (array[n] % 2 === 0) {
            pares.push(array[n]);
        }
        n++;
    } while (n < array.length);
    console.log("Números pares:", pares);
    return pares;
}
numerosPares([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

// 7. Suma de cuadrados de los primeros N números
function sumaCuadrados(N) {
    let suma = 0;
    let p = 1;
    do {
        suma += p * p;
        p++;
    } while (p <= N);
    console.log(`La suma de los cuadrados de los primeros ${N} números es: ${suma}`);
}
sumaCuadrados(5);

// 8. Calcular potencia (base^exponente) sin usar **
function potencia(base, exponente) {
    let resultado = 1;
    for (let q = 1; q <= exponente; q++) {
        resultado *= base;
    }
    console.log(`${base}^${exponente} = ${resultado}`);
}
potencia(2, 5);

// 9. Generar los primeros N términos de Fibonacci
function fibonacci(N) {
    let a = 0, b = 1, contador = 0;
    let serie = [];
    do {
        serie.push(a);
        let temp = a + b;
        a = b;
        b = temp;
        contador++;
    } while (contador < N);
    console.log(`Los primeros ${N} términos de Fibonacci son:`, serie);
    return serie;
}
fibonacci(10);

// 10. Generar todas las tablas de multiplicar hasta un número dado
function todasTablas(n) {
    let x = 1;
    do {
        console.log(`Tabla del ${x}:`);
        let y = 1;
        do {
            console.log(`${x} x ${y} = ${x * y}`);
            y++;
        } while (y <= 10);
        x++;
        console.log("------------------");
    } while (x <= n);
}
todasTablas(3);
