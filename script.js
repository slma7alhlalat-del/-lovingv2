// حفظ حالة الإعدادات عند تحميل أي صفحة
document.addEventListener('DOMContentLoaded', () => {
    const savedDarkMode = localStorage.getItem('darkMode');
    const savedFontSize = localStorage.getItem('fontSize');

    if (savedDarkMode === 'enabled') {
        document.body.classList.add('dark-mode');
    }

    if (savedFontSize) {
        document.body.style.fontSize = savedFontSize + 'px';
    }
});

// 1. وظيفة التكبير والتصغير (فعالة 100%)
function changeFontSize(type) {
    let currentSize = parseFloat(window.getComputedStyle(document.body).fontSize);
    
    if (type === 'increase') currentSize += 2;
    else if (type === 'decrease') currentSize -= 2;
    
    document.body.style.fontSize = currentSize + 'px';
    localStorage.setItem('fontSize', currentSize); // حفظ الحجم للمتصفح
}

// 2. وظيفة الوضع الليلي (تعمل على كل الصفحات)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }
}

// 3. قارئ النصوص (يدعم العربية بوضوح)
let synth = window.speechSynthesis;
function toggleSpeech() {
    if (synth.speaking) {
        synth.cancel();
        return;
    }
    
    // يقرأ فقط النصوص داخل محتوى الصفحة الرئيسي لتجنب قراءة الروابط المكررة
    const mainContent = document.querySelector('main') || document.body;
    const utterance = new SpeechSynthesisUtterance(mainContent.innerText);
    utterance.lang = 'ar-SA'; 
    utterance.rate = 0.9; // سرعة هادئة للقراءة
    synth.speak(utterance);
}