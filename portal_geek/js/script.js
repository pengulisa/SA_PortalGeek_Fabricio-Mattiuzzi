// ===== TEMA CLARO/ESCURO =====
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    themeBtn.textContent = document.body.classList.contains('light-theme') ? '🌙' : '☀️';
  });
}

// ===== ACTIVE LINK =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav ul li a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// ===== FUNCIONALIDADE 1: exibir/ocultar info extra das atrações =====
document.querySelectorAll('.btn-mais').forEach(btn => {
  btn.addEventListener('click', () => {
    const extra = btn.closest('.atracao-info').querySelector('.extra-info');
    const visible = extra.classList.toggle('visible');
    btn.textContent = visible ? '− Menos info' : '+ Mais info';
  });
});

// ===== FUNCIONALIDADE 2: validação do formulário =====
const form = document.getElementById('form-cadastro');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(field => {
      const err = field.parentElement.querySelector('.erro-msg');
      if (!field.value.trim()) {
        if (err) err.classList.add('show');
        field.style.borderColor = 'var(--danger)';
        valid = false;
      } else {
        if (err) err.classList.remove('show');
        field.style.borderColor = '';
      }
    });

    // Email simples
    const emailField = document.getElementById('email');
    if (emailField && emailField.value && !emailField.value.includes('@')) {
      const err = emailField.parentElement.querySelector('.erro-msg');
      if (err) { err.textContent = 'E-mail inválido.'; err.classList.add('show'); }
      emailField.style.borderColor = 'var(--danger)';
      valid = false;
    }

    if (valid) {
      document.getElementById('msg-sucesso').classList.add('show');
      form.reset();
      setTimeout(() => document.getElementById('msg-sucesso').classList.remove('show'), 4000);
    }
  });
}

// ===== FUNCIONALIDADE 3: contador de inscritos =====
const counterEl = document.getElementById('counter-num');
const participarBtn = document.getElementById('btn-participar');
if (counterEl && participarBtn) {
  let count = 347;
  counterEl.textContent = count;

  participarBtn.addEventListener('click', () => {
    count++;
    counterEl.textContent = count;
    participarBtn.textContent = '✓ Participando!';
    participarBtn.style.background = 'var(--success)';
    setTimeout(() => {
      participarBtn.textContent = 'Participar';
      participarBtn.style.background = '';
    }, 2000);
  });
}

// ===== FUNCIONALIDADE 4: alternância de tema (já no topo) =====
