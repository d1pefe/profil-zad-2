// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {

    const dynamicImg = document.getElementById('dynamic-img');

    dynamicImg.addEventListener('mouseover', function() {
        this.src = 'active.gif';
    });

    dynamicImg.addEventListener('mouseout', function() {
        this.src = 'gray.gif';
    });

    const triggerText = document.getElementById('trigger-text');
    const hiddenInfo = document.getElementById('hidden-info');

    triggerText.addEventListener('click', function() {
        hiddenInfo.style.display = 'block';
    });

    const closeBtn = document.getElementById('close-btn');

    closeBtn.addEventListener('click', function() {
        hiddenInfo.style.display = 'none';
    });

    const quizForm = document.getElementById('quiz-form');

    quizForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const answerInput = document.getElementById('answer').value.trim();
        if (answerInput === '1583') {
            alert('Правильно');
        } else {
            alert('Неправильно');
        }
    });

});