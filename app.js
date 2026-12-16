(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================================
  // 1. Translations (JA / EN)
  // =========================================================================
  const I18N = {
    ja: {
      brandSub: 'Official Creator & Dev Portal',
      navHome: 'ホーム',
      navYoutube: 'YouTube',
      navSns: 'SNS',
      navProjects: '制作・ツール',
      navContact: 'お問い合わせ',
      heroBadge: '2025 → 2026 UI REMASTERED · 公式ポータル',
      heroLead: '動画クリエイター & Windows/3Dアプリ開発スタジオ',
      heroDesc: 'youyouboy_dragon official の動画にチャンネル登録・高評価・コメントをよろしくお願いします！YouTube・SNS・ツール・開発プロジェクトをまとめた次世代公式ホームページ。',
      heroWatchBtn: '注目動画を視聴する',
      heroChannelBtn: 'YouTube チャンネル',
      telemetryTimeLabel: 'TOKYO / JST',
      telemetryRoleLabel: 'CREATOR ROLE',
      telemetryRoleVal: 'YouTube / Dev',
      telemetryStatusLabel: 'PORTAL STATUS',
      telemetryStatusVal: 'ONLINE · 2026',
      stageTitle: 'Cyber Dragon 3D Core',
      stageHint: 'ドラッグで回転 · クリックで衝撃波',
      stageModeLabel: 'モード',
      stageEnergyLabel: '回転速度',
      ytKicker: 'VIDEO & CHANNEL SPOTLIGHT',
      ytTitle: 'YouTube チャンネル＆注目動画',
      ytDesc: '最新の動画コンテンツをチェック。チャンネル登録とグッドボタン、コメントでの応援が制作の原動力になります！',
      ytWatchNow: 'YouTube で再生する',
      ytFeaturedTag: 'FEATURED VIDEO',
      ytFeaturedTitle: 'youyouboy_dragon official おすすめ動画',
      ytFeaturedDesc: '下のサムネイルまたはボタンから直接 YouTube へアクセスして視聴できます。',
      ytChannelTag: 'OFFICIAL CHANNEL',
      ytChannelTitle: 'youyouboy_dragon official YouTube',
      ytChannelDesc: '動画の更新や企画コンテンツを配信中。見逃さないようにチャンネル登録をよろしくお願いします！',
      ytGoChannel: 'YouTube チャンネルへ移動',
      snsKicker: 'SNS & COMMUNITY HUB',
      snsTitle: '公式 SNS ＆ プロフィール',
      snsDesc: 'TikTok・Instagram・X（旧Twitter）・Wikipedia 利用者ページまで、公式リンクをひとまとめに。',
      snsTikTokDesc: 'youyouboy_dragon official は TikTok でもショート動画を公開しています。ぜひフォローしてください！',
      snsIgDesc: 'youyouboy_dragon official のインスタグラムをぜひチェックしてみてください。',
      snsXDesc: '最新のお知らせや日々のつぶやきは公式 X（Twitter）からリアルタイムで発信中。',
      snsWikiTitle: '詳細プロフィール (Wikipedia)',
      snsWikiDesc: 'youyouboy_dragon official の詳しい活動内容や詳細情報はこちらからご覧いただけます。',
      snsVisitBtn: 'ページを見る',
      projKicker: 'TOOLS & STUDIO PROJECTS',
      projTitle: '城ドラ作成係ツール ＆ 開発アーカイブ',
      projDesc: 'YouTube チェッカーをはじめ、Windows 3DデスクトップアプリやAIツールなど、多彩な自作プロジェクトを公開中。',
      checkerTag: 'OFFICIAL WEB TOOL',
      checkerTitle: '城ドラ作成係 youtube checker',
      checkerDesc: 'チャンネルや動画状況を手軽にチェックできる公式 Web ツール。ワンクリックでアクセスできます。',
      checkerBtn: 'ツールを開く',
      ghAllBtn: 'GitHub で全リポジトリを見る →',
      proj1Desc: 'オーロラ・6種の3Dツリー・降雪・サンタ＆トナカイを描画する Windows 3D デスクトップインテリア。',
      proj2Desc: 'Windows ローカルAI搭載の動画無音自動カットスタジオ。高速かつオフライン安全設計。',
      proj3Desc: 'オリジナルギミックを多数搭載した本格 3D カートレーシング Windows ネイティブアプリ。',
      proj4Desc: '軟体物理クラッシュ＆6車線ハイウェイを駆ける高精細ドライブシミュレーター。',
      proj5Desc: '無限に広がるボクセルワールドでサバイバル＆クリエイティブが楽しめるサンドボックスゲーム。',
      proj6Desc: 'クリスマス特化型のインタラクティブ検索AIチャット体験。',
      aboutKicker: 'CONTACT & OFFICIAL FORM',
      aboutTitle: 'お仕事・ご質問・お問い合わせはこちら',
      aboutDesc: '動画コラボのご相談、ツールのフィードバック、その他ご連絡は公式お問い合わせフォームからお気軽にどうぞ。',
      aboutFormBtn: 'お問い合わせフォームへ',
      aboutGithubBtn: 'GitHub プロフィール'
    },
    en: {
      brandSub: 'Official Creator & Dev Portal',
      navHome: 'Home',
      navYoutube: 'YouTube',
      navSns: 'Socials',
      navProjects: 'Projects',
      navContact: 'Contact',
      heroBadge: '2025 → 2026 UI REMASTERED · OFFICIAL PORTAL',
      heroLead: 'Video Creator & Windows / 3D App Studio',
      heroDesc: 'Subscribe, like, and leave a comment on youyouboy_dragon official! A remastered interactive hub uniting YouTube, socials, web tools, and creative software.',
      heroWatchBtn: 'Watch Featured Video',
      heroChannelBtn: 'YouTube Channel',
      telemetryTimeLabel: 'TOKYO / JST',
      telemetryRoleLabel: 'CREATOR ROLE',
      telemetryRoleVal: 'YouTube / Dev',
      telemetryStatusLabel: 'PORTAL STATUS',
      telemetryStatusVal: 'ONLINE · 2026',
      stageTitle: 'Cyber Dragon 3D Core',
      stageHint: 'Drag to rotate · Click for pulse',
      stageModeLabel: 'Mode',
      stageEnergyLabel: 'Speed',
      ytKicker: 'VIDEO & CHANNEL SPOTLIGHT',
      ytTitle: 'YouTube Channel & Spotlight',
      ytDesc: 'Check out the latest videos. Subscribing, hitting like, and dropping a comment keeps the studio rolling!',
      ytWatchNow: 'Watch on YouTube',
      ytFeaturedTag: 'FEATURED VIDEO',
      ytFeaturedTitle: 'youyouboy_dragon official Pick',
      ytFeaturedDesc: 'Click the thumbnail or button below to jump straight to the video on YouTube.',
      ytChannelTag: 'OFFICIAL CHANNEL',
      ytChannelTitle: 'youyouboy_dragon official YouTube',
      ytChannelDesc: 'Streaming creative videos and special projects. Subscribe so you never miss an upload!',
      ytGoChannel: 'Open YouTube Channel',
      snsKicker: 'SNS & COMMUNITY HUB',
      snsTitle: 'Official Socials & Profile',
      snsDesc: 'Connect across TikTok, Instagram, X (Twitter), and the Wikipedia profile page in one place.',
      snsTikTokDesc: 'Catch short-form clips and updates on the official youyouboy_dragon TikTok account.',
      snsIgDesc: 'Explore posts and visual snapshots on the official Instagram profile.',
      snsXDesc: 'Follow real-time announcements and daily updates on official X (Twitter).',
      snsWikiTitle: 'Detailed Profile (Wikipedia)',
      snsWikiDesc: 'Read more detailed information about youyouboy_dragon official and group activities.',
      snsVisitBtn: 'Open Link',
      projKicker: 'TOOLS & STUDIO PROJECTS',
      projTitle: 'Web Tools & Studio Creations',
      projDesc: 'From the YouTube Checker web tool to 3D Windows apps, games, and AI utilities built in-house.',
      checkerTag: 'OFFICIAL WEB TOOL',
      checkerTitle: 'Sirodora YouTube Checker',
      checkerDesc: 'The official web utility to quickly check YouTube activity. Launch it with a single click.',
      checkerBtn: 'Launch Checker',
      ghAllBtn: 'View All on GitHub →',
      proj1Desc: 'Windows 3D desktop interior rendering aurora borealis, 6 trees, snowfall, and articulated Santa & reindeer.',
      proj2Desc: 'Local AI-powered automatic silence-cutting studio for Windows. Fast and offline-safe.',
      proj3Desc: 'Native Windows 3D kart racing game packed with custom tracks and dynamic gimmicks.',
      proj4Desc: 'High-speed soft-body physics crash & 6-lane highway driving simulator.',
      proj5Desc: 'Infinite voxel sandbox game featuring both survival and creative modes.',
      proj6Desc: 'Interactive Christmas-themed AI search chat experience.',
      aboutKicker: 'CONTACT & OFFICIAL FORM',
      aboutTitle: 'Get in Touch via Official Form',
      aboutDesc: 'Have a collaboration idea, feedback, or question? Reach out anytime through the official contact form.',
      aboutFormBtn: 'Open Contact Form',
      aboutGithubBtn: 'GitHub Profile'
    }
  };

  let currentLang = 'ja';
  const applyLanguage = (lang) => {
    currentLang = lang;
    const dict = I18N[lang] || I18N.ja;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // =========================================================================
  // 2. Theme Accent Switcher
  // =========================================================================
  const accentColors = {
    cyber: ['#38bdf8', '#818cf8', '#34d399'],
    dragon: ['#fb7185', '#f97316', '#facc15'],
    aurora: ['#34d399', '#22d3ee', '#a78bfa']
  };
  let currentTheme = 'cyber';

  document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTheme = btn.dataset.themeBtn;
      document.body.dataset.theme = currentTheme === 'cyber' ? '' : currentTheme;
      document.querySelectorAll('[data-theme-btn]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // =========================================================================
  // 3. Navbar Scroll, Scroll Progress, Mobile Drawer, Live JST Clock
  // =========================================================================
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress-bar');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 24);
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const clockEl = document.getElementById('jst-clock');
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('ja-JP', {
      timeZone: 'Asia/Tokyo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(now);
    clockEl.textContent = `${formatted} JST`;
  };
  updateClock();
  setInterval(updateClock, 1000);

  // =========================================================================
  // 4. Scroll Reveal Observer & 3D Card Tilt + Spotlight
  // =========================================================================
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  if (!prefersReducedMotion) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        const rx = ((y / rect.height) - 0.5) * -6;
        const ry = ((x / rect.width) - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // =========================================================================
  // 5. Fullscreen Ambient Background Canvas (Stars, Nebula Waves, Click Pulses)
  // =========================================================================
  const bgCanvas = document.getElementById('bg-canvas');
  const bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;
  let bgW = 0;
  let bgH = 0;
  let pointerX = 0.5;
  let pointerY = 0.35;
  const stars = [];
  const pulses = [];

  const resizeBg = () => {
    if (!bgCanvas || !bgCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bgW = window.innerWidth;
    bgH = window.innerHeight;
    bgCanvas.width = Math.floor(bgW * dpr);
    bgCanvas.height = Math.floor(bgH * dpr);
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (stars.length === 0) {
      for (let i = 0; i < 85; i++) {
        stars.push({
          x: Math.random() * bgW,
          y: Math.random() * bgH,
          r: Math.random() * 1.6 + 0.4,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
  };
  resizeBg();
  window.addEventListener('resize', resizeBg);

  window.addEventListener('pointermove', (e) => {
    pointerX = e.clientX / Math.max(1, window.innerWidth);
    pointerY = e.clientY / Math.max(1, window.innerHeight);
  }, { passive: true });

  window.addEventListener('click', (e) => {
    if (prefersReducedMotion) return;
    pulses.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.7 });
  });

  // =========================================================================
  // 6. Cursor Sparkle Canvas
  // =========================================================================
  const curCanvas = document.getElementById('cursor-canvas');
  const curCtx = curCanvas ? curCanvas.getContext('2d') : null;
  const sparkles = [];

  const resizeCur = () => {
    if (!curCanvas || !curCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    curCanvas.width = Math.floor(window.innerWidth * dpr);
    curCanvas.height = Math.floor(window.innerHeight * dpr);
    curCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resizeCur();
  window.addEventListener('resize', resizeCur);

  if (!prefersReducedMotion) {
    let lastSpark = 0;
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastSpark < 22) return;
      lastSpark = now;
      const palette = accentColors[currentTheme] || accentColors.cyber;
      sparkles.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.4 - 0.4,
        size: Math.random() * 2.6 + 1.2,
        life: 1,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
      if (sparkles.length > 55) sparkles.shift();
    }, { passive: true });
  }

  // =========================================================================
  // 7. Interactive 3D Stage Canvas (#hero-3d-canvas)
  // =========================================================================
  const stageCanvas = document.getElementById('hero-3d-canvas');
  const stageCtx = stageCanvas ? stageCanvas.getContext('2d') : null;
  const stageWrap = document.getElementById('stage-canvas-wrap');
  const stageTag = document.getElementById('stage-overlay-tag');
  const energySlider = document.getElementById('stage-energy-range');
  const energyVal = document.getElementById('stage-energy-val');

  let stageMode = 'core';
  let stageSpeed = 0.65;
  let rotX = 0.35;
  let rotY = 0.2;
  let dragActive = false;
  let lastDragX = 0;
  let lastDragY = 0;
  let novaShock = 0;

  // Build 3D geometry vertices & edges
  const icoPhi = (1 + Math.sqrt(5)) / 2;
  const rawIcoVerts = [
    [-1, icoPhi, 0], [1, icoPhi, 0], [-1, -icoPhi, 0], [1, -icoPhi, 0],
    [0, -1, icoPhi], [0, 1, icoPhi], [0, -1, -icoPhi], [0, 1, -icoPhi],
    [icoPhi, 0, -1], [icoPhi, 0, 1], [-icoPhi, 0, -1], [-icoPhi, 0, 1]
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [x / len, y / len, z / len];
  });

  const icoEdges = [];
  for (let i = 0; i < rawIcoVerts.length; i++) {
    for (let j = i + 1; j < rawIcoVerts.length; j++) {
      const d = Math.hypot(
        rawIcoVerts[i][0] - rawIcoVerts[j][0],
        rawIcoVerts[i][1] - rawIcoVerts[j][1],
        rawIcoVerts[i][2] - rawIcoVerts[j][2]
      );
      if (d < 1.15) icoEdges.push([i, j]);
    }
  }

  const orbitPts = Array.from({ length: 70 }, (_, i) => ({
    angle: (i / 70) * Math.PI * 2,
    radius: 1.35 + (i % 3) * 0.22,
    tilt: (i % 2 === 0 ? 0.45 : -0.52),
    speed: (i % 2 === 0 ? 1 : -1.25) * (0.4 + (i % 5) * 0.12),
    size: 1.4 + (i % 3) * 0.8
  }));

  const modeLabels = {
    core: 'Dragon Core · Cyber Icosahedron',
    prism: 'Aurora Prism · Crystal Matrix',
    vortex: 'Cyber Vortex · Spiral Orbit'
  };

  document.querySelectorAll('[data-stage-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stageMode = btn.dataset.stageMode;
      document.querySelectorAll('[data-stage-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (stageTag) stageTag.textContent = modeLabels[stageMode] || modeLabels.core;
      novaShock = 1;
    });
  });

  if (energySlider && energyVal) {
    energySlider.addEventListener('input', () => {
      stageSpeed = parseFloat(energySlider.value);
      energyVal.textContent = `${Math.round(stageSpeed * 100)}%`;
    });
  }

  if (stageWrap) {
    stageWrap.addEventListener('pointerdown', (e) => {
      dragActive = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
    });
    window.addEventListener('pointerup', () => { dragActive = false; });
    window.addEventListener('pointermove', (e) => {
      if (!dragActive) return;
      const dx = e.clientX - lastDragX;
      const dy = e.clientY - lastDragY;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      rotY += dx * 0.012;
      rotX += dy * 0.012;
    });
    stageWrap.addEventListener('click', () => {
      novaShock = 1;
    });
  }

  const resizeStage = () => {
    if (!stageCanvas || !stageCtx || !stageWrap) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = stageWrap.getBoundingClientRect();
    stageCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
    stageCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    stageCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resizeStage();
  window.addEventListener('resize', resizeStage);

  const project3D = ([x, y, z], rx, ry, cx, cy, scale) => {
    // Rotate X
    const y1 = y * Math.cos(rx) - z * Math.sin(rx);
    const z1 = y * Math.sin(rx) + z * Math.cos(rx);
    // Rotate Y
    const x2 = x * Math.cos(ry) + z1 * Math.sin(ry);
    const z2 = -x * Math.sin(ry) + z1 * Math.cos(ry);
    const depth = 3.6 / (3.6 - z2);
    return {
      x: cx + x2 * scale * depth,
      y: cy + y1 * scale * depth,
      z: z2,
      scale: depth
    };
  };

  // =========================================================================
  // 8. Unified Animation Loop
  // =========================================================================
  let t = 0;
  const renderFrame = () => {
    t += 0.016;
    const palette = accentColors[currentTheme] || accentColors.cyber;

    // --- Background Canvas ---
    if (bgCtx && bgW > 0 && bgH > 0) {
      bgCtx.clearRect(0, 0, bgW, bgH);

      // Soft Aurora Ribbons
      const grad = bgCtx.createRadialGradient(
        bgW * (0.3 + pointerX * 0.4),
        bgH * (0.2 + pointerY * 0.25),
        40,
        bgW * 0.5,
        bgH * 0.4,
        Math.max(bgW, bgH) * 0.72
      );
      grad.addColorStop(0, `${palette[0]}1c`);
      grad.addColorStop(0.45, `${palette[1]}10`);
      grad.addColorStop(1, 'transparent');
      bgCtx.fillStyle = grad;
      bgCtx.fillRect(0, 0, bgW, bgH);

      // Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0) s.x = bgW;
          if (s.x > bgW) s.x = 0;
          if (s.y < 0) s.y = bgH;
          if (s.y > bgH) s.y = 0;
        }
        const alpha = 0.28 + 0.5 * Math.abs(Math.sin(t * 0.9 + s.phase));
        bgCtx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
        bgCtx.beginPath();
        bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        bgCtx.fill();
      }

      // Click shockwave pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.r += 5.5;
        p.alpha *= 0.94;
        bgCtx.strokeStyle = palette[0];
        bgCtx.globalAlpha = p.alpha;
        bgCtx.lineWidth = 1.6;
        bgCtx.beginPath();
        bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        bgCtx.stroke();
        bgCtx.globalAlpha = 1;
        if (p.alpha < 0.02) pulses.splice(i, 1);
      }
    }

    // --- Cursor Sparkles ---
    if (curCtx && curCanvas) {
      curCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 0.035;
        if (sp.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        curCtx.globalAlpha = sp.life;
        curCtx.fillStyle = sp.color;
        curCtx.beginPath();
        curCtx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
        curCtx.fill();
      }
      curCtx.globalAlpha = 1;
    }

    // --- Interactive 3D Stage ---
    if (stageCtx && stageWrap) {
      const w = stageWrap.clientWidth;
      const h = stageWrap.clientHeight;
      stageCtx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const baseScale = Math.min(w, h) * 0.25 * (1 + novaShock * 0.16);

      if (!dragActive && !prefersReducedMotion) {
        rotY += 0.008 * (0.25 + stageSpeed * 1.8);
        rotX += 0.003 * (0.25 + stageSpeed * 1.4);
      }
      novaShock *= 0.91;

      // Core glow backdrop
      const coreGlow = stageCtx.createRadialGradient(cx, cy, 8, cx, cy, baseScale * 1.9);
      coreGlow.addColorStop(0, `${palette[0]}45`);
      coreGlow.addColorStop(0.5, `${palette[1]}18`);
      coreGlow.addColorStop(1, 'transparent');
      stageCtx.fillStyle = coreGlow;
      stageCtx.fillRect(0, 0, w, h);

      if (stageMode === 'vortex') {
        // Spiral Cyber Vortex
        for (let i = 0; i < 96; i++) {
          const frac = i / 96;
          const ang = frac * Math.PI * 8 + t * (1 + stageSpeed * 2);
          const rad = 0.25 + frac * 1.35;
          const x = Math.cos(ang) * rad;
          const y = (frac - 0.5) * 2.1;
          const z = Math.sin(ang) * rad;
          const p = project3D([x, y, z], rotX, rotY, cx, cy, baseScale * 0.9);
          stageCtx.fillStyle = i % 2 === 0 ? palette[0] : palette[2];
          stageCtx.globalAlpha = 0.35 + (p.z + 1.5) * 0.24;
          stageCtx.beginPath();
          stageCtx.arc(p.x, p.y, 2.2 * p.scale, 0, Math.PI * 2);
          stageCtx.fill();
        }
        stageCtx.globalAlpha = 1;
      } else {
        // Polyhedron / Prism wireframe
        const mult = stageMode === 'prism' ? 1.12 : 1;
        const projected = rawIcoVerts.map((v) =>
          project3D([v[0] * mult, v[1] * mult, v[2] * mult], rotX, rotY, cx, cy, baseScale)
        );

        stageCtx.lineWidth = stageMode === 'prism' ? 1.8 : 1.45;
        for (const [a, b] of icoEdges) {
          const pa = projected[a];
          const pb = projected[b];
          const depthAlpha = Math.max(0.18, Math.min(0.92, (pa.z + pb.z + 2) * 0.25));
          stageCtx.strokeStyle = stageMode === 'prism' ? palette[2] : palette[0];
          stageCtx.globalAlpha = depthAlpha;
          stageCtx.beginPath();
          stageCtx.moveTo(pa.x, pa.y);
          stageCtx.lineTo(pb.x, pb.y);
          stageCtx.stroke();
        }

        // Vertices nodes
        for (const p of projected) {
          stageCtx.globalAlpha = Math.max(0.3, (p.z + 1.5) * 0.35);
          stageCtx.fillStyle = '#ffffff';
          stageCtx.beginPath();
          stageCtx.arc(p.x, p.y, 2.6 * p.scale, 0, Math.PI * 2);
          stageCtx.fill();
        }
        stageCtx.globalAlpha = 1;
      }

      // Orbiting particles ring
      for (const orb of orbitPts) {
        const ang = orb.angle + t * orb.speed * (0.4 + stageSpeed);
        const ox = Math.cos(ang) * orb.radius;
        const oz = Math.sin(ang) * orb.radius;
        const oy = Math.sin(ang * 2) * 0.18 + ox * orb.tilt * 0.35;
        const p = project3D([ox, oy, oz], rotX * 0.6, rotY * 0.8, cx, cy, baseScale);
        stageCtx.fillStyle = orb.speed > 0 ? palette[0] : palette[1];
        stageCtx.globalAlpha = Math.max(0.15, Math.min(0.95, (p.z + 1.5) * 0.32));
        stageCtx.beginPath();
        stageCtx.arc(p.x, p.y, orb.size * p.scale, 0, Math.PI * 2);
        stageCtx.fill();
      }
      stageCtx.globalAlpha = 1;

      // Nova shock ring inside 3D stage
      if (novaShock > 0.04) {
        stageCtx.strokeStyle = palette[2];
        stageCtx.globalAlpha = novaShock * 0.8;
        stageCtx.lineWidth = 2.2;
        stageCtx.beginPath();
        stageCtx.arc(cx, cy, (1 - novaShock) * baseScale * 2.2 + 12, 0, Math.PI * 2);
        stageCtx.stroke();
        stageCtx.globalAlpha = 1;
      }
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(renderFrame);
    }
  };

  renderFrame();
})();
