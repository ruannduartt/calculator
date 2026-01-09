const display = document.querySelector('input')

insertToDisplay = (data) => { document.querySelector('input').value += data }
clean = () => { document.querySelector('input').value = '' }
back = () => { display.value = display.value.slice(0, -1) }
result = () => {
    try {
        display.value = eval(display.value)
    } catch (error) {
        display.value = 'Error'
    }
}


