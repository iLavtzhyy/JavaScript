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
    
var edad=30;
var nombre="Juan";
var estatura=1.75;
var esSoltero=true;
var hijo= null;
var direccion= undefined;
var paises=["Argentina", "Brasil", "Chile"] // Arreglo
document.writeln("<br>")
document.writeln("<h1> Manejo de java script </h1>");
document.writeln("<br>")
document.writeln("mi edad es: " + edad + " años" )
// Funcion en javaScript:

function mostrarNombre(){

    let nombre = "Carlos";
    document.writeln("<br>");
    document.writeln("Mi nombre es: " + nombre);

    
}
// Manera de llamar a la funcion:
mostrarNombre();
document.writeln("<br> Mi nombre es" + nombre);



   