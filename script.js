/* ============================================================
   BS Community Hub — script.js

   Contains:
   — Translations (EN / RU), bound to [data-i18n] in index.html
     (incl. the RTP row and the "Official Sources & Credits" cards)
   — Patchers catalog (BS / BS2) for the PC patchers section
   — Language switch, game switch, patcher section rendering
   — Accordions, scroll reveal, init
   ============================================================ */

// Enable JS-dependent motion (.js .reveal) as early as possible.
document.documentElement.classList.add('js');

/* ============================================================
   TRANSLATIONS
   ============================================================ */
const translations = {
    en: {
        kicker: "Sc6yze",
        subtitle: "Localization patchers, mobile configs, assets and community resources.",
        c1_head: "Sc6yze — Curated Collection",
        c1_title: "The Ultimate Black Souls Asset Pack",
        m1: "3,000+ files \u00B7 No watermarks \u00B7 PNG & overlays",
        c1_desc: "The largest, meticulously organized visual archive for video editors, motion designers and fans of the series. More than 3,000 unique files with no watermarks or dead links.",
        c1_btn: "Open the archive",
        acc1: "What's inside",
        c1_li1: "<strong>3,000+ unique assets:</strong> high-res illustrations, clean transparent cutouts (.png) and ready-to-use overlays.",
        c1_li2: "<strong>Flawless sorting:</strong> dedicated folders for every major character (Alice, Red Hood, Mabel, Elma, Miranda and more).",
        c1_li3: "<strong>Edits & footage:</strong> ready-made transitions, shakes and fan animations.",
        c2_head: "PC Patchers — Windows",
        c2_title: "Black Souls II — GUI Patchers",
        m2: "GUI Patcher \u00B7 Windows \u00B7 Requires RPG Maker VX Ace RTP",
        c2_desc: "Standalone GUI patchers with automatic Steam folder detection and one-click backup/restore. Installs cleanly on top of your base copy of the game (RPG Maker VX Ace RTP required).",
        c2_btn: "Download patcher",
        acc2: "Installation guide",
        rtp_row: "RPG Maker VX Ace — RTP (Runtime Package)",
        c2_step1: "<strong>Important:</strong> download and install <strong>RPG Maker VX Ace RTP</strong> first (required for non-Steam / DLsite versions).",
        c2_step2: "Download the required patcher archive (ENG or RU) using the links above and extract it.",
        c2_step3: "Run the patcher, select your Black Souls II game folder (or let it auto-detect Steam), and click <strong>Apply patch</strong>.",
        c2_step4: "Launch the game strictly via <code>Loader.exe</code>.",
        n2: "Note — Missing audio/sprite errors (e.g. Sword1 / Evil) happen if RPG Maker VX Ace RTP is not installed. Windows Defender may also show false positives for custom patchers.",
        c3_head: "Mobile Setup — Android / iOS",
        c3_title: "Black Souls I & II — Mobile Patches & Configs",
        m3: "Android / iOS \u00B7 Localization \u00B7 RU + ENG",
        c3_desc: "Fan-made localization patches and pre-tuned configuration presets for running your copy of the game via mobile emulators (JoiPlay / XP Pocket).",
        acc3: "Launch guide",
        c3_step1: "Download the desired localization patch and the configuration file (Mobile Config) using the links above.",
        c3_step2: "Extract the patch files into your installed base game folder on your device with file replacement.",
        c3_step3: "Run the game via a mobile emulator (e.g., XP Pocket / JoiPlay), selecting the main executable file.",
        l1: "Black Souls I — RU Patch",
        l2: "Black Souls II — RU Patch",
        l3: "Black Souls I — ENG Patch",
        l4: "Black Souls II — ENG Patch",
        l5: "Mobile Config",
        n3: "Note — mobile security systems might warn about custom scripts. Allow the emulator app access to device storage in settings.",
        cr_head: "Official Sources & Credits",
        cr1_sub: "Original JP Release (Toro)",
        cr2_sub: "Official Store (OTAKU Plan)",
        cr3_sub: "Official Engine & RTP",
        cr4_sub: "Patched Loader Base",
        footer: "BS Community Hub — non-commercial fan project"
    },
    ru: {
        kicker: "Sc6yze",
        subtitle: "Патчеры локализации, мобильные конфиги, ассеты и ресурсы сообщества.",
        c1_head: "Sc6yze — Кураторская коллекция",
        c1_title: "Главный архив ассетов Black Souls",
        m1: "3 000+ файлов \u00B7 Без водяных знаков \u00B7 PNG и оверлеи",
        c1_desc: "Крупнейший структурированный архив визуальных материалов для видеомонтажеров, создателей эдитов и фанатов серии. Более 3 000 уникальных файлов без водяных знаков и битых ссылок.",
        c1_btn: "Открыть архив",
        acc1: "Что внутри архива",
        c1_li1: "<strong>3 000+ уникальных ассетов:</strong> арты в высоком разрешении, вырезки на прозрачном фоне (.png) и оверлеи.",
        c1_li2: "<strong>Удобная сортировка:</strong> отдельные папки для ключевых персонажей (Alice, Red Hood, Mabel, Elma, Miranda и др.).",
        c1_li3: "<strong>Эдиты и футажи:</strong> готовые переходы, шейки и фанатские анимации.",
        c2_head: "ПК-патчеры — Windows",
        c2_title: "Black Souls II — GUI-патчеры",
        m2: "GUI-патчер \u00B7 Windows \u00B7 Требуется RPG Maker VX Ace RTP",
        c2_desc: "Автономные GUI-патчеры с автопоиском папки Steam и функцией отката (Backup / Restore). Устанавливаются поверх базовой копии игры (требуется пакет RPG Maker VX Ace RTP).",
        c2_btn: "Скачать патчер",
        acc2: "Инструкция по установке",
        rtp_row: "RPG Maker VX Ace — RTP (Пакет ресурсов)",
        c2_step1: "<strong>Обязательно:</strong> сначала скачайте и установите <strong>RPG Maker VX Ace RTP</strong> (без него на не-Steam / DLsite версиях будут ошибки звуков и спрайтов).",
        c2_step2: "Скачайте нужный архив с патчером (ENG или RU) по ссылкам выше и распакуйте его.",
        c2_step3: "Запустите патчер, выберите папку с Black Souls II (или используйте автопоиск Steam) и нажмите <strong>Apply patch</strong>.",
        c2_step4: "Запускайте игру строго через файл <code>Loader.exe</code>.",
        n2: "Примечание — ошибки отсутствия файлов (например, Sword1 или Evil) возникают только если не установлен RPG Maker VX Ace RTP. Также Защитник Windows может ложно реагировать на кастомные патчеры.",
        c3_head: "Мобильная настройка — Android / iOS",
        c3_title: "Black Souls I & II — Патчи и конфиги",
        m3: "Android / iOS \u00B7 Локализация \u00B7 RU + ENG",
        c3_desc: "Фанатские патчи локализации и готовые профили настроек для запуска вашей копии игры через мобильные эмуляторы (JoiPlay / XP Pocket).",
        acc3: "Инструкция по запуску",
        c3_step1: "Скачайте нужный патч локализации и файл конфигурации (Mobile Config) по ссылкам выше.",
        c3_step2: "Распакуйте файлы патча в папку с вашей базовой игрой на устройстве с заменой файлов.",
        c3_step3: "Запустите игру через мобильный эмулятор (например, XP Pocket / JoiPlay), выбрав главный исполняемый файл.",
        l1: "Black Souls I — RU Patch",
        l2: "Black Souls II — RU Patch",
        l3: "Black Souls I — ENG Patch",
        l4: "Black Souls II — ENG Patch",
        l5: "Mobile Config",
        n3: "Примечание — системы безопасности смартфона могут предупреждать о кастомных скриптах. Разрешите приложению-эмулятору доступ к памяти устройства в настройках.",
        cr_head: "Официальные источники и благодарности",
        cr1_sub: "Оригинал (Toro)",
        cr2_sub: "Страница в Steam (OTAKU Plan)",
        cr3_sub: "Движок и официальный RTP",
        cr4_sub: "База пропатченного лоадера",
        footer: "BS Community Hub — некоммерческий фанатский проект"
    }
};

/* ============================================================
   PATCHERS CATALOG — BS / BS2 tab content
   ============================================================ */
const patchersCatalog = {
    bs: {
        engUrl: "https://drive.google.com/file/d/1qqB2boV0lVwYCik7uX1m71oZEPq7j-dW/view?usp=sharing",
        ruUrl: "https://drive.google.com/file/d/12JcimafWYzxUc3GjISlTun9n7XsCqtFh/view?usp=sharing",
        en: {
            title: "Black Souls — GUI Patchers",
            meta: "GUI Patcher \u00B7 Windows \u00B7 Discord RPC \u00B7 Auto-Unpack",
            desc: "Standalone GUI patchers with Discord Rich Presence integration, built-in Game.rgss3a archive unpacker, automatic Steam folder detection, and one-click backup/restore. Works on both Steam and packed versions.",
            engLabel: "Black Souls Patcher — ENG",
            ruLabel: "Black Souls Patcher — RU",
            steps: [
                "Download the required patcher (<strong>ENG</strong> or <strong>RU</strong>) using the links above.",
                "Run the <code>.exe</code> file — it will auto-detect your Steam folder (or select the game directory manually).",
                "Click <strong>Apply patch</strong> (encrypted <code>Game.rgss3a</code> archives are unpacked and backed up automatically).",
                "Launch the game via <code>Loader.exe</code> (or <code>Game.exe</code>) and play."
            ],
            note: "Note — Requires RPG Maker VX Ace RTP if your base copy doesn't include RTP files. Windows Defender may also show false positives for custom patchers and Loader.exe."
        },
        ru: {
            title: "Black Souls — GUI-патчеры",
            meta: "GUI-патчер \u00B7 Windows \u00B7 Discord RPC \u00B7 Автораспаковка",
            desc: "Автономные GUI-патчеры с интеграцией Discord Rich Presence, встроенным распаковщиком архива Game.rgss3a, автопоиском папки Steam и откатом (Backup / Restore). Работают как на Steam, так и на запакованных версиях.",
            engLabel: "Black Souls Patcher — ENG",
            ruLabel: "Black Souls Patcher — RU",
            steps: [
                "Скачайте нужный патчер (<strong>ENG</strong> или <strong>RU</strong>) по ссылкам выше.",
                "Запустите <code>.exe</code> файл — он автоматически найдёт папку Steam (или выберите папку с игрой вручную).",
                "Нажмите <strong>Apply patch</strong> (зашифрованные архивы <code>Game.rgss3a</code> распакуются и сохранятся в бэкап автоматически).",
                "Запускайте игру через <code>Loader.exe</code> (или <code>Game.exe</code>) и играйте."
            ],
            note: "Примечание — Если в вашей базовой сборке не вшиты файлы RTP, потребуется установить RPG Maker VX Ace RTP. Защитник Windows может ложно реагировать на кастомные патчеры и Loader.exe."
        }
    },
    bs2: {
        engUrl: "https://drive.google.com/file/d/19eWX8GpFS6ev3eohf8_XHHHGHeDkno28/view?usp=sharing",
        ruUrl: "https://drive.google.com/file/d/1mgYbLco6nUWLmDxeO4TwDNeWLouGLw0V/view?usp=sharing",
        en: {
            title: "Black Souls II — GUI Patchers",
            meta: "GUI Patcher \u00B7 Windows \u00B7 Requires RPG Maker VX Ace RTP",
            desc: "Standalone GUI patchers with automatic Steam folder detection and one-click backup/restore. Installs cleanly on top of your base copy of the game (RPG Maker VX Ace RTP required).",
            engLabel: "Black Souls II Patcher — ENG",
            ruLabel: "Black Souls II Patcher — RU",
            steps: [
                "<strong>Important:</strong> download and install <strong>RPG Maker VX Ace RTP</strong> first (required for non-Steam / DLsite versions).",
                "Download the required patcher archive (ENG or RU) using the links above and extract it.",
                "Run the patcher, select your Black Souls II game folder (or let it auto-detect Steam), and click <strong>Apply patch</strong>.",
                "Launch the game strictly via <code>Loader.exe</code>."
            ],
            note: "Note — Missing audio/sprite errors (e.g. Sword1 / Evil) happen if RPG Maker VX Ace RTP is not installed. Windows Defender may also show false positives for custom patchers."
        },
        ru: {
            title: "Black Souls II — GUI-патчеры",
            meta: "GUI-патчер \u00B7 Windows \u00B7 Требуется RPG Maker VX Ace RTP",
            desc: "Автономные GUI-патчеры с автопоиском папки Steam и функцией отката (Backup / Restore). Устанавливаются поверх базовой копии игры (требуется пакет RPG Maker VX Ace RTP).",
            engLabel: "Black Souls II Patcher — ENG",
            ruLabel: "Black Souls II Patcher — RU",
            steps: [
                "<strong>Обязательно:</strong> сначала скачайте и установите <strong>RPG Maker VX Ace RTP</strong> (без него на не-Steam / DLsite версиях будут ошибки звуков и спрайтов).",
                "Скачайте нужный архив с патчером (ENG или RU) по ссылкам выше и распакуйте его.",
                "Запустите патчер, выберите папку с Black Souls II (или используйте автопоиск Steam) и нажмите <strong>Apply patch</strong>.",
                "Запускайте игру строго через файл <code>Loader.exe</code>."
            ],
            note: "Примечание — ошибки отсутствия файлов (например, Sword1 или Evil) возникают только если не установлен RPG Maker VX Ace RTP. Также Защитник Windows может ложно реагировать на кастомные патчеры."
        }
    }
};

let currentLang = 'en';
let currentGame = 'bs';

/* ============================================================
   PC PATCHERS SECTION — render / game switch
   ============================================================ */
function renderPatcherSection(animate = true) {
    const game = patchersCatalog[currentGame];
    const localized = game[currentLang];
    const targets = document.querySelectorAll('.patcher-fade-target');

    const updateDom = () => {
        document.getElementById('p2-title').textContent = localized.title;
        document.getElementById('p2-meta').textContent = localized.meta;
        document.getElementById('p2-desc').textContent = localized.desc;

        document.getElementById('p2-link-eng').href = game.engUrl;
        document.getElementById('p2-link-ru').href = game.ruUrl;
        document.getElementById('p2-label-eng').textContent = localized.engLabel;
        document.getElementById('p2-label-ru').textContent = localized.ruLabel;

        document.getElementById('p2-steps').innerHTML = localized.steps.map(step => `<li>${step}</li>`).join('');
        document.getElementById('p2-note').textContent = localized.note;

        document.querySelectorAll('.acc.open .acc-body').forEach(body => {
            body.style.maxHeight = body.scrollHeight + 'px';
        });
    };

    if (!animate) {
        updateDom();
        return;
    }

    targets.forEach(el => el.classList.add('i18n-fade'));
    setTimeout(() => {
        updateDom();
        targets.forEach(el => el.classList.remove('i18n-fade'));
    }, 180);
}

function setGamePatcher(gameKey) {
    if (!patchersCatalog[gameKey] || currentGame === gameKey) return;
    currentGame = gameKey;

    document.getElementById('btn-game-bs').classList.toggle('active', gameKey === 'bs');
    document.getElementById('btn-game-bs2').classList.toggle('active', gameKey === 'bs2');

    renderPatcherSection(true);
}

/* ============================================================
   LANGUAGE SWITCH — EN / RU
   ============================================================ */
function setLanguage(lang, animate = true) {
    currentLang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem('bs_hub_lang', lang);

    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    document.getElementById('btn-ru').classList.toggle('active', lang === 'ru');

    const els = document.querySelectorAll('[data-i18n]');
    const applyTexts = () => {
        els.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
        document.querySelectorAll('.acc.open .acc-body').forEach(body => {
            body.style.maxHeight = body.scrollHeight + 'px';
        });
    };

    renderPatcherSection(animate);

    if (!animate) {
        applyTexts();
        return;
    }

    els.forEach(el => el.classList.add('i18n-fade'));
    setTimeout(() => {
        applyTexts();
        els.forEach(el => el.classList.remove('i18n-fade'));
    }, 180);
}

/* ============================================================
   ACCORDIONS
   ============================================================ */
document.querySelectorAll('.acc-head').forEach(head => {
    head.addEventListener('click', () => {
        const acc = head.closest('.acc');
        const body = acc.querySelector('.acc-body');
        if (acc.classList.contains('open')) {
            body.style.maxHeight = body.scrollHeight + 'px';
            requestAnimationFrame(() => { body.style.maxHeight = '0px'; });
            acc.classList.remove('open');
        } else {
            acc.classList.add('open');
            body.style.maxHeight = body.scrollHeight + 'px';
        }
    });
});

window.addEventListener('resize', () => {
    document.querySelectorAll('.acc.open .acc-body').forEach(body => {
        body.style.maxHeight = body.scrollHeight + 'px';
    });
});

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
} else {
    revealEls.forEach(el => el.classList.add('in'));
}

/* ============================================================
   INIT — restore saved language
   ============================================================ */
const savedLang = localStorage.getItem('bs_hub_lang') || 'en';
setLanguage(savedLang, false);
