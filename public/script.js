// setup some variables for dynamic page elements 
const clipboard = document.querySelector('#clipboard')
const clear = document.querySelector('#clear')
const copy = document.querySelector('#copy')


// get the current mode via the send/receive radio buttons
const mode = () => {
    return Array
        .from(document.querySelectorAll('input'))
        .find(el => el.checked)
        .value
}


const receive = () => {
    clear.style.display = 'none';
    copy.style.display = 'flex';
    fetch('/clipboard', { method: "GET" })
        .then(response => response.json())
        .then(json => {
            //console.log(json)
            clipboard.value = (json.text) ? json.text : ''
        })
        .catch(err => console.log(err))
}

const send = () => {
    clear.style.display = 'flex';
    copy.style.display = 'none';
    fetch('/clipboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clipboard.value })
    })
        .then(response => response.json())
        .then(json => {
            // console.log(json)
        })
        .catch(err => console.log(err))
}

// send or receive
const synchronize = () => {
    if (mode() == 'send') send()
    if (mode() == 'receive') receive()
}

// synchronize whenever the mode changes
document.querySelectorAll('input')
    .forEach(el => el.addEventListener('change', () => synchronize()))

// synchronize twice per second
setInterval(() => synchronize(), 1000);

// remove text from textarea
clear.addEventListener('click', () => {
    clipboard.value = ''
    clipboard.focus()
})

copy.addEventListener('click', () => {
    clipboard.select();
    clipboard.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(clipboard.value);
})