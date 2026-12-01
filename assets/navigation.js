(() => {
 const root = document.querySelector('.user-website');
 const menu = document.querySelector('.nav2-menu');
 const opener = document.querySelector('.nav2-burger');
 const resize = () => { if (!root) return; root.classList.toggle('is-desktop', innerWidth >= 1180); root.classList.toggle('is-mobile', innerWidth < 1180); root.classList.remove('is-tablet'); };
 resize(); addEventListener('resize', resize);
 const toggle = (open) => { menu?.classList.toggle('menu-active',open); opener?.setAttribute('aria-expanded',String(open)); if(open) menu?.querySelector('a')?.focus(); else opener?.focus(); };
 document.querySelectorAll('.nav2-burger,.nav2-closer,.nav2-caret').forEach(button => {
 const activate = () => { if(button.matches('.nav2-caret')) { const parent=button.closest('.has-dropdown'); const open=parent.classList.toggle('dropdown-open');button.setAttribute('aria-expanded',String(open)); } else toggle(button.matches('.nav2-burger')); };
 button.addEventListener('click',activate);button.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate();}});
 });
 addEventListener('keydown',event=>{if(event.key==='Escape')toggle(false);});
})();


/* Homepage 2027 enquiry popup */
(() => {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  if (path !== '/') return;

  const popup = document.createElement('div');
  popup.className = 'ks-intake-popup';
  popup.setAttribute('aria-hidden','true');
  popup.innerHTML = `
    <section class="ks-intake-card" role="dialog" aria-modal="true" aria-labelledby="ks-intake-title">
      <button class="ks-intake-close" type="button" aria-label="Close">×</button>
      <p class="ks-intake-kicker">2027 bookings</p>
      <h2 id="ks-intake-title">Looking for a regular gardener in 2027?</h2>
      <p>KS Garden Services is taking enquiries for regular garden maintenance in Newton-le-Willows and selected surrounding areas.</p>
      <div class="ks-intake-actions">
        <a class="ks-intake-primary" href="/prices/">Yes — request a free quote</a>
        <button class="ks-intake-secondary" type="button">Not right now</button>
      </div>
    </section>
  `;

  document.body.appendChild(popup);

  const close = () => {
    popup.classList.remove('is-open');
    popup.setAttribute('aria-hidden','true');
  };

  popup.querySelector('.ks-intake-close')?.addEventListener('click',close);
  popup.querySelector('.ks-intake-secondary')?.addEventListener('click',close);
  popup.addEventListener('click',e => { if (e.target === popup) close(); });
  document.addEventListener('keydown',e => { if (e.key === 'Escape') close(); });

  setTimeout(() => {
    popup.classList.add('is-open');
    popup.setAttribute('aria-hidden','false');
  }, 2200);
})();

/* Retired news hub: remove navigation and footer entries on older site pages. */
(() => {
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (/^\/(?:garden-new-advice|news)\/?$/.test(href)) {
      const item = a.closest('.nav2-link, li');
      if (item) item.remove(); else a.remove();
    } else if (href === '/prices/' && a.textContent.trim() === 'Prices') {
      a.textContent = 'Free Quote';
    }
  });
})();

/* Consistent, enquiry-led navigation across the site. */
(() => {
  const items = [['/','Home'],['/services/','Our Services'],['/plans/','Maintenance Plans'],['/gallery/','Gallery'],['/reviews/','Customer Reviews'],['/about-me/','About Me'],['/contact/','Contact']];
  const current = location.pathname.replace(/\/+$/, '') || '/';
  const active = href => (href.replace(/\/+$/, '') || '/') === current;
  document.querySelectorAll('.site-nav-v2 .nav2-links').forEach(menu => {
    menu.replaceChildren(...items.map(([href,label]) => {
      const entry=document.createElement('div');entry.className='nav2-link'+(active(href)?' link-active':'');
      const wrap=document.createElement('div');wrap.className='dynamic-link';
      const a=document.createElement('a');a.className='link';a.href=href;a.textContent=label;
      if(active(href))a.setAttribute('aria-current','page');
      wrap.append(a);entry.append(wrap);return entry;
    }));
  });
  document.querySelectorAll('.site-nav-v2 .nav2-phone').forEach(a => {
    a.className='nav2-cta ks-nav-quote';a.href='/prices/';a.textContent='Request a Free Quote';
    if(active('/prices/'))a.setAttribute('aria-current','page');
  });
  document.querySelectorAll('.site-footer-v2 .footer2-col:not(.footer2-contact) ul').forEach(ul => {
    const links=[['/','Home'],['/services/','Our Services'],['/plans/','Maintenance Plans'],['/prices/','Free Quote'],['/gallery/','Gallery'],['/reviews/','Customer Reviews'],['/about-me/','About Me'],['/contact/','Contact'],['/areas/','Areas Covered'],['/faqs/','FAQs'],['/gift-vouchers/','Gift Vouchers'],['/property-landlord-services/','Property & Landlord Services']];
    ul.replaceChildren(...links.map(([href,label])=>{
      const li=document.createElement('li'),a=document.createElement('a');a.className='link';a.href=href;a.textContent=label;li.append(a);return li;
    }));
  });
})();

/* Christmas branding: keep the same logo throughout the site. */
(() => {
 const src='/assets/christmas-logo-round.svg';
 document.querySelectorAll('.site-logo img, img.footer2-logo').forEach(img => {
   img.removeAttribute('srcset');img.removeAttribute('sizes');img.src=src;
   img.alt='KS Garden Services Christmas logo';
 });
})();
