const $ = selector => document.querySelector(selector);
const years = ['All', ...archiveYears.sort((a, b) => b - a)];
const styles = ['제복', '수트', '캐주얼', '스트릿', '스포티', "모던",  '데님', '레더', '트위드', '한복', '교복', '마린', '테크웨어', '락시크', '펑크', '웨스턴', '아방가르드'];
const colorNames = {
  '#19191B': '블랙', '#414246': '차콜', '#777578': '그레이', '#F7F7F5': '화이트',
  '#F0E5C9': '아이보리', '#CFBDA3': '베이지', '#AA8B73': '카멜', '#51342D': '브라운',
  '#656951': '카키', '#267447': '그린', '#243E70': '네이비', '#2456B8': '블루', '#7291B2': '데님블루', '#B51D32': '레드', '#FF601C' : '오렌지',
  '#722331': '버건디', '#E9B6D5': '핑크', '#812D80': '퍼플', '#BCC0C6': '실버', '#D6B461': '골드',
  MULTI: '멀티컬러'
};
const stylePanel = $('#style-panel');
const styleToggle = $('#style-toggle');
const sortToggle = $('#sort-toggle');
const sortOptions = $('#sort-options');
let sortOrder = 'desc';
let currentYear = 'All';
const appliedStyles = new Set();
const appliedColors = new Set();
const pageSize = 8;
const gallery = $('#gallery');
const loadMore = $('#load-more');
let position = 0;
let lastCard;
let widgets;
let instagramScript;

function songText(item) {
  return (item.songs ?? []).map(song => song.trim()).filter(Boolean).join(', ');
}

function lookLabel(item) {
  return [item.title, songText(item)].filter(Boolean).join(' - ');
}

function photo(item) {
  const box = document.createElement('div');
  box.className = 'photo';
  box.textContent = 'PHOTO';
  if (item.photo) {
    const img = new Image();
    img.alt = lookLabel(item) + ' 단체 코디';
    img.onerror = () => box.textContent = '사진 경로를 확인해 주세요';
    img.src = item.photo;
    box.replaceChildren(img);
  }
  return box;
}

function stylesFor(item) {
  return item.styles ?? item.tags ?? [];
}

function colorKey(value) {
  const key = typeof value === 'string' ? value.trim().toUpperCase() : '';
  return key === colorNames.MULTI ? 'MULTI' : key;
}

function swatchBackground(key) {
  if (key === 'MULTI') {
    return 'linear-gradient(135deg, #ef4444 10%, #ff922b 25%, #ffda44 39%, #44c878 53%, #36bcea 65%, #4961df 78%, #a855e5 91%)';
  }
  return /^#(?:[0-9A-F]{3}|[0-9A-F]{6})$/.test(key) ? key : '';
}

function matchingLooks() {
  return looks.filter(item =>
    (currentYear === 'All' || item.date.startsWith(currentYear + '-')) &&
    (!appliedStyles.size || stylesFor(item).some(tag => appliedStyles.has(tag.trim()))) &&
    (!appliedColors.size || item.colors?.some(color => appliedColors.has(colorKey(color))))
  );
}

function toggleSort(open) {
  sortOptions.hidden = !open;
  sortToggle.setAttribute('aria-expanded', open);
}

sortToggle.onclick = () => toggleSort(sortOptions.hidden);
for (const option of sortOptions.children) {
  option.onclick = () => {
    toggleSort(false);
    sortToggle.focus({preventScroll:true});
    if (sortOrder === option.value) return;
    sortOrder = option.value;
    sortToggle.textContent = option.textContent;
    for (const button of sortOptions.children) {
      button.setAttribute('aria-pressed', button === option);
    }
    filter();
  };
}

function closeSortOutside(event) {
  if (!sortOptions.hidden && !event.target.closest('.date-sort')) toggleSort(false);
}
document.addEventListener('click', closeSortOutside);
document.addEventListener('focusin', closeSortOutside);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !sortOptions.hidden) {
    toggleSort(false);
    sortToggle.focus({preventScroll:true});
  }
});

function togglePanel(open) {
  stylePanel.hidden = !open;
  styleToggle.setAttribute('aria-expanded', open);
  if (!open) styleToggle.focus({preventScroll:true});
}

function addFilterOption(container, selected, value, label) {
  const option = document.createElement('button');
  option.textContent = label;
  option.value = value;
  option.onclick = () => {
    if (selected.has(value)) selected.delete(value);
    else selected.add(value);
    filter();
  };
  container.append(option);
  return option;
}

for (const style of styles) {
  addFilterOption($('#style-options'), appliedStyles, style, style);
}
for (const [key, name] of Object.entries(colorNames)) {
  const button = addFilterOption($('#color-options'), appliedColors, key, name);
  button.style.setProperty('--swatch', swatchBackground(key));
}

styleToggle.onclick = () => togglePanel(stylePanel.hidden);
stylePanel.onkeydown = event => {
  if (event.key === 'Escape') togglePanel(false);
};
$('#style-reset').onclick = () => {
  appliedStyles.clear();
  appliedColors.clear();
  filter();
};

function filterChips(container, selected) {
  for (const button of container.children) {
    button.setAttribute('aria-pressed', selected.has(button.value));
  }
  return Array.from(selected, value => {
    const label = colorNames[value] || value;
    const chip = document.createElement('button');
    chip.textContent = label + ' ×';
    chip.setAttribute('aria-label', label + ' 필터 삭제');
    chip.onclick = () => {
      selected.delete(value);
      filter();
      styleToggle.focus({preventScroll:true});
    };
    return chip;
  });
}

function filter(year = currentYear) {
  currentYear = year;
  for (const tab of $('nav').children) {
    tab.setAttribute('aria-pressed', tab.textContent === String(year));
  }
  const count = appliedStyles.size + appliedColors.size;
  $('#style-toggle span').textContent = count ? 'Filter (' + count + ')' : 'Filter';
  $('#active-styles').replaceChildren(
    ...filterChips($('#style-options'), appliedStyles),
    ...filterChips($('#color-options'), appliedColors)
  );
  const list = matchingLooks().sort((a,b) =>
    sortOrder === 'asc' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)
  );
  $('#count').textContent = String(list.length).padStart(2,'0');
  gallery.replaceChildren(...list.slice(0, pageSize).map(createCard));
  loadMore.hidden = list.length <= pageSize;
  loadMore.onclick = () => {
    const start = gallery.childElementCount;
    const cards = list.slice(start, start + pageSize).map(createCard);
    gallery.append(...cards);
    loadMore.hidden = gallery.childElementCount >= list.length;
    cards[0]?.focus({preventScroll:true});
  };
  if (!list.length) {
    const message = document.createElement('p');
    message.textContent = count ? '선택한 조건에 맞는 코디가 없습니다.' : '등록된 코디가 없습니다.';
    gallery.append(message);
  }
}

function createCard(item) {
  const card = document.createElement('button');
  const title = document.createElement('strong');
  const songs = document.createElement('span');
  const date = document.createElement('small');
  title.textContent = item.title;
  songs.className = 'songs';
  songs.textContent = songText(item);
  date.textContent = item.date.replaceAll('-', '.');
  card.append(photo(item), title, songs, date);
  card.onclick = () => {
    position = scrollY;
    lastCard = card;
    location.hash = encodeURIComponent(item.id);
  };
  return card;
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
  link.className = 'post-source';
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

async function embedInstagram(box, permalink, onFailure) {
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
    onFailure();
  }
}

function embedPosts(value) {
  const box = $('#post');
  const urls = mediaUrls(value);
  const controls = $('#post-controls');
  const [prev, count, next] = controls.children;
  prev.onclick = next.onclick = null;
  $('#official-post').hidden = urls.length === 0;
  controls.hidden = urls.length < 2;
  box.replaceChildren();
  if (!urls.length) return;
  if (urls.length === 1) return embedPost(box, urls[0]);

  const track = document.createElement('div');
  track.className = 'post-track';
  const slides = urls.map(() => document.createElement('div'));
  track.append(...slides);
  box.append(track);
  let current;

  function select(index) {
    if (index === current || !slides[index]) return;
    current = index;
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    count.textContent = (index + 1) + ' / ' + slides.length;
    slides.forEach((slide, i) => {
      slide.inert = i !== index;
      if (Math.abs(i - index) > 1 || slide.childElementCount) return;
      embedPost(slide, urls[i]);
    });
  }
  prev.onclick = () => track.scrollBy(-track.clientWidth, 0);
  next.onclick = () => track.scrollBy(track.clientWidth, 0);
  track.onscroll = () => {
    if (track.clientWidth) select(Math.round(track.scrollLeft / track.clientWidth));
  };
  select(0);
}

async function embedPost(box, url) {
  const instagram = url.match(/^https?:\/\/(?:(?:www|m)\.)?instagram\.com\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)\/?(?:[?#].*)?$/i);
  const id = url.match(/^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:[\w]+|i\/web)\/status\/(\d+)/i)?.[1];
  if (!instagram && !id) {
    box.textContent = 'X 또는 Instagram 게시물 주소를 확인해 주세요.';
    return;
  }
  const mount = document.createElement('div');
  box.replaceChildren(mount);
  function showSource() {
    clearTimeout(timer);
    if (!mount.isConnected) return;
    box.replaceChildren();
    source(box, url, instagram ? 'Instagram에서 원문 보기' : 'X에서 원문 보기');
  }
  const timer = setTimeout(() => {
    if (!instagram || !mount.querySelector('iframe')) showSource();
  }, 12000);
  if (instagram) {
    return embedInstagram(mount, 'https://www.instagram.com/' + instagram[1] + '/' + instagram[2] + '/', showSource);
  }
  try {
    const api = await loadWidgets();
    if (!mount.isConnected) return;
    const tweet = await api.widgets.createTweet(id, mount, {
      conversation: 'none', theme: 'light', dnt: true
    });
    if (!tweet || /^not found$/i.test(mount.textContent.trim())) showSource();
  } catch {
    showSource();
  } finally {
    clearTimeout(timer);
  }
}

function mediaUrls(value) {
  return (Array.isArray(value) ? value : [value])
    .map(url => typeof url === 'string' ? url.trim() : '')
    .filter(Boolean);
}

function embedVideos(item) {
  const urls = [...new Set([...mediaUrls(item.youtube), ...mediaUrls(item.videos)])];
  $('#on-stage').hidden = urls.length === 0;
  $('#performance').replaceChildren(...urls.map((url, index) => {
    const box = document.createElement('div');
    embedVideo(box, url, index);
    return box;
  }));
}

function videoStartSeconds(url) {
  const time = url.searchParams.get('t') || url.searchParams.get('start') ||
    new URLSearchParams(url.hash.slice(1)).get('t');
  if (!time) return 0;
  const parts = time.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i);
  if (!parts) return 0;
  const seconds = (parts[1] || 0) * 3600 + (parts[2] || 0) * 60 + Number(parts[3] || 0);
  return Number.isSafeInteger(seconds) ? seconds : 0;
}

function youtubeVideo(parsed) {
  const host = parsed.hostname.replace(/^(www|m|music)\./, '');
  if (!['youtube.com','youtu.be','youtube-nocookie.com'].includes(host)) return;
  const id = host === 'youtu.be' ? parsed.pathname.slice(1) :
    parsed.searchParams.get('v') || parsed.pathname.match(/^\/(?:live|shorts|embed)\/([^/]+)/)?.[1];
  if (!/^[\w-]{11}$/.test(id || '')) return;
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const hostName = local ? 'www.youtube.com' : 'www.youtube-nocookie.com';
  const embed = new URL('https://' + hostName + '/embed/' + id);
  const start = videoStartSeconds(parsed);
  if (start) embed.searchParams.set('start', start);
  if (local) embed.searchParams.set('origin', location.origin);
  const original = new URL('https://www.youtube.com/watch?v=' + id);
  if (start) original.searchParams.set('t', start + 's');
  return { platform: 'YouTube', embed, original };
}

function naverVideo(parsed) {
  const platform = '네이버 클립';
  const { hostname, pathname, searchParams } = parsed;
  if (hostname === 'tv.naver.com' || hostname === 'm.tv.naver.com') {
    const id = pathname.match(/^\/(?:v|embed)\/(\d+)\/?$/)?.[1];
    if (!id) return;
    return {
      platform,
      embed: new URL('https://tv.naver.com/embed/' + id),
      original: new URL('https://tv.naver.com/v/' + id)
    };
  }
  // 단축 주소는 영상 ID를 알 수 없어 원본 링크만 표시합니다.
  if (hostname === 'naver.me' || hostname === 'me2.do') {
    return { platform, original: parsed };
  }
  if (!['m.naver.com', 'clip.naver.com', 'www.naver.com'].includes(hostname) ||
      !/^\/shorts(?:\/oembed)?\/?$/.test(pathname)) return;
  const id = searchParams.get('seedMediaId') || searchParams.get('mediaId');
  if (!/^[\w-]+$/.test(id || '')) return;
  const service = searchParams.get('serviceType') || 'CLIP';
  const type = searchParams.get('mediaType');
  const embed = new URL('https://m.naver.com/shorts/oembed/');
  embed.searchParams.set('seedMediaId', id);
  embed.searchParams.set('serviceType', service);
  if (type) embed.searchParams.set('mediaType', type);
  const original = new URL('https://m.naver.com/shorts/' + embed.search);
  return { platform, embed, original, portrait: type === 'SHORT_FORM' };
}

function embedVideo(box, url, index) {
  box.textContent = '유튜브 또는 네이버 클립 영상 주소를 확인해 주세요.';
  let parsed;
  try { parsed = new URL(url.replaceAll('&amp;', '&')); } catch { return; }
  if (!['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password || parsed.port) return;
  const video = youtubeVideo(parsed) || naverVideo(parsed);
  if (!video) return;
  box.replaceChildren();
  // 외부 플레이어의 재생 제한을 직접 감지할 수 없어 원본 링크를 항상 제공합니다.
  source(box, video.original.href, video.platform + '에서 원본 영상 보기');
  if (!video.embed) return;
  const frame = document.createElement('iframe');
  frame.title = video.platform + ' 무대 영상 ' + (index + 1);
  if (video.portrait) frame.className = 'portrait';
  frame.allowFullscreen = true;
  frame.allow = 'encrypted-media; picture-in-picture; web-share';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = video.embed.href;
  box.prepend(frame);
}

function renderTags(tags) {
  const labels = Array.isArray(tags) ? tags : [];
  const items = labels
    .filter(label => typeof label === 'string' && label.trim())
    .map(label => {
      const tag = document.createElement('li');
      tag.textContent = label.trim();
      return tag;
    });
  $('#style-tags').replaceChildren(...items);
}

function renderColors(colors) {
  const chips = [];
  for (const value of Array.isArray(colors) ? colors : []) {
    const key = colorKey(value);
    const background = swatchBackground(key);
    if (!background) continue;
    const chip = document.createElement('li');
    chip.style.background = background;
    chip.title = colorNames[key] || key;
    chip.setAttribute('aria-label', chip.title);
    chips.push(chip);
  }
  $('#color-chips').replaceChildren(...chips);
}

function renderSameLooks(item) {
  const group = item.sameLook?.trim();
  const matches = group ? looks
    .filter(row => row.id !== item.id && row.sameLook?.trim() === group)
    .sort((a, b) => b.date.localeCompare(a.date)) : [];
  const list = $('#same-cards');
  $('#same-look').hidden = !matches.length;
  $('#same-count').textContent = matches.length;
  list.replaceChildren(...matches.map(row => {
    const card = document.createElement('a');
    card.href = '#' + encodeURIComponent(row.id);
    const title = document.createElement('span');
    title.textContent = lookLabel(row);
    const date = document.createElement('small');
    date.textContent = row.date.slice(5).replace('-', '.');
    card.append(photo(row), title, date);
    return card;
  }));
  list.scrollLeft = 0;
}

function route() {
  const item = looks.find(row => encodeURIComponent(row.id) === location.hash.slice(1));
  $('#home').hidden = Boolean(item);
  $('article').hidden = !item;
  if (!item) {
    embedPosts([]);
    $('#performance').replaceChildren();
    lastCard?.focus({preventScroll:true});
    scrollTo(0, position);
    return;
  }
  $('#cover').replaceChildren(photo(item));
  $('#type').textContent = item.type ?? '';
  $('h3').textContent = item.title;
  $('#songs').textContent = songText(item);
  $('#date').textContent = item.date.replaceAll('-', '.');
  renderTags(stylesFor(item));
  renderColors(item.colors);
  renderSameLooks(item);
  embedPosts(item.post ?? item.x);
  embedVideos(item);
  scrollTo(0,0);
}
history.scrollRestoration = 'manual';
$('#back').onclick = () => {
  if (lastCard || history.state?.fromLook) history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    route();
  }
};
$('#same-cards').onclick = event => {
  const link = event.target.closest('a');
  if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  history.pushState({fromLook:true}, '', link.hash);
  route();
};
window.onhashchange = route;
filter('All');
route();
