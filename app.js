/* Livvy's Library — renders the blog from content/site.json.
   Edit the posts with Livvy's Library Console, not by hand. */
(function () {
  'use strict';

  // Colours a post or book can use: [background, text colour].
  var COLORS = {
    bubblegum: ['var(--bubblegum-400)', 'var(--ink-900)'],
    coral: ['var(--coral-500)', '#fff'],
    lagoon: ['var(--lagoon-500)', '#fff'],
    sunflower: ['var(--sunflower-500)', 'var(--ink-900)'],
    apricot: ['var(--apricot-300)', 'var(--ink-900)'],
    sky: ['var(--sky-400)', 'var(--ink-900)'],
    salmon: ['var(--salmon-400)', 'var(--ink-900)'],
    violet: ['var(--violet-200)', 'var(--ink-900)'],
    raspberry: ['var(--raspberry-500)', '#fff']
  };
  var SPINE_BG = { sunflower: 'var(--sunflower-200)', pink: 'var(--bubblegum-400)' };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var TILTS = [-1, 0.8, -0.6, 1, -0.8, 0.6];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function stars(r) {
    r = Number(r) || 0;
    if (r <= 0) return '';
    var full = Math.floor(r);
    return '★★★★★'.slice(0, full) + (r - full >= 0.5 ? '½' : '');
  }
  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
    if (!m) return '';
    return Number(m[3]) + ' ' + MONTHS[Number(m[2]) - 1] + ' ' + m[1];
  }
  function wordCount(html) {
    var t = String(html || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
    return t.split(/\s+/).filter(Boolean).length;
  }
  function readTime(post) {
    if (post.readTime) return post.readTime;
    return Math.max(1, Math.ceil(wordCount(post.body) / 230)) + ' min read';
  }
  function colorOf(name) { return COLORS[name] || COLORS.bubblegum; }
  function kicker(post) {
    return [post.label, stars(post.rating)].filter(Boolean).join(' · ');
  }
  function published(data) {
    return (data.posts || []).filter(function (p) { return p.status !== 'draft'; });
  }
  function byNewest(a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }

  // A drawn book spine (used when there is no spine or cover photo).
  function spineHTML(o) {
    var vert = o.orientation === 'vertical';
    var length = o.length || 320, thickness = o.thickness || 64;
    var author = o.author || '', title = o.title || '';
    var aFs = Math.min(22, thickness * 0.34);
    var avail = length - 32 - (author ? author.length * aFs * 0.42 + 12 : 0);
    var tFs = Math.max(11, Math.min(26, thickness * (vert ? 0.34 : 0.38), avail / (Math.max(1, title.length) * 0.72)));
    var bg = SPINE_BG[o.color] || colorOf(o.color)[0];
    var w = vert ? thickness : length, h = vert ? length : thickness;
    var tag = o.href ? 'a' : 'div';
    return '<' + tag + (o.href ? ' href="' + esc(o.href) + '"' : '') + ' class="book-spine ' + (vert ? 'vertical' : 'horizontal') + (o.href ? ' link' : '') + '"' +
      ' title="' + esc(title + (author ? ' — ' + author : '')) + '"' +
      ' style="width:' + w + 'px;height:' + h + 'px;background-color:' + bg + (o.style ? ';' + o.style : '') + '">' +
      '<span class="t" style="font-size:' + tFs.toFixed(1) + 'px">' + esc(title) + '</span>' +
      (author ? '<span class="a" style="font-size:' + aFs.toFixed(1) + 'px">' + esc(author) + '</span>' : '') +
      '</' + tag + '>';
  }

  function cardHTML(post, i) {
    var c = colorOf(post.color);
    var tag = kicker(post);
    return '<a class="card" href="#/post/' + encodeURIComponent(post.id) + '" style="transform:rotate(' + TILTS[i % TILTS.length] + 'deg)">' +
      (post.cardImage && post.cover ? '<img class="card-img" src="' + esc(post.cover) + '" alt="">' : '') +
      (tag ? '<span class="tag" style="background:' + c[0] + ';color:' + c[1] + '">' + esc(tag) + '</span>' : '') +
      '<h3>' + esc(post.title) + '</h3>' +
      (post.summary ? '<p>' + esc(post.summary) + '</p>' : '') +
      '<div class="meta">' + esc([formatDate(post.date), readTime(post)].filter(Boolean).join(' · ')) + '</div>' +
      '</a>';
  }

  function shelfHTML(data) {
    var live = {};
    published(data).forEach(function (p) { live[p.id] = true; });
    var books = (data.shelf || []).map(function (b) {
      var href = b.post && live[b.post] ? '#/post/' + encodeURIComponent(b.post) : '';
      var label = b.title + (b.author ? ' — ' + b.author : '');
      if (b.image) {
        var img = '<img class="spine-img' + (href ? ' link' : '') + '" src="' + esc(b.image) + '" alt="' + esc(label) + '" title="' + esc(b.title) + '" style="height:' + (b.height || 340) + 'px;width:' + (b.width || 50) + 'px">';
        return href ? '<a href="' + href + '" style="display:block;flex:none">' + img + '</a>' : img;
      }
      return spineHTML({ title: b.title, author: b.author, color: b.color, orientation: 'vertical', length: b.height || 320, thickness: b.width || 58, href: href });
    }).join('');
    return '<section class="shelf"><div class="shelf-books">' + books + '</div><div class="shelf-board"></div></section>';
  }

  function sectionHTML(data, section) {
    var posts = published(data).filter(function (p) { return (p.sections || []).indexOf(section.id) >= 0; }).sort(byNewest);
    var intro = esc(section.intro || '').replace(/\n\s*\n/g, '<br><br>').replace(/\n/g, '<br>');
    return '<section class="hero"><div class="hero-inner"><div><h1>' + esc(section.title) + '</h1>' + (intro ? '<p>' + intro + '</p>' : '') + '</div></div></section>' +
      (section.id === 'favourites' ? shelfHTML(data) : '') +
      '<main class="cards">' + (posts.length ? posts.map(cardHTML).join('') : '<div class="empty">nothing on this shelf yet — check back soon ♡</div>') + '</main>';
  }

  function postHTML(post) {
    var art = post.cover
      ? '<img class="cover" src="' + esc(post.cover) + '" alt="' + esc((post.book || post.title) + (post.author ? ' by ' + post.author : '') + ' — book cover') + '">'
      : spineHTML({ title: post.book || post.title, author: post.author, color: post.color, length: 360, thickness: 78 });
    var gr = post.goodreads || 'https://www.goodreads.com/olivia_theron';
    return '<section class="post-hero"><div class="post-hero-inner">' + art +
      '<div class="post-hero-text">' + (kicker(post) ? '<div class="kicker">' + esc(kicker(post)) + '</div>' : '') +
      '<h1>' + esc(post.title) + '</h1>' +
      '<div class="meta">' + esc([post.author, formatDate(post.date), readTime(post)].filter(Boolean).join(' · ')) + '</div></div></div></section>' +
      '<main class="post-main"><div class="post-body">' + (post.body || '') + '</div></main>' +
      '<div class="post-actions">' +
      '<a class="btn paper" href="#/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7M19 12H5"/></svg> Back to the shelf</a>' +
      '<a class="btn violet" href="' + esc(gr) + '" target="_blank" rel="noreferrer">See it on Goodreads <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg></a>' +
      '</div>';
  }

  // Shared with the console.
  window.LivvysLibrary = { COLORS: COLORS, stars: stars, formatDate: formatDate, readTime: readTime, wordCount: wordCount, spineHTML: spineHTML, cardHTML: cardHTML, postHTML: postHTML, sectionHTML: sectionHTML, shelfHTML: shelfHTML };

  if (!document.querySelector('.app')) return;

  var data = null;
  var homeView = document.querySelector('[data-view="home"]');
  var innerView = document.querySelector('[data-view="inner"]');
  var page = document.getElementById('page');
  var about = document.getElementById('about');

  function route() {
    var path = (location.hash || '#/').replace(/^#\/?/, '');
    var parts = path.split('/');
    var name = parts[0] || 'home';
    var isHome = name === 'home' || name === '';
    homeView.hidden = !isHome;
    innerView.hidden = isHome;
    about.hidden = name !== 'about';
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === name); });
    var title = "Livvy's Library";
    if (!isHome && name !== 'about') {
      if (!data) { page.innerHTML = '<div class="loading">fetching the books…</div>'; }
      else if (name === 'post') {
        var id = decodeURIComponent(parts[1] || '');
        var post = (data.posts || []).filter(function (p) { return p.id === id && (p.status !== 'draft' || data.__preview); })[0];
        if (post) { page.innerHTML = postHTML(post); title = post.title + " · Livvy's Library"; }
        else page.innerHTML = '<div class="loading">that book has wandered off the shelf</div>';
      } else {
        var section = (data.sections || []).filter(function (s) { return s.id === name; })[0];
        if (section) { page.innerHTML = sectionHTML(data, section); title = section.title + " · Livvy's Library"; }
        else page.innerHTML = '<div class="loading">that page has wandered off the shelf</div>';
      }
    } else {
      page.innerHTML = '';
      if (name === 'about') title = "About · Livvy's Library";
    }
    document.title = title;
  }

  function applyCollage() {
    var live = {};
    published(data).forEach(function (p) { live[p.id] = true; });
    document.querySelectorAll('.hotspot[data-post]').forEach(function (a) { a.hidden = !live[a.getAttribute('data-post')]; });
  }

  var lastHash = location.hash;
  window.addEventListener('hashchange', function () {
    route();
    if (location.hash !== lastHash) window.scrollTo(0, 0);
    lastHash = location.hash;
  });

  // ?preview shows unpublished changes from the console (same browser only).
  var preview = /[?&]preview\b/.test(location.search);
  var load = preview && localStorage.getItem('llc-preview')
    ? Promise.resolve(JSON.parse(localStorage.getItem('llc-preview')))
    : fetch('./content/site.json', { cache: 'no-cache' }).then(function (r) { return r.json(); });
  route();
  load.then(function (d) {
    data = d;
    if (preview && localStorage.getItem('llc-preview')) {
      data.__preview = true;
      var bar = document.createElement('div');
      bar.textContent = 'Preview — these changes are not published yet';
      bar.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%) rotate(-1deg);z-index:99;padding:10px 18px;background:var(--sunflower-500);border:3px solid var(--ink-900);border-radius:999px;box-shadow:var(--shadow-hard);font:700 15px var(--font-ui)';
      document.body.appendChild(bar);
    }
    applyCollage();
    route();
  }).catch(function () {
    page.innerHTML = '<div class="loading">the shelf is stuck — try refreshing</div>';
  });
})();
