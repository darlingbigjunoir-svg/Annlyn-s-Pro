

  function toggleNav() {
    const nav = document.getElementById('navLinks');
    nav.classList.toggle('open');
  }

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navLinks').classList.remove('open');
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.textContent = '✓ Message sent!';
    btn.style.background = '#dbeeff';
    btn.style.color = '#0D3B6E';
    setTimeout(() => {
      btn.textContent = 'Send message →';
      btn.style.background = '#fff';
      btn.style.color = '#0D3B6E';
      e.target.reset();
    }, 3000);
  }
