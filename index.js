// ================= CATALOG DATA =================
const CATALOG_BOOKS = [
  {
    id: "jalalayn",
    title: "Tafsir al-Jalalayn",
    author: "Jalal al-Din al-Mahalli & Jalal al-Din al-Suyuti",
    category: "quran",
    categoryLabel: "Quranic Studies",
    badge: "Classical Exegesis",
    description: "A classical Sunni tafsir (exegesis) of the Quran, renowned for its brevity, clarity, and precision. Written in the 15th century.",
    arabicTitle: "تفسير الجلالين",
    content: `
      <h3>Introduction to Tafsir al-Jalalayn</h3>
      <p>Tafsir al-Jalalayn (Arabic: تفسير الجلالين, lit. 'Tafsir of the two Jalals') is a classical Sunni tafsir of the Qur'an, composed first by Jalal ad-Din al-Mahalli in 1459 and then completed after his death by his student Jalal ad-Din al-Suyuti in 1505.</p>
      <blockquote>"It is recognized as one of the most popular and easily accessible commentaries of the Qur'an today due to its simple style and concise size."</blockquote>
      <div class="arabic-excerpt">الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. الرَّحْمَنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ.</div>
      <h3>Methodology of the Two Authors</h3>
      <p>Jalal al-Din al-Mahalli wrote the commentary from Surah al-Kahf to Surah al-Nas, followed by Surah al-Fatihah. He passed away before he could complete the remaining half. Jalal al-Din al-Suyuti took up the task and completed the commentary from Surah al-Baqarah to Surah al-Isra' in the exact same concise style, maintaining a unified tone throughout the entire text.</p>
      <p>The commentary does not delve into lengthy grammatical analyses, theological debates, or legal derivations. Instead, it provides brief explanation of words, clarifies the historical contexts of revelations (asbab al-nuzul), and resolves linguistic ambiguities for immediate comprehension.</p>
    `
  },
  {
    id: "bukhari",
    title: "Sahih al-Bukhari (Selections)",
    author: "Imam Muhammad al-Bukhari",
    category: "hadith",
    categoryLabel: "Hadith Methodology",
    badge: "Rare Manuscript",
    description: "A selection of authenticated traditions of the Prophet Muhammad, showcasing the rigorous critical verification standards used by Imam al-Bukhari.",
    arabicTitle: "صحيح البخاري",
    content: `
      <h3>The Integrity of Sahih al-Bukhari</h3>
      <p>Sahih al-Bukhari (Arabic: صحيح البخاري) is one of the Kutub al-Sittah (six major hadith collections) of Sunni Islam. These prophetic traditions, or hadith, were collected by the Persian Muslim scholar Muhammad al-Bukhari and completed around 846 CE.</p>
      <div class="arabic-excerpt">إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ.</div>
      <h3>Verification Standards</h3>
      <p>Imam al-Bukhari employed the most rigorous methodology when examining chains of narration (isnad). For a narration to be accepted, the transmitters must not only be reliable and possess impeccable memory, but it must also be historically proven that each narrator met face-to-face with their immediate source in the chain.</p>
      <blockquote>"Of the hundreds of thousands of narrations evaluated, only a fraction met these absolute standards of historical connectivity."</blockquote>
      <p>This digital edition provides selections focusing on the Book of Revelation (Kitab Bad' al-Wahy) and the Book of Belief (Kitab al-Iman), representing the foundations of the collection.</p>
    `
  },
  {
    id: "muqaddimah",
    title: "Al-Muqaddimah",
    author: "Ibn Khaldun",
    category: "history",
    categoryLabel: "Islamic History",
    badge: "Foundational Work",
    description: "The monumental introduction to universal history, laying down the early foundations of sociology, demography, and historiography.",
    arabicTitle: "المقدمة لابن خلدون",
    content: `
      <h3>Introduction to Al-Muqaddimah</h3>
      <p>Al-Muqaddimah (Arabic: المقدّمة, 'The Introduction'), also known as Ibn Khaldun's Prolegomena, is a book written by the North African Arab historian Ibn Khaldun in 1377. The book records an early view of universal history.</p>
      <blockquote>"Some modern thinkers view it as the first work dealing with the social sciences of sociology, demography, and historiography."</blockquote>
      <div class="arabic-excerpt">إِنَّ التَّارِيخَ فِي حَقِيقَتِهِ نَظَرٌ وَتَحْقِيقٌ، وَعِلْمٌ بِكَيْفِيَّاتِ الْوَقَائِعِ وَأَسْبَابِهَا دَقِيقٌ.</div>
      <h3>The Concept of Asabiyyah</h3>
      <p>A central pillar of Ibn Khaldun's historical theory is the concept of <em>Asabiyyah</em> (social cohesion, group solidarity, or tribalism). He argues that social solidarity is the driving force behind the rise and fall of civilizations. When group cohesion is strong, states emerge and expand; as wealth and luxury increase, cohesion decays, leading to the collapse of the dynasty and its replacement by a new, cohesive group.</p>
      <p>This work remains a masterclass in civilizational dynamics, challenging the simple chronicle-based approach to history and replacing it with analytical causation.</p>
    `
  },
  {
    id: "risala",
    title: "Al-Risala",
    author: "Imam al-Shafi'i",
    category: "jurisprudence",
    categoryLabel: "Islamic Fiqh",
    badge: "Legal Treatise",
    description: "The first treatise on Usul al-Fiqh (principles of Islamic jurisprudence), establishing the systematic hierarchy of legal source material.",
    arabicTitle: "الرسالة للشافعي",
    content: `
      <h3>Foundations of Islamic Legal Theory</h3>
      <p>Al-Risala (Arabic: الرسالة) is the seminal work by Imam Muhammad ibn Idris al-Shafi'i (d. 820 CE). It is recognized as the first systematic book outlining the principles of jurisprudence (Usul al-Fiqh).</p>
      <div class="arabic-excerpt">فَلَيْسَ تَنْزِلُ بِأَحَدٍ مِنْ أَهْلِ دِينِ اللَّهِ نَازِلَةٌ إِلَّا وَفِي كِتَابِ اللَّهِ الدَّلِيلُ عَلَى سَبِيلِ الْهُدَى فِيهَا.</div>
      <h3>The Four Sources of Law</h3>
      <p>Imam al-Shafi'i established the structured hierarchy of sources to derive legal rulings, settling a long-standing debate between the proponents of text (Ahl al-Hadith) and the proponents of reason (Ahl al-Ra'y):</p>
      <p>1. The Quran (The primary, absolute revelation)<br>
      2. The Sunnah (Prophetic traditions clarifying the Quran)<br>
      3. Ijma (Consensus of the scholarly community)<br>
      4. Qiyas (Analogy applied to new, unprecedented cases)</p>
      <blockquote>"By creating a rigorous structure, the Risala protected the legal process from arbitrary opinions while leaving room for systematic reasoning."</blockquote>
    `
  },
  {
    id: "ringdove",
    title: "The Ring of the Dove",
    author: "Ibn Hazm al-Andalusi",
    category: "literature",
    categoryLabel: "Arabic Literature",
    badge: "Poetic Prose",
    description: "A treatise on the psychology of love, poetry, and relationships in Islamic Spain, displaying Ibn Hazm's philosophical depth and literary elegance.",
    arabicTitle: "طوق الحمامة",
    content: `
      <h3>Love and Literature in Islamic Spain</h3>
      <p>Tawq al-Hamamah (Arabic: طوق الحمامة, 'The Ring of the Dove') is a treatise on love written around 1022 CE by the Andalusian polymath Ibn Hazm. It is his only work of pure literature and poetry.</p>
      <div class="arabic-excerpt">الْحُبُّ أَوَّلُهُ هَزْلٌ وَآخِرُهُ جِدٌّ. دَقَّتْ مَعَانِيهِ لِجَلالَتِهَا عَنْ أَنْ تُوصَفَ.</div>
      <h3>Psychological Observations</h3>
      <p>Ibn Hazm approaches love with the analytical mind of a philosopher, combined with the sensitive soul of a poet. He categorizes the signs of love, the ways lovers communicate, and the challenges they face. The book contains dozens of Ibn Hazm's own poems, reflecting on the courtly love culture of Córdoba.</p>
      <blockquote>"His observations remain timeless, capturing the universal human emotions of joy, longing, and grief with delicate Arabic prose."</blockquote>
      <p>This digital translation highlights the chapter on the 'Signs of Love' (Al-Alamat) and 'Love at First Sight'.</p>
    `
  },
  {
    id: "minhaj",
    title: "Minhaj al-Abidin",
    author: "Imam al-Ghazali",
    category: "jurisprudence",
    categoryLabel: "Islamic Fiqh",
    badge: "Spiritual Path",
    description: "The spiritual curriculum for worshippers, mapping out the seven obstacles/valleys a seeker must cross to attain closeness to the Divine.",
    arabicTitle: "منهاج العابدين",
    content: `
      <h3>The Spiritual Journey of the Worshipper</h3>
      <p>Minhaj al-Abidin (Arabic: منهاج العابدين, 'The Method of the Worshippers') is one of the final works of Imam Abu Hamid al-Ghazali (d. 1111 CE). It serves as a practical, step-by-step manual for the spiritual path.</p>
      <div class="arabic-excerpt">الْعِلْمُ وَالْعِبَادَةُ جَوْهَرَانِ لِأَجْلِهِمَا كَانَ كُلُّ مَا تَرَى وَتَسْمَعُ فِي هَذِهِ الدُّنْيَا.</div>
      <h3>The Seven Valleys ( العقبات )</h3>
      <p>Imam al-Ghazali compares the spiritual path to a rugged journey through seven high valleys, each requiring specific tools to cross:</p>
      <p>1. The Valley of Knowledge (Al-Ilm)<br>
      2. The Valley of Repentance (Al-Tawbah)<br>
      3. The Valley of Obstacles (Al-Awa'iq - including the world, creation, Satan, and self)<br>
      4. The Valley of Hurdles (Al-Awarid - sustenance, fear, and destiny)<br>
      5. The Valley of Impulses (Al-Bawa'ith)<br>
      6. The Valley of Flaws (Al-Qawadih - vanity and hypocrisy)<br>
      7. The Valley of Praise and Gratitude (Al-Hamd wash-Shukr)</p>
    `
  }
];

// ================= STATE MANAGEMENT =================
let bookmarks = JSON.parse(localStorage.getItem('dhic_bookmarks')) || [];
let activeCategory = 'all';
let searchQuery = '';

// ================= DOM ELEMENTS =================
const launchBtn = document.getElementById('launch-btn');
const inaugurationView = document.getElementById('inauguration-view');
const transitionOverlay = document.getElementById('transition-overlay');
const calligraphyStep = document.getElementById('calligraphy-step');
const loadingStep = document.getElementById('loading-step');
const progressBarFill = document.getElementById('progress-bar-fill');
const progressPercentage = document.getElementById('progress-percentage');
const dashboardView = document.getElementById('dashboard-view');
const themeToggleBtn = document.getElementById('theme-toggle');
const sunIcon = themeToggleBtn.querySelector('.sun-icon');
const moonIcon = themeToggleBtn.querySelector('.moon-icon');
const booksGrid = document.getElementById('books-grid');
const searchInput = document.getElementById('library-search');
const searchClearBtn = document.getElementById('search-clear-btn');
const categoryPills = document.querySelectorAll('.filter-pill');
const navTabs = document.querySelectorAll('.nav-tab');
const emptyState = document.getElementById('empty-state');
const bookshelfCount = document.getElementById('bookshelf-count');
const gridSectionTitle = document.getElementById('grid-section-title');

// Modal Elements
const readerModal = document.getElementById('reader-modal');
const closeReaderBtn = document.getElementById('close-reader');
const readerTitle = document.getElementById('reader-title');
const readerAuthor = document.getElementById('reader-author');
const readerTag = document.getElementById('reader-tag');
const readerBody = document.getElementById('reader-body-content');
const readerProgressBar = document.getElementById('reader-progress-bar');
const fontIncBtn = document.getElementById('font-inc');
const fontDecBtn = document.getElementById('font-dec');
const ttsToggleBtn = document.getElementById('tts-toggle');
const ttsPlayText = ttsToggleBtn.querySelector('.tts-icon-play');
const ttsStopText = ttsToggleBtn.querySelector('.tts-icon-stop');

// ================= CONFETTI CANVAS IMPLEMENTATION =================
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class ConfettiParticle {
  constructor(x, y, isBurst = false) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 8 + 6;

    // Teal, Gold/Amber, Mint Green
    const colors = ['#14B8A6', '#F59E0B', '#34D399', '#0D9488', '#D97706', '#10B981'];
    this.color = colors[Math.floor(Math.random() * colors.length)];

    this.shape = Math.random() > 0.5 ? 'circle' : 'rect';
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = Math.random() * 0.1 - 0.05;

    if (isBurst) {
      // Burst direction (moving upwards & outwards)
      const angle = x < window.innerWidth / 2
        ? Math.random() * (Math.PI / 4) - Math.PI / 8 // Up-Right for left corner
        : Math.random() * (Math.PI / 4) + Math.PI * 5 / 8; // Up-Left for right corner
      const speed = Math.random() * 15 + 10;
      this.vx = Math.cos(angle) * speed;
      this.vy = -Math.sin(angle) * speed;
    } else {
      // Normal drift
      this.vx = Math.random() * 2 - 1;
      this.vy = Math.random() * 3 + 2;
    }

    this.gravity = 0.25;
    this.drag = 0.98;
    this.wobble = Math.random() * 10;
    this.wobbleSpeed = Math.random() * 0.05 + 0.02;
  }

  update() {
    this.vx *= this.drag;
    this.vy *= this.drag;
    this.vy += this.gravity;
    this.x += this.vx + Math.sin(this.wobble) * 0.5;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;
    this.wobble += this.wobbleSpeed;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.fillStyle = this.color;

    if (this.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
    }
    ctx.restore();
  }
}

function spawnCornerBursts() {
  // Left corner
  for (let i = 0; i < 80; i++) {
    particles.push(new ConfettiParticle(0, 100, true));
  }
  // Right corner
  for (let i = 0; i < 80; i++) {
    particles.push(new ConfettiParticle(window.innerWidth, 100, true));
  }
}

function addDriftingParticles() {
  if (particles.length < 150) {
    particles.push(new ConfettiParticle(Math.random() * window.innerWidth, -10));
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Continuously spawn subtle drift in background
  addDriftingParticles();

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.update();
    p.draw();

    // Remove out of bound particles
    if (p.y > canvas.height || p.x < 0 || p.x > canvas.width) {
      particles.splice(i, 1);
    }
  }

  animationId = requestAnimationFrame(animateParticles);
}

function startConfetti() {
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  spawnCornerBursts();
  animateParticles();
}

function stopConfetti() {
  if (animationId) {
    cancelAnimationFrame(animationId);
  }
  window.removeEventListener('resize', resizeCanvas);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = [];
}

// ================= TRANSITION TIMING CONFIGURATION =================
// Increase these values to make the transition phases run slower.
const TRANSITION_TIMES = {
  calligraphyShow: 4000,    // Duration (ms) the Arabic calligraphy is displayed (slower: 4s)
  loadingDuration: 4000,    // Duration (ms) for the progress bar to fill from 0% to 100% (slower: 6s)
  postLoadDelay: 2000,      // Pause (ms) after reaching 100% before initiating the redirect (slower: 2s)
  fadeOutSpeed: 1000         // Time (ms) allowed for the fade-out opacity transition before navigation (slower: 1s)
};

// ================= TRANSITION FLOW CONTROLLER =================
function triggerInaugurationFlow() {
  // 1. Reveal Calligraphy Screen
  transitionOverlay.classList.remove('hidden');

  // 2. Wait for calligraphy animation to finish, then trigger loading card & confetti
  setTimeout(() => {
    calligraphyStep.classList.add('hidden');
    loadingStep.classList.remove('hidden');

    // Start particle physics
    startConfetti();

    // 3. Increment Loading Progress (0% -> 100%)
    let progress = 0;
    const duration = TRANSITION_TIMES.loadingDuration;
    const intervalTime = 40;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const progressInterval = setInterval(() => {
      progress += increment;
      if (progress >= 100) {
        progress = 100;
        clearInterval(progressInterval);

        // 4. Complete transition: Redirect to the URL
        setTimeout(() => {
          fadeOutTransition();
        }, TRANSITION_TIMES.postLoadDelay);
      }

      progressBarFill.style.width = `${progress}%`;
      progressPercentage.innerText = `${Math.floor(progress)}%`;
    }, intervalTime);

  }, TRANSITION_TIMES.calligraphyShow);
}

function fadeOutTransition() {
  transitionOverlay.style.opacity = '0';

  setTimeout(() => {
    window.location.href = "http://192.168.1.200:5000/launcher.html";
  }, TRANSITION_TIMES.fadeOutSpeed);
}

// ================= BOOKSHELF & STORAGE LOGIC =================
function toggleBookmark(bookId) {
  const index = bookmarks.indexOf(bookId);
  if (index === -1) {
    bookmarks.push(bookId);
  } else {
    bookmarks.splice(index, 1);
  }
  localStorage.setItem('dhic_bookmarks', JSON.stringify(bookmarks));
  updateBookshelfBadge();
  renderLibrary();
}

function updateBookshelfBadge() {
  bookshelfCount.innerText = bookmarks.length;
}

// ================= DYNAMIC LIBRARY RENDERING =================
function renderLibrary() {
  booksGrid.innerHTML = '';

  // Active navigation tab filter (Explore, Bookshelf, Rare Manuscripts)
  const activeNavTab = document.querySelector('.nav-tab.active').getAttribute('data-tab');

  // Filter books list
  const filtered = CATALOG_BOOKS.filter(book => {
    // 1. Text Search Filter
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery) ||
      book.author.toLowerCase().includes(searchQuery) ||
      book.description.toLowerCase().includes(searchQuery) ||
      book.categoryLabel.toLowerCase().includes(searchQuery);

    if (!matchesSearch) return false;

    // 2. Navigation Tab Filter
    if (activeNavTab === 'bookshelf') {
      return bookmarks.includes(book.id);
    } else if (activeNavTab === 'manuscripts') {
      return book.badge === 'Rare Manuscript';
    }

    // 3. Category Pill Filter (only relevant under 'Explore' tab)
    if (activeCategory !== 'all') {
      return book.category === activeCategory;
    }

    return true;
  });

  // Handle empty state
  if (filtered.length === 0) {
    emptyState.classList.remove('hidden');
    booksGrid.classList.add('hidden');
  } else {
    emptyState.classList.add('hidden');
    booksGrid.classList.remove('hidden');

    filtered.forEach(book => {
      const isBookmarked = bookmarks.includes(book.id);
      const bookCard = document.createElement('div');
      bookCard.className = 'book-card';

      // Select cover theme based on category
      let coverBg = 'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)'; // default teal
      if (book.category === 'quran') {
        coverBg = 'linear-gradient(135deg, #0F766E 0%, #115E59 100%)'; // deep teal
      } else if (book.category === 'hadith') {
        coverBg = 'linear-gradient(135deg, #0369A1 0%, #075985 100%)'; // ocean blue
      } else if (book.category === 'history') {
        coverBg = 'linear-gradient(135deg, #B45309 0%, #78350F 100%)'; // amber / wood
      } else if (book.category === 'jurisprudence') {
        coverBg = 'linear-gradient(135deg, #4338CA 0%, #312E81 100%)'; // royal indigo
      } else if (book.category === 'literature') {
        coverBg = 'linear-gradient(135deg, #BE185D 0%, #831843 100%)'; // rose
      }

      bookCard.innerHTML = `
        <div class="book-cover-area" style="background: ${coverBg};">
          <div class="book-cover-pattern"></div>
          <div class="book-cover-graphic">
            <span class="cover-logo">DHIC</span>
            <h4 class="cover-title-ar">${book.arabicTitle}</h4>
            <span class="cover-logo">PORTAL</span>
          </div>
          ${book.badge ? `<span class="book-badge">${book.badge}</span>` : ''}
        </div>
        
        <div class="book-details">
          <span class="book-cat">${book.categoryLabel}</span>
          <h3 class="book-title">${book.title}</h3>
          <p class="book-author">By ${book.author}</p>
          <p class="book-desc">${book.description}</p>
          
          <div class="book-actions">
            <button class="read-now-btn" data-id="${book.id}">Read Work</button>
            <button class="bookmark-btn ${isBookmarked ? 'active' : ''}" data-id="${book.id}" aria-label="Bookmark Book">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 21L12 16L5 21V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V21Z" />
              </svg>
            </button>
          </div>
        </div>
      `;
      booksGrid.appendChild(bookCard);
    });
  }
}

// ================= BOOK READER IMPLEMENTATION =================
let readerFontSize = 105; // percentage
let synth = window.speechSynthesis;
let utterance = null;

function openReader(bookId) {
  const book = CATALOG_BOOKS.find(b => b.id === bookId);
  if (!book) return;

  // Stop any active TTS
  stopTTS();

  readerTitle.innerText = book.title;
  readerAuthor.innerText = `By ${book.author}`;
  readerTag.innerText = book.categoryLabel.toUpperCase();
  readerBody.innerHTML = book.content;

  // Reset font size
  readerFontSize = 105;
  readerBody.style.fontSize = `${readerFontSize}%`;

  // Reset scroll progress
  readerProgressBar.style.width = '0%';
  readerBody.scrollTop = 0;

  readerModal.classList.remove('hidden');
}

function closeReader() {
  readerModal.classList.add('hidden');
  stopTTS();
}

function updateReaderScrollProgress() {
  const totalScroll = readerBody.scrollHeight - readerBody.clientHeight;
  if (totalScroll > 0) {
    const percentage = (readerBody.scrollTop / totalScroll) * 100;
    readerProgressBar.style.width = `${percentage}%`;
  }
}

// Font adjustments
fontIncBtn.addEventListener('click', () => {
  if (readerFontSize < 160) {
    readerFontSize += 10;
    readerBody.style.fontSize = `${readerFontSize}%`;
  }
});

fontDecBtn.addEventListener('click', () => {
  if (readerFontSize > 85) {
    readerFontSize -= 10;
    readerBody.style.fontSize = `${readerFontSize}%`;
  }
});

// Text to Speech
function speakReaderContent() {
  if (synth.speaking) {
    stopTTS();
    return;
  }

  // Extract pure text from reader body paragraphs and headings
  const textElements = Array.from(readerBody.querySelectorAll('p, h3, blockquote'));
  const textToSpeak = textElements.map(el => el.innerText).join('. ');

  if (!textToSpeak) return;

  utterance = new SpeechSynthesisUtterance(textToSpeak);
  utterance.onend = () => {
    stopTTS();
  };
  utterance.onerror = () => {
    stopTTS();
  };

  ttsPlayText.classList.add('hidden');
  ttsStopText.classList.remove('hidden');
  ttsToggleBtn.classList.add('active');

  synth.speak(utterance);
}

function stopTTS() {
  if (synth && synth.speaking) {
    synth.cancel();
  }
  ttsPlayText.classList.remove('hidden');
  ttsStopText.classList.add('hidden');
  ttsToggleBtn.classList.remove('active');
}

// ================= THEME TOGGLER =================
function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-theme');
  localStorage.setItem('dhic_dark_theme', isDark);

  if (isDark) {
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
  } else {
    sunIcon.classList.remove('hidden');
    moonIcon.classList.add('hidden');
  }
}

// Initialize Theme
function initTheme() {
  const isDark = localStorage.getItem('dhic_dark_theme') === 'true';
  if (isDark) {
    document.body.classList.add('dark-theme');
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
  } else {
    document.body.classList.remove('dark-theme');
    sunIcon.classList.remove('hidden');
    moonIcon.classList.add('hidden');
  }
}

// ================= EVENT BINDINGS =================
launchBtn.addEventListener('click', triggerInaugurationFlow);
themeToggleBtn.addEventListener('click', toggleTheme);

// Search interactions
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim().toLowerCase();

  if (searchQuery.length > 0) {
    searchClearBtn.classList.remove('hidden');
  } else {
    searchClearBtn.classList.add('hidden');
  }
  renderLibrary();
});

searchClearBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchQuery = '';
  searchClearBtn.classList.add('hidden');
  renderLibrary();
});

// Category pills clicks (inside Explore tab)
categoryPills.forEach(pill => {
  pill.addEventListener('click', (e) => {
    categoryPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');

    activeCategory = pill.getAttribute('data-category');
    renderLibrary();
  });
});

// Navbar navigation tab clicks
navTabs.forEach(tab => {
  tab.addEventListener('click', (e) => {
    navTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const tabName = tab.getAttribute('data-tab');

    // Adjust layout based on tab selected
    if (tabName === 'explore') {
      document.querySelector('.category-filters').classList.remove('hidden');
      gridSectionTitle.innerText = "All Catalogued Works";
    } else if (tabName === 'bookshelf') {
      document.querySelector('.category-filters').classList.add('hidden');
      gridSectionTitle.innerText = "My Saved Bookshelf";
    } else if (tabName === 'manuscripts') {
      document.querySelector('.category-filters').classList.add('hidden');
      gridSectionTitle.innerText = "Rare Handwritten Manuscripts";
    }

    renderLibrary();
  });
});

// Cards click delegation (Read now & Bookmark toggle)
booksGrid.addEventListener('click', (e) => {
  const readBtn = e.target.closest('.read-now-btn');
  if (readBtn) {
    const bookId = readBtn.getAttribute('data-id');
    openReader(bookId);
    return;
  }

  const bookmarkBtn = e.target.closest('.bookmark-btn');
  if (bookmarkBtn) {
    const bookId = bookmarkBtn.getAttribute('data-id');
    toggleBookmark(bookId);
    return;
  }
});

// Reader events
closeReaderBtn.addEventListener('click', closeReader);
readerBody.addEventListener('scroll', updateReaderScrollProgress);
ttsToggleBtn.addEventListener('click', speakReaderContent);

// Window onload initialization
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
});
