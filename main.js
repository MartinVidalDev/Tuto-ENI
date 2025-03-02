document.getElementById("menu-toggle").addEventListener("click", function() {
    var menu = document.getElementById("menu");
    var toggleIcon = document.querySelector("#menu-toggle i");
    if (menu.classList.contains("show")) {
        menu.classList.remove("show");
        toggleIcon.classList.remove("la-times");
        toggleIcon.classList.add("la-bars");
    } else {
        menu.classList.add("show");
        toggleIcon.classList.remove("la-bars");
        toggleIcon.classList.add("la-times");
    }
});

window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        document.getElementById("back-to-top").style.display = "block";
    } else {
        document.getElementById("back-to-top").style.display = "none";
    }
};

document.getElementById("back-to-top").addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

document.querySelectorAll('.accessibility-item').forEach(item => {
    const id = item.id;
    if(id) {
        item.addEventListener('click', () => {
            if(id === 'dark-mode-toggle') toggleDarkMode();
            if(id === 'dyslexia-mode') toggleDyslexiaMode();
        });
    }
});

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

function toggleDyslexiaMode() {
    document.body.classList.toggle('dyslexia-mode');
    localStorage.setItem('dyslexiaMode', document.body.classList.contains('dyslexia-mode'));
}

document.querySelectorAll('.font-size-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const size = e.target.dataset.size;
        document.body.style.fontSize = size === '1' ? '100%' : size === '2' ? '125%' : '150%';
        localStorage.setItem('fontSize', size);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }
    if (localStorage.getItem('dyslexiaMode') === 'true') {
        document.body.classList.add('dyslexia-mode');
    }
    const fontSize = localStorage.getItem('fontSize');
    if (fontSize) {
        document.body.style.fontSize = fontSize === '1' ? '100%' : fontSize === '2' ? '125%' : '150%';
    }
});