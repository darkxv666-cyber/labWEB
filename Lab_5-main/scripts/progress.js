let progressValue = 0;

function updateProgress(change) {
    progressValue += change;
    if (progressValue < 0) progressValue = 0;
    if (progressValue > 100) progressValue = 100;
    
    document.getElementById('progress-fill').style.width = progressValue + '%';
    document.getElementById('progress-text').textContent = progressValue + '%';
}

function resetProgress() {
    progressValue = 0;
    updateProgress(0);
}
