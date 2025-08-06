// CICATRIZ JavaScript
class CICATRIZ {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('cicatriz-user') || '{}');
        this.moodData = JSON.parse(localStorage.getItem('cicatriz-mood') || '[]');
        this.init();
    }

    init() {
        this.setupTheme();
        this.setupMoodTracker();
        this.setupMindfulness();
        this.setupTools();
        this.setupModals();
        this.setupSOS();
        console.log('🧠 CICATRIZ loaded successfully');
    }

    setupTheme() {
        const toggle = document.getElementById('theme-toggle');
        toggle?.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const newTheme = current === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('cicatriz-theme', newTheme);
        });
    }

    setupMoodTracker() {
        document.querySelectorAll('.mood-option').forEach(option => {
            option.addEventListener('click', () => {
                const mood = option.dataset.mood;
                this.recordMood(mood);
                this.updateMoodUI(option);
            });
        });
    }

    recordMood(mood) {
        const today = new Date().toISOString().split('T')[0];
        this.moodData = this.moodData.filter(entry => entry.date !== today);
        this.moodData.push({
            date: today,
            mood: mood,
            timestamp: Date.now()
        });
        localStorage.setItem('cicatriz-mood', JSON.stringify(this.moodData));
        this.showNotification('Humor registrado com sucesso!', 'success');
    }

    updateMoodUI(selected) {
        document.querySelectorAll('.mood-option').forEach(opt => opt.classList.remove('selected'));
        selected.classList.add('selected');
    }

    setupMindfulness() {
        document.querySelectorAll('.exercise-timer').forEach(btn => {
            btn.addEventListener('click', () => {
                const duration = parseInt(btn.dataset.duration) || 300;
                this.startMindfulness(duration);
            });
        });
    }

    startMindfulness(duration) {
        const modal = document.getElementById('exercise-modal');
        const timer = document.getElementById('exercise-timer');
        timer.textContent = this.formatTime(duration);
        this.openModal(modal);
        
        document.getElementById('start-exercise').onclick = () => {
            this.runTimer(duration);
        };
    }

    runTimer(duration) {
        const timer = document.getElementById('exercise-timer');
        let remaining = duration;
        
        const interval = setInterval(() => {
            remaining--;
            timer.textContent = this.formatTime(remaining);
            
            if (remaining <= 0) {
                clearInterval(interval);
                this.closeModal(document.getElementById('exercise-modal'));
                this.showNotification('Sessão concluída!', 'success');
            }
        }, 1000);
    }

    setupTools() {
        const saveGratitude = document.getElementById('save-gratitude');
        saveGratitude?.addEventListener('click', () => {
            const journal = document.getElementById('gratitude-journal');
            if (journal.value.trim()) {
                journal.value = '';
                this.showNotification('Gratidão salva!', 'success');
            }
        });

        const saveThought = document.getElementById('save-thought');
        saveThought?.addEventListener('click', () => {
            const thought = document.getElementById('thought-input');
            const reframe = document.getElementById('reframe-input');
            if (thought.value.trim() && reframe.value.trim()) {
                thought.value = '';
                reframe.value = '';
                this.showNotification('Pensamento registrado!', 'success');
            }
        });
    }

    setupModals() {
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                const modal = btn.closest('.modal-overlay');
                this.closeModal(modal);
            });
        });

        document.querySelectorAll('.emotion-card').forEach(card => {
            card.addEventListener('click', () => {
                const emotion = card.dataset.emotion;
                this.showEmotionModal(emotion);
            });
        });
    }

    showEmotionModal(emotion) {
        const modal = document.getElementById('emotion-modal');
        const title = document.getElementById('emotion-modal-title');
        const body = document.getElementById('emotion-modal-body');

        const data = this.getEmotionData(emotion);
        title.textContent = data.title;
        body.innerHTML = data.content;
        
        this.openModal(modal);
    }

    getEmotionData(emotion) {
        const data = {
            ansiedade: {
                title: 'Ansiedade - Base Científica',
                content: '<h4>Neurobiologia</h4><p>A ansiedade envolve hiperativação da amígdala...</p>'
            },
            depressao: {
                title: 'Depressão - Neurobiologia',
                content: '<h4>Alterações Cerebrais</h4><p>Desequilíbrio de neurotransmissores...</p>'
            }
        };
        return data[emotion] || { title: 'Emoção', content: 'Dados em desenvolvimento...' };
    }

    setupSOS() {
        const sosBtn = document.getElementById('sos-btn');
        sosBtn?.addEventListener('click', () => {
            this.showSOSModal();
        });
    }

    showSOSModal() {
        alert('🚨 SOS\n\nEm emergência, ligue:\n• CVV: 188\n• SAMU: 192\n\nTécnica 5-4-3-2-1:\n5 coisas que vê\n4 que toca\n3 que ouve\n2 que cheira\n1 que sente');
    }

    openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = '<div>' + message + '</div>';
        notification.style.cssText = 'position:fixed;top:20px;right:20px;background:white;padding:1rem;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.1);z-index:10000;';
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 3000);
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins.toString().padStart(2, '0') + ':' + secs.toString().padStart(2, '0');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.cicatriz = new CICATRIZ();
});
