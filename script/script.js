document.writeln("Hello Mundo desde un archivo externo");
/*Variables: Es un espacio de memoria donde se almacena un dato, que se puede cambiar durante la ejecucion del programa.  y se la puede eliminar caundo ya no se la necesita.
Varibales primitivas: Almacenan datos simples.
Variables de tipo objeto: Almacenan datos complejos.
Tipos de datos
1. Numericas: Almacena numeros enteros o decimales.
2. Variables de tipo objeto: Cadena de texto, booleanos, objetos, arreglos, etc.
3. Especiales: Null y undefined.
Declaraciones de variables:
1. var: Declaracion de variable con alcance global o local, pero no a un b  loque
2. let: Declaracion de variable con alcance de bloque, pero no a un bloque, pero su valor no puede cambiar.  

     Sintaxis: Una variable no puede iniciar con un numero, no puede contener espacios, no ser una palabra reservada, se recomienda usas Camelcase
*/

var edad = 30;
var nombre = "Juan";
var estatura = 1.75;
var esSoltero = true;
var hijo = null;
var direccion = undefined;
var paises = ["Argentina", "Brasil", "Chile"] // Arreglo
document.writeln("<br>")
document.writeln("<h1> Manejo de java script </h1>");
document.writeln("<br>")
document.writeln("mi edad es: " + edad + " años")
// Funcion en javaScript:

function mostrarNombre() {

    let nombre = "Carlos";
    document.writeln("<br>");
    document.writeln("Mi nombre es: " + nombre);


}
// Manera de llamar a la funcion:
mostrarNombre();
document.writeln("<br> Mi nombre es" + nombre);

// Funcion que recibe parametros
function sumar(a, b) {
    let resultado
    resultado = a + b
    return resultado;
    // Llamamos a la funcion
}
var suma = sumar(40, 50)

document.writeln(" <br> La suma es: " + suma)
/* + : suma 
   - : resta
   * : multiplicacion
   / : division
   % : modulo
   ++ : incremento
   -- : decremento
   = : asignacion
   == : igualdad
   === : igualdad estricta : compara valor y tipo 6=== ""
   != : desigualdad : compara solor valor 6!="6"
   !== : desigualdad estricta
   += : asignacion de suma
   -= : asignacion de resta
   *= : asignacion de multiplicacion
   /= : asignacion de division
   %= : asignacion de modulo
    < : menor que
    > : mayor que
    <= : menor o igual que
    >= : mayor o igual que
    Operadores logicos
    estos operadores se utilizan para combinar expresiones bolleanas
    && : AND Devuelve true si ambas expresiones son verdaderas
    || : OR Devuelve true si al menos una expresion es verdadera
    ! : NOT Devuelve true si la expresion es falsa y viceversa
    // la condicional nos permite ejecutar un bloque de codigo si se cumple una funcion sintaxis;

    if (condicion) {
        // Bloque de codigo a ejecutar si la condicion es verdadera
    }else{
        // Bloque de codigo a ejecutar si la condicion es falsa
        }

 */

// crear un script donde se verifique si la edad mayor entre dos personas

var edadAlex = 29;
var edadJustin = 40;

if (edadAlex > edadJustin) {
    document.writeln("<br> Alex es mayor que Justin");
} else {
    document.writeln("<br> Justin es mayor que Alex");
}



