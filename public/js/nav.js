(function injectNav() {
 
  const navHTML = `
  <nav class="nav">
    <a href="/" class="nav-logo">AAF</a>
    <div class="nav-links">
      <a href="/">Inicio</a>
      <a href="/about">Sobre mí</a>
      <a href="/experience">Experiencia</a>
      <a href="/education">Educación</a>
      <a href="/skills">Habilidades</a>
      <a href="/projects">Proyectos</a>
      <a href="/contact">Contacto</a>
    </div>
    <button class="nav-toggle" aria-label="Toggle menu">
      <span></span><span></span><span></span>
    </button>
  </nav>`;
  document.body.insertAdjacentHTML('afterbegin', navHTML);
})();