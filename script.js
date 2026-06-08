/* ===== State ===== */
let expenses = [];

/* ===== DOM References ===== */
const form = document.getElementById('expense-form');
const categoryInput = document.getElementById('category');
const amountInput = document.getElementById('amount');
const dateInput = document.getElementById('date');
const descriptionInput = document.getElementById('description');
const totalAmountEl = document.getElementById('total-amount');
const categoriesBody = document.getElementById('categories-body');
const expensesList = document.getElementById('expenses-list');
const emptyState = document.getElementById('empty-state');

/* ===== Set default date to today ===== */
function setDefaultDate() {
  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;
}

/* ===== localStorage ===== */
function loadExpenses() {
  try {
    const stored = localStorage.getItem('expenses');
    expenses = stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.warn('Некорректные данные в localStorage');
    expenses = [];
  }
}

function saveExpenses() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}

/* ===== Render Functions ===== */
function renderExpenses() {
  expensesList.innerHTML = '';

  if (expenses.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  expenses.forEach(expense => {
    const item = document.createElement('div');
    item.className = 'expense-item';

    const formattedAmount = Number(expense.amount).toLocaleString('ru-RU');

    item.innerHTML = `
      <div class="expense-info">
        <div class="expense-header">
          <span class="expense-category category-${expense.category}">${expense.category}</span>
          <span class="expense-date">${expense.date}</span>
        </div>
        ${expense.description ? `<div class="expense-description">${escapeHtml(expense.description)}</div>` : ''}
      </div>
      <div class="expense-amount">${formattedAmount} ₸</div>
      <button class="btn btn-danger" data-id="${expense.id}">Удалить</button>
    `;

    item.querySelector('.btn-danger').addEventListener('click', () => {
      deleteExpense(expense.id);
    });

    expensesList.appendChild(item);
  });
}

function renderSummary() {
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  totalAmountEl.textContent = `${total.toLocaleString('ru-RU')} ₸`;
}

function renderCategories() {
  const categories = ['Еда', 'Транспорт', 'Развлечения', 'Подписки', 'Прочее'];
  const totals = {};

  categories.forEach(cat => {
    totals[cat] = 0;
  });

  expenses.forEach(e => {
    if (totals.hasOwnProperty(e.category)) {
      totals[e.category] += Number(e.amount);
    }
  });

  categoriesBody.innerHTML = '';

  categories.forEach(cat => {
    const row = document.createElement('tr');
    const amount = totals[cat];
    row.innerHTML = `
      <td><span class="category-badge category-${cat}">${cat}</span></td>
      <td>${amount.toLocaleString('ru-RU')} ₸</td>
    `;
    categoriesBody.appendChild(row);
  });
}

/* ===== Helpers ===== */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function generateId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

/* ===== CRUD ===== */
function addExpense(event) {
  event.preventDefault();

  const category = categoryInput.value;
  const amount = parseFloat(amountInput.value);
  const date = dateInput.value;
  const description = descriptionInput.value.trim();

  if (!amount || amount <= 0) {
    return;
  }

  const newExpense = {
    id: generateId(),
    category,
    amount,
    date,
    description,
  };

  expenses.push(newExpense);
  updateAll();
  form.reset();
  setDefaultDate();
  categoryInput.value = 'Еда';
}

function deleteExpense(id) {
  expenses = expenses.filter(e => e.id !== id);
  updateAll();
}

function updateAll() {
  saveExpenses();
  renderExpenses();
  renderSummary();
  renderCategories();
}

/* ===== Init ===== */
function init() {
  loadExpenses();
  setDefaultDate();
  renderExpenses();
  renderSummary();
  renderCategories();

  form.addEventListener('submit', addExpense);
}

document.addEventListener('DOMContentLoaded', init);
