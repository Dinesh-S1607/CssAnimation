document.querySelector('.card-rotate').addEventListener('click', function() {
    this.classList.toggle('clicked');
});
document.querySelector('.card-bounce').addEventListener('click', function() {
    this.classList.toggle('clicked');
    setTimeout(() => this.classList.remove('clicked'), 600);
});
document.querySelector('.card-flip').addEventListener('click', function() {
    this.classList.toggle('clicked');
    setTimeout(() => this.classList.remove('clicked'), 800);
});