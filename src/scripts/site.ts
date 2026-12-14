document.documentElement.classList.add('js');

const menu = document.querySelector<HTMLButtonElement>('.menu-toggle');
const header = document.querySelector<HTMLElement>('.site-header');
const nav = document.querySelector<HTMLElement>('#primary-nav');
function closeMenu(restoreFocus = false) {
  menu?.setAttribute('aria-expanded', 'false');
  header?.classList.remove('menu-open');
  if (restoreFocus) menu?.focus();
}
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  header?.classList.toggle('menu-open', open);
});
nav?.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
document.addEventListener('click', (event) => {
  if (menu?.getAttribute('aria-expanded') === 'true' && !header?.contains(event.target as Node))
    closeMenu();
});
window.matchMedia('(min-width: 701px)').addEventListener('change', (event) => {
  if (event.matches) closeMenu();
});

document.querySelectorAll<HTMLElement>('[data-filter-scope]').forEach((scope) => {
  const buttons = [...scope.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const items = [...scope.querySelectorAll<HTMLElement>('[data-filter-item]')];
  const search = scope.querySelector<HTMLInputElement>('[data-search-input]');
  const count = scope.querySelector<HTMLElement>('[data-result-count]');
  const empty = scope.querySelector<HTMLElement>('[data-empty]');
  let category = 'all';
  const update = () => {
    const query = (search?.value || '').trim().toLocaleLowerCase();
    let visible = 0;
    for (const item of items) {
      const match =
        (category === 'all' || item.dataset.category === category) &&
        (item.dataset.search || '').includes(query);
      item.hidden = !match;
      if (match) visible++;
    }
    if (count) count.textContent = String(visible);
    if (empty) empty.hidden = visible !== 0;
    window.dispatchEvent(new Event('collection:updated'));
  };
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      category = button.dataset.filter || 'all';
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      update();
    }),
  );
  search?.addEventListener('input', update);
  scope.querySelector('[data-clear-filters]')?.addEventListener('click', () => {
    category = 'all';
    if (search) search.value = '';
    buttons.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.filter === 'all')),
    );
    update();
    search?.focus();
  });
});

const gallery = document.querySelector<HTMLDialogElement>('.gallery-dialog');
const galleryLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-gallery]')];
let activeImage = 0;
let galleryOpener: HTMLAnchorElement | undefined;
function showGalleryImage(index: number) {
  activeImage = (index + galleryLinks.length) % galleryLinks.length;
  const link = galleryLinks[activeImage];
  const img = gallery?.querySelector<HTMLImageElement>('[data-gallery-image]');
  const caption = gallery?.querySelector<HTMLElement>('[data-gallery-caption]');
  if (img && link) {
    img.src = link.href;
    img.alt = link.dataset.alt || '';
  }
  if (caption && link)
    caption.textContent = `${activeImage + 1} / ${galleryLinks.length} — ${link.dataset.caption}`;
}
galleryLinks.forEach((link, index) =>
  link.addEventListener('click', (event) => {
    if (!gallery?.showModal) return;
    event.preventDefault();
    galleryOpener = link;
    showGalleryImage(index);
    gallery.showModal();
    document.body.style.overflow = 'hidden';
  }),
);
gallery?.querySelector('[data-gallery-close]')?.addEventListener('click', () => gallery.close());
gallery
  ?.querySelector('[data-gallery-prev]')
  ?.addEventListener('click', () => showGalleryImage(activeImage - 1));
gallery
  ?.querySelector('[data-gallery-next]')
  ?.addEventListener('click', () => showGalleryImage(activeImage + 1));
gallery?.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    const controls = [...gallery.querySelectorAll<HTMLButtonElement>('button:not([disabled])')];
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showGalleryImage(activeImage - 1);
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    showGalleryImage(activeImage + 1);
  }
});
gallery?.addEventListener('click', (event) => {
  if (event.target === gallery) gallery.close();
});
gallery?.addEventListener('close', () => {
  document.body.style.overflow = '';
  galleryOpener?.focus({ preventScroll: true });
});

const form = document.querySelector<HTMLFormElement>('#inquiry-form');
if (form) {
  const prepare = form.querySelector<HTMLButtonElement>('[data-prepare-inquiry]');
  if (prepare) prepare.type = 'submit';
  form.noValidate = true;
  const preview = document.querySelector<HTMLElement>('#inquiry-preview');
  const previewHeading = document.querySelector<HTMLElement>('#preview-heading');
  const draftText = document.querySelector<HTMLElement>('[data-inquiry-text]');
  const requiredFields = [
    ...form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      '[required]',
    ),
  ];
  let currentDraft = '';
  let currentSubject = '';
  function validate(field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
    let message = '';
    const value = field.value.trim();
    if (!value)
      message =
        field.id === 'category'
          ? 'Please choose an inquiry type.'
          : `Please enter your ${field.id === 'name' ? 'name' : field.id === 'email' ? 'email address' : 'message'}.`;
    else if (
      field instanceof HTMLInputElement &&
      field.type === 'email' &&
      field.validity.typeMismatch
    )
      message = 'Enter a valid email address, such as name@example.com.';
    else if (field.id === 'name' && value.length < 2)
      message = 'Please use at least 2 characters for your name.';
    else if (field.id === 'message' && value.length < 20)
      message = 'Please tell us a little more — at least 20 characters.';
    else if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      if (field.maxLength > 0 && value.length > field.maxLength)
        message = `Please keep this under ${field.maxLength.toLocaleString()} characters.`;
    }
    field.setAttribute('aria-invalid', String(Boolean(message)));
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = message;
    return !message;
  }
  requiredFields.forEach((field) =>
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) validate(field);
    }),
  );
  form.addEventListener('input', () => {
    if (preview) preview.hidden = true;
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const results = requiredFields.map((field) => ({ field, valid: validate(field) }));
    const invalid = results.find((result) => !result.valid);
    if (invalid) {
      if (preview) preview.hidden = true;
      invalid.field.focus();
      return;
    }
    const values = new FormData(form);
    const value = (key: string) => String(values.get(key) || '').trim();
    currentSubject = `${value('category')}${value('title') ? ` — ${value('title')}` : ''}`;
    currentDraft = `To: Carl Perez\nSubject: ${currentSubject}\n\nName: ${value('name')}\nEmail: ${value('email')}\nInquiry: ${value('category')}${value('title') ? `\nProject: ${value('title')}` : ''}\n\n${value('message')}\n\n— Prepared as a local inquiry draft. Not sent.`;
    if (draftText) draftText.textContent = currentDraft;
    if (preview) preview.hidden = false;
    previewHeading?.focus({ preventScroll: true });
    preview?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
      block: 'start',
    });
  });
  document.querySelector('[data-download-inquiry]')?.addEventListener('click', () => {
    if (!currentDraft) return;
    const url = URL.createObjectURL(new Blob([currentDraft], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'carl-perez-inquiry.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    const status = document.querySelector('#preview-status');
    if (status) status.textContent = 'Your download has been prepared. Nothing has been sent.';
  });
  document.querySelector('[data-open-email]')?.addEventListener('click', () => {
    const email = form.dataset.contactEmail || '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || /[\r\n]/.test(email)) return;
    window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(currentSubject)}&body=${encodeURIComponent(currentDraft)}`;
  });
  document.querySelector('[data-edit-inquiry]')?.addEventListener('click', () => {
    if (preview) preview.hidden = true;
    form.querySelector<HTMLTextAreaElement>('#message')?.focus();
  });
  window.addEventListener('pagehide', () => {
    form.reset();
    currentDraft = '';
    currentSubject = '';
    if (draftText) draftText.textContent = '';
    if (preview) preview.hidden = true;
  });
}

async function setupMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('[data-hero]', {
      y: 24,
      autoAlpha: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: 'power2.out',
      clearProps: 'all',
    });
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
      gsap.from(element, {
        y: 24,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: { trigger: element, start: 'top 94%', once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>('.image-reveal').forEach((element) => {
      gsap.from(element, {
        clipPath: 'inset(0 0 5% 0)',
        duration: 1,
        ease: 'power2.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: element, start: 'top 95%', once: true },
      });
    });
  });
  media.add('(min-width: 1000px) and (prefers-reduced-motion: no-preference)', () => {
    document.querySelectorAll<HTMLElement>('[data-parallax-scene]').forEach((scene) => {
      const image = scene.querySelector('[data-parallax-image]');
      if (image)
        gsap.to(image, {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
    });
    if (document.querySelector('.page-hero-photo'))
      gsap.to('.page-hero-photo', {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: '.page-hero-image',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
  });
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('collection:updated', refresh);
  window.addEventListener('load', refresh, { once: true });
  window.addEventListener(
    'pagehide',
    () => {
      media.revert();
      window.removeEventListener('collection:updated', refresh);
    },
    { once: true },
  );
}
void setupMotion().catch(() => {
  /* All content remains visible if motion is unavailable. */
});
