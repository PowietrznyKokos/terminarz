let wybranaData = "";
let wybranyElement = null;

document.querySelectorAll('.dzien').forEach(item => {
    item.addEventListener('click', event => {
        wybranaData = item.getAttribute('data-date');
        wybranyElement = item.querySelector('.wpis-tresc');
        
        document.getElementById('data-naglowek').innerText = wybranaData;
        document.getElementById('nowy-wpis').value = wybranyElement.innerText;
        document.getElementById('mojPopup').style.display = "block";
    });
});

function zamknijPopup() {
    document.getElementById('mojPopup').style.display = "none";
}

function zapiszZadanie() {
    const tresc = document.getElementById('nowy-wpis').value;

    fetch('zapisz.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `data=${wybranaData}&wpis=${encodeURIComponent(tresc)}`
    })
    .then(response => response.text())
    .then(data => {
        wybranyElement.innerText = tresc;
        zamknijPopup();
    })
    .catch(error => alert('Błąd zapisu!'));
}