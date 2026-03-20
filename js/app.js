// ─── app.js — estado, tabela, filtros, ordenação ────────────────────────────

const app = (() => {
  // ── Estado ────────────────────────────────────────────────────────────────
  const state = {
    mode:         'ipi',   // 'alvara' | 'ipi'
    brandFilter:  new Set(),  // conjunto de marcas ativas (vazio = todas)
    typeFilter:   new Set(),  // conjunto de tipos ativos (vazio = todos)
    searchQuery:  '',
    sortCol:      'valorFinal',
    sortDir:      'asc',
    selectedCars: new Set(),  // ids selecionados para comparar
  };

  // ── Formatação ────────────────────────────────────────────────────────────

  function fmt(v) {
    if (v == null) return '—';
    return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  // ── Valor final e bônus segundo modo ─────────────────────────────────────

  function getValorFinal(car) {
    return state.mode === 'alvara' ? car.alvaraFinal : car.ipiIcmsFinal;
  }

  function getBonus(car) {
    if (state.mode === 'alvara') return car.alvaraBonus;
    // Modo IPI+ICMS: desconto total = remoção de IPI/ICMS + bônus de fábrica
    return car.ipiIcmsFinal != null ? car.precoPublico - car.ipiIcmsFinal : null;
  }

  // ── Filtros e sort ────────────────────────────────────────────────────────

  function getFilteredSortedCars() {
    let list = [...CARS];

    if (state.brandFilter.size > 0) {
      list = list.filter(c => state.brandFilter.has(c.marca));
    }
    if (state.typeFilter.size > 0) {
      list = list.filter(c => state.typeFilter.has(c.tipo));
    }
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      list = list.filter(c =>
        c.marca.toLowerCase().includes(q)  ||
        c.modelo.toLowerCase().includes(q) ||
        c.versao.toLowerCase().includes(q)
      );
    }

    const dir = state.sortDir === 'asc' ? 1 : -1;

    list.sort((a, b) => {
      let va, vb;
      switch (state.sortCol) {
        case 'valorFinal':
          va = getValorFinal(a) ?? Infinity;
          vb = getValorFinal(b) ?? Infinity;
          break;
        case 'desconto':
          va = (a.precoPublico - (getValorFinal(a) ?? a.precoPublico)) / a.precoPublico;
          vb = (b.precoPublico - (getValorFinal(b) ?? b.precoPublico)) / b.precoPublico;
          break;
        case 'precoPublico':
          va = a.precoPublico; vb = b.precoPublico;
          break;
        default:
          va = (a[state.sortCol] || '').toString().toLowerCase();
          vb = (b[state.sortCol] || '').toString().toLowerCase();
          if (va < vb) return -1 * dir;
          if (va > vb) return  1 * dir;
          return 0;
      }
      return (va - vb) * dir;
    });

    return list;
  }

  // ── Menor valor final por marca (para highlight) ──────────────────────────

  function buildLowestByBrand(cars) {
    const map = {};
    for (const car of CARS) {   // calcula sobre todos, não só os filtrados
      const v = getValorFinal(car);
      if (v == null) continue;
      if (map[car.marca] == null || v < map[car.marca]) {
        map[car.marca] = v;
      }
    }
    return map;
  }

  // ── Renderiza tabela ──────────────────────────────────────────────────────

  function renderTable() {
    const cars      = getFilteredSortedCars();
    const lowestMap = buildLowestByBrand();
    const tbody     = document.getElementById('tableBody');

    if (cars.length === 0) {
      tbody.innerHTML = `<tr><td colspan="12" class="empty-row">Nenhum carro encontrado com esses filtros.</td></tr>`;
      updateSortHeaders();
      return;
    }

    tbody.innerHTML = cars.map((car, idx) => {
      const valorFinal = getValorFinal(car);
      const bonus      = getBonus(car);
      const desconto   = valorFinal != null
        ? ((car.precoPublico - valorFinal) / car.precoPublico * 100).toFixed(1)
        : '—';
      const isLowest   = valorFinal != null && lowestMap[car.marca] === valorFinal;
      const isSelected = state.selectedCars.has(car.id);

      const brandColor = BRAND_COLORS[car.marca] || {};
      const typeColor  = TYPE_COLORS[car.tipo]   || {};

      // Bônus cell
      let bonusCell;
      if (bonus != null && bonus > 0) {
        bonusCell = `<td class="td-mono green">− ${fmt(bonus)}</td>`;
      } else {
        bonusCell = `<td class="td-mono muted">—</td>`;
      }

      // Valor final cell
      let finalCell;
      if (valorFinal == null) {
        finalCell = `<td class="td-mono muted">N/D</td>`;
      } else if (isLowest) {
        finalCell = `<td class="td-mono td-final td-best" title="Menor valor desta marca">${fmt(valorFinal)} 🏆</td>`;
      } else {
        finalCell = `<td class="td-mono td-final">${fmt(valorFinal)}</td>`;
      }

      return `
        <tr class="car-row ${isSelected ? 'row-selected' : ''} ${idx % 2 === 1 ? 'row-odd' : ''}" data-id="${car.id}">
          <td class="td-check">
            <input type="checkbox" class="car-checkbox"
              data-id="${car.id}"
              ${isSelected ? 'checked' : ''}
              onchange="app.toggleCarSelection(${car.id})"
              title="Selecionar para comparar">
          </td>
          <td>
            <span class="badge-brand" style="background:${brandColor.bg};color:${brandColor.text};border-color:${brandColor.border}">
              ${car.marca}
            </span>
          </td>
          <td class="td-modelo">${car.modelo}</td>
          <td class="td-versao">${car.versao}</td>
          <td class="td-motor">${car.motor} · ${car.cambio}</td>
          <td>
            <span class="badge-type" style="background:${typeColor.bg};color:${typeColor.text};border-color:${typeColor.border}">
              ${car.tipo}
            </span>
          </td>
          <td class="td-ano">${car.ano}</td>
          <td class="td-mono">${fmt(car.precoPublico)}</td>
          ${bonusCell}
          ${finalCell}
          <td class="td-mono ${valorFinal != null ? 'green' : 'muted'}">${valorFinal != null ? desconto + '%' : '—'}</td>
          <td class="td-actions">
            <button class="btn-details" onclick="modal.open(${car.id})" title="Ver detalhes">
              Detalhes
            </button>
          </td>
        </tr>`;
    }).join('');

    updateSortHeaders();
  }

  // ── Atualiza ícones de sort no header ─────────────────────────────────────

  function updateSortHeaders() {
    document.querySelectorAll('th.sortable').forEach(th => {
      const col = th.dataset.col;
      const icon = th.querySelector('.sort-icon');
      if (!icon) return;
      if (col === state.sortCol) {
        icon.textContent = state.sortDir === 'asc' ? '↑' : '↓';
        th.classList.add('sort-active');
      } else {
        icon.textContent = '↕';
        th.classList.remove('sort-active');
      }
    });
  }

  // ── Renderiza chips de filtro ─────────────────────────────────────────────

  function renderFilters() {
    const brands = [...new Set(CARS.map(c => c.marca))];
    const types  = [...new Set(CARS.map(c => c.tipo))];

    const brandChips = document.getElementById('brandChips');
    brandChips.innerHTML = brands.map(brand => {
      const active = state.brandFilter.size === 0 || state.brandFilter.has(brand);
      const bc = BRAND_COLORS[brand] || {};
      return `
        <button class="chip ${state.brandFilter.has(brand) ? 'chip-active' : ''}"
          onclick="app.toggleBrandFilter('${brand}')"
          style="${state.brandFilter.has(brand) ? `background:${bc.bg};color:${bc.text};border-color:${bc.border}` : ''}">
          ${brand}
        </button>`;
    }).join('');

    const typeChips = document.getElementById('typeChips');
    typeChips.innerHTML = types.map(tipo => {
      const tc = TYPE_COLORS[tipo] || {};
      return `
        <button class="chip ${state.typeFilter.has(tipo) ? 'chip-active' : ''}"
          onclick="app.toggleTypeFilter('${tipo}')"
          style="${state.typeFilter.has(tipo) ? `background:${tc.bg};color:${tc.text};border-color:${tc.border}` : ''}">
          ${tipo}
        </button>`;
    }).join('');
  }

  // ── Botão flutuante de comparar ───────────────────────────────────────────

  function updateCompareFloat() {
    const count = state.selectedCars.size;
    const btn   = document.getElementById('compareFloat');
    const label = document.getElementById('compareCount');
    if (count >= 2) {
      btn.style.display = 'block';
      label.textContent = count;
    } else {
      btn.style.display = 'none';
    }
  }

  // ── Persistência localStorage ─────────────────────────────────────────────

  function saveState() {
    try {
      localStorage.setItem('taxiApp_mode',        state.mode);
      localStorage.setItem('taxiApp_brandFilter', JSON.stringify([...state.brandFilter]));
      localStorage.setItem('taxiApp_typeFilter',  JSON.stringify([...state.typeFilter]));
      localStorage.setItem('taxiApp_sortCol',     state.sortCol);
      localStorage.setItem('taxiApp_sortDir',     state.sortDir);
    } catch (_) {}
  }

  function loadState() {
    try {
      const mode = localStorage.getItem('taxiApp_mode');
      if (mode) state.mode = mode;

      const bf = localStorage.getItem('taxiApp_brandFilter');
      if (bf) state.brandFilter = new Set(JSON.parse(bf));

      const tf = localStorage.getItem('taxiApp_typeFilter');
      if (tf) state.typeFilter = new Set(JSON.parse(tf));

      const sc = localStorage.getItem('taxiApp_sortCol');
      if (sc) state.sortCol = sc;

      const sd = localStorage.getItem('taxiApp_sortDir');
      if (sd) state.sortDir = sd;
    } catch (_) {}
  }

  // ── Sincroniza botões de modo ─────────────────────────────────────────────

  function syncModeButtons() {
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
  }

  // ── Ações públicas ────────────────────────────────────────────────────────

  function setMode(mode) {
    state.mode = mode;
    syncModeButtons();
    renderTable();
    saveState();
  }

  function sort(col) {
    if (state.sortCol === col) {
      state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      state.sortCol = col;
      state.sortDir = 'asc';
    }
    renderTable();
    saveState();
  }

  function toggleBrandFilter(brand) {
    if (state.brandFilter.has(brand)) {
      state.brandFilter.delete(brand);
    } else {
      state.brandFilter.add(brand);
    }
    renderFilters();
    renderTable();
    saveState();
  }

  function toggleTypeFilter(tipo) {
    if (state.typeFilter.has(tipo)) {
      state.typeFilter.delete(tipo);
    } else {
      state.typeFilter.add(tipo);
    }
    renderFilters();
    renderTable();
    saveState();
  }

  function setSearch(value) {
    state.searchQuery = value.trim();
    document.getElementById('searchClear').style.display = state.searchQuery ? 'flex' : 'none';
    renderTable();
  }

  function clearSearch() {
    state.searchQuery = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('searchClear').style.display = 'none';
    renderTable();
  }

  function clearFilters() {
    state.brandFilter.clear();
    state.typeFilter.clear();
    clearSearch();
    renderFilters();
    renderTable();
    saveState();
  }

  function toggleCarSelection(id) {
    if (state.selectedCars.has(id)) {
      state.selectedCars.delete(id);
    } else {
      if (state.selectedCars.size >= 3) {
        alert('Selecione no máximo 3 carros para comparar.');
        // re-render para desmarcar o checkbox
        renderTable();
        return;
      }
      state.selectedCars.add(id);
    }
    renderTable();
    updateCompareFloat();
  }

  // ── Init ──────────────────────────────────────────────────────────────────

  function init() {
    loadState();
    syncModeButtons();
    renderFilters();
    renderTable();
    updateCompareFloat();

    // Fecha drawer com Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        modal.close();
        modal.closeComparator();
      }
    });
  }

  // ── API pública ───────────────────────────────────────────────────────────
  return {
    state,
    init,
    setMode,
    sort,
    toggleBrandFilter,
    toggleTypeFilter,
    clearFilters,
    toggleCarSelection,
    getValorFinal,
    getBonus,
    setSearch,
    clearSearch,
  };
})();

// Inicializa quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => app.init());
