const tbody = document.getElementById('tbody');
const modal = document.getElementById('modal');
const form = document.getElementById('form');
const modalTitle = document.getElementById('modalTitle');
const start = document.getElementById('start');
const end = document.getElementById('end');
const type = document.getElementById('type');
const category = document.getElementById('category');
const dateInput = document.getElementById('date');
const descriptionInput = document.getElementById('description');
const categoryInput = document.getElementById('categoryInput');
const typeInput = document.getElementById('typeInput');
const amountInput = document.getElementById('amount');

let editingId = null;

document.getElementById('filter').addEventListener('click', load);
document.getElementById('openNew').addEventListener('click', () => openModal());
document.getElementById('cancel').addEventListener('click', () => closeModal());
form.addEventListener('submit', save);

async function load() {
  try {
    const params = {};
    if (start.value) params.start = start.value;
    if (end.value) params.end = end.value;
    if (type.value) params.type = type.value;
    if (category.value) params.category = category.value;
    const { data } = await api.get('/transactions/', { params });
    const rows = data.results ?? data;
    tbody.innerHTML = rows.map(t => `
      <tr class="border-t">
        <td class="p-2">${t.date}</td>
        <td class="p-2">${t.description}</td>
        <td class="p-2">${t.category}</td>
        <td class="p-2"><span class="${t.type==='income' ? 'text-emerald-700' : 'text-red-700'}">
          ${t.type==='income' ? 'Receita' : 'Despesa'}</span></td>
        <td class="p-2 text-right">R$ ${Number(t.amount).toFixed(2)}</td>
        <td class="p-2 flex gap-2">
          <button class="px-2 py-1 text-sm bg-gray-200 rounded" onclick="editTx(${t.id}, '${t.date}', '${t.description.replace(/'/g, "\'")}', '${t.category.replace(/'/g, "\'")}', '${t.type}', ${t.amount})">Editar</button>
          <button class="px-2 py-1 text-sm bg-red-500 text-white rounded" onclick="delTx(${t.id})">Excluir</button>
        </td>
      </tr>
    `).join('');
  } catch (e) {
    if (e?.response?.status === 403 || e?.response?.status === 401) {
      window.location.href = '/accounts/login/?next=/finance/transactions/';
    }
    console.error(e);
  }
}

function openModal(tx=null) {
  modal.classList.remove('hidden'); modal.classList.add('flex');
  if (tx) {
    modalTitle.textContent = 'Editar transação';
    editingId = tx.id;
    dateInput.value = tx.date;
    descriptionInput.value = tx.description;
    categoryInput.value = tx.category;
    typeInput.value = tx.type;
    amountInput.value = tx.amount;
  } else {
    modalTitle.textContent = 'Nova transação';
    editingId = null;
    dateInput.value = new Date().toISOString().slice(0,10);
    descriptionInput.value = '';
    categoryInput.value = '';
    typeInput.value = 'expense';
    amountInput.value = 0;
  }
}

function closeModal() { modal.classList.add('hidden'); modal.classList.remove('flex'); }

function editTx(id, date, description, category, type, amount) { openModal({ id, date, description, category, type, amount }); }

async function save(e) {
  e.preventDefault();
  const payload = {
    date: dateInput.value,
    description: descriptionInput.value,
    category: categoryInput.value,
    type: typeInput.value,
    amount: parseFloat(amountInput.value)
  };
  try {
    if (editingId) await api.put(`/transactions/${editingId}/`, payload);
    else await api.post('/transactions/', payload);
    closeModal(); load();
  } catch (e) { console.error(e); }
}

async function delTx(id) {
  if (!confirm('Excluir esta transação?')) return;
  try { await api.delete(`/transactions/${id}/`); load(); } catch (e) { console.error(e); }
}

load();