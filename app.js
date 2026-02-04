const app = document.getElementById("app");

function cargarUsuarios() 
{
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(usuarios => 
    {
      app.innerHTML = `<div class="row" id="usuarios"></div>`;
      const row = document.getElementById("usuarios");

      usuarios.forEach(usuario => 
    {
        const col = document.createElement("div");
        col.className = "col-md-4 mb-4";

        col.innerHTML = 
        `
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h5 class="card-title">${usuario.name}</h5>
              <p class="card-text">
                <strong>Username:</strong> ${usuario.username}<br>
                <strong>Web:</strong> ${usuario.website}
              </p>
              <button class="btn btn-primary w-100">
                Ver álbumes
              </button>
            </div>
          </div>
        `;

        col.querySelector("button")
          .addEventListener("click", () => verAlbumes(usuario));

        row.appendChild(col);
      });
    });
}

function verAlbumes(usuario) 
{
  fetch(`https://jsonplaceholder.typicode.com/users/${usuario.id}/albums`)
    .then(res => res.json())
    .then(albumes => 
    {
      app.innerHTML = 
      `
        <div class="mb-3">
          <h2>Álbumes de ${usuario.username}</h2>
          <button class="btn btn-secondary mb-3" id="volverUsuarios">
            ← Volver a usuarios
          </button>
        </div>
        <div class="list-group" id="albumes"></div>
      `;

      document
        .getElementById("volverUsuarios")
        .addEventListener("click", cargarUsuarios);

      const lista = document.getElementById("albumes");

      albumes.forEach(album => 
    {
        const item = document.createElement("div");
        item.className = "list-group-item d-flex justify-content-between align-items-center";

        item.innerHTML = 
        `
          <span>${album.title}</span>
          <button class="btn btn-sm btn-outline-primary">
            Ver fotos
          </button>
        `;

        item.querySelector("button")
          .addEventListener("click", () => verFotos(usuario, album));

        lista.appendChild(item);
      });
    });
}

function verFotos(usuario, album) 
{
  fetch(`https://jsonplaceholder.typicode.com/albums/${album.id}/photos`)
    .then(res => res.json())
    .then(fotos => 
    {
      app.innerHTML = 
      `
        <div class="mb-3">
          <h2>${usuario.username} - ${album.title}</h2>
          <button class="btn btn-secondary me-2" id="volverUsuarios">
            Usuarios
          </button>
          <button class="btn btn-secondary" id="volverAlbumes">
            Álbumes
          </button>
        </div>

        <div class="row" id="fotos"></div>
      `;

      document
        .getElementById("volverUsuarios")
        .addEventListener("click", cargarUsuarios);

      document
        .getElementById("volverAlbumes")
        .addEventListener("click", () => verAlbumes(usuario));

      const row = document.getElementById("fotos");

      fotos.forEach(foto => 
    {
        const col = document.createElement("div");
        col.className = "col-sm-6 col-md-4 col-lg-3 mb-4";

        col.innerHTML = 
        `
          <div class="card h-100 shadow-sm">
            <img src="${foto.thumbnailUrl}" class="card-img-top" style="cursor:pointer">
            <div class="card-body">
              <p class="card-text small" style="cursor:pointer">
                ${foto.title}
              </p>
            </div>
          </div>
        `;

        col.querySelector("img")
          .addEventListener("click", () => verImagen(foto.url));

        col.querySelector("p")
          .addEventListener("click", () => verImagen(foto.url));

        row.appendChild(col);
      });
    });
}


function verImagen(url) 
{
  window.open(url, "_blank");
}

cargarUsuarios();
