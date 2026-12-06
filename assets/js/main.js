/*
 * 主页脚本：语言切换、主题切换、项目列表、GitHub 实时数据、新加坡时间、歌词轮播。
 * 不依赖任何库，也不用 ES module，直接双击 index.html 也能打开。
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var SITE = window.SITE;
  var PROJECTS = window.PROJECTS || [];
  var I18N = window.I18N;
  var SONGS = window.SONGS || [];
  if (!SITE || !I18N) {
    // 数据没加载到：退回静态内容（英文 + 无脚本时的项目列表）
    root.classList.remove('js', 'i18n-pending');
    return;
  }

  // 头部内联脚本把语言记在 data-lang 上，这里接着用
  var lang = (root.getAttribute('data-lang') || root.lang) === 'zh' ? 'zh' : 'en';

  var $ = function (selector) { return document.querySelector(selector); };
  var $$ = function (selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); };

  /* ---------- 小工具 ---------- */

  function readStore(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function writeStore(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (e) { /* 存不了就算了，只影响下次打开时的偏好 */ }
  }

  function locale() {
    return lang === 'zh' ? 'zh-CN' : 'en';
  }

  function t(key, vars) {
    var dict = I18N[lang] || I18N.en;
    var text = dict[key] != null ? dict[key] : I18N.en[key] != null ? I18N.en[key] : key;
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, function (match, name) {
        return vars[name] != null ? vars[name] : match;
      });
    }
    return text;
  }

  function pick(value) {
    return value && typeof value === 'object' ? value[lang] || value.en : value;
  }

  /** 创建元素。只用 textContent 写入文字，不拼 HTML。 */
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (name) {
        var value = attrs[name];
        if (value == null || value === false) return;
        if (name === 'class') el.className = value;
        else if (name === 'text') el.textContent = value;
        else el.setAttribute(name, value === true ? '' : value);
      });
    }
    (children || []).forEach(function (child) {
      if (child == null || child === false) return;
      el.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return el;
  }

  var SVG_NS = 'http://www.w3.org/2000/svg';

  function arrowIcon() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M7 17 17 7M8.5 7H17v8.5');
    svg.appendChild(path);
    return svg;
  }

  var CJK = /[㐀-鿿豈-﫿]/;

  /* ---------- 时间格式 ---------- */

  function formatUpdated(iso) {
    var then = Date.parse(iso);
    if (isNaN(then)) return null;
    // 推送时间不会在未来；本机时钟稍慢时按“刚刚”处理，不显示“5 分钟后”
    var diff = Math.min(0, then - Date.now());
    var minutes = Math.round(diff / 6e4);
    var hours = Math.round(diff / 36e5);
    var days = Math.round(diff / 864e5);
    // 先取整再比较，避免出现“60 分钟前”“24 小时前”这种该进位的说法
    if (typeof Intl.RelativeTimeFormat === 'function' && Math.abs(days) < 30) {
      var rtf = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' });
      var text;
      if (Math.abs(minutes) < 60) text = rtf.format(minutes, 'minute');
      else if (Math.abs(hours) < 24) text = rtf.format(hours, 'hour');
      else text = rtf.format(days, 'day');
      // 中文里数字和汉字之间留空格，和页面其他文案一致：“5天前”→“5 天前”
      return lang === 'zh' ? text.replace(/(\d)(?=[^\d\s])/g, '$1 ') : text;
    }
    return new Intl.DateTimeFormat(locale(), { year: 'numeric', month: 'short', day: 'numeric' }).format(then);
  }

  /* ---------- 项目列表 ---------- */

  var STATS_KEY = 'gh-stats-v1';
  var STATS_TTL = 36e5; // 1 小时，未登录的 GitHub API 每小时只给 60 次
  var liveStats = {};

  function statsFor(project) {
    var live = liveStats[project.repo] || {};
    return {
      language: live.language || project.language,
      stars: typeof live.stars === 'number' ? live.stars : project.stars,
      forks: typeof live.forks === 'number' ? live.forks : project.forks,
      pushedAt: live.pushedAt || project.pushedAt,
    };
  }

  function metaItems(project) {
    var s = statsFor(project);
    var items = [];
    if (s.language) items.push(document.createTextNode(s.language));
    if (s.stars > 0) items.push(document.createTextNode(t(s.stars === 1 ? 'meta.stars.one' : 'meta.stars.many', { n: s.stars })));
    if (s.forks > 0) items.push(document.createTextNode(t(s.forks === 1 ? 'meta.forks.one' : 'meta.forks.many', { n: s.forks })));
    var updated = s.pushedAt && formatUpdated(s.pushedAt);
    if (updated) {
      items.push(h('time', { datetime: s.pushedAt, text: t('meta.updated', { t: updated }) }));
    }
    return items;
  }

  function fillMeta(el, project) {
    while (el.firstChild) el.removeChild(el.firstChild);
    metaItems(project).forEach(function (node, i) {
      if (i > 0) el.appendChild(document.createTextNode(' · '));
      el.appendChild(node);
    });
  }

  function linkItem(href, label, repo) {
    // 五个“源码”链接在读屏的链接列表里要能区分，补上看不见的仓库名
    return h('li', null, [
      h('a', { href: href }, [label, h('span', { class: 'sr-only', text: t('link.context', { repo: repo }) }), arrowIcon()]),
    ]);
  }

  function renderProject(project) {
    var repoUrl = 'https://github.com/' + SITE.user + '/' + project.repo;
    var headingId = 'project-' + project.repo;

    var head = h('div', { class: 'project__head' }, [
      h('h3', { class: 'project__name', id: headingId }, [h('a', { href: repoUrl, text: project.repo })]),
      project.alias
        ? h('p', { class: 'project__alias' }, [
            h('span', { class: 'sr-only', text: t('meta.alias') + ' ' }),
            h('span', { lang: CJK.test(project.alias) ? 'zh-CN' : 'en', text: project.alias }),
          ])
        : null,
      h('p', { class: 'project__kind', text: pick(project.kind) }),
    ]);

    var facts = project.facts && project.facts.length
      ? h('ul', { class: 'facts', role: 'list' }, project.facts.map(function (fact) {
          return h('li', { class: 'fact' }, [
            h('span', { class: 'fact__value', text: fact.value }),
            h('span', { class: 'fact__label', text: fact[lang] || fact.en }),
          ]);
        }))
      : null;

    var tags = project.tags && project.tags.length
      ? h('ul', { class: 'tags', role: 'list' }, project.tags.map(function (tag) {
          return h('li', { class: 'tag', text: pick(tag) });
        }))
      : null;

    var links = [linkItem(repoUrl, t('link.source'), project.repo)].concat((project.links || []).map(function (link) {
      return linkItem(link.href, t('link.' + link.kind), project.repo);
    }));

    var meta = h('p', { class: 'project__meta', 'data-repo': project.repo });
    fillMeta(meta, project);

    var body = h('div', { class: 'project__body' }, [
      h('p', { class: 'project__tagline', text: pick(project.tagline) }),
      h('p', { class: 'project__summary', text: pick(project.summary) }),
      facts,
      tags,
      h('div', { class: 'project__foot' }, [
        h('ul', { class: 'project__links', role: 'list' }, links),
        meta,
      ]),
    ]);

    return h('li', { class: 'project' }, [head, body]);
  }

  function renderProjects() {
    var list = $('#project-list');
    if (!list) return;
    var fallback = $('#projects-fallback');
    if (fallback) fallback.parentNode.removeChild(fallback);
    var frag = document.createDocumentFragment();
    PROJECTS.forEach(function (project) { frag.appendChild(renderProject(project)); });
    while (list.firstChild) list.removeChild(list.firstChild);
    list.appendChild(frag);
  }

  function refreshMeta() {
    PROJECTS.forEach(function (project) {
      var el = document.querySelector('.project__meta[data-repo="' + project.repo + '"]');
      if (el) fillMeta(el, project);
    });
  }

  function cleanStats(json) {
    if (!json || typeof json.stargazers_count !== 'number') return null;
    return {
      stars: json.stargazers_count,
      forks: typeof json.forks_count === 'number' ? json.forks_count : undefined,
      pushedAt: typeof json.pushed_at === 'string' ? json.pushed_at : undefined,
      language: typeof json.language === 'string' ? json.language : undefined,
    };
  }

  function fetchRepo(repo) {
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = controller && setTimeout(function () { controller.abort(); }, 8000);
    var done = function (value) {
      if (timer) clearTimeout(timer);
      return value;
    };
    return fetch('https://api.github.com/repos/' + SITE.user + '/' + repo, controller ? { signal: controller.signal } : {})
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (json) { return done(cleanStats(json)); })
      .catch(function () { return done(null); });
  }

  function loadLiveStats() {
    var cached = null;
    try { cached = JSON.parse(readStore(STATS_KEY)); } catch (e) { cached = null; }
    if (cached && cached.data && typeof cached.data === 'object') {
      liveStats = cached.data;
      refreshMeta();
      var age = Date.now() - cached.time;
      // age < 0 说明缓存时间在未来（本机时钟被改过），当作过期
      if (typeof cached.time === 'number' && age >= 0 && age < STATS_TTL) return;
    }
    if (typeof fetch !== 'function') return;

    Promise.all(PROJECTS.map(function (project) { return fetchRepo(project.repo); })).then(function (results) {
      var data = {};
      var got = 0;
      results.forEach(function (stats, i) {
        if (stats) {
          data[PROJECTS[i].repo] = stats;
          got += 1;
        } else if (liveStats[PROJECTS[i].repo]) {
          data[PROJECTS[i].repo] = liveStats[PROJECTS[i].repo];
        }
      });
      if (!got) {
        // 全部失败（离线、被墙或被限流）：保留现有数字，15 分钟后再试，别每次刷新都打 5 个请求
        writeStore(STATS_KEY, JSON.stringify({ time: Date.now() - STATS_TTL + 15 * 6e4, data: liveStats }));
        return;
      }
      liveStats = data;
      writeStore(STATS_KEY, JSON.stringify({ time: Date.now(), data: data }));
      refreshMeta();
    });
  }

  /* ---------- 主题 ---------- */

  var darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var THEME_COLORS = { light: '#f5f4ed', dark: '#141413' };

  function systemTheme() {
    return darkQuery && darkQuery.matches ? 'dark' : 'light';
  }

  function currentTheme() {
    var explicit = root.getAttribute('data-theme');
    return explicit === 'light' || explicit === 'dark' ? explicit : systemTheme();
  }

  function updateThemeUI() {
    var button = $('#theme-toggle');
    if (button) button.setAttribute('aria-label', t(currentTheme() === 'dark' ? 'toggle.toLight' : 'toggle.toDark'));
    var explicit = root.getAttribute('data-theme');
    $$('meta[name="theme-color"]').forEach(function (meta) {
      var media = meta.getAttribute('media') || '';
      var fallback = media.indexOf('dark') !== -1 ? THEME_COLORS.dark : THEME_COLORS.light;
      meta.setAttribute('content', explicit ? THEME_COLORS[explicit] : fallback);
    });
  }

  function setTheme(theme) {
    // 和系统一致时不写死，之后跟随系统；不一致时才记住用户的选择
    if (theme === systemTheme()) {
      root.removeAttribute('data-theme');
      writeStore('theme', null);
    } else {
      root.setAttribute('data-theme', theme);
      writeStore('theme', theme);
    }
    updateThemeUI();
  }

  /* ---------- 语言 ---------- */

  function applyLanguage() {
    root.lang = locale();
    $$('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
    var langButton = $('#lang-toggle');
    if (langButton) langButton.setAttribute('lang', lang === 'zh' ? 'en' : 'zh-CN');
    var description = $('meta[name="description"]');
    if (description) description.setAttribute('content', t('meta.description'));
    document.title = t('meta.title');

    renderProjects();
    updateThemeUI();
    updatePauseButton();
    updateClock();
    root.classList.remove('i18n-pending');
  }

  /* ---------- 新加坡时间 ---------- */

  var clockFormat = null;
  var clockLocale = null;

  function updateClock() {
    var clock = $('#clock');
    var el = $('#clock-time');
    if (!clock || !el) return;
    try {
      if (clockLocale !== locale()) {
        clockFormat = new Intl.DateTimeFormat(locale(), {
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
          timeZone: SITE.timeZone,
        });
        clockLocale = locale();
      }
      var now = new Date();
      el.textContent = clockFormat.format(now);
      el.setAttribute('datetime', now.toISOString());
      clock.hidden = false;
    } catch (e) {
      clock.hidden = true; // 不认识时区的老浏览器：不显示
    }
  }

  function startClock() {
    updateClock();
    setTimeout(startClock, 60000 - (Date.now() % 60000) + 50);
  }

  /* ---------- 歌词 ---------- */

  var LYRIC_INTERVAL = 6000;
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var lyricFigure = $('#lyric');
  var lyricIndex = -1;
  var lyricTimer = null;
  var lyricSwap = null;
  var lyricPaused = false;
  var lyricHovered = false;
  var lyricVisible = true;

  function fadeDuration() {
    return reduceMotion && reduceMotion.matches ? 0 : 600;
  }

  function randomSong() {
    if (SONGS.length < 2) return 0;
    var next;
    do { next = Math.floor(Math.random() * SONGS.length); } while (next === lyricIndex);
    return next;
  }

  function paintSong(index) {
    var song = SONGS[index];
    var text = $('#lyric-text');
    var source = $('#lyric-source');
    if (!song || !text || !source) return;
    while (text.firstChild) text.removeChild(text.firstChild);
    song.text.forEach(function (line) { text.appendChild(h('p', { text: line })); });
    source.textContent = song.title + ' · ' + song.author;
    lyricIndex = index;
  }

  function announceSong(index) {
    var status = $('#lyric-status');
    var song = SONGS[index];
    if (status && song) status.textContent = song.text.join('，') + '。' + song.title + '，' + song.author;
  }

  function showSong(index, fromUser) {
    if (!lyricFigure) return;
    clearTimeout(lyricSwap);
    var swap = function () {
      paintSong(index);
      // 自动轮播不打扰读屏；用户点“换一句”时才通过 role=status 念出新歌词
      if (fromUser) announceSong(index);
    };
    var wait = fadeDuration();
    if (!wait) {
      swap();
      return;
    }
    lyricFigure.classList.add('is-fading');
    lyricSwap = setTimeout(function () {
      swap();
      lyricFigure.classList.remove('is-fading');
    }, wait);
  }

  function shouldRotate() {
    return SONGS.length > 1 && !lyricPaused && !lyricHovered && lyricVisible && !document.hidden;
  }

  function scheduleLyric() {
    clearTimeout(lyricTimer);
    lyricTimer = null;
    if (!shouldRotate()) return;
    lyricTimer = setTimeout(function () {
      showSong(randomSong(), false);
      scheduleLyric();
    }, LYRIC_INTERVAL);
  }

  function updatePauseButton() {
    var button = $('#lyric-pause');
    if (button) button.textContent = t(lyricPaused ? 'idle.play' : 'idle.pause');
  }

  function initLyrics() {
    if (!lyricFigure || !SONGS.length) return;
    paintSong(Math.floor(Math.random() * SONGS.length));

    var controls = $('#lyric-controls');
    if (controls && SONGS.length > 1) controls.hidden = false;

    $('#lyric-next').addEventListener('click', function () {
      showSong(randomSong(), true);
      scheduleLyric();
    });

    $('#lyric-pause').addEventListener('click', function () {
      lyricPaused = !lyricPaused;
      updatePauseButton();
      scheduleLyric();
    });

    // 只有真鼠标悬停才暂停；触屏点一下会模拟 mouseenter 却没有 mouseleave，会让轮播一直停着
    lyricFigure.addEventListener('pointerenter', function (event) {
      if (event.pointerType !== 'mouse') return;
      lyricHovered = true;
      scheduleLyric();
    });
    lyricFigure.addEventListener('pointerleave', function (event) {
      if (event.pointerType !== 'mouse') return;
      lyricHovered = false;
      scheduleLyric();
    });

    document.addEventListener('visibilitychange', scheduleLyric);

    // 不在屏幕里就不转，省电也省得错过
    if (typeof IntersectionObserver === 'function') {
      lyricVisible = false;
      new IntersectionObserver(function (entries) {
        lyricVisible = entries[entries.length - 1].isIntersecting;
        scheduleLyric();
      }).observe(lyricFigure);
    }

    scheduleLyric();
  }

  /* ---------- 启动 ---------- */

  function init() {
    var langButton = $('#lang-toggle');
    if (langButton) {
      langButton.hidden = false;
      langButton.addEventListener('click', function () {
        lang = lang === 'zh' ? 'en' : 'zh';
        writeStore('lang', lang);
        applyLanguage();
      });
    }

    var themeButton = $('#theme-toggle');
    if (themeButton) {
      themeButton.hidden = false;
      themeButton.addEventListener('click', function () {
        setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
      });
    }

    if (darkQuery) {
      var onSystemChange = function () { updateThemeUI(); };
      if (darkQuery.addEventListener) darkQuery.addEventListener('change', onSystemChange);
      else if (darkQuery.addListener) darkQuery.addListener(onSystemChange);
    }

    // 页面在后台放久了，“x 小时前更新”会过时；切回来时刷新一下
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) refreshMeta();
    });

    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());

    initLyrics();
    applyLanguage();
    startClock();
    loadLiveStats();
  }

  init();
})();
