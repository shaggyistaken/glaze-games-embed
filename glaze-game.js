/**
 * <glaze-game> — Zero-dependency Web Component to embed free HTML5 & WebGL
 * browser games from Glaze Games (https://glazegames.com/widget).
 *
 * Usage:
 *   <script type="module" src="./glaze-game.js"></script>
 *   <glaze-game slug="eggy-car"></glaze-game>
 */
export class GlazeGameElement extends HTMLElement {
  static get observedAttributes() {
    return ['slug', 'width', 'aspect'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const slug = (this.getAttribute('slug') || 'daily').replace(/[^a-z0-9-]/gi, '');
    const width = this.getAttribute('width') || '100%';
    const aspect = this.getAttribute('aspect') || '16/9';
    const src = slug === 'daily'
      ? 'https://glazegames.com/embed/daily?w=1'
      : `https://glazegames.com/embed/${encodeURIComponent(slug)}?w=1`;
    const gameUrl = slug === 'daily'
      ? 'https://glazegames.com/daily'
      : `https://glazegames.com/game/${encodeURIComponent(slug)}`;

    this.innerHTML = `
      <div style="width:${width};max-width:100%;">
        <iframe
          src="${src}"
          title="Play ${slug} free on Glaze Games"
          loading="lazy"
          allow="autoplay; fullscreen; gamepad"
          allowfullscreen
          style="width:100%;aspect-ratio:${aspect};height:auto;border:0;border-radius:12px;display:block;"
        ></iframe>
        <p style="margin:6px 0 0;font:600 13px/1.4 system-ui,sans-serif;">
          <a href="${gameUrl}" target="_blank" rel="noopener">Play free on Glaze Games</a>
        </p>
      </div>
    `;
  }
}

if (typeof customElements !== 'undefined' && !customElements.get('glaze-game')) {
  customElements.define('glaze-game', GlazeGameElement);
}
