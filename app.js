const $ = selector => document.querySelector(selector);
const years = ['All', ...Array.from({length: 9}, (_, i) => 2026 - i)];
let position = 0;
let lastCard;
let widgets;
let instagramScript;

function photo(item) {
  const box = document.createElement('div');
  box.className = 'photo';
  box.textContent = 'GROUP PHOTO';
  if (item.photo) {
    const img = new Image();
    img.alt = item.title + ' 단체 코디';
    img.onerror = () => box.textContent = '사진 경로를 확인해 주세요';
    img.src = item.photo;
    box.replaceChildren(img);
  }
  return box;
}

function filter(year) {
  for (const tab of $('nav').children) {
    tab.setAttribute('aria-pressed', tab.textContent === String(year));
  }
  const list = looks.filter(item => year === 'All' || item.date.startsWith(year + '-'))
    .sort((a,b) => b.date.localeCompare(a.date));
  $('#count').textContent = String(list.length).padStart(2,'0');
  $('main').replaceChildren(...list.map(item => {
    const card = document.createElement('button');
    const title = document.createElement('strong');
    const date = document.createElement('small');
    title.textContent = item.title;
    date.textContent = item.date.replaceAll('-', '.');
    card.append(photo(item), title, date);
    card.onclick = () => {
      position = scrollY;
      lastCard = card;
      location.hash = encodeURIComponent(item.id);
    };
    return card;
  }));
  if (!list.length) $('main').textContent = '등록된 코디가 없습니다.';
}

for (const year of years) {
  const tab = document.createElement('button');
  tab.textContent = year;
  tab.onclick = () => {
    const top = Math.min(scrollY, $('header').offsetHeight);
    filter(year);
    tab.scrollIntoView({inline:'center', block:'nearest'});
    scrollTo(0, top);
  };
  $('nav').append(tab);
}

function source(box, url, label) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = label + ' ↗';
  box.append(link);
}

function loadWidgets() {
  if (!widgets) widgets = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.onload = () => window.twttr?.ready ? window.twttr.ready(resolve) : reject();
    script.onerror = reject;
    document.head.append(script);
  });
  return widgets;
}

async function embedInstagram(box, permalink, url) {
  const quote = document.createElement('blockquote');
  quote.className = 'instagram-media';
  quote.dataset.instgrmPermalink = permalink;
  quote.dataset.instgrmVersion = '14';
  box.replaceChildren(quote);
  try {
    if (!instagramScript) instagramScript = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://www.instagram.com/embed.js';
      script.onload = resolve;
      script.onerror = () => {
        instagramScript = undefined;
        script.remove();
        reject();
      };
      document.head.append(script);
    });
    await instagramScript;
    if (quote.isConnected) window.instgrm.Embeds.process();
  } catch {
    quote.remove();
  }
}

async function embedPost(url) {
  const box = $('#post');
  const instagram = url.match(/^https?:\/\/(?:(?:www|m)\.)?instagram\.com\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)\/?(?:[?#].*)?$/i);
  if (instagram) {
    return embedInstagram(box, 'https://www.instagram.com/' + instagram[1] + '/' + instagram[2] + '/', url);
  }
  const id = url.match(/^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:[\w]+|i\/web)\/status\/(\d+)/i)?.[1];
  box.textContent = url ? 'X 또는 Instagram 게시물 주소를 확인해 주세요.' : '공식 게시물 등록 예정';
  if (!id) return;
  const mount = document.createElement('div');
  box.replaceChildren(mount);
  try {
    const api = await loadWidgets();
    if (mount.isConnected) await api.widgets.createTweet(id, mount, {
      conversation: 'none', theme: 'light', dnt: true
    });
  } catch {
    mount.textContent = '원문 링크로 확인해 주세요.';
  }
}

function embedVideos(value) {
  const urls = (Array.isArray(value) ? value : [value])
    .map(url => typeof url === 'string' ? url.trim() : '')
    .filter(Boolean);
  $('#on-stage').hidden = urls.length === 0;
  $('#performance').replaceChildren(...urls.map((url, index) => {
    const box = document.createElement('div');
    embedVideo(box, url, index);
    return box;
  }));
}

function embedVideo(box, url, index) {
  box.textContent = '유튜브 주소를 확인해 주세요.';
  let parsed;
  try { parsed = new URL(url); } catch { return; }
  const host = parsed.hostname.replace(/^(www|m|music)\./, '');
  if (!['youtube.com','youtu.be','youtube-nocookie.com'].includes(host)) return;
  const id = host === 'youtu.be' ? parsed.pathname.slice(1) :
    parsed.searchParams.get('v') || parsed.pathname.match(/^\/(?:live|shorts|embed)\/([^/]+)/)?.[1];
  if (!/^[\w-]{11}$/.test(id || '')) return;
  const frame = document.createElement('iframe');
  frame.title = '무대 영상 ' + (index + 1);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const hostName = local ? 'www.youtube.com' : 'www.youtube-nocookie.com';
  const embed = new URL('https://' + hostName + '/embed/' + id);
  if (local) embed.searchParams.set('origin', location.origin);
  frame.allowFullscreen = true;
  frame.allow = 'encrypted-media; picture-in-picture';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = embed.href;
  box.replaceChildren(frame);
}

function route() {
  const item = looks.find(row => encodeURIComponent(row.id) === location.hash.slice(1));
  $('#home').hidden = Boolean(item);
  $('article').hidden = !item;
  if (!item) {
    $('#post').replaceChildren();
    $('#performance').replaceChildren();
    lastCard?.focus({preventScroll:true});
    scrollTo(0, position);
    return;
  }
  $('#cover').replaceChildren(photo(item));
  $('#type').textContent = item.date.slice(0,4) + ' / ' + item.type;
  $('h3').textContent = item.title;
  $('#date').textContent = [item.date.replaceAll('-', '.'), item.note].filter(Boolean).join(' · ');
  embedPost((item.post ?? item.x ?? '').trim());
  embedVideos(item.youtube);
  scrollTo(0,0);
}
history.scrollRestoration = 'manual';
$('#back').onclick = () => {
  if (lastCard) history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    route();
  }
};
window.onhashchange = route;
filter('All');
route();
