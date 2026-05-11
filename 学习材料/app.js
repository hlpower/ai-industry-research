/* ============ 章节配置 ============ */
const CHAPTERS = [
  { file: 'README.md', title: '📖 导航首页', group: '开始', num: '', time: '' },
  { file: '00_总览与方法论.md', title: '总览与方法论', group: '第一部分 · 框架', num: '0', time: '10m' },
  { file: '01_产业链全景与价值分配.md', title: '产业链全景与价值分配', group: '第一部分 · 框架', num: '1', time: '15m' },
  { file: '02_算力层_GPU_ASIC_CPU.md', title: '算力层（GPU/ASIC/CPU）', group: '第二部分 · 硬件', num: '2', time: '25m' },
  { file: '03_存储层_HBM_DRAM_NAND.md', title: '存储层（HBM/DRAM）', group: '第二部分 · 硬件', num: '3', time: '15m' },
  { file: '04_网络层_光通信_交换机.md', title: '网络层（光通信/交换）', group: '第二部分 · 硬件', num: '4', time: '20m' },
  { file: '05_数据中心基础设施层.md', title: '数据中心基础设施', group: '第二部分 · 硬件', num: '5', time: '15m' },
  { file: '06_Neocloud专章_CRWV_NBIS_IREN.md', title: 'Neocloud 专章（CRWV/NBIS/IREN）★', group: '第三部分 · 重仓研究', num: '6', time: '35m', highlight: true },
  { file: '06b_CRWV风险复盘.md', title: 'CRWV 风险复盘 ★', group: '第三部分 · 重仓研究', num: '6.5', time: '10m', highlight: true },
  { file: '07_模型层.md', title: '模型层', group: '第四部分 · 软件与应用', num: '7', time: '10m' },
  { file: '08_应用层.md', title: '应用层', group: '第四部分 · 软件与应用', num: '8', time: '10m' },
  { file: '09_板块轮动复盘_2014_2026.md', title: '板块轮动复盘 2014-2026', group: '第五部分 · 综合', num: '9', time: '15m' },
  { file: '10_国产替代专章.md', title: '国产替代专章', group: '第五部分 · 综合', num: '10', time: '15m' },
  { file: '11_估值方法论.md', title: '估值方法论', group: '第五部分 · 综合', num: '11', time: '10m' },
  { file: '12_个人投资框架输出.md', title: '个人投资框架输出', group: '第五部分 · 综合', num: '12', time: '10m' },
  { file: '13_上游半导体设备与代工.md', title: '上游设备与代工（TSMC/ASML）', group: '第六部分 · 进阶', num: '13', time: '20m', highlight: true },
];

/* ============ 状态 ============ */
const STORAGE_KEY = 'ai-learning-progress-v1';
const THEME_KEY = 'ai-learning-theme';
let currentIndex = -1;
let markdownCache = {};

/* ============ 工具 ============ */
function getReadChapters() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}
function saveReadChapters(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
function markRead(file) {
  const list = getReadChapters();
  if (!list.includes(file)) { list.push(file); saveReadChapters(list); }
  updateProgress();
  renderNav();
}
function unmarkRead(file) {
  saveReadChapters(getReadChapters().filter(f => f !== file));
  updateProgress();
  renderNav();
}
function updateProgress() {
  const read = getReadChapters().filter(f => f !== 'README.md');
  const total = CHAPTERS.filter(c => c.file !== 'README.md').length;
  document.getElementById('readCount').textContent = read.length;
  document.getElementById('progressFill').style.width = (read.length/total*100) + '%';
}

/* ============ marked 配置 ============ */
marked.setOptions({
  breaks: false,
  gfm: true
});

// 自定义 heading 渲染：加稳定 id（中文友好）
// 兼容 marked v4（参数为 string）和 v5+（参数为 token 对象）
let headingCounter = {};
function renderHeading(textOrToken, levelArg) {
  let text, level;
  if (typeof textOrToken === 'object' && textOrToken !== null) {
    // marked v5+: { tokens, depth, text, raw }
    level = textOrToken.depth;
    // 用 parser 还原内联 HTML（如果可用），否则用 raw text
    text = textOrToken.text || '';
    if (this && this.parser && textOrToken.tokens) {
      try { text = this.parser.parseInline(textOrToken.tokens); } catch {}
    }
  } else {
    text = String(textOrToken || '');
    level = levelArg;
  }
  const cleaned = text.replace(/<[^>]+>/g, '').trim();
  let slug = cleaned.toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\u4e00-\u9fa5\-\.]/g, '');
  if (!slug) slug = 'h' + level;
  headingCounter[slug] = (headingCounter[slug] || 0) + 1;
  const id = headingCounter[slug] > 1 ? slug + '-' + headingCounter[slug] : slug;
  return `<h${level} id="${id}">${text}</h${level}>`;
}
marked.use({ renderer: { heading: renderHeading } });

/* ============ 渲染侧边栏 ============ */
function renderNav() {
  const nav = document.getElementById('nav');
  const read = getReadChapters();
  
  const groups = {};
  CHAPTERS.forEach((c, idx) => {
    (groups[c.group] = groups[c.group] || []).push({ ...c, idx });
  });
  
  let html = '';
  for (const [groupName, items] of Object.entries(groups)) {
    html += `<div class="nav-group">`;
    html += `<div class="nav-group-title">${groupName}</div>`;
    items.forEach(item => {
      const isRead = read.includes(item.file);
      const isActive = currentIndex === item.idx;
      const classes = ['nav-item'];
      if (isRead) classes.push('read');
      if (isActive) classes.push('active');
      if (item.highlight) classes.push('highlight');
      html += `<div class="${classes.join(' ')}" data-idx="${item.idx}">`;
      html += `<span class="chap-num">${item.num}</span>`;
      html += `<span class="chap-title">${item.title}</span>`;
      if (item.time) html += `<span class="chap-time">${item.time}</span>`;
      html += `</div>`;
    });
    html += `</div>`;
  }
  nav.innerHTML = html;
  
  nav.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.idx);
      loadChapter(idx);
      closeSidebarOnMobile();
    });
  });
}

/* ============ 加载章节 ============ */
async function loadChapter(idx) {
  if (idx < 0 || idx >= CHAPTERS.length) return;
  const chap = CHAPTERS[idx];
  currentIndex = idx;
  
  const content = document.getElementById('content');
  content.innerHTML = '<div style="padding:40px;text-align:center;color:var(--text-muted)">⏳ 加载中...</div>';
  
  try {
    let md;
    if (markdownCache[chap.file]) {
      md = markdownCache[chap.file];
    } else {
      const res = await fetch(encodeURI(chap.file) + '?t=' + Date.now());
      if (!res.ok) throw new Error(res.status);
      md = await res.text();
      markdownCache[chap.file] = md;
    }
    
    headingCounter = {};
    const html = marked.parse(md);
    content.innerHTML = html;
    
    // 代码高亮
    if (window.hljs) {
      content.querySelectorAll('pre code').forEach(block => {
        try { hljs.highlightElement(block); } catch {}
      });
    }
    
    // 处理相对链接
    content.querySelectorAll('a[href$=".md"]').forEach(a => {
      const href = a.getAttribute('href').replace('./', '');
      const targetIdx = CHAPTERS.findIndex(c => c.file === href);
      if (targetIdx >= 0) {
        a.addEventListener('click', e => {
          e.preventDefault();
          loadChapter(targetIdx);
        });
      }
    });
    
    // 渲染 TOC
    renderTOC();
    
    // 底部导航
    updateBottomNav();
    
    // 更新侧边栏激活
    renderNav();
    
    // 更新 URL hash
    history.replaceState(null, '', '#' + encodeURIComponent(chap.file));
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // 自动标记 README 为已读（首页不算进度）
    if (chap.file !== 'README.md') {
      // 不自动标记，让用户手动标记
    }
    
  } catch (e) {
    content.innerHTML = `<div style="padding:40px;text-align:center;color:var(--danger)">
      ❌ 加载失败：${chap.file}<br><br>
      <small>错误信息：${e.message}</small><br><br>
      <small>请确认已通过本地 HTTP 服务器访问（不能直接双击 HTML 打开）</small>
    </div>`;
    console.error(e);
  }
}

/* ============ 渲染 TOC ============ */
function renderTOC() {
  const tocContent = document.getElementById('tocContent');
  const headings = document.querySelectorAll('#content h2, #content h3');
  
  if (headings.length === 0) {
    tocContent.innerHTML = '<p class="toc-empty">本章无子标题</p>';
    return;
  }
  
  let html = '';
  headings.forEach(h => {
    const level = parseInt(h.tagName.charAt(1));
    const text = h.textContent;
    const id = h.id;
    html += `<a href="#${id}" class="toc-h${level}" data-id="${id}">${text}</a>`;
  });
  tocContent.innerHTML = html;
  
  tocContent.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const id = a.dataset.id;
      const target = document.getElementById(id);
      if (target) {
        window.scrollTo({ top: target.offsetTop - 72, behavior: 'smooth' });
      }
    });
  });
  
  // 滚动高亮
  window.removeEventListener('scroll', onScrollTOC);
  window.addEventListener('scroll', onScrollTOC, { passive: true });
}

function onScrollTOC() {
  const headings = document.querySelectorAll('#content h2, #content h3');
  if (headings.length === 0) return;
  const scrollY = window.scrollY + 100;
  let currentId = '';
  headings.forEach(h => {
    if (h.offsetTop <= scrollY) currentId = h.id;
  });
  document.querySelectorAll('.toc a').forEach(a => {
    a.classList.toggle('toc-active', a.dataset.id === currentId);
  });
}

/* ============ 底部导航 ============ */
function updateBottomNav() {
  const bottomNav = document.getElementById('bottomNav');
  bottomNav.style.display = 'flex';
  
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const markBtn = document.getElementById('markBtn');
  
  prevBtn.disabled = currentIndex <= 0;
  nextBtn.disabled = currentIndex >= CHAPTERS.length - 1;
  
  const chap = CHAPTERS[currentIndex];
  const isRead = getReadChapters().includes(chap.file);
  if (isRead) {
    markBtn.textContent = '✓ 已读（点击取消）';
    markBtn.classList.add('marked');
  } else {
    markBtn.textContent = '✓ 标记已读';
    markBtn.classList.remove('marked');
  }
}

/* ============ 搜索 ============ */
async function performSearch(query) {
  query = query.trim().toLowerCase();
  if (!query) return;
  
  const content = document.getElementById('content');
  content.innerHTML = '<div style="padding:20px;color:var(--text-muted)">🔍 搜索中...</div>';
  
  const results = [];
  // 预加载所有章节
  for (const chap of CHAPTERS) {
    if (chap.file === 'README.md') continue;
    if (!markdownCache[chap.file]) {
      try {
        const res = await fetch(encodeURI(chap.file));
        markdownCache[chap.file] = await res.text();
      } catch { continue; }
    }
    const md = markdownCache[chap.file];
    const lcMd = md.toLowerCase();
    if (lcMd.includes(query)) {
      // 提取上下文
      const matches = [];
      let pos = 0;
      while ((pos = lcMd.indexOf(query, pos)) !== -1 && matches.length < 3) {
        const start = Math.max(0, pos - 60);
        const end = Math.min(md.length, pos + query.length + 80);
        let snippet = md.substring(start, end).replace(/[\r\n]+/g, ' ');
        // 高亮
        const re = new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
        snippet = snippet.replace(re, '<span class="search-hit">$1</span>');
        matches.push((start > 0 ? '…' : '') + snippet + (end < md.length ? '…' : ''));
        pos += query.length;
      }
      results.push({ chap, matches, count: (lcMd.match(new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length });
    }
  }
  
  let html = `<h1>🔍 搜索结果："${query}"</h1>`;
  if (results.length === 0) {
    html += `<p style="color:var(--text-muted)">没有找到匹配内容。</p>`;
  } else {
    html += `<p style="color:var(--text-secondary)">在 ${results.length} 个章节中找到匹配。</p>`;
    results.forEach(r => {
      html += `<div style="margin:20px 0;padding:16px;background:var(--bg-secondary);border-left:4px solid var(--primary);border-radius:4px;cursor:pointer" data-idx="${CHAPTERS.indexOf(r.chap)}" class="search-result">`;
      html += `<h3 style="margin:0 0 8px">${r.chap.num ? '第 ' + r.chap.num + ' 章：' : ''}${r.chap.title} <small style="color:var(--text-muted);font-weight:normal">（${r.count} 处匹配）</small></h3>`;
      r.matches.forEach(m => {
        html += `<div style="font-size:13px;color:var(--text-secondary);margin:6px 0;line-height:1.5">${m}</div>`;
      });
      html += `</div>`;
    });
  }
  content.innerHTML = html;
  
  content.querySelectorAll('.search-result').forEach(el => {
    el.addEventListener('click', () => loadChapter(parseInt(el.dataset.idx)));
  });
  
  document.getElementById('bottomNav').style.display = 'none';
  document.getElementById('tocContent').innerHTML = '<p class="toc-empty">搜索结果</p>';
}

/* ============ 主题 ============ */
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'light';
  applyTheme(saved);
}
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('themeToggle').textContent = theme === 'dark' ? '☀️' : '🌙';
  document.getElementById('hljs-light').disabled = (theme === 'dark');
  document.getElementById('hljs-dark').disabled = (theme === 'light');
  localStorage.setItem(THEME_KEY, theme);
}

/* ============ 移动端侧边栏 ============ */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('show');
}
function closeSidebarOnMobile() {
  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('overlay').classList.remove('show');
  }
}

/* ============ 初始化 ============ */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderNav();
  updateProgress();
  
  // 欢迎页卡片点击
  document.querySelectorAll('.card[data-jump]').forEach(card => {
    card.addEventListener('click', () => {
      const file = card.dataset.jump;
      const idx = CHAPTERS.findIndex(c => c.file === file);
      if (idx >= 0) loadChapter(idx);
    });
  });
  
  // 从 hash 恢复
  const hash = decodeURIComponent(location.hash.slice(1));
  if (hash) {
    const idx = CHAPTERS.findIndex(c => c.file === hash);
    if (idx >= 0) loadChapter(idx);
  }
  
  // 顶栏按钮
  document.getElementById('themeToggle').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(cur === 'light' ? 'dark' : 'light');
  });
  document.getElementById('menuToggle').addEventListener('click', toggleSidebar);
  document.getElementById('overlay').addEventListener('click', closeSidebarOnMobile);
  
  // 搜索
  let searchTimer;
  document.getElementById('searchInput').addEventListener('input', e => {
    clearTimeout(searchTimer);
    const val = e.target.value;
    if (val.length >= 2) {
      searchTimer = setTimeout(() => performSearch(val), 300);
    }
  });
  document.getElementById('searchInput').addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      e.target.value = '';
      if (currentIndex >= 0) loadChapter(currentIndex);
    }
  });
  
  // 底部导航
  document.getElementById('prevBtn').addEventListener('click', () => loadChapter(currentIndex - 1));
  document.getElementById('nextBtn').addEventListener('click', () => loadChapter(currentIndex + 1));
  document.getElementById('markBtn').addEventListener('click', () => {
    const chap = CHAPTERS[currentIndex];
    const isRead = getReadChapters().includes(chap.file);
    if (isRead) unmarkRead(chap.file);
    else markRead(chap.file);
    updateBottomNav();
  });
  
  // 清空进度
  document.getElementById('resetProgress').addEventListener('click', () => {
    if (confirm('确认清空所有学习进度？')) {
      saveReadChapters([]);
      updateProgress();
      renderNav();
      if (currentIndex >= 0) updateBottomNav();
    }
  });
  
  // 键盘快捷键
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowLeft' && currentIndex > 0) loadChapter(currentIndex - 1);
    if (e.key === 'ArrowRight' && currentIndex < CHAPTERS.length - 1) loadChapter(currentIndex + 1);
  });
});
