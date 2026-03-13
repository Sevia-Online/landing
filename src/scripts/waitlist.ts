const FORMSPREE_URL =
  import.meta.env.PUBLIC_FORMSPREE_URL || 'https://formspree.io/f/maqpywew';

document.querySelectorAll<HTMLFormElement>('[data-waitlist]').forEach((form) => {
  const status = form.nextElementSibling as HTMLElement;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const honeypot = (form.querySelector('input[name="_gotcha"]') as HTMLInputElement).value;
    if (honeypot) return;
    const email = (form.querySelector('input[type="email"]') as HTMLInputElement).value;
    const btn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    const originalText = btn.textContent;

    status.className = 'form-status sending';
    status.textContent = 'Sending...';
    btn.disabled = true;

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, _subject: 'New Sevia waitlist signup' }),
      });

      if (res.ok) {
        status.className = 'form-status success';
        status.textContent = "You're in! We'll be in touch.";
        form.reset();
      } else {
        throw new Error('Submit failed');
      }
    } catch {
      status.className = 'form-status error';
      status.textContent = 'Something went wrong. Try again.';
    }

    btn.disabled = false;
    btn.textContent = originalText;
  });
});
