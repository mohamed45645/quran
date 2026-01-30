// App State
const state = {
    surah: 1,
    verseFrom: 1,
    verseTo: 7,
    reciter: 1,
    fontStyle: 'uthmani',
    fontSize: 4,
    translationSize: 3,
    orientation: 'portrait',
    fontColor: '#ffffff',
    bgColor: '#000000',
    opacity: 0.4,
    bgImage: null,
};

const surahNames = {
    1: 'الفاتحة',
    2: 'البقرة',
    3: 'آل عمران',
    4: 'النساء',
    5: 'المائدة',
};

const reciterNames = {
    1: 'محمد إبراهيم الدعيع',
    2: 'أحمد الحذيفي',
    3: 'أحمد العجمي',
    4: 'محمود خليل الحصري',
    5: 'محمد جبريل',
};

const orientationNames = {
    portrait: 'عمودي',
    landscape: 'أفقي',
    square: 'مربع',
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    updatePreview();
});

function setupEventListeners() {
    // Settings inputs
    document.getElementById('surah').addEventListener('change', (e) => {
        state.surah = Number(e.target.value);
        updatePreview();
    });

    document.getElementById('verseFrom').addEventListener('change', (e) => {
        state.verseFrom = Number(e.target.value);
        updatePreview();
    });

    document.getElementById('verseTo').addEventListener('change', (e) => {
        state.verseTo = Number(e.target.value);
        updatePreview();
    });

    document.getElementById('reciter').addEventListener('change', (e) => {
        state.reciter = Number(e.target.value);
    });

    document.getElementById('fontStyle').addEventListener('change', (e) => {
        state.fontStyle = e.target.value;
    });

    document.getElementById('fontSize').addEventListener('change', (e) => {
        state.fontSize = Number(e.target.value);
        updatePreview();
    });

    document.getElementById('translationSize').addEventListener('change', (e) => {
        state.translationSize = Number(e.target.value);
    });

    document.getElementById('orientation').addEventListener('change', (e) => {
        state.orientation = e.target.value;
        updatePreview();
    });

    // Color inputs
    document.getElementById('fontColor').addEventListener('change', (e) => {
        state.fontColor = e.target.value;
        document.getElementById('fontColorText').value = e.target.value;
        updatePreview();
    });

    document.getElementById('fontColorText').addEventListener('change', (e) => {
        state.fontColor = e.target.value;
        document.getElementById('fontColor').value = e.target.value;
        updatePreview();
    });

    document.getElementById('bgColor').addEventListener('change', (e) => {
        state.bgColor = e.target.value;
        document.getElementById('bgColorText').value = e.target.value;
        updatePreview();
    });

    document.getElementById('bgColorText').addEventListener('change', (e) => {
        state.bgColor = e.target.value;
        document.getElementById('bgColor').value = e.target.value;
        updatePreview();
    });

    // Opacity slider
    document.getElementById('opacity').addEventListener('input', (e) => {
        state.opacity = Number(e.target.value) / 100;
        document.getElementById('opacityValue').textContent = e.target.value;
        updatePreview();
    });

    // Background image
    document.getElementById('bgImage').addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                state.bgImage = event.target?.result;
                updatePreview();
            };
            reader.readAsDataURL(file);
        }
    });

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tabName = e.target.dataset.tab;
            switchTab(tabName);
        });
    });

    // Generate button
    document.getElementById('generate-btn').addEventListener('click', generateVideo);
}

function updatePreview() {
    const preview = document.getElementById('preview');
    const surahName = surahNames[state.surah] || 'السورة';
    
    // Update dimensions based on orientation
    let width = 540, height = 960;
    if (state.orientation === 'landscape') {
        width = 960;
        height = 540;
    } else if (state.orientation === 'square') {
        width = 1080;
        height = 1080;
    }

    preview.style.width = width + 'px';
    preview.style.height = height + 'px';
    preview.style.backgroundColor = state.bgColor;

    if (state.bgImage) {
        preview.style.backgroundImage = `url(${state.bgImage})`;
        preview.style.backgroundSize = 'cover';
        preview.style.backgroundPosition = 'center';
    } else {
        preview.style.backgroundImage = 'none';
    }

    // Update content
    const content = preview.querySelector('.relative');
    content.innerHTML = `
        <h2 class="text-2xl font-bold mb-4" style="color: ${state.fontColor};">
            سورة ${surahName}
        </h2>
        <div class="text-lg leading-relaxed mb-6" style="font-size: ${state.fontSize * 16}px; color: ${state.fontColor};">
            ﷽
        </div>
        <p style="color: ${state.fontColor}; font-size: ${state.translationSize * 14}px;">
            الآيات من ${state.verseFrom} إلى ${state.verseTo}
        </p>
    `;

    // Update summary
    document.getElementById('summary-surah').textContent = state.surah;
    document.getElementById('summary-verses').textContent = `${state.verseFrom}-${state.verseTo}`;
    document.getElementById('summary-reciter').textContent = reciterNames[state.reciter];
    document.getElementById('summary-orientation').textContent = orientationNames[state.orientation];
}

function switchTab(tabName) {
    // Update buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        if (btn.dataset.tab === tabName) {
            btn.classList.remove('bg-slate-700', 'text-gray-300', 'hover:bg-slate-600');
            btn.classList.add('bg-blue-500', 'text-white');
        } else {
            btn.classList.remove('bg-blue-500', 'text-white');
            btn.classList.add('bg-slate-700', 'text-gray-300', 'hover:bg-slate-600');
        }
    });

    // Update tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    document.getElementById(`${tabName}-tab`).classList.remove('hidden');
}

function generateVideo() {
    const generateBtn = document.getElementById('generate-btn');
    const progressBar = document.getElementById('progress-bar');
    const successMessage = document.getElementById('success-message');
    
    generateBtn.disabled = true;
    progressBar.classList.remove('hidden');
    successMessage.classList.add('hidden');

    // Simulate video generation
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress > 100) progress = 100;

        document.getElementById('progress-fill').style.width = progress + '%';
        document.getElementById('progress-value').textContent = Math.round(progress);

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                progressBar.classList.add('hidden');
                successMessage.classList.remove('hidden');
                generateBtn.disabled = false;
                
                // Create mock download
                const mockUrl = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAAIZnJlZQAACKAAfQ==';
                document.getElementById('download-btn').href = mockUrl;
                document.getElementById('download-btn').download = `quran-video-${state.surah}.mp4`;
            }, 500);
        }
    }, 300);
}
