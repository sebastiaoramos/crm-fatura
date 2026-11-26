// Lista oficial dos meses em português conforme a planilha Fatura 3.0
    const MESES = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];

    // Dados iniciais extraídos diretamente da planilha "Fatura 3.0" do Google Drive
    const INITIAL_DATA = [
      { ordem: 1, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Cleides', produto: 'Fogão', loja: 'Magalu (Inter)', parcela: '4 de 10', valor: 181.03, dataVenc: '07/09/2023', dataPg: '11/09/2023', situacao: 'Vencido', valorPago: 181.03, status: 'Pago', obs: '' },
      { ordem: 2, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Cleides', produto: 'Sutiã', loja: 'Hibisco', parcela: '2 de 3', valor: 13.30, dataVenc: '07/09/2023', dataPg: '01/09/2023', situacao: 'Vencido', valorPago: 13.30, status: 'Pago', obs: '' },
      { ordem: 3, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Euza', produto: 'Mala', loja: 'Shopbolsas', parcela: '2 de 5', valor: 77.60, dataVenc: '07/09/2023', dataPg: '12/09/2023', situacao: 'Vencido', valorPago: 77.60, status: 'Pago', obs: '' },
      { ordem: 4, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Delaide', produto: 'Ventilador', loja: 'Mateus', parcela: '3 de 3', valor: 46.33, dataVenc: '07/09/2023', dataPg: '30/08/2023', situacao: 'Vencido', valorPago: 46.33, status: 'Pago', obs: '' },
      { ordem: 5, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Delaide', produto: 'Calcinhas', loja: 'Hibisco', parcela: '2 de 3', valor: 70.67, dataVenc: '07/09/2023', dataPg: '30/08/2023', situacao: 'Vencido', valorPago: 70.67, status: 'Pago', obs: '' },
      { ordem: 6, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Delaide', produto: 'Perfumes', loja: 'O Boticário', parcela: '1 de 5', valor: 24.77, dataVenc: '07/09/2023', dataPg: '30/08/2023', situacao: 'Vencido', valorPago: 24.77, status: 'Pago', obs: '' },
      { ordem: 7, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Bia', produto: 'Perfumes', loja: 'O Boticário', parcela: '1 de 5', valor: 52.67, dataVenc: '07/09/2023', dataPg: '15/09/2023', situacao: 'Vencido', valorPago: 52.67, status: 'Pago', obs: '' },
      { ordem: 8, ano: 2023, mes: 'Outubro', dataCompra: '', cartao: '', cliente: 'Cleides', produto: 'Fogão', loja: 'Magalu (Inter)', parcela: '5 de 10', valor: 181.03, dataVenc: '07/10/2023', dataPg: '', situacao: 'Vencido', valorPago: 181.03, status: 'Pago', obs: '' },
      { ordem: 9, ano: 2023, mes: 'Outubro', dataCompra: '', cartao: '', cliente: 'Cleides', produto: 'Sutiã', loja: 'Hibisco', parcela: '3 de 3', valor: 13.30, dataVenc: '07/10/2023', dataPg: '01/09/2023', situacao: 'Vencido', valorPago: 13.30, status: 'Pago', obs: '' },
      { ordem: 10, ano: 2023, mes: 'Outubro', dataCompra: '', cartao: '', cliente: 'Euza', produto: 'Mala', loja: 'Shopbolsas', parcela: '3 de 5', valor: 77.60, dataVenc: '07/10/2023', dataPg: '', situacao: 'Vencido', valorPago: 77.60, status: 'Pago', obs: '' },
      { ordem: 14, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Sebastião', produto: 'Recarga Celular', loja: 'Vivo', parcela: '1 de 1', valor: 15.00, dataVenc: '07/09/2023', dataPg: '07/09/2023', situacao: 'Vencido', valorPago: 15.00, status: 'Pago', obs: '' },
      { ordem: 15, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Sebastião', produto: 'Liquidificador', loja: 'Americanas', parcela: '1 de 3', valor: 52.74, dataVenc: '07/09/2023', dataPg: '07/09/2023', situacao: 'Vencido', valorPago: 52.74, status: 'Pago', obs: '' },
      { ordem: 27, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Sebastião', produto: 'Impressora', loja: 'Americanas', parcela: '5 de 10', valor: 139.90, dataVenc: '07/09/2023', dataPg: '07/09/2023', situacao: 'Vencido', valorPago: 139.90, status: 'Pago', obs: '' },
      { ordem: 35, ano: 2024, mes: 'Janeiro', dataCompra: '', cartao: '', cliente: 'Bia', produto: 'Perfumes', loja: 'O Boticário', parcela: '5 de 5', valor: 52.67, dataVenc: '07/01/2024', dataPg: '04/01/2024', situacao: 'Vencido', valorPago: 52.67, status: 'Pago', obs: '' },
      { ordem: 38, ano: 2024, mes: 'Março', dataCompra: '', cartao: '', cliente: 'Cleides', produto: 'Fogão', loja: 'Magalu (Inter)', parcela: '10 de 10', valor: 181.03, dataVenc: '07/03/2024', dataPg: '11/03/2024', situacao: 'Vencido', valorPago: 181.03, status: 'Pago', obs: '' },
      { ordem: 64, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Delaide', produto: 'Colchão', loja: 'Liliani', parcela: '1 de 5', valor: 219.60, dataVenc: '07/09/2023', dataPg: '30/08/2023', situacao: 'Vencido', valorPago: 219.60, status: 'Pago', obs: '' },
      { ordem: 69, ano: 2023, mes: 'Setembro', dataCompra: '', cartao: '', cliente: 'Paulo César', produto: 'Celular Xaomi12', loja: 'GG Atacadao', parcela: '1 de 6', valor: 202.76, dataVenc: '07/09/2023', dataPg: '30/08/2023', situacao: 'Vencido', valorPago: 202.76, status: 'Pago', obs: '' },
      { ordem: 74, ano: 2024, mes: 'Fevereiro', dataCompra: '', cartao: '', cliente: 'Paulo César', produto: 'Celular Xaomi12', loja: 'GG Atacadao', parcela: '6 de 6', valor: 202.76, dataVenc: '07/02/2024', dataPg: '09/02/2024', situacao: 'Vencido', valorPago: 202.76, status: 'Pago', obs: '' },
      { ordem: 85, ano: 2023, mes: 'Outubro', dataCompra: '', cartao: '', cliente: 'Luiza', produto: 'Óculos', loja: 'Diniz', parcela: '1 de 3', valor: 100.00, dataVenc: '07/10/2023', dataPg: '', situacao: 'Vencido', valorPago: 100.00, status: 'Pago', obs: '' },
      { ordem: 91, ano: 2023, mes: 'Novembro', dataCompra: '', cartao: '', cliente: 'Cleber', produto: 'Guarda-Roupa', loja: 'Magalu (Inter)', parcela: '1 de 5', valor: 201.96, dataVenc: '07/11/2023', dataPg: '', situacao: 'Vencido', valorPago: 201.96, status: 'Pago', obs: '' },
      { ordem: 95, ano: 2024, mes: 'Março', dataCompra: '', cartao: '', cliente: 'Cleber', produto: 'Guarda-Roupa', loja: 'Magalu (Inter)', parcela: '5 de 5', valor: 201.96, dataVenc: '07/03/2024', dataPg: '28/02/2024', situacao: 'Vencido', valorPago: 201.96, status: 'Pago', obs: '' },
      { ordem: 96, ano: 2023, mes: 'Dezembro', dataCompra: '', cartao: '', cliente: 'Sebastião', produto: 'Macaxeira', loja: 'Frutaria Central', parcela: '1 de 1', valor: 10.00, dataVenc: '07/12/2023', dataPg: '07/12/2023', situacao: 'Vencido', valorPago: 10.00, status: 'Pago', obs: '' },
      { ordem: 97, ano: 2023, mes: 'Dezembro', dataCompra: '', cartao: '', cliente: 'Sebastião', produto: 'Frutas', loja: 'Mateus', parcela: '1 de 1', valor: 17.36, dataVenc: '07/12/2023', dataPg: '07/12/2023', situacao: 'Vencido', valorPago: 17.36, status: 'Pago', obs: '' },
      { ordem: 98, ano: 2023, mes: 'Dezembro', dataCompra: '', cartao: '', cliente: 'Sebastião', produto: 'Diversos', loja: 'Mariaritasoares', parcela: '1 de 1', valor: 11.00, dataVenc: '07/12/2023', dataPg: '07/12/2023', situacao: 'Vencido', valorPago: 11.00, status: 'Pago', obs: '' }
    ];

    // Estado da Aplicação
    let records = [];
    let currentStatusFilter = '';
    const SHEETS_URL_STORAGE_KEY = 'fatura_3_0_sheets_webapp_url';
    const DEFAULT_SHEETS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzom3q1nDhjAWM83CaTGEhv5Q1_jw88Q0rpph3MFkNr_05DAUTj1eWE274HGAP6Lxqamw/exec';
    let sheetsWebAppUrl = '';

    // Formatação de Moeda BRL
    function formatCurrency(val) {
      const num = parseFloat(val) || 0;
      return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    // Formatação de Data YYYY-MM-DD para DD/MM/YYYY
    function formatDateBR(isoDate) {
      if (!isoDate) return '';
      if (isoDate.includes('/')) return isoDate;
      const parts = isoDate.split('-');
      if (parts.length !== 3) return isoDate;
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    // Data atual formatada em DD/MM/YYYY
    function getTodayBR() {
      const now = new Date();
      const d = String(now.getDate()).padStart(2, '0');
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const y = now.getFullYear();
      return `${d}/${m}/${y}`;
    }

    // Sistema de Toast Notifications (sem alert())
    function showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      const colors = type === 'success'
        ? 'bg-slate-900 text-white border-emerald-500'
        : 'bg-rose-600 text-white border-rose-300';

      toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border-l-4 text-xs sm:text-sm font-medium transform transition-all duration-300 translate-y-2 opacity-0 ${colors}`;
      toast.innerHTML = `
        <i class="fa-solid ${type === 'success' ? 'fa-circle-check text-emerald-400' : 'fa-circle-exclamation'}"></i>
        <span>${message}</span>
      `;
      container.appendChild(toast);

      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
      });

      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    }

    // Carregar dados do LocalStorage ou iniciar com dados da planilha
    function loadData() {
      try {
        const saved = localStorage.getItem('fatura_3_0_crm_data');
        if (saved) {
          records = JSON.parse(saved);
        } else {
          records = [...INITIAL_DATA];
          saveData();
        }
      } catch (e) {
        records = [...INITIAL_DATA];
      }
    }

    // Salvar no LocalStorage
    function saveData() {
      try {
        localStorage.setItem('fatura_3_0_crm_data', JSON.stringify(records));
      } catch (e) {
        console.error('Erro ao salvar localmente:', e);
      }
    }

    // Carregar e atualizar estado visual da URL do Google Sheets
    function loadSheetsConfig() {
      try {
        const savedUrl = localStorage.getItem(SHEETS_URL_STORAGE_KEY);
        sheetsWebAppUrl = savedUrl === null ? DEFAULT_SHEETS_WEB_APP_URL : savedUrl.trim();
      } catch (e) {
        sheetsWebAppUrl = DEFAULT_SHEETS_WEB_APP_URL;
      }
      updateSheetsButtonState();
    }

    function updateSheetsButtonState() {
      const label = document.getElementById('sheets-btn-label');
      const btn = document.getElementById('sheets-connect-btn');
      if (!label || !btn) return;

      if (sheetsWebAppUrl) {
        label.textContent = 'Sheets Conectado';
        btn.className = 'inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 border border-emerald-600 shadow-sm transition';
      } else {
        label.textContent = 'Conectar Sheets';
        btn.className = 'inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition';
      }
    }

    function openSheetsModal() {
      document.getElementById('sheets-webapp-url').value = sheetsWebAppUrl;
      switchSheetsTab('url');
      document.getElementById('sheets-modal').classList.remove('hidden');
    }

    function closeSheetsModal() {
      document.getElementById('sheets-modal').classList.add('hidden');
    }

    function switchSheetsTab(tab) {
      const btnUrl = document.getElementById('tab-sheets-url');
      const btnCode = document.getElementById('tab-sheets-code');
      const panelUrl = document.getElementById('panel-sheets-url');
      const panelCode = document.getElementById('panel-sheets-code');

      if (tab === 'code') {
        btnCode.className = 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-brand-600 text-white transition';
        btnUrl.className = 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
        panelCode.classList.remove('hidden');
        panelUrl.classList.add('hidden');
      } else {
        btnUrl.className = 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-brand-600 text-white transition';
        btnCode.className = 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
        panelUrl.classList.remove('hidden');
        panelCode.classList.add('hidden');
      }
    }

    function copyAppsScriptCode() {
      const codeText = document.getElementById('apps-script-code').textContent;
      const ta = document.createElement('textarea');
      ta.value = codeText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Código do Google Apps Script copiado!');
    }

    async function saveSheetsConfig() {
      const urlInput = document.getElementById('sheets-webapp-url').value.trim();
      if (!urlInput) {
        sheetsWebAppUrl = '';
        localStorage.setItem(SHEETS_URL_STORAGE_KEY, '');
        updateSheetsButtonState();
        closeSheetsModal();
        showToast('Conexão com Google Sheets removida.');
        return;
      }

      if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/i.test(urlInput)) {
        showToast('Insira uma URL válida de Web App do Google Apps Script (.../exec).', 'error');
        return;
      }

      sheetsWebAppUrl = urlInput;
      localStorage.setItem(SHEETS_URL_STORAGE_KEY, sheetsWebAppUrl);
      updateSheetsButtonState();
      await syncFromGoogleSheets(true);
    }

    // Buscar linhas diretamente da planilha via doGet do Apps Script
    async function syncFromGoogleSheets(closeModalOnSuccess = false) {
      if (!sheetsWebAppUrl) {
        showToast('Configure primeiro a URL do Google Apps Script.', 'error');
        return;
      }

      try {
        const res = await fetch(sheetsWebAppUrl, { method: 'GET' });
        const data = await res.json();

        if (!data || !data.ok || !Array.isArray(data.rows)) {
          showToast('Resposta inválida do Google Sheets. Verifique o Apps Script.', 'error');
          return;
        }

        const startIdx = data.rows.length > 0 && /ordem|ano|cliente/i.test(String(data.rows[0][0] || '')) ? 1 : 0;
        const parsed = [];

        for (let i = startIdx; i < data.rows.length; i++) {
          const cols = data.rows[i];
          if (!cols || cols.length < 6) continue;
          const hasContent = cols.some(c => String(c || '').trim() !== '');
          if (!hasContent) continue;

          const ordemNum = parseInt(cols[0], 10);
          const valorNum = typeof cols[9] === 'number'
            ? cols[9]
            : parseFloat(String(cols[9] || '0').replace(/[R$\s.]/g, '').replace(',', '.')) || 0;
          const valorPagoNum = typeof cols[13] === 'number'
            ? cols[13]
            : parseFloat(String(cols[13] || '0').replace(/[R$\s.]/g, '').replace(',', '.')) || 0;

          parsed.push({
            ordem: !isNaN(ordemNum) ? ordemNum : (parsed.length + 1),
            ano: parseInt(cols[1], 10) || new Date().getFullYear(),
            mes: String(cols[2] || 'Janeiro').trim(),
            dataCompra: cols[3] instanceof Date ? formatDateBR(cols[3].toISOString().split('T')[0]) : String(cols[3] || '').trim(),
            cartao: String(cols[4] || '').trim(),
            cliente: String(cols[5] || 'Sem Nome').trim(),
            produto: String(cols[6] || '').trim(),
            loja: String(cols[7] || '').trim(),
            parcela: String(cols[8] || '1 de 1').trim(),
            valor: valorNum,
            dataVenc: cols[10] instanceof Date ? formatDateBR(cols[10].toISOString().split('T')[0]) : String(cols[10] || '').trim(),
            dataPg: cols[11] instanceof Date ? formatDateBR(cols[11].toISOString().split('T')[0]) : String(cols[11] || '').trim(),
            situacao: String(cols[12] || '').trim(),
            valorPago: valorPagoNum,
            status: String(cols[14] || (valorPagoNum > 0 ? 'Pago' : 'Em Aberto')).trim(),
            obs: String(cols[15] || '').trim()
          });
        }

        if (parsed.length > 0) {
          records = parsed;
          saveData();
          resetFilters();
        }

        if (closeModalOnSuccess) {
          closeSheetsModal();
        }
        showToast(`Sincronizado com Google Sheets (${parsed.length} registros)!`);
      } catch (err) {
        console.error('Erro ao sincronizar com Google Sheets:', err);
        showToast('Falha ao conectar com a planilha. Confira a permissão "Qualquer pessoa".', 'error');
      }
    }

    // Enviar novos registros para o Google Sheets via doPost do Apps Script
    async function pushNewRecordsToGoogleSheets(newItems) {
      if (!sheetsWebAppUrl || !Array.isArray(newItems) || newItems.length === 0) return;

      try {
        // mode: 'no-cors' permite envio direto para Google Apps Script Web App sem bloqueio de CORS no navegador
        await fetch(sheetsWebAppUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ records: newItems })
        });
        showToast('Novos lançamentos enviados para o Google Sheets!');
      } catch (err) {
        console.error('Erro ao enviar para Google Sheets:', err);
        showToast('Salvo no CRM, mas houve erro ao enviar ao Google Sheets.', 'error');
      }
    }

    // Próximo número da coluna Ordem
    function getNextOrderNumber() {
      if (records.length === 0) return 1;
      const maxOrdem = Math.max(...records.map(r => Number(r.ordem) || 0));
      return maxOrdem + 1;
    }

    // Popular opções dos selects e datalists dinamicamente
    function populateFilterOptions() {
      const clientes = [...new Set(records.map(r => r.cliente).filter(Boolean))].sort();
      const baseAnos = ['2023', '2024', '2025', '2026', '2027'];
      const recordAnos = records.map(r => String(r.ano)).filter(Boolean);
      const anos = [...new Set([...baseAnos, ...recordAnos])].sort();
      const lojas = [...new Set(records.map(r => r.loja).filter(Boolean))].sort();

      const selCliente = document.getElementById('filter-cliente');
      const currentCliente = selCliente.value;
      selCliente.innerHTML = '<option value="">Todos os Clientes</option>' +
        clientes.map(c => `<option value="${c}">${c}</option>`).join('');
      selCliente.value = currentCliente;

      const selAno = document.getElementById('filter-ano');
      const currentAno = selAno.value;
      selAno.innerHTML = '<option value="">Todos os Anos</option>' +
        anos.map(a => `<option value="${a}">${a}</option>`).join('');
      selAno.value = currentAno;

      const selLoja = document.getElementById('filter-loja');
      const currentLoja = selLoja.value;
      selLoja.innerHTML = '<option value="">Todas as Lojas</option>' +
        lojas.map(l => `<option value="${l}">${l}</option>`).join('');
      selLoja.value = currentLoja;

      // Datalists para autocompletar no formulário
      document.getElementById('clientes-datalist').innerHTML = clientes.map(c => `<option value="${c}">`).join('');
      document.getElementById('lojas-datalist').innerHTML = lojas.map(l => `<option value="${l}">`).join('');

      // Badge de próxima ordem
      document.getElementById('next-order-badge').textContent = `#${getNextOrderNumber()}`;

      // Renderizar Pills de Clientes
      renderClientPills(clientes, currentCliente);
    }

    // Renderizar cartões/pills rápidos de clientes
    function renderClientPills(clientes, activeCliente) {
      const container = document.getElementById('client-pills');
      container.innerHTML = clientes.map(c => {
        const isSelected = c === activeCliente;
        const clientRecords = records.filter(r => r.cliente === c);
        const pendingTotal = clientRecords
          .filter(r => r.status !== 'Pago')
          .reduce((acc, cur) => acc + (Number(cur.valor) || 0), 0);

        return `
          <button type="button" onclick="quickFilterClient('${c.replace(/'/g, "\\'")}')"
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
              isSelected
                ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }">
            <span>${c}</span>
            ${pendingTotal > 0
              ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold ${isSelected ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-800'}">${formatCurrency(pendingTotal)}</span>`
              : `<span class="w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-emerald-500'}"></span>`
            }
          </button>
        `;
      }).join('');
    }

    function quickFilterClient(cliente) {
      const sel = document.getElementById('filter-cliente');
      sel.value = sel.value === cliente ? '' : cliente;
      renderDashboard();
    }

    // Filtrar registros com base nos controles ativos
    function getFilteredRecords() {
      const search = document.getElementById('filter-search').value.trim().toLowerCase();
      const cliente = document.getElementById('filter-cliente').value;
      const ano = document.getElementById('filter-ano').value;
      const mes = document.getElementById('filter-mes').value;
      const loja = document.getElementById('filter-loja').value;

      return records.filter(item => {
        if (cliente && item.cliente !== cliente) return false;
        if (ano && String(item.ano) !== ano) return false;
        if (mes && item.mes !== mes) return false;
        if (loja && item.loja !== loja) return false;

        if (currentStatusFilter === 'Pago' && item.status !== 'Pago') return false;
        if (currentStatusFilter === 'Em Aberto' && item.status === 'Pago') return false;

        if (search) {
          const hay = `${item.produto} ${item.cliente} ${item.loja} ${item.cartao} ${item.obs}`.toLowerCase();
          if (!hay.includes(search)) return false;
        }
        return true;
      });
    }

    // Atualizar KPIs e Tabela
    function renderDashboard(highlightNewOrders = []) {
      populateFilterOptions();
      const filtered = getFilteredRecords();

      // Cálculo dos KPIs
      const totalVal = filtered.reduce((acc, r) => acc + (Number(r.valor) || 0), 0);
      const paidItems = filtered.filter(r => r.status === 'Pago');
      const paidVal = paidItems.reduce((acc, r) => acc + (Number(r.valorPago) || Number(r.valor) || 0), 0);
      const pendingItems = filtered.filter(r => r.status !== 'Pago');
      const pendingVal = pendingItems.reduce((acc, r) => acc + (Number(r.valor) || 0), 0);

      const distinctClients = new Set(filtered.map(r => r.cliente).filter(Boolean)).size;
      const distinctStores = new Set(filtered.map(r => r.loja).filter(Boolean)).size;

      document.getElementById('kpi-total').textContent = formatCurrency(totalVal);
      document.getElementById('kpi-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'lançamento exibido' : 'lançamentos exibidos'}`;

      document.getElementById('kpi-paid').textContent = formatCurrency(paidVal);
      document.getElementById('kpi-paid-count').textContent = `${paidItems.length} ${paidItems.length === 1 ? 'parcela quitada' : 'parcelas quitadas'}`;

      document.getElementById('kpi-pending').textContent = formatCurrency(pendingVal);
      document.getElementById('kpi-pending-count').textContent = `${pendingItems.length} ${pendingItems.length === 1 ? 'parcela pendente' : 'parcelas pendentes'}`;

      document.getElementById('kpi-clients').textContent = distinctClients;
      document.getElementById('kpi-stores').textContent = `${distinctStores} ${distinctStores === 1 ? 'loja distinta' : 'lojas distintas'}`;

      // Renderizar Tabela
      const tbody = document.getElementById('table-body');
      if (filtered.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="17" class="py-12 text-center text-slate-400">
              <i class="fa-regular fa-folder-open text-3xl mb-2 block"></i>
              Nenhum registro encontrado para os filtros selecionados.
            </td>
          </tr>
        `;
      } else {
        tbody.innerHTML = filtered.map(row => {
          const isPaid = row.status === 'Pago';
          const isHighlighted = highlightNewOrders.includes(row.ordem);

          return `
            <tr id="row-ordem-${row.ordem}" class="hover:bg-slate-50/90 transition ${isHighlighted ? 'bg-brand-50/80 ring-1 ring-inset ring-brand-300' : ''}">
              <td class="py-2.5 px-3 font-semibold text-slate-900 whitespace-nowrap">${row.ordem}</td>
              <td class="py-2.5 px-3 whitespace-nowrap">${row.ano}</td>
              <td class="py-2.5 px-3 whitespace-nowrap">${row.mes}</td>
              <td class="py-2.5 px-3 whitespace-nowrap text-slate-500">${row.dataCompra || '-'}</td>
              <td class="py-2.5 px-3 whitespace-nowrap text-slate-500">${row.cartao || '-'}</td>
              <td class="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap">${row.cliente}</td>
              <td class="py-2.5 px-3 whitespace-nowrap">${row.produto}</td>
              <td class="py-2.5 px-3 whitespace-nowrap text-slate-600">${row.loja}</td>
              <td class="py-2.5 px-3 text-center whitespace-nowrap">
                <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium text-xs">${row.parcela}</span>
              </td>
              <td class="py-2.5 px-3 text-right font-semibold text-slate-900 whitespace-nowrap">${formatCurrency(row.valor)}</td>
              <td class="py-2.5 px-3 whitespace-nowrap text-slate-500">${row.dataVenc || '-'}</td>
              <td class="py-2.5 px-3 whitespace-nowrap text-slate-500">${row.dataPg || '-'}</td>
              <td class="py-2.5 px-3 whitespace-nowrap">
                <span class="text-xs font-medium ${row.situacao === 'Vencido' ? 'text-rose-600' : 'text-sky-600'}">
                  ${row.situacao || 'A Vencer'}
                </span>
              </td>
              <td class="py-2.5 px-3 text-right whitespace-nowrap text-slate-600">
                ${isPaid ? formatCurrency(row.valorPago || row.valor) : 'R$ 0,00'}
              </td>
              <td class="py-2.5 px-3 text-center whitespace-nowrap">
                <button onclick="toggleRowStatus(${row.ordem})" title="Clique para alternar entre Pago e Em Aberto"
                  class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition ${
                    isPaid
                      ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                      : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                  }">
                  <i class="fa-solid ${isPaid ? 'fa-check' : 'fa-clock'} text-[10px]"></i>
                  ${isPaid ? 'Pago' : 'Em Aberto'}
                </button>
              </td>
              <td class="py-2.5 px-3 text-slate-500 max-w-[140px] truncate" title="${row.obs || ''}">${row.obs || '-'}</td>
              <td class="py-2.5 px-3 text-center whitespace-nowrap">
                <button onclick="deleteRow(${row.ordem})" class="text-slate-400 hover:text-rose-600 p-1 rounded-lg transition" title="Excluir lançamento">
                  <i class="fa-regular fa-trash-can"></i>
                </button>
              </td>
            </tr>
          `;
        }).join('');
      }

      document.getElementById('table-footer-info').textContent =
        `Mostrando ${filtered.length} de ${records.length} registros totais da planilha`;
    }

    // Alternar status Pago / Em Aberto com 1 clique
    function toggleRowStatus(ordem) {
      const idx = records.findIndex(r => r.ordem === ordem);
      if (idx === -1) return;

      const item = records[idx];
      if (item.status === 'Pago') {
        item.status = 'Em Aberto';
        item.dataPg = '';
        item.valorPago = 0;
        item.situacao = 'A Vencer';
        showToast(`Ordem #${ordem} marcada como Em Aberto.`);
      } else {
        item.status = 'Pago';
        item.dataPg = getTodayBR();
        item.valorPago = item.valor;
        showToast(`Ordem #${ordem} baixada como Paga/Recebida!`);
      }

      saveData();
      renderDashboard();
    }

    // Excluir linha
    function deleteRow(ordem) {
      records = records.filter(r => r.ordem !== ordem);
      saveData();
      renderDashboard();
      showToast(`Registro #${ordem} removido.`);
    }

    // Submissão do Formulário: Adiciona novas linhas no FINAL da tabela
    document.getElementById('new-entry-form').addEventListener('submit', function (e) {
      e.preventDefault();

      const cliente = document.getElementById('input-cliente').value.trim();
      const produto = document.getElementById('input-produto').value.trim();
      const loja = document.getElementById('input-loja').value.trim();
      const cartao = document.getElementById('input-cartao').value.trim();
      const dataCompraIso = document.getElementById('input-data-compra').value;
      const startAno = parseInt(document.getElementById('input-ano').value, 10);
      const startMes = document.getElementById('input-mes').value;
      const diaVenc = String(parseInt(document.getElementById('input-dia-venc').value, 10) || 7).padStart(2, '0');
      const valorParcela = parseFloat(document.getElementById('input-valor').value);
      const totalParcelas = parseInt(document.getElementById('input-parcelas').value, 10) || 1;
      const statusInicial = document.getElementById('input-status').value;
      const obs = document.getElementById('input-obs').value.trim();

      const dataCompraBR = formatDateBR(dataCompraIso);
      const startMesIdx = MESES.indexOf(startMes);
      let nextOrdem = getNextOrderNumber();
      const createdOrders = [];
      const createdRecords = [];

      // Gera cada parcela sequencialmente e insere no FINAL do array (parte de baixo da tabela)
      for (let i = 0; i < totalParcelas; i++) {
        const totalMonths = startMesIdx + i;
        const calcYear = startAno + Math.floor(totalMonths / 12);
        const calcMonthIdx = totalMonths % 12;
        const calcMonthName = MESES[calcMonthIdx];
        const calcMonthNum = String(calcMonthIdx + 1).padStart(2, '0');
        const dataVencBR = `${diaVenc}/${calcMonthNum}/${calcYear}`;

        const isPaid = statusInicial === 'Pago';

        const newRecord = {
          ordem: nextOrdem,
          ano: calcYear,
          mes: calcMonthName,
          dataCompra: dataCompraBR,
          cartao: cartao,
          cliente: cliente,
          produto: produto,
          loja: loja,
          parcela: `${i + 1} de ${totalParcelas}`,
          valor: valorParcela,
          dataVenc: dataVencBR,
          dataPg: isPaid ? getTodayBR() : '',
          situacao: isPaid ? 'Quitado' : 'A Vencer',
          valorPago: isPaid ? valorParcela : 0,
          status: statusInicial,
          obs: obs
        };

        records.push(newRecord); // Vai para a parte de baixo da tabela
        createdRecords.push(newRecord);
        createdOrders.push(nextOrdem);
        nextOrdem++;
      }

      saveData();
      pushNewRecordsToGoogleSheets(createdRecords);

      // Limpar filtros caso o novo lançamento ficasse oculto por filtro anterior
      resetFilters(false);
      renderDashboard(createdOrders);

      // Rolar automaticamente para a parte de baixo da tabela para visualizar o dado inserido
      setTimeout(() => {
        scrollToBottomOfTable();
      }, 100);

      showToast(
        totalParcelas > 1
          ? `${totalParcelas} parcelas adicionadas no final da tabela (Ordens #${createdOrders[0]} a #${createdOrders[createdOrders.length - 1]})!`
          : `Lançamento #${createdOrders[0]} adicionado no final da tabela!`
      );

      // Resetar campos de texto mantendo data e ano padrão
      document.getElementById('input-produto').value = '';
      document.getElementById('input-valor').value = '';
      document.getElementById('input-parcelas').value = '1';
      document.getElementById('input-obs').value = '';
      updateInstallmentPreview();
    });

    // Pré-visualização dinâmica do parcelamento no formulário
    function updateInstallmentPreview() {
      const val = parseFloat(document.getElementById('input-valor').value) || 0;
      const parc = parseInt(document.getElementById('input-parcelas').value, 10) || 1;
      const preview = document.getElementById('installment-preview');

      if (val > 0) {
        const total = val * parc;
        preview.innerHTML = `Serão geradas <strong>${parc}x de ${formatCurrency(val)}</strong> (Total: <strong>${formatCurrency(total)}</strong>) ao final da planilha.`;
      } else {
        preview.textContent = 'Preencha o valor e parcelas para visualizar o lançamento.';
      }
    }

    // Resetar todos os filtros
    function resetFilters(shouldRender = true) {
      document.getElementById('filter-search').value = '';
      document.getElementById('filter-cliente').value = '';
      document.getElementById('filter-ano').value = '';
      document.getElementById('filter-mes').value = '';
      document.getElementById('filter-loja').value = '';
      currentStatusFilter = '';

      document.querySelectorAll('.status-tab').forEach(btn => {
        if (btn.dataset.status === '') {
          btn.className = 'status-tab active px-3 py-1.5 rounded-xl text-xs font-semibold bg-brand-600 text-white transition';
        } else {
          btn.className = 'status-tab px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
        }
      });

      if (shouldRender) renderDashboard();
    }

    // Navegação rápida
    function scrollToBottomOfTable() {
      const container = document.getElementById('table-scroll-container');
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }

    function scrollToForm() {
      document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' });
      document.getElementById('input-cliente').focus();
    }

    // Exportar CSV compatível com Google Sheets
    function exportToCSV() {
      const headers = [
        'Ordem', 'Ano', 'Mês', 'Data da Compra', 'Cartão', 'Clientes',
        'Produto', 'Loja', 'N° Parcela', 'Valor', 'Data Venc.', 'Data Pg',
        'Situação', 'Valor Pago', 'Status', 'Obs.'
      ];

      const csvRows = [headers.join(';')];

      records.forEach(r => {
        const row = [
          r.ordem,
          r.ano,
          r.mes,
          r.dataCompra || '',
          r.cartao || '',
          r.cliente || '',
          r.produto || '',
          r.loja || '',
          r.parcela || '',
          (Number(r.valor) || 0).toFixed(2).replace('.', ','),
          r.dataVenc || '',
          r.dataPg || '',
          r.situacao || '',
          (Number(r.valorPago) || 0).toFixed(2).replace('.', ','),
          r.status || '',
          (r.obs || '').replace(/;/g, ',')
        ];
        csvRows.push(row.join(';'));
      });

      const blob = new Blob(['\uFEFF' + csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Fatura_3_0_Atualizada.csv';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Arquivo CSV exportado! Pronto para importar no Google Sheets.');
    }

    // Copiar linhas formatadas para colar direto no Google Sheets (TSV)
    function copyTableForSheets() {
      const filtered = getFilteredRecords();
      const lines = filtered.map(r => [
        r.ordem, r.ano, r.mes, r.dataCompra || '', r.cartao || '', r.cliente || '',
        r.produto || '', r.loja || '', r.parcela || '',
        `R$ ${(Number(r.valor) || 0).toFixed(2).replace('.', ',')}`,
        r.dataVenc || '', r.dataPg || '', r.situacao || '',
        `R$ ${(Number(r.valorPago) || 0).toFixed(2).replace('.', ',')}`,
        r.status || '', r.obs || ''
      ].join('\t'));

      const textarea = document.createElement('textarea');
      textarea.value = lines.join('\n');
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);

      showToast(`${filtered.length} linhas copiadas! Cole (Ctrl+V) direto na sua planilha Google Sheets.`);
    }

    // Importar arquivo CSV baixado do Google Sheets
    function parseDelimitedText(text) {
      const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
      if (lines.length === 0) return [];

      // Detecta automaticamente se é Tab (cópia direta do Google Sheets), ponto-e-vírgula ou vírgula
      const firstLine = lines[0];
      const sep = firstLine.includes('\t') ? '\t' : (firstLine.includes(';') ? ';' : ',');

      const parseBRL = (str) => {
        if (!str) return 0;
        const clean = str.replace(/[R$\s.]/g, '').replace(',', '.');
        return parseFloat(clean) || 0;
      };

      const parsed = [];
      // Verifica se a primeira linha é cabeçalho
      const hasHeader = /ordem|ano|cliente|produto/i.test(firstLine);
      const startIndex = hasHeader ? 1 : 0;

      for (let i = startIndex; i < lines.length; i++) {
        // Divide respeitando aspas caso seja CSV
        const cols = sep === ','
          ? lines[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(c => c.replace(/^"|"$/g, '').trim())
          : lines[i].split(sep).map(c => c.replace(/^"|"$/g, '').trim());

        if (cols.length < 6) continue;

        const ordemVal = parseInt(cols[0], 10);
        const valorNum = parseBRL(cols[9]);
        const valorPagoNum = parseBRL(cols[13]);
        const statusRaw = (cols[14] || '').trim();

        parsed.push({
          ordem: !isNaN(ordemVal) ? ordemVal : (parsed.length + 1),
          ano: parseInt(cols[1], 10) || new Date().getFullYear(),
          mes: cols[2] || 'Janeiro',
          dataCompra: cols[3] || '',
          cartao: cols[4] || '',
          cliente: cols[5] || 'Sem Nome',
          produto: cols[6] || '',
          loja: cols[7] || '',
          parcela: cols[8] || '1 de 1',
          valor: valorNum,
          dataVenc: cols[10] || '',
          dataPg: cols[11] || '',
          situacao: cols[12] || '',
          valorPago: valorPagoNum,
          status: statusRaw || (valorPagoNum > 0 ? 'Pago' : 'Em Aberto'),
          obs: cols[15] || ''
        });
      }

      return parsed;
    }

    function openPasteModal() {
      document.getElementById('paste-modal').classList.remove('hidden');
      document.getElementById('paste-textarea').focus();
    }

    function closePasteModal() {
      document.getElementById('paste-modal').classList.add('hidden');
      document.getElementById('paste-textarea').value = '';
    }

    function processPastedData() {
      const rawText = document.getElementById('paste-textarea').value;
      if (!rawText.trim()) {
        showToast('Cole os dados da planilha antes de carregar.', 'error');
        return;
      }

      const imported = parseDelimitedText(rawText);
      if (imported.length > 0) {
        records = imported;
        saveData();
        resetFilters();
        closePasteModal();
        showToast(`${imported.length} linhas carregadas com sucesso da sua planilha!`);
      } else {
        showToast('Não foi possível identificar as colunas da planilha. Verifique se copiou todas as colunas.', 'error');
      }
    }

    document.getElementById('csv-upload').addEventListener('change', function (e) {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function (event) {
        const imported = parseDelimitedText(event.target.result);
        if (imported.length > 0) {
          records = imported;
          saveData();
          resetFilters();
          showToast(`${imported.length} registros importados da planilha!`);
        } else {
          showToast('Não foi possível ler os registros do arquivo.', 'error');
        }
      };
      reader.readAsText(file, 'UTF-8');
      e.target.value = '';
    });

    // Event Listeners dos Filtros e Formulário
    document.getElementById('filter-search').addEventListener('input', () => renderDashboard());
    document.getElementById('filter-cliente').addEventListener('change', () => renderDashboard());
    document.getElementById('filter-ano').addEventListener('change', () => renderDashboard());
    document.getElementById('filter-mes').addEventListener('change', () => renderDashboard());
    document.getElementById('filter-loja').addEventListener('change', () => renderDashboard());

    document.querySelectorAll('.status-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        currentStatusFilter = btn.dataset.status;
        document.querySelectorAll('.status-tab').forEach(b => {
          b.className = 'status-tab px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
        });
        btn.className = 'status-tab active px-3 py-1.5 rounded-xl text-xs font-semibold bg-brand-600 text-white transition';
        renderDashboard();
      });
    });

    document.getElementById('input-valor').addEventListener('input', updateInstallmentPreview);
    document.getElementById('input-parcelas').addEventListener('input', updateInstallmentPreview);

    // Inicialização
    window.addEventListener('DOMContentLoaded', () => {
      // Configurar data e ano atuais como padrão no formulário
      const now = new Date();
      document.getElementById('input-data-compra').value = now.toISOString().split('T')[0];
      const currentYearStr = String(now.getFullYear());
      const inputAnoEl = document.getElementById('input-ano');
      if (![...inputAnoEl.options].some(opt => opt.value === currentYearStr)) {
        inputAnoEl.add(new Option(currentYearStr, currentYearStr));
      }
      inputAnoEl.value = currentYearStr;
      document.getElementById('input-mes').value = MESES[now.getMonth()];

      loadData();
      loadSheetsConfig();
      renderDashboard();
      if (sheetsWebAppUrl) {
        syncFromGoogleSheets(false);
      }
    });