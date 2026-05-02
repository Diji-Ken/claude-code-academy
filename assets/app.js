// ========== Claude Code Academy 共通スクリプト ==========

// テーマ切り替え
function initTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeBtn(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeBtn(next);
}

function updateThemeBtn(theme) {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.innerHTML = theme === 'dark' ? '☀️ ライト' : '🌙 ダーク';
}

// モバイルメニュー
function toggleMenu() {
  document.querySelector('.sidebar').classList.toggle('open');
}

// 進捗バー
function initProgress() {
  const bar = document.querySelector('.progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const current = window.scrollY;
    const pct = (current / total) * 100;
    bar.style.width = `${pct}%`;
  });
}

// スクロールトップ
function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// コードコピー機能
function initCodeCopy() {
  document.querySelectorAll('pre').forEach(pre => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'コピー';
    btn.addEventListener('click', () => {
      const code = pre.querySelector('code')?.textContent || pre.textContent;
      navigator.clipboard.writeText(code.replace('コピー', '').trim());
      btn.textContent = '✓ コピー済み';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = 'コピー';
        btn.classList.remove('copied');
      }, 2000);
    });
    pre.appendChild(btn);
  });
}

// チェックリスト保存
function initChecklist() {
  document.querySelectorAll('.checklist > li').forEach((item, idx) => {
    const key = `check-${location.pathname}-${idx}`;
    if (localStorage.getItem(key) === 'done') {
      item.classList.add('done');
    }
    item.addEventListener('click', () => {
      item.classList.toggle('done');
      if (item.classList.contains('done')) {
        localStorage.setItem(key, 'done');
      } else {
        localStorage.removeItem(key);
      }
    });
    item.style.cursor = 'pointer';
  });
}

// サイドバー検索
function initSearch() {
  const input = document.querySelector('.search-input');
  if (!input) return;
  input.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.nav-item').forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(q) ? '' : 'none';
    });
  });
}

// タブ切り替え
function initTabs() {
  document.querySelectorAll('.tabs').forEach(group => {
    const btns = group.querySelectorAll('.tab-btn');
    const contents = group.querySelectorAll('.tab-content');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        btns.forEach(b => b.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        group.querySelector(`.tab-content[data-tab="${target}"]`)?.classList.add('active');
      });
    });
  });
}

// アクティブ章ハイライト
function highlightActive() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) {
      link.classList.add('active');
    }
  });
}

// 初期化
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initProgress();
  initScrollTop();
  initCodeCopy();
  initChecklist();
  initSearch();
  initTabs();
  highlightActive();
});
