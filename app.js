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
})();
