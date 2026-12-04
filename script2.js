// نافذة اختيار طريقة المشاهدة (Lightbox / Modal)
const videoModal = document.getElementById('videoModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const watchBtns = document.querySelectorAll('.watch-btn');

// فتح النافذة عند الضغط على أي زر "مشاهدة السلسلة"
watchBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (videoModal) {
            videoModal.classList.add('active');
        }
    });
});

// إغلاق النافذة عند الضغط على زر الإغلاق (X)
closeModalBtn?.addEventListener('click', () => {
    videoModal?.classList.remove('active');
});

// إغلاق النافذة عند الضغط في أي مكان خارج الصندوق الداخلي
window.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        videoModal.classList.remove('active');
    }
});