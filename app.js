const btn = document.getElementById('btn-toggle');
const panel = document.getElementById('panel');

btn.addEventListener('click' , function() {
    if (panel.classList.contains('sakriven')) {
        panel.classList.remove('sakriven');
    } else {
        panel.classList.add('sakriven');
    }
}
);