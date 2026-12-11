/**
 * Renderers del deck 001 de vibloner.
 *
 * Cada tipo devuelve HTML semántico. El CSS y el JS viven una sola vez en
 * shell.html; aquí solo se compone el contenido que cambia.
 */

const ESC = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ESC[ch]);
}

function inline(value) {
  return esc(value).replace(/`([^`]+)`/g, '<code>$1</code>');
}

function ico(name, cls = 'icon') {
  const classes = cls.split(/\s+/).includes('icon') ? cls : `icon ${cls}`;
  return `<svg class="${esc(classes)}" aria-hidden="true"><use href="#i-${esc(name)}"></use></svg>`;
}

function smile(cls = 'trade__smile') {
  return `<svg class="${esc(cls)}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M8.4 14.1c.95 1.25 2.2 1.9 3.6 1.9s2.65-.65 3.6-1.9"></path><circle cx="9.1" cy="10" r="1.15" fill="currentColor" stroke="none"></circle><circle cx="14.9" cy="10" r="1.15" fill="currentColor" stroke="none"></circle></svg>`;
}

function stage(inner, cls = 'stage') {
  const marker = '<!--head-end-->';
  const at = inner.indexOf(marker);
  if (at === -1) {
    return `    <div class="${esc(cls)}">
${inner}
    </div>`;
  }
  const head = inner.slice(0, at + marker.length);
  const body = inner.slice(at + marker.length);
  return `    <div class="${esc(cls)}">
${head}
      <div class="stage__body">
${body}
      </div>
    </div>`;
}

function header(copy, level = 'h2', center = false) {
  return `      <div class="head${center ? ' head--center' : ''}">
        <${level} class="title anim">${esc(copy.title)}</${level}>
        <p class="sub anim d1">${esc(copy.sub)}</p>
      </div><!--head-end-->`;
}

function logo(ctx, file, cls = 'brand-logo') {
  if (!file) return '';
  return `<img class="${esc(cls)}" src="${ctx.asset(file)}" alt="" />`;
}

function money(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '';
  const fixed = Math.abs(n - Math.round(n)) < 0.005 ? n.toFixed(0) : n.toFixed(2);
  const [int, dec] = fixed.split('.');
  return `$${int.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}${dec ? `,${dec}` : ''}`;
}

function pct(value, max) {
  if (!max) return 0;
  return Math.max(1.5, Math.min(100, (value / max) * 100));
}

function priceValue(text) {
  const raw = String(text ?? '').replace(/[^\d.,-]/g, '');
  const normalized = raw.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
  const n = Number(normalized);
  return Number.isFinite(n) ? n : 0;
}

function countPrice(text, cls = '') {
  const str = String(text ?? '').trim();
  const decimals = /,\d{2}$/.test(str) ? 2 : 0;
  const value = priceValue(str);
  const prefix = str.startsWith('~') ? '~$' : '$';
  return `<span class="count ${esc(cls)}" data-count="${value}" data-decimals="${decimals}" data-prefix="${prefix}">${esc(text)}</span>`;
}

/* ------------------------------------------------------------------ */
/* 01 · Portada                                                       */
/* ------------------------------------------------------------------ */
function cover(slide) {
  const { copy } = slide;
  return stage(
    `      <div class="cover">
        <h1 class="cover__line anim">${esc(copy.line1)}</h1>
        <p class="cover__line cover__line--accent anim d1">${esc(copy.line2)}</p>
      </div>`,
    'stage stage--cover'
  );
}

/* ------------------------------------------------------------------ */
/* 02 · Tesis con tres cifras                                         */
/* ------------------------------------------------------------------ */
function statement(slide) {
  const { copy } = slide;
  const stats = copy.stats
    .map(
      (s, i) => `        <div class="stat${s.tone ? ` stat--${esc(s.tone)}` : ''} anim d${Math.min(i + 2, 4)}">
          ${s.crown ? ico('crown', 'stat__crown') : ''}
          <span class="stat__value">${esc(s.value)}</span>
          <span class="stat__label">${esc(s.label)}</span>
          <span class="stat__note">${esc(s.note)}</span>
        </div>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="stats stats--${Math.min(copy.stats.length, 4)}">
${stats}
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 02 · ¿Es para ti?                                                  */
/* ------------------------------------------------------------------ */
function fit(slide) {
  const { copy } = slide;
  const items = copy.items
    .map(
      (item, i) => `        <li class="fit__card anim d${Math.min(i + 1, 4)}">
          <span class="fit__icon">${ico(item.icon || 'check')}</span>
          <span class="fit__copy">
            <b>${esc(item.label)}</b>
            <span>${esc(item.text)}</span>
          </span>
        </li>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="fit">
        <ul class="fit__grid">
${items}
        </ul>
        <p class="fit__note anim d4">
          <span class="fit__note-icon">${ico('triangle-exclamation-point')}</span>
          <span>${esc(copy.note)}</span>
        </p>
      </div>`,
    'stage stage--fit'
  );
}

/* ------------------------------------------------------------------ */
/* 03 · Ruta de 8 etapas                                              */
/* ------------------------------------------------------------------ */
const ROUTE_COORDS = [
  [120, 90],
  [420, 90],
  [720, 90],
  [1020, 90],
  [1020, 270],
  [720, 270],
  [420, 270],
  [120, 270],
];

function route(slide) {
  const { copy } = slide;
  const stops = copy.steps
    .map((step, i) => {
      const [x, y] = ROUTE_COORDS[i];
      const soon = Boolean(step.soon);
      const labelY = y < 180 ? 44 : 330;
      const num = String(i + 1).padStart(2, '0');
      const soonLine = soon
        ? `\n          <text class="stop__soon" x="${x}" y="${labelY + 22}" text-anchor="middle">${esc(copy.soonLabel || 'próximamente')}</text>`
        : '';
      return `          <g class="stop${soon ? ' stop--soon' : ''}" transform="translate(${x},${y})" data-cx="${x}" data-cy="${y}">
            <g class="stop__grow">
              <circle class="stop__ring" r="38"></circle>
              <circle class="stop__dot" r="30"></circle>
              <use href="#i-${esc(step.icon)}" x="-14" y="-14" width="28" height="28" class="stop__icon"></use>
            </g>
          </g>
          <text class="stop__label" x="${x}" y="${labelY}" text-anchor="middle">${num} · ${esc(step.label)}</text>${soonLine}`;
    })
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="routewrap anim d2">
        <svg id="routeSvg" class="route" viewBox="0 0 1140 370" role="img" aria-label="Ruta de ${copy.steps.length} etapas: ${esc(copy.steps.map((step) => step.label).join(', '))}">
          <path id="routePath" class="route__base" d="M120 90 H1020 C1080 90 1080 270 1020 270 H120"></path>
${stops}
          <circle class="route__ball-halo" r="17"></circle>
          <circle class="route__ball" r="7"></circle>
        </svg>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 04 · El dominio                                                    */
/* ------------------------------------------------------------------ */
function domain(slide) {
  const { copy } = slide;
  const labels = copy.labels || [];

  return stage(
    `${header(copy, 'h2', true)}
      <div class="domain anim d2">
        <div class="domain__bar">
          ${ico('lock')}
          <span class="domain__url"><b>${esc(copy.name)}</b><em>${esc(copy.ext)}</em></span>
        </div>
        <div class="domain__parts">
          <div class="domain__part domain__part--name">
            <span class="domain__name">${esc(copy.name)}</span>
            <span class="domain__label">${esc(labels[0]?.text || 'Nombre')}</span>
          </div>
          <div class="domain__part domain__part--ext">
            <span class="domain__ext">${esc(copy.ext)}</span>
            <span class="domain__label">${esc(labels[1]?.text || 'Extensión')}</span>
          </div>
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 06 · El hosting                                                    */
/* ------------------------------------------------------------------ */
function hosting(slide) {
  const { copy } = slide;
  const attached = copy.items.filter((item) => !item.detached);
  const detached = copy.items.find((item) => item.detached);
  const items = attached
    .map(
      (item, i) => `            <div class="host__item anim d${Math.min(i + 2, 4)}">
              <span class="host__icon">${ico(item.icon)}</span>
              <div class="host__copy">
                <b>${esc(item.label)}</b>
                <span>${esc(item.text)}</span>
              </div>
            </div>`
    )
    .join('\n');

  const mail = detached
    ? `
          <div class="host__cut" aria-hidden="true"></div>
        </div>
        <div class="host__mail anim d4">
          <span class="host__icon host__icon--mail">${ico(detached.icon)}</span>
          <div class="host__copy">
            <b>${esc(detached.label)}</b>
            <span>${esc(detached.text)}</span>
          </div>
          <span class="host__detached">Va aparte</span>`
    : '';

  return stage(
    `${header(copy, 'h2', true)}
      <div class="host anim d2">
        <div class="host__address">${ico('globe')} <b>${esc(copy.home)}</b></div>
        <div class="host__link" aria-hidden="true">${ico('arrow-right')}</div>
        <div class="host__stack">
          <div class="host__box">
            <div class="host__bar">
              <span class="host__lights"><i></i><i></i><i></i></span>
              <span>tu hosting</span>
            </div>
${items}${mail}
          </div>
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 05 · El DNS                                                        */
/* ------------------------------------------------------------------ */
function dns(slide) {
  const { copy } = slide;
  const rows = copy.rows
    .map(
      (row, i) => `            <li class="zone__row zone__row--${esc(row.tone || 'web')}" style="--i:${i}">
              <span class="zone__tag">${esc(row.type)}</span>
              <span class="zone__name">${esc(row.name)}</span>
              <span class="zone__value">${esc(row.value)}</span>
              <span class="zone__use">${esc(row.use)}</span>
            </li>`
    )
    .join('\n');

  const flow = copy.flow
    ? `      <div class="dns-flow anim d2" role="img" aria-label="${esc(copy.flow.from.label)} se traduce por DNS a ${esc(copy.flow.to.label)}">
        <span class="dns-flow__node">
          <b>${esc(copy.flow.from.label)}</b>
          <i>${esc(copy.flow.from.note)}</i>
        </span>
        <span class="dns-flow__arrow" aria-hidden="true">${ico('arrow-right')}</span>
        <span class="dns-flow__node dns-flow__node--via">
          <b>${esc(copy.flow.via.label)}</b>
          <i>${esc(copy.flow.via.note)}</i>
        </span>
        <span class="dns-flow__arrow" aria-hidden="true">${ico('arrow-right')}</span>
        <span class="dns-flow__node dns-flow__node--to">
          <b>${esc(copy.flow.to.label)}</b>
          <i>${esc(copy.flow.to.note)}</i>
        </span>
      </div>
`
    : '';

  return stage(
    `${header(copy, 'h2', true)}
${flow}      <div class="zone anim d${copy.flow ? 3 : 2}" role="table" aria-label="Ejemplo de zona DNS para tusitioweb.com">
        <div class="zone__head">
          <span class="zone__title">${ico('globe')} Zona DNS · ${esc(copy.zone)}</span>
          <span class="zone__ttl">${esc(copy.ttl || 'TTL 3600')}</span>
        </div>
        <div class="zone__cols" role="row" aria-hidden="true">
          <span>Tipo</span>
          <span>Nombre</span>
          <span>Valor</span>
          <span>Uso</span>
        </div>
        <ul class="zone__rows">
${rows}
        </ul>
      </div>
      ${copy.note ? `<p class="zone__note anim d4">${esc(copy.note)}</p>` : ''}`
  );
}

/* ------------------------------------------------------------------ */
/* 07b · Cloudflare                                                    */
/* ------------------------------------------------------------------ */
function cloudflare(slide, ctx) {
  const { copy } = slide;
  const benefits = (copy.benefits || [])
    .map(
      (item, i) => `        <article class="cf__item anim d${Math.min(i + 2, 4)}">
          <span class="cf__icon">${ico(item.icon || 'check')}</span>
          <b>${esc(item.title)}</b>
        </article>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="cf">
        <div class="cf__brand anim d2">
          <img class="cf__logo" src="${ctx.asset('cloudflare-logo.svg')}" alt="Cloudflare" />
          <div class="cf__name">
            <b>${esc(copy.brand)}</b>
          </div>
          <span class="cf__free">${ico('check')} ${esc(copy.free)}</span>
        </div>
        <div class="cf__grid">
${benefits}
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 07 · Qué compras                                                   */
/* ------------------------------------------------------------------ */
function requirements(slide) {
  const { copy } = slide;
  const items = copy.items
    .map(
      (item, i) => `        <li class="req__item anim d${Math.min(i + 1, 4)}" style="--i:${i}">
          <span class="req__icon">${ico(item.icon)}</span>
          <span class="req__copy">
            <b>${esc(item.label)}</b>
            <span>${esc(item.text)}</span>
          </span>
        </li>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <ul class="req__list">
${items}
      </ul>
      ${copy.note ? `<p class="specs__note anim d4">${esc(copy.note)}</p>` : ''}`
    ,
    'stage stage--req'
  );
}

/* ------------------------------------------------------------------ */
/* 08 · Renovaciones de compartidos                                   */
/* ------------------------------------------------------------------ */
function renewals(slide) {
  const { copy } = slide;
  const allAnnual = copy.groups.flatMap((group) =>
    group.plans.map((plan) => priceValue(plan.price) * 12)
  );
  const maxAnnual = Math.max(...allAnnual, 1);
  const single = copy.groups.every((group) => group.plans.length === 1);

  if (single) {
    const dense = copy.groups.length > 7;
    const rows = copy.groups
      .map((group, i) => {
        const plan = group.plans[0];
        const annual = priceValue(plan.price) * 12;
        const vps = group.kind === 'vps';
        return `        <div class="renew-row brand--${esc(group.tone)}${vps ? ' renew-row--vps' : ''} anim d${Math.min(i + 1, 4)}">
          <div class="renew-row__brand">
            <span class="renew-row__dot" aria-hidden="true"></span>
            <div>
              <span class="renew-row__name"><b>${esc(group.name)}</b>${vps ? '<span class="renew-row__kind">VPS</span>' : ''}</span>
              ${group.note ? `<span class="renew-row__note">${esc(group.note)}</span>` : ''}
            </div>
          </div>
          <span class="renew-row__plan">${esc(plan.name)}</span>
          <span class="renew-row__price">${countPrice(plan.price)}<span class="renew-row__per">/mes</span></span>
          <span class="renew-row__chart">
            <span class="renew-row__bar" aria-hidden="true"><i style="--w:${pct(annual, maxAnnual).toFixed(1)}%; --delay:${(i * 0.06).toFixed(2)}s"></i></span>
            <span class="renew-row__year">${money(annual)}/año</span>
          </span>
        </div>`;
      })
      .join('\n');

    return stage(
      `${header(copy, 'h2', true)}
      <div class="renew-list${dense ? ' renew-list--dense' : ''}">
        <div class="renew-list__head anim d1">
          <span>Proveedor</span>
          <span>Plan</span>
          <span>Precio / mes</span>
          <span>12 meses</span>
        </div>
${rows}
      </div>`
    );
  }

  const groups = copy.groups
    .map((group, i) => {
      const plans = group.plans
        .map((plan, j) => {
          const hero = j === 0;
          const value = priceValue(plan.price);
          const annual = value * 12;
          return `            <div class="renew__plan${hero ? ' renew__plan--hero' : ''}">
              <span class="renew__plan-name">${esc(plan.name)}</span>
              ${countPrice(plan.price, 'renew__plan-price')}
              <span class="renew__per">/mes</span>
              <span class="renew__bar" aria-hidden="true"><i style="--w:${pct(annual, maxAnnual).toFixed(1)}%"></i></span>
              <span class="renew__year">${money(annual)}/año</span>
            </div>`;
        })
        .join('\n');

      const extra = group.extra ? `\n          <p class="renew__extra">${esc(group.extra)}</p>` : '';

      return `        <article class="renew brand--${esc(group.tone)} anim d${Math.min(i + 1, 4)}">
          <div class="renew__head">
            <span class="renew__name">${esc(group.name)}</span>
            ${group.note ? `<span class="renew__note">${esc(group.note)}</span>` : ''}
          </div>
          <div class="renew__plans">
${plans}
          </div>${extra}
        </article>`;
    })
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="renew-grid">
${groups}
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 09 · Promo contra renovación                                       */
/* ------------------------------------------------------------------ */
function math(slide) {
  const { copy } = slide;
  const max = Math.max(...copy.bars.map((bar) => bar.value));
  const bars = copy.bars
    .map(
      (bar, i) => `          <div class="trap-bar trap-bar--${esc(bar.tone)} anim d${Math.min(i + 1, 4)}">
            <span class="trap-bar__name">${esc(bar.name)}</span>
            <span class="trap-bar__track"><i style="--w:${pct(bar.value, max).toFixed(1)}%"></i></span>
            <b class="trap-bar__value">${esc(bar.display)}</b>
          </div>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      ${copy.plan ? `<p class="trap__plan anim d1">${esc(copy.plan)}</p>` : ''}
      <div class="trap">
        <div class="trap__side trap__side--promo anim d2">
          <span class="trap__label">${esc(copy.promo.label)}</span>
          ${countPrice(copy.promo.price, 'trap__price')}
          <span class="trap__note">${esc(copy.promo.note)}</span>
        </div>
        <div class="trap__mid anim d3">
          <span class="trap__factor">${esc(copy.factor)}</span>
          ${ico('arrow-right', 'trap__arrow')}
        </div>
        <div class="trap__side trap__side--real anim d3">
          <span class="trap__label">${esc(copy.renewal.label)}</span>
          ${countPrice(copy.renewal.price, 'trap__price')}
          <span class="trap__note">${esc(copy.renewal.note)}</span>
        </div>
      </div>
      <div class="trap-bars">
${bars}
      </div>
      <p class="trap__close anim d4">${esc(copy.close)}</p>`
  );
}

/* ------------------------------------------------------------------ */
/* 10 · Qué es un VPS                                                 */
/* ------------------------------------------------------------------ */
function vps(slide) {
  const { copy } = slide;
  const specs = copy.specs
    .map(
      (spec, i) => `          <div class="vps__spec anim d${Math.min(i + 1, 4)}">
            <span class="vps__icon">${ico(spec.icon)}</span>
            <span class="vps__value">${esc(spec.value)} <small>${esc(spec.unit)}</small></span>
            <span class="vps__label">${esc(spec.label)}</span>
          </div>`
    )
    .join('\n');

  const host = copy.host || 'my-vps-hosting';

  return stage(
    `${header(copy, 'h2', true)}
      <div class="vps">
        <div class="vps__specs">
          <div class="vps__ip anim d1">${ico('map-pin')} <span>IP</span> <b>${esc(copy.ip)}</b></div>
          <div class="vps__grid">
${specs}
          </div>
          <div class="vps__term anim d4">
            <div class="vps__term-bar"><span></span><span></span><span></span><em>root@${esc(host)}</em></div>
            <div class="vps__term-body">
              <div class="vps__term-line"><span class="vps__prompt">root@${esc(host)}:~#</span> <span>uptime</span></div>
              <div class="vps__term-line vps__term-line--out"><span class="vps__up">up 27 days</span> · root · 24/7<span class="vps__cursor" aria-hidden="true"></span></div>
            </div>
          </div>
        </div>
        <div class="vps__art anim d2">
          <svg viewBox="0 0 300 330" role="img" aria-label="Servidor VPS de torre encendido">
            <rect class="srv__body" x="58" y="18" width="184" height="294" rx="18"></rect>
            <rect class="srv__unit" x="80" y="44" width="140" height="54" rx="8"></rect>
            <rect class="srv__unit srv__unit--accent" x="80" y="112" width="140" height="54" rx="8"></rect>
            <rect class="srv__unit" x="80" y="180" width="140" height="54" rx="8"></rect>
            <rect class="srv__screen" x="80" y="248" width="140" height="38" rx="6"></rect>
            <circle class="srv__light srv__light--1" cx="98" cy="70" r="4"></circle>
            <circle class="srv__light srv__light--2" cx="98" cy="138" r="4"></circle>
            <circle class="srv__light srv__light--3" cx="98" cy="206" r="4"></circle>
            <path class="srv__line" d="M112 70h88M112 138h88M112 206h88"></path>
            <path class="srv__signal" d="M120 267h18l10-8 10 16 10-8h32"></path>
          </svg>
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 11 · Compartido contra VPS                                         */
/* ------------------------------------------------------------------ */
function shared(slide) {
  const { copy } = slide;

  const sites = [];
  const xs = [62, 124, 186, 248];
  const ys = [30, 78];
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      const n = row * 4 + col;
      sites.push(
        `<rect class="share__site${n === 1 ? ' share__site--hot' : ''}" x="${xs[col]}" y="${ys[row]}" width="46" height="34" rx="7"></rect>`
      );
    }
  }

  const slots = [];
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      slots.push(
        `<rect class="share__slot" x="${212 + col * 34}" y="${42 + row * 34}" width="26" height="26" rx="5"></rect>`
      );
    }
  }

  const artShared = `
            <svg viewBox="0 0 360 150" role="img" aria-label="Ocho sitios comparten la misma cuota de CPU y RAM; tu web compite con los demás">
              <rect class="share__body" x="26" y="10" width="308" height="130" rx="14"></rect>
              ${sites.join('\n              ')}
              <rect class="share__quota" x="62" y="118" width="232" height="8" rx="4"></rect>
              <rect class="share__quota-fill" x="62" y="118" width="232" height="8" rx="4"></rect>
            </svg>`;

  const artVps = `
            <svg viewBox="0 0 360 150" role="img" aria-label="Una máquina con CPU y RAM reservadas para tu web, con capacidad libre">
              <rect class="share__body share__body--vps" x="26" y="10" width="308" height="130" rx="14"></rect>
              <rect class="share__site share__site--big" x="62" y="30" width="126" height="82" rx="10"></rect>
              ${slots.join('\n              ')}
              <rect class="share__gauge" x="62" y="118" width="232" height="8" rx="4"></rect>
              <rect class="share__gauge-fill" x="62" y="118" width="72" height="8" rx="4"></rect>
            </svg>`;

  const card = (side, tone) => {
    const data = copy[side];
    const facts = (data.facts || [])
      .map(
        (fact) => `<li><span>${esc(fact.label)}</span><b>${esc(fact.value)}</b></li>`
      )
      .join('\n              ');
    const legend = tone === 'vps'
      ? `<span><i class="share__swatch share__swatch--vps"></i>Tu web</span><span><i class="share__swatch share__swatch--free"></i>Capacidad libre</span>`
      : `<span><i class="share__swatch share__swatch--hot"></i>Tu web</span><span><i class="share__swatch"></i>Otros sitios</span>`;
    return `        <article class="share__card share__card--${tone} anim d${tone === 'vps' ? 3 : 2}">
          <h3 class="share__title${tone === 'vps' ? ' share__title--vps' : ''}">${esc(data.name)}</h3>
          <div class="share__art">${tone === 'vps' ? artVps : artShared}</div>
          <div class="share__legend">${legend}</div>
          <ul class="share__facts">
              ${facts}
          </ul>
        </article>`;
  };

  return stage(
    `${header(copy, 'h2', true)}
      <div class="share">
${card('shared', 'shared')}
        <span class="share__vs" aria-hidden="true">VS</span>
${card('vps', 'vps')}
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 12 · Tres VPS                                                      */
/* ------------------------------------------------------------------ */
function providers(slide, ctx) {
  const { copy } = slide;
  const items = copy.providers
    .map(
      (provider, i) => `        <article class="prov prov--${esc(provider.tone)} anim d${Math.min(i + 2, 4)}">
          <div class="prov__top">
            ${logo(ctx, provider.logo, 'prov__logo')}
            <span class="prov__name">${esc(provider.name)}</span>
            ${provider.crown ? ico('crown', 'prov__crown') : ''}
          </div>
          <span class="prov__tag">${esc(provider.tag)}</span>
          <div class="prov__price">${esc(provider.price)}<small>${esc(provider.note)}</small></div>
          <p class="prov__specs">${esc(provider.specs)}</p>
          <div class="prov__next">${ico('arrow-right')} <span>${esc(provider.next)}</span></div>
        </article>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="provs">
${items}
      </div>`,
    'stage stage--providers'
  );
}

/* ------------------------------------------------------------------ */
/* 13 · Cobertura                                                     */
/* ------------------------------------------------------------------ */
function coverage(slide, ctx) {
  const { copy } = slide;
  const W = 950;
  const H = 620;
  const p = copy.projection || {
    xScale: W / 360,
    xOffset: W / 2,
    yScale: -H / 180,
    yOffset: H / 2,
  };
  const project = (lon, lat) => ({
    x: p.xScale * Number(lon) + p.xOffset,
    y: p.yScale * Number(lat) + p.yOffset,
  });

  const allPoints = copy.points || [];
  const points = allPoints.filter((point) => point.tone !== 'home');
  const firstByName = {};
  points.forEach((point) => {
    if (!firstByName[point.name]) firstByName[point.name] = point;
  });

  const pin = (point) => {
    const base = project(point.lon, point.lat);
    const cx = base.x + (point.offset?.[0] || 0);
    const cy = base.y + (point.offset?.[1] || 0);
    const cls = `cov__pin cov__pin--${esc(point.tone)}`;
    if (point.tone === 'hetzner') {
      return `<rect class="${cls}" x="${(cx - 5).toFixed(1)}" y="${(cy - 5).toFixed(1)}" width="10" height="10" rx="1.8"></rect>`;
    }
    const r = point.tone === 'do' ? 6.8 : 5.8;
    return `<circle class="${cls}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}"></circle>`;
  };

  const home = copy.home || { name: 'República Dominicana', lon: -69.93, lat: 18.47 };
  const homePoint = project(home.lon, home.lat);

  const labels = allPoints
    .filter((point) => point.name === home.name && point.label)
    .map((point) => {
      const base = project(point.lon, point.lat);
      const cx = base.x + (point.offset?.[0] || 0) + (point.labelOffset?.[0] || 0);
      const cy = base.y + (point.offset?.[1] || 0) + (point.labelOffset?.[1] || 0);
      return `<text class="cov__label" x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" text-anchor="${esc(point.anchor || 'start')}">${esc(point.label)}</text>`;
    })
    .join('\n            ');

  const arcs = (copy.arcs || [])
    .map((name) => {
      const target = firstByName[name];
      if (!target) return '';
      const base = project(target.lon, target.lat);
      const tx = base.x + (target.offset?.[0] || 0);
      const ty = base.y + (target.offset?.[1] || 0);
      const mx = (homePoint.x + tx) / 2;
      const my = (homePoint.y + ty) / 2;
      const dx = tx - homePoint.x;
      const dy = ty - homePoint.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const bow = Math.min(26, len * 0.18);
      const cx = mx + nx * bow;
      const cy = my + ny * bow;
      return `<path class="cov__arc" d="M${homePoint.x.toFixed(1)} ${homePoint.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}"></path>`;
    })
    .join('\n            ');

  const pins = points.map(pin).join('\n            ');

  const rows = (copy.latam || [])
    .map(
      (row, i) => `            <li class="cov__row cov__row--${esc(row.tone)} anim d${Math.min(i + 2, 4)}">
              <span class="cov__row-head">
                <span class="cov__dot cov__dot--${esc(row.tone)}" aria-hidden="true"></span>
                <b>${esc(row.name)}</b>
                <span class="cov__row-value">${row.regions} ${row.regions === 1 ? 'región' : 'regiones'}</span>
              </span>
              <span class="cov__row-note">${esc(row.note)}</span>
            </li>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="cov">
        <div class="cov__mapcol">
          <div class="cov__map anim d2">
            <img class="cov__world" src="${ctx.asset('world-map.svg')}" alt="Mapa del mundo con las regiones de Vultr, DigitalOcean y Hetzner" />
            <svg class="cov__pins" viewBox="0 0 950 620" role="img" aria-label="República Dominicana y las regiones de Vultr, DigitalOcean y Hetzner sobre el mapa del mundo">
              ${arcs}
              <circle class="cov__pulse" cx="${homePoint.x.toFixed(1)}" cy="${homePoint.y.toFixed(1)}" r="7"></circle>
              <circle class="cov__pulse cov__pulse--late" cx="${homePoint.x.toFixed(1)}" cy="${homePoint.y.toFixed(1)}" r="7"></circle>
              <circle class="cov__pin cov__pin--home" cx="${homePoint.x.toFixed(1)}" cy="${homePoint.y.toFixed(1)}" r="5"></circle>
              ${pins}
              ${labels}
            </svg>
          </div>
        </div>
        <div class="cov__side">
          <div class="cov__lead anim d2">
            <span class="cov__lead-home">${ico('map-pin')} ${esc(home.name)}</span>
            <span class="cov__lead-near">${esc(copy.lead || '')}</span>
          </div>
          <div class="cov__chart anim d3">
            <span class="cov__chart-title">Regiones en América Latina</span>
            <ul class="cov__rows">
${rows}
            </ul>
          </div>
          <p class="cov__note anim d4">${esc(copy.note || '')}</p>
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 14 · Correo y puerto 25                                            */
/* ------------------------------------------------------------------ */
function mailgate(slide) {
  const { copy } = slide;
  const steps = copy.steps
    .map(
      (step, i) => `          <div class="mail__step anim d${Math.min(i + 2, 4)}">
            <span class="mail__step-icon">${ico(step.icon)}</span>
            <b>${esc(step.label)}</b>
            <span>${esc(step.text)}</span>
          </div>`
    )
    .join('\n');

  return stage(
    `      <div class="mail anim d1">
        <h2 class="title">${esc(copy.title)}</h2>
        <div class="mail__port">
          <span class="mail__num anim d1">${esc(copy.port)}</span>
          <span class="mail__state anim d2">${esc(copy.state)}</span>
        </div>
        <p class="sub mail__sub anim d2">${esc(copy.sub)}</p>
      </div>
      <div class="mail__body anim d3">
        <div class="mail__steps">
${steps}
          <div class="mail__ok anim d4">
            <span class="mail__step-icon">${ico('check')}</span>
            <b>${esc(copy.okTitle)}</b>
            <span>${esc(copy.okText)}</span>
          </div>
        </div>
      </div>`,
    'stage stage--center'
  );
}

/* ------------------------------------------------------------------ */
/* 15 · Escalera de precios                                           */
/* ------------------------------------------------------------------ */
function ladder(slide) {
  const { copy } = slide;
  const rows = copy.rows
    .map(
      (row, i) => `        <div class="ladder__row${row.hero ? ' is-hero' : ''} anim d${Math.min(i + 1, 4)}">
          <span class="ladder__tag">${esc(row.tag)}</span>
          <span class="ladder__price">${esc(row.price)}<small>/mes</small></span>
          <span class="ladder__spec">${esc(row.spec)}</span>
          <span class="ladder__track"><i style="--w:${Number(row.width).toFixed(1)}%"></i></span>
        </div>`
    )
    .join('\n');

  return stage(
    `${header(copy)}
      <div class="ladder">
${rows}
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 17 · Llave SSH                                                     */
/* ------------------------------------------------------------------ */
function ssh(slide) {
  const { copy } = slide;
  const show = copy.show || copy.copyCommand || '';
  const keyBlock = copy.example
    ? `
            <div class="ssh__key">
              <code>${esc(copy.example)}</code>
              <span class="ssh__copy">${ico('copy')} ${esc(copy.copyLabel || 'Copia esto')}</span>
            </div>`
    : '';
  return stage(
    `${header(copy, 'h2', true)}
      <div class="ssh">
        <div class="ssh__term anim d2">
          <div class="term__bar"><span></span><span></span><span></span></div>
          <div class="term__code term__code--two">
            <span class="term__line"><span class="term__prompt">$</span> ${esc(copy.command)}</span>
            <span class="term__line"><span class="term__prompt">$</span> ${esc(show)}</span>${keyBlock}
            <span class="term__line"><span class="term__prompt">$</span> ${esc(copy.connect)}</span>
          </div>
        </div>
        <div class="ssh__diagram anim d3">
          <div class="ssh__node ssh__node--local">
            ${ico('terminal')}
            <span>Tu máquina</span>
            <span class="ssh__keytag ssh__keytag--private">
              ${ico('lock')} ${esc(copy.private.label)}
            </span>
            <small>${esc(copy.private.text)}</small>
          </div>
          <div class="ssh__link" aria-hidden="true">
            <span class="ssh__link-line"></span>
            <span class="ssh__fly">${ico('key-round')}</span>
          </div>
          <div class="ssh__node ssh__node--server">
            ${ico('server')}
            <span>El VPS</span>
            <span class="ssh__keytag ssh__keytag--public">
              ${ico('key-round')} ${esc(copy.public.label)}
            </span>
            <small>${esc(copy.public.text)}</small>
          </div>
        </div>
        <ul class="ssh__points anim d4">
          ${copy.points.map((point) => `<li>${ico('check')} ${esc(point)}</li>`).join('\n          ')}
        </ul>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 18 · Usuario y SSH endurecido                                      */
/* ------------------------------------------------------------------ */
function sshuser(slide) {
  const { copy } = slide;
  const steps = copy.steps
    .map(
      (step, i) => `          <div class="user__step anim d${Math.min(i + 2, 4)}">
            <span class="user__num">${esc(step.num)}</span>
            <span class="user__icon">${ico(step.icon)}</span>
            <div class="user__copy">
              <b>${esc(step.label)}</b>
              <code>${esc(step.code)}</code>
            </div>
          </div>`
    )
    .join('\n');

  const lines = copy.config.lines
    .map((line) => `            <span class="term__line term__line--file">${esc(line)}</span>`)
    .join('\n');

  const editor = copy.config.editor || `nano ${copy.config.file}`;
  const validate = copy.config.validate
    ? `
            <span class="term__line"><span class="term__prompt">$</span> ${esc(copy.config.validate)}</span>`
    : '';

  return stage(
    `${header(copy, 'h2', true)}
      <div class="user">
        <div class="user__steps">
${steps}
          <div class="user__test anim d4">${ico('terminal')} <code>${esc(copy.test)}</code></div>
        </div>
        <div class="user__config anim d3">
          <div class="term__bar"><span></span><span></span><span></span></div>
          <div class="term__code term__code--tight">
            <span class="term__line"><span class="term__prompt">$</span> ${esc(editor)}</span>
${lines}${validate}
          </div>
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 19 · Práctica de terminal                                          */
/* ------------------------------------------------------------------ */
function terminal(slide) {
  const { copy } = slide;
  const lines = Array.isArray(copy.lines) ? copy.lines : [];

  const rows = lines
    .map((line, i) => {
      const item = typeof line === 'string' ? { cmd: line } : line || {};
      const kind =
        item.kind === 'file' ? 'file' :
        item.kind === 'comment' ? 'comment' :
        item.kind === 'out' ? 'out' :
        item.kind === 'shell' ? 'shell' : 'cmd';
      const prompt = kind === 'file' || kind === 'out' || kind === 'shell' ? '' : kind === 'comment' ? '#' : '$';
      return `          <div class="term__row term__row--${kind}" style="--i:${i}">
            <span class="term__prompt" aria-hidden="true">${prompt ? esc(prompt) : '&nbsp;'}</span>
            <span class="term__cmd">${esc(item.cmd || '')}</span>
          </div>`;
    })
    .join('\n');

  const noteCells = (copy.notes || []).map(
    (note) => `          <div class="practice__cell practice__cell--note">
            <span class="practice__cell-icon">${ico(note.icon || 'check')}</span>
            <p><b>${esc(note.title)}</b><span>${inline(note.text)}</span></p>
          </div>`
  );

  const checkCell = `          <div class="practice__cell practice__cell--check">
            <span class="practice__cell-icon">${ico('check')}</span>
            <p><b>Antes de seguir</b><span>${inline(copy.checkpoint)}</span></p>
          </div>`;

  const extraCells = [];
  if (copy.web) {
    extraCells.push(`          <div class="practice__cell practice__cell--extra">
            <span class="practice__cell-icon">${ico(copy.web.icon || 'globe')}</span>
            <p><b>${esc(copy.web.title)}</b><span>${inline(copy.web.text)}</span></p>
          </div>`);
  }
  if (copy.aside) {
    extraCells.push(`          <div class="practice__cell practice__cell--extra">
            <span class="practice__cell-icon">${ico(copy.aside.icon || 'arrow-right')}</span>
            <p><b>${esc(copy.aside.title)}</b><span>${inline(copy.aside.text)}</span></p>
          </div>`);
  }

  const cells = [...noteCells, checkCell, ...extraCells].slice(0, 4);
  const footClass = cells.length === 3 ? ' practice__foot--3' : '';

  return stage(
    `${header(copy, 'h2', true)}
      <div class="practice">
        <div class="practice__term anim d2">
          <div class="term__bar"><span></span><span></span><span></span></div>
          <div class="term__screen" role="group" aria-label="Secuencia de comandos">
${rows}
          </div>
        </div>
        <div class="practice__foot${footClass} anim d3">
${cells.join('\n')}
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 20 · Firewall                                                      */
/* ------------------------------------------------------------------ */
function firewall(slide) {
  const { copy } = slide;
  const ports = copy.ports
    .map(
      (port, i) => `          <div class="fw__port fw__port--${esc(port.tone)} anim d${Math.min(i + 1, 4)}">
            <span class="fw__num">${esc(port.port)}</span>
            <span class="fw__label">${esc(port.label)}</span>
            <span class="fw__state">${esc(port.state)}</span>
          </div>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="fw">
        <div class="fw__art anim d2">
          <div class="fw__ring"></div>
          ${ico('shield', 'fw__shield')}
          <span class="fw__scan"></span>
        </div>
        <div class="fw__ports">
${ports}
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 20 · CloudPanel                                                    */
/* ------------------------------------------------------------------ */
function cloudpanel(slide, ctx) {
  const { copy } = slide;
  const reqs = copy.requirements
    .map(
      (req, i) => `          <div class="panel__req anim d${Math.min(i + 2, 4)}">
            <span class="panel__req-icon">${ico(req.icon)}</span>
            <b>${esc(req.value)}</b><span>${esc(req.unit)}</span>
            <small>${esc(req.label)}</small>
          </div>`
    )
    .join('\n');

  const command = copy.command
    .map((line) => {
      const comment = String(line).trimStart().startsWith('#');
      return `<span${comment ? ' class="term__comment"' : ''}>${esc(line)}</span>`;
    })
    .join('\n            ');

  const stacks = (copy.stacks || [])
    .map(
      (stack) => `<li><span class="panel__stack-check" aria-hidden="true">✓</span> ${esc(stack)}</li>`
    )
    .join('\n                ');

  const stackBox = stacks
    ? `
            <div class="panel__stack">
              <span class="panel__stack-head">${esc(copy.stackTitle || 'Compatible con')}</span>
              <ul>
                ${stacks}
              </ul>
            </div>`
    : '';

  const includes = (copy.includes || [])
    .map(
      (item) => `<li><span class="panel__stack-check" aria-hidden="true">✓</span> ${esc(item)}</li>`
    )
    .join('\n                ');

  const includesBox = includes
    ? `
            <div class="panel__stack panel__stack--includes">
              <span class="panel__stack-head">${esc(copy.includesTitle || 'Incluye')}</span>
              <ul>
                ${includes}
              </ul>
            </div>`
    : '';

  const rootBadge = copy.rootBadge
    ? `<span class="term__badge">${ico('id-card')} ${esc(copy.rootBadge)}</span>`
    : '';

  const stats = copy.panel.stats
    .map(
      (stat) => `            <div class="panel__stat"><b>${ico('check')}</b><span>${esc(stat)}</span></div>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="panel">
        <div class="panel__left">
          <div class="panel__term anim d3">
            <div class="term__bar"><span></span><span></span><span></span>${rootBadge}</div>
            <pre class="term__code term__code--tight">
            ${command}
            </pre>${stackBox}${includesBox}
          </div>
        </div>
        <div class="panel__right anim d2">
          <div class="browser">
            <div class="browser__bar">
              <span class="browser__dots"><i></i><i></i><i></i></span>
              <span class="browser__url">${ico('lock')} ${esc(copy.panel.url)}</span>
            </div>
            <div class="browser__body">
              <div class="browser__brand">
                <img class="browser__logo" src="${ctx.asset('cloudpanel-logo.svg')}" alt="" />
                <b>${esc(copy.panel.brand)}</b>
              </div>
              <div class="browser__stats">
${stats}
              </div>
              <div class="browser__site">
                <span class="browser__site-name">${esc(copy.panel.site)}</span>
                <span class="browser__site-state">${ico('check')} ${esc(copy.panel.siteState)}</span>
              </div>
              <div class="browser__ports">${ico('network')} ${esc(copy.ports)}</div>
            </div>
          </div>
          <div class="panel__facts anim d3">
            <div class="panel__reqs">
${reqs}
            </div>
            <div class="panel__os">
              <b>${esc(copy.os)}</b>
              <span>${esc(copy.osNote)}</span>
            </div>
          </div>
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 21 · WordPress listo                                               */
/* ------------------------------------------------------------------ */
function wordpress(slide, ctx) {
  const { copy } = slide;
  const usage = Number(copy.usage) || 0;
  const filled = Math.round(usage);
  const blocks = Array.from({ length: 100 }, (_, i) => {
    const on = i < filled ? ' is-on' : '';
    return `<span class="wp__block${on}" style="--i:${i}"></span>`;
  }).join('');
  const reasons = (copy.reasons || [])
    .map(
      (reason, i) => `        <li class="wp__reason anim d${Math.min(i + 2, 4)}">
          <span class="wp__reason-icon">${ico(reason.icon)}</span>
          <div>
            <b>${esc(reason.title)}</b>
            <span>${esc(reason.text)}</span>
          </div>
        </li>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="wp">
        <div class="wp__brand anim d2">
          <img class="wp__mark" src="${ctx.asset('icons/si-wordpress.svg')}" alt="" />
          <b>${esc(copy.brand)}</b>
          <span class="wp__chip">${esc(copy.chip)}</span>
          <div class="wp__figure">
            <span class="wp__pct"><span class="count" data-count="${esc(copy.usage)}" data-decimals="1">${esc(String(copy.usage).replace('.', ','))}</span><small>%</small></span>
            <div class="wp__waffle" role="img" aria-label="WordPress está en el ${esc(String(copy.usage).replace('.', ','))} % de los sitios web: ${filled} de cada 100 bloques">
${blocks}
            </div>
          </div>
        </div>
        <ul class="wp__reasons">
${reasons}
        </ul>
      </div>`,
    'stage stage--wp'
  );
}

/* ------------------------------------------------------------------ */
/* 21b · WordPress gratis                                             */
/* ------------------------------------------------------------------ */
function wpfree(slide) {
  const { copy } = slide;
  const cards = (copy.options || [])
    .map(
      (opt, i) => `        <article class="wf__card wf__card--${esc(opt.tone)} anim d${i + 2}">
          <div class="wf__top">
            <span class="wf__label">${esc(opt.label)}</span>
            <span class="wf__badge">${esc(opt.badge)}</span>
          </div>
          <b class="wf__head">${esc(opt.head)}</b>
          <p class="wf__text">${esc(opt.text)}</p>
        </article>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="wf">
        <div class="wf__cards">
${cards}
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 22 · Costo a cinco años                                            */
/* ------------------------------------------------------------------ */
function costs(slide, ctx) {
  const { copy } = slide;
  const maxAnnual = Math.max(
    ...copy.rows.flatMap((row) => [row.renewal * 12, (row.promo ?? 0) * 12])
  );
  const maxTotal = Math.max(...copy.rows.map((row) => row.total60));

  const rows = copy.rows
    .map((row, i) => {
      const annual = row.renewal * 12;
      const promo = row.promo ? row.promo * 12 : 0;
      const promoBar = row.promo
        ? `<div class="tco__bar tco__bar--promo" style="--w:${pct(promo, maxAnnual).toFixed(1)}%"><i></i><b>${money(promo)}</b></div>`
        : '';
      const mark = row.logo
        ? logo(ctx, row.logo, 'tco__logo')
        : `<span class="tco__dot" aria-hidden="true"></span>`;
      return `        <div class="tco__row tco__row--${esc(row.tone)} anim d${Math.min(i + 1, 4)}">
          <div class="tco__name">
            ${mark}
            <div class="tco__brand"><b>${esc(row.name)}</b><span class="tco__meta">${esc(row.plan)} · <em>${money(row.renewal)}/mes</em></span></div>
          </div>
          <div class="tco__cell tco__cell--annual">
            ${promoBar}
            <div class="tco__bar tco__bar--real" style="--w:${pct(annual, maxAnnual).toFixed(1)}%"><i></i><b>${money(annual)}</b></div>
          </div>
          <div class="tco__cell tco__cell--total">
            <div class="tco__bar tco__bar--total" style="--w:${pct(row.total60, maxTotal).toFixed(1)}%"><i></i><b>${money(row.total60)}</b></div>
          </div>
        </div>`;
    })
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="tco">
        <div class="tco__head" aria-hidden="true">
          <span>Servicio</span>
          <span>Año 1 · promo y renovación</span>
          <span>5 años · 60 meses</span>
        </div>
${rows}
      </div>`,
    'stage stage--costs'
  );
}

/* ------------------------------------------------------------------ */
/* 16 · Veredicto                                                     */
/* ------------------------------------------------------------------ */
function power(slide) {
  const { copy } = slide;
  const r = 58;
  const circ = (2 * Math.PI * r).toFixed(1);

  const items = copy.rows
    .map((row, i) => {
      const from = Number(row.from ?? row.to) || 0;
      const to = Number(row.to ?? row.from) || 0;
      const offFrom = (circ * (1 - from / 100)).toFixed(1);
      const offTo = (circ * (1 - to / 100)).toFixed(1);
      const delay = (0.15 + i * 0.12).toFixed(2);
      const value = from === to ? String(from) : `${from}–${to}`;
      return `        <li class="power__item brand--${esc(row.tone)} anim d${Math.min(i + 2, 4)}">
          <div class="power__ring">
            <svg viewBox="0 0 140 140" aria-hidden="true">
              <circle class="power__track" cx="70" cy="70" r="${r}"></circle>
              <circle class="power__band" cx="70" cy="70" r="${r}" style="--circ:${circ}; --off:${offTo}; --delay:${delay}s"></circle>
              <circle class="power__fill" cx="70" cy="70" r="${r}" style="--circ:${circ}; --off:${offFrom}; --delay:${delay}s"></circle>
            </svg>
            <span class="power__center">
              <b>${esc(value)}<small>%</small></b>
              <i>${esc(row.center || 'del VPS')}</i>
            </span>
          </div>
          <b class="power__name">${esc(row.name)}</b>
          <span class="power__plan">${esc(row.plan)}</span>
        </li>`;
    })
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="power">
        <ul class="power__list">
${items}
        </ul>
        <div class="power__notes anim d4">
          <p class="power__note">${esc(copy.note)}</p>
          ${copy.caveat ? `<p class="power__caveat">${esc(copy.caveat)}</p>` : ''}
        </div>
      </div>`
  );
}

function verdict(slide) {
  const { copy } = slide;
  const columns = copy.columns
    .map(
      (column, i) => `        <div class="verdict__col verdict__col--${esc(column.tone)} anim d${i + 2}">
${column.tone === 'accent' ? '          <span class="verdict__frame" aria-hidden="true"></span>\n' : ''}          <div class="verdict__head">
            <h3>${esc(column.name)}</h3>
            <span>${esc(column.tag)}</span>
          </div>
          <ul class="verdict__list">
            ${column.points
              .map((point) => {
                const text = typeof point === 'string' ? point : point.text;
                const warn = typeof point === 'object' && point.tone === 'warn';
                const icon = warn ? point.icon || 'mail' : column.tone === 'accent' ? 'check' : 'arrow-right';
                return `<li${warn ? ' class="verdict__point--warn"' : ''}>${ico(icon)} ${esc(text)}</li>`;
              })
              .join('\n            ')}
          </ul>
        </div>`
    )
    .join('\n');

  const mail = copy.mail
    ? `      <div class="verdict__mail anim d4">
        <span class="verdict__mail-icon">${ico('mail')}</span>
        <div>
          <b>${esc(copy.mail.title)}</b>
          <span>${esc(copy.mail.text)}</span>
        </div>
      </div>`
    : '';

  return stage(
    `${header(copy, 'h2', true)}
      <div class="verdict">
${columns}
      </div>
${mail}
      <p class="verdict__decision anim d4">${esc(copy.decision)}</p>`
  );
}

/* ------------------------------------------------------------------ */
/* 23 · No estoy en contra del compartido                              */
/* ------------------------------------------------------------------ */
function tradeoff(slide) {
  const { copy } = slide;
  const options = (copy.options || [])
    .map(
      (option, i) => `        <article class="trade__card trade__card--${esc(option.tone)} anim d${i + 2}">
          <span class="trade__label">${ico(option.tone === 'vps' ? 'server' : 'building-complex')} ${esc(option.label)}</span>
          <h3 class="trade__head">${esc(option.head)}</h3>
          <p class="trade__text">${esc(option.text)}</p>
        </article>`
    )
    .join('\n');

  const [lead, ...tail] = copy.decision.split(':');
  const decision = tail.length
    ? `<b>${esc(lead)}</b>:${esc(tail.join(':'))}`
    : esc(copy.decision);

  return stage(
    `${header(copy, 'h2', true)}
      <div class="trade">
        ${options}
        <span class="trade__vs" aria-hidden="true">VS</span>
      </div>
      <p class="trade__decision anim d4">${decision}</p>`
  );
}

/* ------------------------------------------------------------------ */
/* 24 · Divide y vencerás                                             */
/* ------------------------------------------------------------------ */
function split(slide) {
  const { copy } = slide;
  const lanes = copy.lanes
    .map((lane, i) => {
      const body = lane.tools
        ? `          <ul class="split__tools">
${lane.tools
  .map(
    (tool) => `            <li><b>${esc(tool.name)}</b><span>${esc(tool.use)}</span></li>`
  )
  .join('\n')}
          </ul>`
        : `          <span class="split__text">${esc(lane.text)}</span>`;
      return `        <article class="split__lane${lane.tone === 'accent' ? ' split__lane--accent' : ''} anim d${Math.min(i + 1, 4)}">
          <span class="split__role">${ico(lane.icon)} ${esc(lane.role)}</span>
          <b class="split__name">${esc(lane.name)}</b>
${body}
        </article>`;
    })
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="split">
        <div class="split__rail" aria-hidden="true">
          <span class="split__rail-line"></span>
          <span class="split__rail-dot"></span>
        </div>
        <div class="split__lanes">
${lanes}
        </div>
      </div>`
  );
}

/* ------------------------------------------------------------------ */
/* 25 · Cierre                                                        */
/* ------------------------------------------------------------------ */
function closing(slide, ctx) {
  const { copy } = slide;
  return stage(
    `      <div class="closing">
        <div class="brand-closing anim">
          <img class="brand-closing__word brand-closing__word--dark" src="${ctx.asset('vibloner-logo-white.svg')}" alt="vibloner" width="988" height="341" />
          <img class="brand-closing__word brand-closing__word--light" src="${ctx.asset('vibloner-logo-colors.svg')}" alt="vibloner" width="988" height="341" />
        </div>
        <p class="closing__line anim d1">${esc(copy.line)} <b>${esc(copy.accent)}</b>.</p>
      </div>`,
    'stage stage--closing'
  );
}

/* ------------------------------------------------------------------ */
/* 18 · Qué puede fallar                                              */
/* ------------------------------------------------------------------ */
function troubleshoot(slide) {
  const { copy } = slide;
  const rows = copy.items
    .map(
      (item, i) => `        <div class="fail__row anim d${Math.min(i + 1, 4)}">
          <span class="fail__symptom">${ico(item.icon)} <b>${esc(item.label)}</b></span>
          <span class="fail__fix">${esc(item.text)}</span>
        </div>`
    )
    .join('\n');

  return stage(
    `${header(copy, 'h2', true)}
      <div class="fail">
        <div class="fail__head anim d1">
          <span>Síntoma</span>
          <span>Qué haces</span>
        </div>
${rows}
      </div>
      ${copy.note ? `<p class="fail__note anim d4">${esc(copy.note)}</p>` : ''}`
  );
}

const RENDERERS = {
  cover,
  statement,
  fit,
  route,
  domain,
  hosting,
  dns,
  cloudflare,
  requirements,
  renewals,
  math,
  vps,
  shared,
  providers,
  coverage,
  mailgate,
  ladder,
  troubleshoot,
  ssh,
  sshuser,
  terminal,
  firewall,
  cloudpanel,
  wordpress,
  wpfree,
  costs,
  power,
  verdict,
  tradeoff,
  split,
  closing,
};

export function renderSlide(slide, ctx) {
  const renderer = RENDERERS[slide.type];
  if (!renderer) throw new Error(`Tipo de lámina desconocido: ${slide.type}`);

  const classes = ['slide'];
  if (slide.type === 'cover') classes.push('slide--cover');
  if (slide.type === 'closing') classes.push('slide--closing');

  const dataSource = slide.source
    ? ` data-source="${esc(slide.source)}"`
    : '';
  const dataOptional = slide.optional ? ' data-optional="true"' : '';

  return `  <!-- ${String(slide.index).padStart(2, '0')} · ${esc(slide.title)} -->
  <section class="${classes.join(' ')}" data-key="${esc(slide.key)}" data-title="${esc(
    slide.title
  )}" aria-label="${esc(slide.title)}"${dataSource}${dataOptional}>
${renderer(slide, ctx)}
  </section>`;
}

export function renderSlides(spec, ctx) {
  return spec.slides.map((slide, i) => renderSlide({ ...slide, index: i + 1 }, ctx)).join('\n\n');
}
