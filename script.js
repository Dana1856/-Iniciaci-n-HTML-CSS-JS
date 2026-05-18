// Seleccionamos el elemento de la pantalla utilizando su ID
const displayElement = document.getElementById('display');

// Seleccionamos todos los botones que tienen la clase 'calc-btn'
const buttons = document.querySelectorAll('.calc-btn');

// Declaramos una variable para almacenar el valor actual ingresado
let currentValue = '';

// Declaramos una variable para almacenar el valor anterior ingresado
let previousValue = '';

// Declaramos una variable para almacenar el operador matemático seleccionado
let currentOperator = null;

// Función flecha para actualizar el contenido de la pantalla
const updateDisplay = (value) => {
    // Asignamos el valor recibido a la propiedad value del elemento input
    displayElement.value = value || '0';
};

// Función flecha para manejar el clic en un botón numérico o de punto decimal
const handleNumber = (numberString) => {
    // Si el usuario presiona punto y ya existe uno, salimos de la función
    if (numberString === '.' && currentValue.includes('.')) return;
    
    // Concatenamos el nuevo número o punto al valor actual
    currentValue += numberString;
    
    // Llamamos a la función para actualizar la pantalla con el nuevo valor
    updateDisplay(currentValue);
};

// Función flecha para manejar el clic en un botón de operador (+, -, *, /)
const handleOperator = (operatorString) => {
    // Si no hay un valor actual y tampoco un valor anterior, salimos de la función
    if (currentValue === '' && previousValue === '') return;

    // Si ya existe un valor anterior y actual, calculamos el resultado parcial primero
    if (previousValue !== '' && currentValue !== '') {
        calculateResult();
    }

    // Establecemos el operador actual con el símbolo recibido
    currentOperator = operatorString;
    
    // Si hay un valor actual, lo pasamos a la variable del valor anterior
    if (currentValue !== '') {
        previousValue = currentValue;
    }
    
    // Vaciamos el valor actual para permitir ingresar el siguiente número
    currentValue = '';
};

// Función flecha para ejecutar el cálculo matemático
const calculateResult = () => {
    // Convertimos el valor anterior de texto a número decimal
    const num1 = parseFloat(previousValue);
    
    // Convertimos el valor actual de texto a número decimal
    const num2 = parseFloat(currentValue);

    // Si alguno de los valores no es un número válido, salimos de la función
    if (isNaN(num1) || isNaN(num2)) return;

    // Declaramos una variable local para almacenar el resultado de la operación
    let result = 0;

    // Usamos una estructura switch para evaluar el operador y realizar la operación correspondiente
    switch (currentOperator) {
        case '+':
            // Sumamos los dos números
            result = num1 + num2;
            break;
        case '-':
            // Restamos el segundo número al primero
            result = num1 - num2;
            break;
        case '*':
            // Multiplicamos los dos números
            result = num1 * num2;
            break;
        case '/':
            // Verificamos si se intenta dividir por cero para evitar errores
            if (num2 === 0) {
                // Mostramos un mensaje de error en la pantalla
                updateDisplay('Error');
                // Reiniciamos las variables de estado
                resetCalculatorState();
                // Salimos de la función
                return;
            }
            // Dividimos el primer número por el segundo
            result = num1 / num2;
            break;
        default:
            // Si el operador no coincide, salimos de la función
            return;
    }

    // Convertimos el resultado a texto y lo asignamos como el nuevo valor actual
    currentValue = result.toString();
    
    // Limpiamos el operador actual ya que la operación finalizó
    currentOperator = null;
    
    // Limpiamos el valor anterior
    previousValue = '';
    
    // Actualizamos la pantalla con el resultado final
    updateDisplay(currentValue);
};

// Función flecha auxiliar para reiniciar todas las variables al estado inicial
const resetCalculatorState = () => {
    // Vaciamos el valor actual
    currentValue = '';
    // Vaciamos el valor anterior
    previousValue = '';
    // Establecemos el operador en nulo
    currentOperator = null;
};

// Función flecha para manejar el evento de limpiar la calculadora (botón 'C')
const clearCalculator = () => {
    // Llamamos a la función auxiliar para reiniciar las variables
    resetCalculatorState();
    // Actualizamos la pantalla para que muestre cero
    updateDisplay('0');
};

// Iteramos sobre todos los botones usando el método forEach
buttons.forEach((button) => {
    // Añadimos un "escuchador de eventos" (event listener) para el evento 'click' a cada botón
    button.addEventListener('click', (event) => {
        // Obtenemos la acción del botón desde su atributo 'data-action' (puede ser nulo)
        const action = event.target.getAttribute('data-action');
        
        // Obtenemos el valor del botón desde su atributo 'data-value'
        const value = event.target.getAttribute('data-value');

        // Evaluamos qué acción se debe tomar usando un bloque if/else
        if (!action) {
            // Si no hay acción, significa que es un número o punto decimal
            handleNumber(value);
        } else if (action === 'operator') {
            // Si la acción es 'operator', llamamos a la función de operadores
            handleOperator(value);
        } else if (action === 'calculate') {
            // Si la acción es 'calculate', llamamos a la función que calcula el resultado
            calculateResult();
        } else if (action === 'clear') {
            // Si la acción es 'clear', llamamos a la función para limpiar la calculadora
            clearCalculator();
        }
    });
});