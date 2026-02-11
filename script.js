document.addEventListener('DOMContentLoaded', () => {
    const balloonsContainer = document.getElementById('balloons-container');
    const cakeContainer = document.getElementById('cake-container');
    const cakeBalloon = document.getElementById('cake-balloon');
    const flame = document.getElementById('flame');
    const imageModal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const modalText = document.getElementById('modal-text');
    const closeBtn = document.querySelector('.close-btn');
    const letterModal = document.getElementById('letter-modal');
    const closeLetter = document.querySelector('.close-letter');
    const startScreen = document.getElementById('start-screen');
    const startBtn = document.getElementById('start-btn');

    // Start Screen Logic
    startBtn.addEventListener('click', () => {
        startScreen.style.opacity = '0';
        setTimeout(() => {
            startScreen.classList.add('hidden');
            balloonsContainer.classList.remove('hidden');
        }, 500);
    });

    // Content: Image URL + Message
    // Make sure to add 17 items here
    const contentList = [
        { img: 'quba.jpeg', text: '15 iyun Qubada çox marağlı keçmişdi ortam olmaya bilər amma sən var idin.' },
        { img: 'sekil2.jpeg', text: '10-cu sinfin əvvəli necə keçəcəyini bilmədən ilk günümüz başladı və indi 11 i bitiririk ' },
        { img: 'bogma.jpeg', text: 'O vaxtlar yeni yeni döyüşə marağ salmışdım səndə mağduru oldun' },
        { img: 'bsqvord.jpeg', text: 'Bu gündə çox marağlı idi orda 50 dq bsq tərtib eləməyimiz mırtlaşmağımız uşağlarnan oynamağımız' },
        { img: 'kompzeynebm.jpeg', text: 'Bu paltarda sənə extra yaraşır Fatimə bunu paylaşmağımızı istəyirdi' },
        { img: 'millipaltar.jpeg', text: 'Bu şəkildə ilk şəkillərimizdən biri idi əl qoymasına bax hələ' },
        { img: 'mukemmlekosekil.jpeg', text: '9 un ən yaxşı şəkli ola bilər sən özündə qəşəy görünürsən saçın daha çox xoşuma gəlir bu şəkildə' },
        { img: 'sahdag.jpeg', text: 'Bu ilin ilk ən yaxşı şəklidi digər yaxşı şəkillərdə səninlə olan şəkillərdi özdə' },
        { img: 'sinema.jpeg', text: 'Bu şəkildə fevralın atdığı qollardan biridi' },
        { img: 'sinif1.jpeg', text: 'Sehriyə baxe nc nc sonrada mız qoydu ki yox paylaşmıyın amma olsun özümüz tək olanda var ' },
        { img: 'sinif2.jpeg', text: 'Bu gün çox qəşəydə kefim var idi səndə gözə çox xoş görünürdün həmişəki kimi' },
        { img: 'sinif3.jpeg', text: 'Bilmirəm kefim yox idi deyəsən amma kefimi açmağı bacarırsanda ' },
        { img: 'sinif4.jpeg', text: 'Sadəcə dodağlara baxağ' },
        { img: 'sinif5.jpeg', text: 'Saçlarında təzə kəsdirmişdi saçlarınada bitdimdə yəni qəşəy idi çox çox' },
        { img: 'sinif6.jpeg', text: 'Gözlərim yenə sadəcə sənin üstündədi gözəllim' },
        { img: 'sushi.jpeg', text: 'Gözlər danışır' },
        { img: 'vecer.jpeg', text: 'Guya paylaşacağdığ qaldı qalsında 11 də daha yaxşısın çəkəcik' }
    ];

    let poppedCount = 0;
    const totalBalloons = 17;

    // Randomize Content Order
    // We shuffle the content list itself so that the "first" balloon clicked isn't necessarily "Image 1" if we wanted that, 
    // OR we just shuffle which content goes to which balloon.
    // Let's shuffle the contentList to assign random images to balloons.
    let shuffledContent = [...contentList].sort(() => Math.random() - 0.5);

    // Generate Balloons with Random Positions (Centered Bias)
    for (let i = 0; i < totalBalloons; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');

        // Random Position with "Safe Zone" for Mobile
        // Ensure balloons don't go off-screen. Balloon width is ~60px-80px.
        // Using `calc` in JS or safer percentages.
        // Left: 5% to 80% (avoiding right edge overflow)
        // Top: 10% to 80% (avoiding bottom edge and title)
        const left = 5 + Math.random() * 75;
        const top = 10 + Math.random() * 70;

        balloon.style.left = `${left}%`;
        balloon.style.top = `${top}%`;

        // Random Animation Delay & Duration
        balloon.style.animationDelay = `${Math.random() * 2}s`;
        balloon.style.animationDuration = `${5 + Math.random() * 3}s`;

        // Random Color
        const colors = ['#ff5e78', '#ff99ac', '#e94560', '#ffc75f', '#845ec2', '#d65db1', '#ff9671'];
        balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        // Assign Content from shuffled list
        const contentIndex = i; // Valid since we have 17 balloons and 17 items

        balloon.addEventListener('click', () => {
            popBalloon(balloon, contentIndex);
        });

        balloonsContainer.appendChild(balloon);
    }

    function popBalloon(element, index) {
        // Visual Pop Effect
        element.style.transform = 'scale(1.5)';
        element.style.opacity = '0';

        // Play sound if possible (requires user interaction first usually)
        // const audio = new Audio('pop.mp3'); audio.play().catch(e => {});

        setTimeout(() => {
            element.remove();
            // Pass the shuffled content object directly or the index to the shuffled list
            showImage(shuffledContent[index]);
            poppedCount++;
            checkCompletion();
        }, 300);
    }

    function showImage(contentData) {
        // Fallback object
        const data = contentData || { img: 'https://via.placeholder.com/400', text: 'Təbrik!' };

        // Reset to placeholder if error occurs previously
        modalImage.onerror = function () {
            this.src = 'https://via.placeholder.com/400x600/ff5e78/ffffff?text=Şəkil+Tapılmadı';
            modalText.innerText += ' (Şəkil faylı tapılmadı: ' + data.img + ')';
            console.error('Failed to load image:', data.img); // Added console log
        };

        modalImage.src = data.img;
        modalText.innerText = data.text;

        // Force removing hidden class and adding visible
        imageModal.classList.remove('hidden');
        // Small timeout to ensure transition works if display changed
        requestAnimationFrame(() => {
            imageModal.classList.add('visible');
        });
    }

    function checkCompletion() {
        if (poppedCount === totalBalloons) {
            setTimeout(() => {
                cakeContainer.classList.remove('hidden');
                cakeContainer.classList.add('visible');
            }, 1000);
        }
    }

    // Modal Close
    closeBtn.addEventListener('click', () => {
        imageModal.classList.remove('visible');
        setTimeout(() => {
            imageModal.classList.add('hidden');
        }, 500);
    });

    imageModal.addEventListener('click', (e) => {
        if (e.target === imageModal) {
            imageModal.classList.remove('visible');
            setTimeout(() => {
                imageModal.classList.add('hidden');
            }, 500);
        }
    });

    // Cake Interaction
    cakeBalloon.addEventListener('click', () => {
        // Pop the cake balloon
        cakeBalloon.style.transform = 'scale(1.5)';
        cakeBalloon.style.opacity = '0';
        setTimeout(() => {
            cakeBalloon.remove();
            extinguishCandle();
        }, 300);
    });

    function extinguishCandle() {
        flame.style.animation = 'none';
        flame.style.opacity = '0';

        // Simulating smoke or just showing the letter
        setTimeout(() => {
            showLetter();
        }, 1000);
    }

    function showLetter() {
        letterModal.classList.remove('hidden');
        letterModal.classList.add('visible');
    }

    // Letter Close (Optional, maybe they want to keep it open)
    closeLetter.addEventListener('click', () => {
        letterModal.classList.remove('visible');
        setTimeout(() => {
            letterModal.classList.add('hidden');
        }, 500);
    });
});
