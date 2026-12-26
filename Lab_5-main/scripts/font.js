function changeFontSize(size) {
    const text = document.getElementById('sample-text');
    text.classList.remove('small', 'medium', 'large');
    text.classList.add(size);
}
