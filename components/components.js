import { SITE_CONFIG } from "../src/config.js";

export function getWhatsAppLink() {
  const msg = encodeURIComponent(SITE_CONFIG.whatsappMensagem);
  return `https://wa.me/${SITE_CONFIG.whatsappNumero}?text=${msg}`;
}

function getMapaPreviewUrl() {
  if (SITE_CONFIG.mapaEmbedUrl) return SITE_CONFIG.mapaEmbedUrl;
  const query = (SITE_CONFIG.mapaQuery || "").trim();
  if (!query) return "";
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}

export function renderHeader() {
  return `
    <header class="site-header">
      <div class="container header-inner">
        <a href="#inicio" class="brand-logo" aria-label="Início - ${SITE_CONFIG.empresa}">
          <img src="${SITE_CONFIG.logo}" alt="Logo ${SITE_CONFIG.empresa}">
          <span class="brand-name">${SITE_CONFIG.empresa}</span>
        </a>

        <button class="menu-toggle" id="menu-toggle" aria-label="Abrir menu" aria-expanded="false">
          ☰
        </button>

        <nav class="nav-menu" id="nav-menu" aria-label="Navegação principal">
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre Nós</a>
          <a href="#produtos">Produtos</a>
          <a href="#estrutura">Estrutura</a>
          <a href="#contato">Contato</a>
          <a href="${getWhatsAppLink()}" class="btn btn-gold btn-sm" target="_blank" rel="noopener noreferrer">
            Fale pelo WhatsApp
          </a>
        </nav>
      </div>
    </header>
  `;
}

export function renderProdutos(categorias) {
  return categorias
    .map(
      (item) => `
        <article class="card reveal is-visible">
          <div class="card-icon" aria-hidden="true">${item.icone}</div>
          <h3>${item.titulo}</h3>
          <p>${item.descricao}</p>
        </article>
      `
    )
    .join("");
}

export function renderGaleria(itens) {
  return itens
    .map(
      (item) => `
        <div class="gallery-item gallery-item--single reveal is-visible">
          <img src="${item.src}" alt="${item.alt}" loading="lazy">
        </div>
      `
    )
    .join("");
}

export function renderDiferenciais(itens) {
  return itens
    .map(
      (item) => `
        <article class="card reveal is-visible">
          <div class="card-icon" aria-hidden="true">${item.icone}</div>
          <h3>${item.titulo}</h3>
          <p>${item.descricao}</p>
        </article>
      `
    )
    .join("");
}

export function renderContato() {
  const horariosHtml = SITE_CONFIG.horarios
    .map(
      (item) => `
        <li class="hours-row">
          <span>${item.dia}</span>
          <strong>${item.periodos.join(" • ")}</strong>
        </li>
      `
    )
    .join("");

  const previewUrl = getMapaPreviewUrl();

  const mapaHtml = previewUrl
    ? `
      <div class="map-card">
        <div class="map-frame">
          <iframe
            src="${previewUrl}"
            width="100%"
            height="360"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Mapa de localização da ${SITE_CONFIG.empresa}"
          ></iframe>
        </div>
        <div class="map-footer">
          <span>${SITE_CONFIG.endereco}</span>
          <a href="${SITE_CONFIG.mapsUrl}" class="btn btn-gold btn-sm" target="_blank" rel="noopener noreferrer">
            Abrir no Google Maps
          </a>
        </div>
      </div>
    `
    : `
      <div class="map-card">
        <div class="map-preview" role="img" aria-label="Prévia do mapa da ${SITE_CONFIG.empresa}">
          <div class="map-preview-grid"></div>
          <div class="map-preview-pin">
            <span class="map-pin-dot" aria-hidden="true"></span>
            <strong>${SITE_CONFIG.empresa}</strong>
            <small>Especializada em Chevrolet</small>
          </div>
          <div class="map-preview-overlay">
            <h3>Localização no Google Maps</h3>
            <p>Adicione o endereço ou coordenadas em <strong>mapaQuery</strong> no <code>src/config.js</code> para ativar o mapa incorporado.</p>
            <a href="${SITE_CONFIG.mapsUrl}" class="btn btn-gold btn-sm" target="_blank" rel="noopener noreferrer">
              Abrir no Google Maps
            </a>
          </div>
        </div>
      </div>
    `;

  return `
    <div class="contact-list">
      <div class="contact-item">
        <strong>WhatsApp</strong>
        <a href="${getWhatsAppLink()}" class="btn btn-gold btn-sm" style="margin-top:8px;" target="_blank" rel="noopener noreferrer">
          Conversar pelo WhatsApp (${SITE_CONFIG.whatsappExibicao})
        </a>
      </div>
      <div class="contact-item">
        <strong>Telefone comercial</strong>
        <span>${SITE_CONFIG.telefone}</span>
      </div>
      <div class="contact-item">
        <strong>Endereço e Mapa</strong>
        <span>${SITE_CONFIG.endereco}</span>
        <a href="${SITE_CONFIG.mapsUrl}" class="inline-link" target="_blank" rel="noopener noreferrer">
          Ver localização no Google Maps →
        </a>
      </div>
      <div class="contact-item">
        <strong>Horário de funcionamento</strong>
        <ul class="hours-list">${horariosHtml}</ul>
        <small class="hours-note">${SITE_CONFIG.horarioObservacao}</small>
      </div>
      <div class="contact-item">
        <strong>Instagram</strong>
        <a href="${SITE_CONFIG.instagramUrl}" class="inline-link" target="_blank" rel="noopener noreferrer">
          ${SITE_CONFIG.instagram}
        </a>
      </div>
    </div>
    ${mapaHtml}
  `;
}

export function renderFooter() {
  const ano = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <div class="brand-logo" style="margin-bottom:14px;">
              <img src="${SITE_CONFIG.logo}" alt="Logo ${SITE_CONFIG.empresa}">
              <span class="brand-name">${SITE_CONFIG.empresa}</span>
            </div>
            <p style="font-size:0.92rem; max-width:340px;">
              Autopeças ${SITE_CONFIG.especialidade.toLowerCase()}, com foco em qualidade, confiança e atendimento especializado.
            </p>
          </div>
          <div class="footer-col">
            <h4>Navegação</h4>
            <ul>
              <li><a href="#inicio">Início</a></li>
              <li><a href="#sobre">Sobre Nós</a></li>
              <li><a href="#produtos">Produtos</a></li>
              <li><a href="#estrutura">Estrutura</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Contato &amp; Social</h4>
            <ul>
              <li>${SITE_CONFIG.telefone}</li>
              <li><a href="${SITE_CONFIG.mapsUrl}" target="_blank" rel="noopener noreferrer">Localização (Google Maps)</a></li>
              <li><a href="${getWhatsAppLink()}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href="${SITE_CONFIG.instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram (${SITE_CONFIG.instagram})</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          © ${ano} ${SITE_CONFIG.empresa}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  `;
}