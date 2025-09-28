const number1 = document.getElementById('one')
const number2 = document.getElementById('two')
const btn = document.getElementById('btn')
const output = document.getElementById('output')

btn.addEventListener('click', (e)=>{
    e.preventDefault()
    const numberOne = Number(number1.value)
    const numberTwo = Number(number2.value)
    let result = ''
    if (isNaN(numberOne) && isNaN(numberTwo)){
        result = 'Ошибка в обоих полях'
    }
    if (!isNaN(numberOne) && isNaN(numberTwo)){
        result = 'Ошибка во 2 поле'
    }
    if (isNaN(numberOne) && !isNaN(numberTwo)){
        result = 'Ошибка в 1 поле'
    }
    if (!isNaN(numberOne) && !isNaN(numberTwo)){
        result = `Сумма = ${numberOne +numberTwo}`
    }
    output.innerText = result
})