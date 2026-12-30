(function () {
  const target = document.getElementById('site-footer');
  if (!target) return;

  const isCategoryPage = window.location.pathname.includes('/categories/');
  const homePrefix = isCategoryPage ? '../' : '';

  target.innerHTML = `
    <footer class="footer" id="contact">
      <div class="wrap">
        <div class="footer-grid">
          <div class="footer-info">
            <div class="footer-brand">NovaGreen</div>
            <p class="footer-lead">Producție locală și soluții B2B pentru parteneri comerciali.</p>

            <div class="footer-contacts">
              <div class="footer-contact-item">
                <span>Adresă</span>
                <p>str. Nicolae Milescu Spătaru 75, Chișinău</p>
              </div>
              <div class="footer-contact-item footer-phone">
                <span>Telefon</span>
                <a href="tel:+37360911878">+37360911878</a>
              </div>
            </div>

            <div class="footer-mail-callout">
              <p class="footer-mail-caption">Povestiți-ne despre proiectul Dvs.</p>
              <a
                class="footer-pill-btn"
                href="mailto:contact@novagreen.md?subject=Solicitare%20ofert%C4%83%20NovaGreen"
              >
                contact@novagreen.md
              </a>
            </div>
          </div>

          <div class="footer-form-wrap">
            <h3>Contactați-ne</h3>
            <form
              class="footer-form"
              id="novagreen-contact-form"
              action="mailto:contact@novagreen.md"
              method="post"
              enctype="text/plain"
            >
              <div class="form-row">
                <input type="text" name="name" placeholder="Nume / Companie" required />
                <input type="email" name="email" placeholder="Email" required />
              </div>
              <input type="tel" name="phone" placeholder="Telefon" />
              <textarea
                id="contact-message"
                name="message"
                placeholder="Direcția, categoria și volumul estimat..."
                required
              ></textarea>
              <button type="submit">Trimite mesajul</button>
            </form>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 NovaGreen</span>
          <a href="${homePrefix}#top">Înapoi sus ↑</a>
        </div>
      </div>
    </footer>
  `;

  // Подстановка товара/кода в форму при клике на "Solicită ofertă"
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-inquiry]');
    if (!btn) return;

    const inquiryText = btn.getAttribute('data-inquiry');
    const textarea = document.getElementById('contact-message');
    const nameInput = document.querySelector('#novagreen-contact-form input[name="name"]');

    if (textarea) {
      textarea.value = `Solicitare ofertă pentru: ${inquiryText}\nVolum estimat: `;
    }

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    setTimeout(() => {
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 450);
  });
})();
