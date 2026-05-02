async function loadPartial(id, file) {
  const mount = document.getElementById(id);

  if (!mount) {
    console.warn(`Missing partial mount point: ${id}`);
    return;
  }

  try {
    const res = await fetch(file);

    if (!res.ok) {
      throw new Error(`${file} returned ${res.status}`);
    }

    mount.innerHTML = await res.text();
  } catch (error) {
    console.error(`Could not load ${file}`, error);
    mount.innerHTML = `
      <section class="partial-error">
        <div class="container">
          <p>Could not load ${file}. Run the site with Live Server or a local HTTP server.</p>
        </div>
      </section>
    `;
  }
}

async function loadAll() {
  await Promise.all([
    loadPartial('partial-navbar', 'partials/navbar.html'),
    loadPartial('partial-hero', 'partials/hero.html'),
    loadPartial('partial-projects', 'partials/projects.html'),
    loadPartial('partial-about', 'partials/about.html'),
    loadPartial('partial-footer', 'partials/footer.html')
  ]);

  document.dispatchEvent(new Event('partialsLoaded'));
}

loadAll();
