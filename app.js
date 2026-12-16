(() => {
  'use strict';

  const I18N = {
    ja: {
      navHome: 'ホーム',
      navYoutube: 'YouTube',
      navSns: 'SNS',
      navTools: 'ツール',
      navContact: 'お問い合わせ',
      heroBadge: 'youyouboy_dragon official · 公式サイト',
      heroDesc: 'youyouboy_dragon official の動画にチャンネル登録とグッドボタンとコメントをよろしくお願いします！公式チャンネル・SNS・ツールへのリンクをまとめています。',
      heroChannelBtn: 'YouTube チャンネルを見る',
      heroSnsBtn: 'SNS・プロフィールへ',
      ytKicker: 'OFFICIAL YOUTUBE',
      ytTitle: 'youyouboy_dragon official YouTube',
      ytDesc: '最新の動画コンテンツを配信中。ぜひチャンネル登録と高評価、コメントでの応援をよろしくお願いします！',
      ytChannelTag: 'OFFICIAL CHANNEL',
      ytChannelTitle: 'youyouboy_dragon official チャンネル',
      ytChannelDesc: '動画のチェック・チャンネル登録はこちらから。',
      ytGoChannel: 'YouTube へ移動',
      snsKicker: 'SNS & PROFILE',
      snsTitle: '公式 SNS ＆ プロフィール',
      snsDesc: 'TikTok・Instagram・X（Twitter）・Wikipedia 利用者ページへの公式リンクです。',
      snsTikTokDesc: 'youyouboy_dragon official は TikTok もやっています。ぜひフォローしてください！',
      snsIgDesc: 'youyouboy_dragon official のインスタグラムをぜひ見てみてください。',
      snsXDesc: '最新のお知らせや日々の投稿は公式 X（Twitter）から。',
      snsWikiTitle: 'youyouboy_dragon official 詳細',
      snsWikiDesc: 'youyouboy_dragon official の細かい内容を見る。',
      snsVisitBtn: '詳しく見る',
      toolsKicker: 'TOOLS & LINKS',
      toolsTitle: 'ツール ＆ 関連リンク',
      toolsDesc: '城ドラ作成係 youtube checker や公式 GitHub ページへアクセスできます。',
      checkerTag: 'WEB TOOL',
      checkerTitle: '城ドラ作成係 youtube checker',
      checkerDesc: 'チャンネルや動画チェック用の公式 Web ツールです。',
      checkerBtn: '詳しく見る',
      ghTag: 'GITHUB STUDIO',
      ghTitle: 'youyouboy_ドラゴンオフィス',
      ghDesc: '公式 GitHub アカウントページはこちらからご覧いただけます。',
      ghBtn: 'GitHub を見る',
      aboutKicker: 'CONTACT',
      aboutTitle: 'お問い合わせはこちら',
      aboutDesc: 'ご質問やご連絡は、公式お問い合わせフォームからお気軽にお送りください。',
      aboutFormBtn: 'お問い合わせフォームへ'
    },
    en: {
      navHome: 'Home',
      navYoutube: 'YouTube',
      navSns: 'Socials',
      navTools: 'Tools',
      navContact: 'Contact',
      heroBadge: 'youyouboy_dragon official · Official Site',
      heroDesc: 'Please subscribe, hit the like button, and leave a comment on youyouboy_dragon official! All official links to YouTube, socials, and tools in one place.',
      heroChannelBtn: 'Visit YouTube Channel',
      heroSnsBtn: 'Socials & Profile',
      ytKicker: 'OFFICIAL YOUTUBE',
      ytTitle: 'youyouboy_dragon official YouTube',
      ytDesc: 'Check out our latest uploads. Subscribing, liking, and commenting are always appreciated!',
      ytChannelTag: 'OFFICIAL CHANNEL',
      ytChannelTitle: 'youyouboy_dragon official Channel',
      ytChannelDesc: 'Watch videos and subscribe directly on YouTube.',
      ytGoChannel: 'Go to YouTube',
      snsKicker: 'SNS & PROFILE',
      snsTitle: 'Official Socials & Profile',
      snsDesc: 'Official links to TikTok, Instagram, X (Twitter), and Wikipedia profile.',
      snsTikTokDesc: 'Follow youyouboy_dragon official on TikTok for short videos.',
      snsIgDesc: 'Check out the official youyouboy_dragon official Instagram.',
      snsXDesc: 'Follow announcements and updates on official X (Twitter).',
      snsWikiTitle: 'Detailed Profile (Wikipedia)',
      snsWikiDesc: 'View detailed information about youyouboy_dragon official.',
      snsVisitBtn: 'Learn More',
      toolsKicker: 'TOOLS & LINKS',
      toolsTitle: 'Tools & Links',
      toolsDesc: 'Access the Sirodora YouTube Checker and official GitHub page.',
      checkerTag: 'WEB TOOL',
      checkerTitle: 'Sirodora YouTube Checker',
      checkerDesc: 'Official web utility for checking YouTube status.',
      checkerBtn: 'Open Tool',
      ghTag: 'GITHUB STUDIO',
      ghTitle: 'youyouboy_Dragon Office',
      ghDesc: 'Visit the official GitHub profile page.',
      ghBtn: 'View GitHub',
      aboutKicker: 'CONTACT',
      aboutTitle: 'Contact Us',
      aboutDesc: 'Feel free to reach out anytime using our official contact form.',
      aboutFormBtn: 'Open Contact Form'
    }
  };

  const applyLanguage = (lang) => {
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

  // Navbar scroll state & scroll progress bar
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress-bar');

  const updateScroll = () => {
    const top = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) progressBar.style.width = `${Math.min(100, (top / max) * 100).toFixed(2)}%`;
    if (navbar) navbar.classList.toggle('scrolled', top > 24);
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // Mobile drawer
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth staggered scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    reveals.forEach((el, idx) => {
      el.style.transitionDelay = `${(idx % 3) * 70}ms`;
      obs.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Subtle radial spotlight follow inside cards on hover
  document.querySelectorAll('.glass-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // =========================================================================
  // Animated Background Canvas: Flowing Aurora Waves, Constellation & Meteors
  // =========================================================================
  const bgCanvas = document.getElementById('bg-canvas');
  const ctx = bgCanvas ? bgCanvas.getContext('2d') : null;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (bgCanvas && ctx) {
    let width = 0;
    let height = 0;
    let scrollFactor = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    const nodes = [];
    const meteors = [];

    const initNodes = () => {
      nodes.length = 0;
      const count = Math.min(85, Math.max(40, Math.floor((width * height) / 18000)));
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          r: Math.random() * 1.7 + 0.6,
          phase: Math.random() * Math.PI * 2,
          tint: i % 3 === 0 ? '56, 189, 248' : i % 3 === 1 ? '129, 140, 248' : '52, 211, 153'
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('scroll', () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollFactor = window.scrollY / max;
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX / Math.max(1, width);
      pointerY = e.clientY / Math.max(1, height);
    }, { passive: true });

    let t = 0;
    let nextMeteorAt = 1.6;

    const drawWave = (yRatio, amp, freq, speed, color, alpha) => {
      ctx.beginPath();
      const baseY = height * yRatio - scrollFactor * 60;
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 24) {
        const y =
          baseY +
          Math.sin(x * freq + t * speed) * amp +
          Math.cos(x * freq * 0.55 - t * speed * 0.7) * (amp * 0.55);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - amp, 0, baseY + amp * 3.2);
      grad.addColorStop(0, `rgba(${color}, ${alpha})`);
      grad.addColorStop(1, 'rgba(6, 9, 19, 0)');
      ctx.fillStyle = grad;
      ctx.fill();
    };

    const renderBg = () => {
      t += 0.014;
      ctx.clearRect(0, 0, width, height);

      // 1. Flowing Aurora Waves
      drawWave(0.28, 42, 0.0026, 0.9, '56, 189, 248', 0.085);
      drawWave(0.44, 52, 0.0021, -0.7, '129, 140, 248', 0.075);
      drawWave(0.62, 38, 0.0031, 0.6, '52, 211, 153', 0.055);

      // 2. Constellation Starfield
      const parallaxX = (pointerX - 0.5) * 16;
      const parallaxY = (pointerY - 0.5) * 16;
      const linkDist = 128;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
        }

        const px = n.x + parallaxX * (n.r * 0.35);
        const py = n.y + parallaxY * (n.r * 0.35);
        const twinkle = 0.35 + 0.5 * Math.abs(Math.sin(t * 1.1 + n.phase));

        ctx.fillStyle = `rgba(${n.tint}, ${twinkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const mx = m.x + parallaxX * (m.r * 0.35);
          const my = m.y + parallaxY * (m.r * 0.35);
          const dx = px - mx;
          const dy = py - my;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const lineAlpha = (1 - dist / linkDist) * 0.16;
            ctx.strokeStyle = `rgba(148, 163, 184, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }
      }

      // 3. Occasional Sleek Shooting Stars
      if (!prefersReduced && t > nextMeteorAt) {
        nextMeteorAt = t + 2.8 + Math.random() * 3.5;
        meteors.push({
          x: Math.random() * width * 0.8 + width * 0.1,
          y: Math.random() * height * 0.35,
          vx: -(6 + Math.random() * 4),
          vy: 2.6 + Math.random() * 2,
          len: 75 + Math.random() * 55,
          alpha: 0.9
        });
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.alpha -= 0.018;
        if (m.alpha <= 0) {
          meteors.splice(i, 1);
          continue;
        }
        const tailX = m.x - m.vx * (m.len / 8);
        const tailY = m.y - m.vy * (m.len / 8);
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
        grad.addColorStop(0.35, `rgba(56, 189, 248, ${(m.alpha * 0.65).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      if (!prefersReduced) {
        requestAnimationFrame(renderBg);
      }
    };

    renderBg();
  }
})();
