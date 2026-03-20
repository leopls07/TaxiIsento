// ─── modal.js — lógica de modais (drawer de detalhes e comparador) ──────────

const modal = (() => {
  // ── Helpers ──────────────────────────────────────────────────────────────

  function fmt(v) {
    if (v == null) return '—';
    return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function renderStars(n) {
    let html = '<span class="stars">';
    for (let i = 1; i <= 5; i++) {
      html += `<span class="star ${i <= n ? 'filled' : ''}">★</span>`;
    }
    html += '</span>';
    return html;
  }

  function getTechKey(car) {
    return `${car.marca}_${car.modelo}`;
  }

  function getConsumo(tech, car) {
    const c = tech.consumo;
    if (!c) return null;
    // Elétrico
    if (c.Elétrico) return c.Elétrico;
    // Híbrido
    if (car.tipo === 'Híbrido' && c.Híbrido) return c.Híbrido;
    // Turbo (motor contém "Turbo")
    if (car.motor && car.motor.includes('Turbo') && c.Turbo) return c.Turbo;
    // Flex padrão
    if (c.Flex) return c.Flex;
    return c.default || Object.values(c)[0];
  }

  function getPotencia(tech, car) {
    if (!tech.potencia) return null;
    // Tenta pela chave exata do motor
    if (tech.potencia[car.motor]) return tech.potencia[car.motor];
    // Fallback: primeiro valor disponível
    return Object.values(tech.potencia)[0];
  }

  function getCustoPorKm(tech, car) {
    if (!tech.custoPorKm) return 0.30;
    const m = tech.custoPorKm;
    if (car.tipo === 'Elétrico' && m.Elétrico) return m.Elétrico;
    if (car.tipo === 'Híbrido' && m.Híbrido) return m.Híbrido;
    return m.Flex || m.default || 0.30;
  }

  // ── Cálculo de breakeven ──────────────────────────────────────────────────
  // Premissas:
  //   Receita média por km rodado: R$ 2,50
  //   Custo variável por km (combustível + manutenção):
  //     Flex:    R$ 0,90  →  líquido R$ 1,60 / km
  //     Híbrido: R$ 0,55  →  líquido R$ 1,95 / km
  //     Elétrico:R$ 0,30  →  líquido R$ 2,20 / km
  //   Quilometragem anual típica de táxi: 60 000 km

  function calcBreakeven(car, valorFinal) {
    const revenuePerKm = 2.50;
    const costMap = { Flex: 0.90, Híbrido: 0.55, Elétrico: 0.30 };
    const costPerKm = costMap[car.tipo] || 0.90;
    const netPerKm = revenuePerKm - costPerKm;
    const kmPerYear = 60000;

    const breakevenKm   = Math.round(valorFinal / netPerKm);
    const breakevenYears = (valorFinal / (netPerKm * kmPerYear)).toFixed(1);

    return { breakevenKm, breakevenYears, netPerKm, costPerKm };
  }

  // ── HTML do drawer de detalhes ────────────────────────────────────────────

  function buildDetailsHTML(car, valorFinal, bonus, mode) {
    const tech = TECH_DETAILS[getTechKey(car)];
    const consumo   = tech ? getConsumo(tech, car)     : null;
    const potencia  = tech ? getPotencia(tech, car)    : null;
    const bk        = calcBreakeven(car, valorFinal);
    const desconto  = ((car.precoPublico - valorFinal) / car.precoPublico * 100).toFixed(1);

    const typeColor = TYPE_COLORS[car.tipo] || {};
    const brandColor = BRAND_COLORS[car.marca] || {};

    // Consumo / autonomia
    let consumoHTML = '';
    if (consumo) {
      if (consumo.unidade === 'km/kWh') {
        consumoHTML = `
          <div class="spec-item"><span class="spec-label">Consumo cidade</span><span class="spec-val mono">${consumo.cidade} km/kWh</span></div>
          <div class="spec-item"><span class="spec-label">Consumo estrada</span><span class="spec-val mono">${consumo.estrada} km/kWh</span></div>
          <div class="spec-item"><span class="spec-label">Autonomia estimada</span><span class="spec-val mono">${consumo.autonomia || '—'} km</span></div>`;
      } else {
        consumoHTML = `
          <div class="spec-item"><span class="spec-label">Consumo cidade</span><span class="spec-val mono">${consumo.cidade} km/l</span></div>
          <div class="spec-item"><span class="spec-label">Consumo estrada</span><span class="spec-val mono">${consumo.estrada} km/l</span></div>`;
      }
    }

    const portaMalasLabel = tech && tech.portaMalasLabel ? tech.portaMalasLabel : 'porta-malas';

    return `
      <div class="drawer-header">
        <div>
          <div class="drawer-badges">
            <span class="badge-brand" style="background:${brandColor.bg};color:${brandColor.text};border-color:${brandColor.border}">${car.marca}</span>
            <span class="badge-type" style="background:${typeColor.bg};color:${typeColor.text};border-color:${typeColor.border}">${car.tipo}</span>
          </div>
          <h2 class="drawer-title">${car.modelo}</h2>
          <p class="drawer-versao">${car.versao} · ${car.motor} · ${car.cambio} · ${car.ano}</p>
        </div>
        ${tech ? renderStars(tech.notaTaxi) + `<span class="stars-label">${tech.notaTaxi}/5 para táxi</span>` : ''}
      </div>

      ${tech ? `<p class="drawer-justificativa">${tech.justificativa}</p>` : ''}

      <div class="detail-section">
        <h4 class="section-title">Valores</h4>
        <div class="price-block">
          <div class="price-row">
            <span>Preço público</span>
            <span class="mono strike">${fmt(car.precoPublico)}</span>
          </div>
          ${bonus != null && car.ipiIcmsBase != null && mode === 'ipi' ? `
            <div class="price-row"><span>Redução IPI + ICMS</span><span class="mono green">− ${fmt(car.precoPublico - car.ipiIcmsBase)}</span></div>
            <div class="price-row"><span>Bônus de fábrica</span><span class="mono green">− ${fmt(car.ipiIcmsBonus)}</span></div>
            <div class="price-row sub-total"><span>Total de isenção</span><span class="mono green">− ${fmt(bonus)}</span></div>
          ` : bonus != null ? `<div class="price-row"><span>Bônus / isenção</span><span class="mono green">− ${fmt(bonus)}</span></div>` : ''}
          <div class="price-row final">
            <span>Valor final</span>
            <span class="mono amber">${fmt(valorFinal)}</span>
          </div>
          <div class="price-row">
            <span>Desconto</span>
            <span class="mono green">${desconto}%</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="section-title">Especificações técnicas</h4>
        <div class="specs-grid">
          ${consumoHTML}
          ${tech ? `<div class="spec-item"><span class="spec-label">Porta-malas</span><span class="spec-val mono">${tech.portaMalas}L <small>(${portaMalasLabel})</small></span></div>` : ''}
          ${potencia != null ? `<div class="spec-item"><span class="spec-label">Potência</span><span class="spec-val mono">${potencia} cv</span></div>` : ''}
          ${tech ? `<div class="spec-item"><span class="spec-label">Desvalorização ~3 anos</span><span class="spec-val mono warn">${tech.desvalorizacao3anos}%</span></div>` : ''}
        </div>
      </div>

      ${tech ? `
      <div class="detail-section">
        <h4 class="section-title">Avaliação para táxi</h4>
        <div class="bullets-cols">
          <div>
            <p class="bullet-heading green">Pontos fortes</p>
            <ul class="bullet-list">
              ${tech.pontosFortres.map(p => `<li>${p}</li>`).join('')}
            </ul>
          </div>
          <div>
            <p class="bullet-heading warn">Pontos de atenção</p>
            <ul class="bullet-list">
              ${tech.pontosAtencao.map(p => `<li>${p}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>` : ''}

      <div class="detail-section breakeven-section">
        <h4 class="section-title">Breakeven estimado</h4>
        <div class="breakeven-grid">
          <div class="breakeven-card">
            <span class="bk-val mono">${bk.breakevenKm.toLocaleString('pt-BR')} km</span>
            <span class="bk-label">para amortizar o veículo</span>
          </div>
          <div class="breakeven-card">
            <span class="bk-val mono">${bk.breakevenYears} anos</span>
            <span class="bk-label">a 60 000 km/ano</span>
          </div>
          <div class="breakeven-card">
            <span class="bk-val mono">R$ ${bk.netPerKm.toFixed(2)}/km</span>
            <span class="bk-label">receita líquida</span>
          </div>
        </div>
        <p class="bk-note">Premissas: receita média R$2,50/km · custo variável R$${bk.costPerKm.toFixed(2)}/km (${car.tipo}) · 60 000 km/ano</p>
      </div>
    `;
  }

  // ── HTML do modal comparador ───────────────────────────────────────────────

  function buildComparatorHTML(cars, mode) {
    const getVal  = (car) => app.getValorFinal(car);
    const getBonus = (car) => app.getBonus(car);

    const rows = [
      { label: 'Marca',     fn: c => `<span class="badge-brand" style="background:${BRAND_COLORS[c.marca]?.bg};color:${BRAND_COLORS[c.marca]?.text};border-color:${BRAND_COLORS[c.marca]?.border}">${c.marca}</span>` },
      { label: 'Modelo',    fn: c => c.modelo },
      { label: 'Versão',    fn: c => c.versao },
      { label: 'Motor',     fn: c => c.motor },
      { label: 'Câmbio',    fn: c => c.cambio },
      { label: 'Tipo',      fn: c => `<span class="badge-type" style="background:${TYPE_COLORS[c.tipo]?.bg};color:${TYPE_COLORS[c.tipo]?.text};border-color:${TYPE_COLORS[c.tipo]?.border}">${c.tipo}</span>` },
      { label: 'Ano',       fn: c => c.ano },
      { label: 'Preço público', fn: c => `<span class="mono">${fmt(c.precoPublico)}</span>`, numeric: true },
      { label: 'Bônus/Isenção', fn: c => `<span class="mono green">${getBonus(c) != null ? '− ' + fmt(getBonus(c)) : '<em>direto</em>'}</span>` },
      { label: 'Valor final', fn: c => `<span class="mono amber">${fmt(getVal(c))}</span>`, highlight: true },
      { label: '% Desconto',  fn: c => {
          const d = ((c.precoPublico - getVal(c)) / c.precoPublico * 100).toFixed(1);
          return `<span class="mono green">${d}%</span>`;
        }
      },
    ];

    // specs
    const specRows = [
      { label: 'Consumo cidade', fn: c => {
          const tech = TECH_DETAILS[`${c.marca}_${c.modelo}`];
          if (!tech) return '—';
          const con = getConsumo(tech, c);
          if (!con) return '—';
          return `<span class="mono">${con.cidade} ${con.unidade}</span>`;
        }
      },
      { label: 'Consumo estrada', fn: c => {
          const tech = TECH_DETAILS[`${c.marca}_${c.modelo}`];
          if (!tech) return '—';
          const con = getConsumo(tech, c);
          if (!con || !con.estrada) return '—';
          return `<span class="mono">${con.estrada} ${con.unidade}</span>`;
        }
      },
      { label: 'Porta-malas', fn: c => {
          const tech = TECH_DETAILS[`${c.marca}_${c.modelo}`];
          if (!tech) return '—';
          return `<span class="mono">${tech.portaMalas}L</span>`;
        }
      },
      { label: 'Potência', fn: c => {
          const tech = TECH_DETAILS[`${c.marca}_${c.modelo}`];
          if (!tech) return '—';
          const p = getPotencia(tech, c);
          return p != null ? `<span class="mono">${p} cv</span>` : '—';
        }
      },
      { label: 'Desvalorização 3 anos', fn: c => {
          const tech = TECH_DETAILS[`${c.marca}_${c.modelo}`];
          return tech ? `<span class="mono warn">${tech.desvalorizacao3anos}%</span>` : '—';
        }
      },
      { label: 'Nota para táxi', fn: c => {
          const tech = TECH_DETAILS[`${c.marca}_${c.modelo}`];
          return tech ? renderStars(tech.notaTaxi) : '—';
        }
      },
      { label: 'Breakeven (km)', fn: c => {
          const bk = calcBreakeven(c, getVal(c));
          return `<span class="mono">${bk.breakevenKm.toLocaleString('pt-BR')} km</span>`;
        }
      },
      { label: 'Breakeven (anos)', fn: c => {
          const bk = calcBreakeven(c, getVal(c));
          return `<span class="mono">${bk.breakevenYears} anos</span>`;
        }
      },
    ];

    const colWidth = `${Math.floor(80 / cars.length)}%`;

    let html = `
      <h2 class="comp-title">Comparativo de ${cars.length} carros</h2>
      <div class="comp-table-wrap">
        <table class="comp-table">
          <thead>
            <tr>
              <th class="comp-th-label"></th>
              ${cars.map(c => `<th style="width:${colWidth}"><div class="comp-car-head">${c.marca}<br><strong>${c.modelo}</strong><br><small>${c.versao}</small></div></th>`).join('')}
            </tr>
          </thead>
          <tbody>
            <tr class="comp-section-row"><td colspan="${cars.length + 1}">Dados de compra</td></tr>
            ${rows.map(row => `
              <tr class="${row.highlight ? 'comp-highlight-row' : ''}">
                <td class="comp-row-label">${row.label}</td>
                ${cars.map(c => `<td class="comp-cell">${row.fn(c)}</td>`).join('')}
              </tr>`).join('')}
            <tr class="comp-section-row"><td colspan="${cars.length + 1}">Especificações técnicas</td></tr>
            ${specRows.map(row => `
              <tr>
                <td class="comp-row-label">${row.label}</td>
                ${cars.map(c => `<td class="comp-cell">${row.fn(c)}</td>`).join('')}
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;

    return html;
  }

  // ── Helpers locais reutilizados no build ──────────────────────────────────
  function getConsumo(tech, car) {
    const c = tech.consumo;
    if (!c) return null;
    if (c.Elétrico) return c.Elétrico;
    if (car.tipo === 'Híbrido' && c.Híbrido) return c.Híbrido;
    if (car.motor && car.motor.includes('Turbo') && c.Turbo) return c.Turbo;
    if (c.Flex) return c.Flex;
    return c.default || Object.values(c)[0];
  }

  function getPotencia(tech, car) {
    if (!tech.potencia) return null;
    if (tech.potencia[car.motor]) return tech.potencia[car.motor];
    return Object.values(tech.potencia)[0];
  }

  // ── API pública ───────────────────────────────────────────────────────────

  function open(carId) {
    const car = CARS.find(c => c.id === carId);
    if (!car) return;

    const valorFinal = app.getValorFinal(car);
    const bonus      = app.getBonus(car);

    document.getElementById('drawerContent').innerHTML = buildDetailsHTML(car, valorFinal, bonus, app.state.mode);
    document.getElementById('detailsDrawer').classList.add('open');
    document.getElementById('overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    document.getElementById('detailsDrawer').classList.remove('open');
    document.getElementById('overlay').classList.remove('active');
    document.body.style.overflow = '';
  }

  function openComparator() {
    const selectedIds = [...app.state.selectedCars];
    if (selectedIds.length < 2) return;

    const cars = selectedIds.map(id => CARS.find(c => c.id === id)).filter(Boolean);
    document.getElementById('compContent').innerHTML = buildComparatorHTML(cars);
    document.getElementById('compModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeComparator() {
    document.getElementById('compModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  return { open, close, openComparator, closeComparator };
})();
