const botaoIdioma = document.getElementById('english');

let idiomaAtual = localStorage.getItem('idioma') || 'pt';


function traduzirPagina(idioma) {

    idiomaAtual = idioma;


    const elementos = document.querySelectorAll('[data-pt][data-en]');

    elementos.forEach(elemento => {

        elemento.textContent = elemento.getAttribute(`data-${idioma}`);

    });



    document.documentElement.lang =
        idioma === 'en' ? 'en' : 'pt-BR';



    document.title = idioma === 'en'
        ? 'Boteco Dona Dica | Gastronomy and Tradition'
        : 'Boteco Dona Dica | Gastronomia e Tradição';



    if (idioma === 'en') {

        botaoIdioma.setAttribute('aria-label', 'Change to Portuguese');

    } else {

        botaoIdioma.setAttribute('aria-label', 'Change to English');

    }
    localStorage.setItem('idioma', idioma);

}

botaoIdioma.addEventListener('click', function(event) {

    event.preventDefault();

    if (idiomaAtual === 'pt') {

        traduzirPagina('en');

    } else {

        traduzirPagina('pt');

    }

});

traduzirPagina(idiomaAtual);
