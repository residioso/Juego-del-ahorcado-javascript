/*Seleccionaremos un diccionario de 100 palabras,
 en el cual al usuario se le dará un 50% más de oportunidades de las letras que tenga la palabra.  
El usuario irá acumulando puntos por cada letra acertada, y perderá puntos por cada letra fallada.
*/
const palabras = [
    "gato", "perro", "casa", "mesa", "silla", "libro", "agua", "fuego",
    "tierra", "viento", "sol", "luna", "estrella", "nube", "lluvia",
    "nieve", "rio", "mar", "lago", "bosque", "flor", "arbol", "hoja",
    "rama", "raiz", "fruta", "manzana", "naranja", "limon", "uva",
    "pan", "leche", "queso", "huevo", "carne", "pollo", "arroz",
    "pasta", "sopa", "ensalada", "coche", "bici", "tren", "barco",
    "avion", "moto", "camion", "puente", "camino", "calle", "ciudad",
    "pueblo", "plaza", "parque", "jardin", "puerta", "ventana",
    "techo", "suelo", "pared", "cama", "sofa", "lampara", "espejo",
    "reloj", "telefono", "pantalla", "teclado", "raton", "cable",
    "perla", "piedra", "arena", "barro", "hierro", "madera", "vidrio",
    "papel", "tela", "hilo", "rojo", "azul", "verde", "negro",
    "blanco", "gris", "rosa", "morado", "marron", "uno", "dos",
    "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"
];
// Función para iniciar el juego
function startGame() {

    // Elegir palabra aleatoria
    const palabraSecreta =
        palabras[Math.floor(Math.random() * palabras.length)];

    // 50% más oportunidades
    let oportunidades =
        Math.ceil(palabraSecreta.length * 1.5);

    let marcador = 0;

    let letrasAdivinadas = [];

    // Crear palabra oculta
    let palabraOculta = [];

    for (let i = 0; i < palabraSecreta.length; i++) {
        palabraOculta.push("_");
    }


    console.log("COMIENZA EL JUEGO");
    console.log("Palabra secreta:", palabraSecreta);
    console.log("Oportunidades:", oportunidades);
    console.log("=================================");

    alert("¡Comienza el juego!");
    while (
        oportunidades > 0 &&
        palabraOculta.includes("_")
    ) {

        console.log("\n--------------------");
        console.log("Palabra:", palabraOculta.join(" "));
        console.log("Intentos:", oportunidades);
        console.log("Puntos:", marcador);
        console.log("Letras usadas:", letrasAdivinadas.join(", "));

        let letra = prompt(
            `Palabra: ${palabraOculta.join(" ")}
Intentos: ${oportunidades}
Puntos: ${marcador}

Introduce una letra:`
        );

        // Cancelar juego
        if (letra === null) {
            console.log("😔 Juego cancelado");
            alert("Juego cancelado");
            return;
        }

        letra = letra.toLowerCase().trim();

        // Validar una sola letra
        if (letra.length !== 1) {
            console.log(" Debes escribir SOLO una letra");
            alert("Debes escribir SOLO una letra");
            continue;
        }

        // Evitar letras repetidas
        if (letrasAdivinadas.includes(letra)) {
            console.log("Letra repetida:", letra);
            alert("Ya escribiste esa letra");
            continue;
        }

        letrasAdivinadas.push(letra);

        let acierto = false;

        // Buscar letra
        for (let i = 0; i < palabraSecreta.length; i++) {

            if (palabraSecreta[i] === letra) {

                palabraOculta[i] = letra;

                marcador++;

                acierto = true;
            }
        }

        // Si falla
        if (!acierto) {

            marcador = Math.max(0, marcador - 1);

            oportunidades--;

            console.log(`La letra "${letra}" NO está`);

            alert(`La letra "${letra}" no está`);

        } else {

            console.log(` La letra "${letra}" SÍ está`);

            alert(`La letra "${letra}" sí está`);
        }
    }

    // Mostrar resultado final
    const resultado =
        document.getElementById("resultado");

    if (!palabraOculta.includes("_")) {

        console.log("GANASTE");
        console.log("Palabra completada:", palabraSecreta);
        console.log("Puntuación final:", marcador);

        resultado.innerHTML = `
            <h2>¡GANASTE!</h2>
            <p>La palabra era: <b>${palabraSecreta}</b></p>
            <p>Puntuación final: ${marcador}</p>
        `;

    } else {

        console.log("PERDISTE");
        console.log("La palabra era:", palabraSecreta);
        console.log("Puntuación final:", marcador);

        resultado.innerHTML = `
            <h2>¡Perdiste!</h2>
            <p>La palabra era: <b>${palabraSecreta}</b></p>
            <p>Puntuación final: ${marcador}</p>
        `;
    }

    console.log("=================================");
    console.log("FIN DEL JUEGO");
    console.log("=================================");
}