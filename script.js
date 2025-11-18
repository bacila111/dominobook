const counterDisplay = document.getElementById('counter');
const increaseButton = document.getElementById('increase');
const decreaseButton = document.getElementById('decrease');
const resetButton = document.getElementById('reset');

let count = 0;

increaseButton.addEventListener ("click", function() {
    count++;
    counterDisplay.textContent = count;
});

decreaseButton.addEventListener ("click", function() {
    count--;
    counterDisplay.textContent = count;
});

resetButton.addEventListener ("click", function() {
    count =
    counterDisplay.textContent = 0;
});


document.getElementById('generBtn').addEventListener('click', function(){
    const min = (document.getElementById('min').value);
    const max = (document.getElementById('max').value);

    if(isNaN(min) || isNaN(max) || min >= max){
        document.getElementById('result').textContent = 'Некоректные данные';
        return;
    }

    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

    document.getElementById('result').textContent = `Случайное число: ${randomNumber}`;
});


document.getElementById('convertBtn').addEventListener('click', function(){
    const celsiusInput = (document.getElementById('celsius').value);
    const fahrenheitInput = (document.getElementById('fahrenheit').value);

    let resultT = ''

    if(celsiusInput !=='' && fahrenheitInput == ''){
        const celsius = parseFloat(celsiusInput)
        const fahrenheit = (celsius * 9/5) + 32;
        resultT = `${celsius}C = ${fahrenheit.toFixed(1)}F`
    
    
    } else if (fahrenheitInput !== '' && celsiusInput == '') {
        const fahrenheit = parseFloat(fahrenheitInput);
        const celsius = (fahrenheit - 32) * 5/9;
        resultT = `${fahrenheit}F = ${celsius.toFixed(1)}C`;


    } else {
        resultT = 'Пожалуйста, введите значение только в одно поле.';
    }

    document.getElementById('resultT').textContent = resultT;





})

