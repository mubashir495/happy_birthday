(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const body = document.body;
  body.classList.add('wonderland', 'is-gated');

  const sections = all(':scope > section', body);
  const [hero, memories, game, wish, notes, catchGame, finalScene] = sections;
  const sceneData = [
    [hero, 'scene--hero', 'A little birthday magic'],
    [memories, 'scene--memories', 'A name written in the stars'],
    [game, 'scene--game', 'A little game'],
    [wish, 'scene--wish', 'Make a wish'],
    [notes, 'scene--notes', 'Little reminders'],
    [catchGame, 'scene--catch', 'The tiniest adventure'],
    [finalScene, 'scene--letter', 'Just for you']
  ];
  sceneData.forEach(([section, className, label], index) => {
    if (!section) return;
    section.classList.add(className);
    section.id = ['home', 'memories', 'balloons', 'wish', 'notes', 'cat-game', 'letter-section'][index];
    section.dataset.kicker = label;
  });

  const nav = document.createElement('nav');
  nav.className = 'site-nav';
  nav.setAttribute('aria-label', 'Birthday page sections');
  nav.innerHTML = '<a class="nav-brand" href="#home"><span class="nav-brand-mark" aria-hidden="true">✦</span> Ayesha’s wonderland</a><div class="nav-links"><a href="#memories">A little story</a><a href="#balloons">Play</a><a href="#notes">Little notes</a><a href="#letter-section">A letter</a></div>';
  body.insertBefore(nav, body.firstChild);

  if (hero) {
    const heading = $('h1', hero);
    heading.innerHTML = 'Happy Birthday<br><span class="hero-name">Ayesha Ihsan</span>';
    heading.setAttribute('aria-label', 'Happy Birthday Ayesha Ihsan');
    const kicker = document.createElement('p');
    kicker.className = 'hero-kicker';
    kicker.textContent = 'December 25 · a day as lovely as you';
    hero.insertBefore(kicker, heading);
    const copiedCat = $('.kit', $('#gate'))?.cloneNode(true);
    if (copiedCat) {
      $('.kit', hero)?.remove();
      copiedCat.setAttribute('aria-label', 'Tap the kitty for a little meow');
      heading.after(copiedCat);
    }
    const moon = $('#moon', hero);
    if (moon) {
      const hint = $('#say', hero);
      if (hint) hint.textContent = 'Tap the moon three times and see what happens.';
      const paragraph = document.createElement('p');
      paragraph.className = 'hero-under';
      paragraph.textContent = 'A tiny world of wishes, soft skies and little reminders—made just for you.';
      moon.after(paragraph);
      const explore = document.createElement('a');
      explore.className = 'explore-link';
      explore.href = '#memories';
      explore.innerHTML = '<span aria-hidden="true">↓</span> Wander a little';
      hero.append(explore);
    }
  }

  const labels = [
    ['memories', 'Your name, among the stars'],
    ['balloons', 'A sky full of wishes'],
    ['wish', 'Close your eyes, make a wish'],
    ['notes', 'For the days you need a reminder'],
    ['cat-game', 'Can you catch this little one?'],
    ['letter', 'One last little thing']
  ];
  labels.forEach(([id, title]) => {
    const section = document.getElementById(id);
    const heading = $('h2', section);
    if (heading) heading.textContent = title;
  });
  const photoAlts = ['Ayesha’s name, made into a little keepsake', 'A heartfelt name keepsake'];
  all('.scene--memories img').forEach((image, index) => { image.alt = photoAlts[index] || 'A birthday keepsake for Ayesha'; image.loading = index ? 'lazy' : 'eager'; image.decoding = 'async'; });
  all('.scene--notes .card').forEach((card, index) => {
    card.setAttribute('aria-label', `Open birthday note ${index + 1}`);
    const message = $('b', card);
    if (message) message.setAttribute('aria-live', 'polite');
  });

  const envelopeButton = $('#open');
  const letter = $('#letter');
  const finalSection = $('#letter')?.closest('section');
  if (envelopeButton && letter && finalSection) {
    const envelope = document.createElement('div');
    envelope.className = 'letter-envelope';
    envelope.setAttribute('aria-label', 'A birthday letter for Ayesha');
    finalSection.insertBefore(envelope, letter);
    envelope.append(envelopeButton, letter);
    envelopeButton.textContent = 'Open Your Letter';
    envelopeButton.setAttribute('aria-controls', 'letter');
    envelopeButton.onclick = event => {
      envelope.classList.add('is-open');
      envelopeButton.hidden = true;
      const note = 'Happy birthday, Ayesha.\n\nI hope today brings you a little extra of the warmth and care you give to everyone around you. You deserve to feel celebrated—not just today, but in all the ordinary moments, too.\n\nThank you for being exactly who you are: thoughtful, kind, and quietly wonderful. I’m grateful to know you, and I hope this next year brings you gentle days, good surprises, and plenty of reasons to smile.\n\nWhenever life feels a little heavy, remember you do not have to carry everything alone. I’m here to listen, cheer you on, and remind you how much you matter.\n\nWishing you all the happiness your heart can hold.\n\nWith love,';
      setTimeout(() => {
        letter.hidden = false;
        let position = 0;
        const ticker = setInterval(() => {
          letter.textContent = note.slice(0, ++position);
          if (position >= note.length) { clearInterval(ticker); if (typeof party === 'function') party(false); }
        }, 19);
        letter.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 480);
      if (typeof play === 'function') play('fairy');
      event.preventDefault();
    };
  }

  const gate = $('#gate');
  if (gate) {
    const waitingScore = all(':scope > div', gate).find(element => element.textContent.startsWith('Intezar mein ghubbare phoro:'));
    waitingScore?.remove();
    const originalCat = $('.kit', gate);
    const catImage = $('img', originalCat)?.src || '';
    const intro = document.createElement('div');
    intro.className = 'intro-shell';
    intro.innerHTML = '<p class="intro-kicker">A little wonderland, made with love</p><h2 class="intro-title">Ayesha, someone made something <em>special just for you…</em></h2><p class="intro-copy">A small pause from the everyday. A birthday wish, a few surprises, and a reminder that you are cherished.</p><button class="intro-open" type="button"><span>Open Your Surprise</span><span aria-hidden="true">✧</span></button><p class="intro-foot">A little birthday magic awaits</p>';
    const photoWrap = document.createElement('div');
    photoWrap.className = 'intro-cat-wrap';
    const cat = originalCat?.cloneNode(true);
    if (cat) {
      cat.setAttribute('aria-label', 'Tap to hear a gentle meow');
      const image = $('img', cat);
      if (image) { image.src = catImage; image.alt = 'Ayesha’s little cat'; image.loading = 'eager'; }
      photoWrap.append(cat);
    }
    intro.insertBefore(photoWrap, $('.intro-title', intro));
    gate.append(intro);
    $('.intro-open', intro).addEventListener('click', () => {
      if (typeof play === 'function') { play('chime'); setTimeout(() => play('fairy'), 180); }
      if (typeof float === 'function') ['✨', '💗', '🐾', '🌸', '✧', '💖'].forEach((symbol, index) => float(symbol, index * .12));
      gate.classList.add('is-opening');
      setTimeout(() => {
        body.classList.remove('is-gated');
        const oldOpen = $('#openBtn');
        if (oldOpen) oldOpen.click();
        else { gate.remove(); body.style.overflow = ''; }
        setTimeout(() => gate.remove(), 900);
      }, 480);
    });
  }

  // Add a very quiet, synthesized ambient pad only after the visitor opens the gift.
  let ambientStarted = false;
  let ambientContext = null;
  const startAmbient = () => {
    if (ambientStarted || typeof AudioContext === 'undefined') return;
    try {
      const context = ambientContext = new AudioContext();
      const gain = context.createGain();
      gain.gain.value = .012;
      gain.connect(context.destination);
      [196, 246.94, 293.66].forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const voice = context.createGain();
        oscillator.type = 'sine'; oscillator.frequency.value = frequency;
        voice.gain.value = index === 0 ? .24 : .12;
        oscillator.connect(voice).connect(gain); oscillator.start();
      });
      ambientStarted = true;
    } catch (_) { /* Audio is optional; interactions still work when unavailable. */ }
  };
  $('.intro-open', gate || document)?.addEventListener('click', startAmbient, { once: true });

  const originalFloat = window.float;
  if (typeof originalFloat === 'function') {
    window.float = (symbol, delay = 0) => {
      const particles = all('.magic');
      while (particles.length >= 8) particles.shift().remove();
      return originalFloat(symbol, delay);
    };
  }
  const originalParty = window.party;
  if (typeof originalParty === 'function') {
    window.party = (sing = true) => {
      if (typeof burst === 'function') burst(innerWidth / 2, innerHeight / 2, 42);
      ['💗', '✨', '🌸', '🐾', '💖', '✧'].forEach((symbol, index) => window.float?.(symbol, index * .16));
      if (sing && typeof play === 'function') play('birthday');
    };
  }
  const muteButton = $('#mute');
  if (muteButton) {
    const originalMute = muteButton.onclick;
    muteButton.onclick = event => {
      originalMute?.call(muteButton, event);
      if (ambientContext) {
        if (muteButton.textContent.includes('🔇')) ambientContext.suspend();
        else ambientContext.resume();
      }
    };
  }
})();
