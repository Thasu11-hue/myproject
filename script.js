/* ==========================================================================
   LumiSpend — Student Expense Tracker Application Logic
   Pure Vanilla JavaScript + LocalStorage + Interactive SVG Charts
   ========================================================================== */

(() => {
  'use strict';

  // Storage Keys
  const STORAGE_KEY = 'lumispend_transactions_v1';
  const INITIALIZED_KEY = 'lumispend_initialized_v1';
  const THEME_KEY = 'lumispend_theme_v1';

  // Category Configurations
  const EXPENSE_CATEGORIES = [
    'Food',
    'Transport',
    'Education',
    'Shopping',
    'Entertainment',
    'Other',
  ];

  const INCOME_CATEGORIES = [
    'Allowance',
    'Scholarship',
    'Freelance',
    'Gift',
    'Other',
  ];

  const CATEGORY_META = {
    Food: {
      color: '#ec4899',
      bg: 'rgba(236, 72, 153, 0.14)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
    },
    Transport: {
      color: '#8b5cf6',
      bg: 'rgba(139, 92, 246, 0.14)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>',
    },
    Education: {
      color: '#6366f1',
      bg: 'rgba(99, 102, 241, 0.14)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    },
    Shopping: {
      color: '#f472b6',
      bg: 'rgba(244, 114, 182, 0.16)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    },
    Entertainment: {
      color: '#a855f7',
      bg: 'rgba(168, 85, 247, 0.14)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>',
    },
    Other: {
      color: '#c084fc',
      bg: 'rgba(192, 132, 252, 0.16)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>',
    },
    Allowance: {
      color: '#10b981',
      bg: 'rgba(16, 185, 129, 0.14)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
    },
    Scholarship: {
      color: '#14b8a6',
      bg: 'rgba(20, 184, 166, 0.14)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    },
    Freelance: {
      color: '#8b5cf6',
      bg: 'rgba(139, 92, 246, 0.14)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>',
    },
    Gift: {
      color: '#f472b6',
      bg: 'rgba(244, 114, 182, 0.15)',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>',
    },
  };

  // Application State
  let transactions = [];
  let confirmCallback = null;

  // DOM References
  const dom = {
    currentDateDisplay: document.getElementById('currentDateDisplay'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    loadSampleBtn: document.getElementById('loadSampleBtn'),
    clearAllBtn: document.getElementById('clearAllBtn'),

    totalBalanceValue: document.getElementById('totalBalanceValue'),
    balanceStatusText: document.getElementById('balanceStatusText'),
    totalIncomeValue: document.getElementById('totalIncomeValue'),
    incomeCountText: document.getElementById('incomeCountText'),
    totalExpenseValue: document.getElementById('totalExpenseValue'),
    expenseCountText: document.getElementById('expenseCountText'),
    monthlyCardLabel: document.getElementById('monthlyCardLabel'),
    monthlySpendingValue: document.getElementById('monthlySpendingValue'),
    monthlySummaryDetail: document.getElementById('monthlySummaryDetail'),

    transactionForm: document.getElementById('transactionForm'),
    typeExpense: document.getElementById('typeExpense'),
    typeIncome: document.getElementById('typeIncome'),
    txTitle: document.getElementById('txTitle'),
    txAmount: document.getElementById('txAmount'),
    txDate: document.getElementById('txDate'),
    txCategory: document.getElementById('txCategory'),
    txTitleError: document.getElementById('txTitleError'),
    txAmountError: document.getElementById('txAmountError'),
    txDateError: document.getElementById('txDateError'),

    categoryDonutSvg: document.getElementById('categoryDonutSvg'),
    donutCenterTotal: document.getElementById('donutCenterTotal'),
    categoryChartTotalTag: document.getElementById('categoryChartTotalTag'),
    categoryLegend: document.getElementById('categoryLegend'),
    donutTooltip: document.getElementById('donutTooltip'),

    monthlyBarSvg: document.getElementById('monthlyBarSvg'),
    monthlyChartWrap: document.getElementById('monthlyChartWrap'),
    barTooltip: document.getElementById('barTooltip'),

    searchInput: document.getElementById('searchInput'),
    filterCategory: document.getElementById('filterCategory'),
    filterDatePreset: document.getElementById('filterDatePreset'),
    filterExactDate: document.getElementById('filterExactDate'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    historyCountLabel: document.getElementById('historyCountLabel'),
    filteredIncomeVal: document.getElementById('filteredIncomeVal'),
    filteredExpenseVal: document.getElementById('filteredExpenseVal'),
    filteredNetVal: document.getElementById('filteredNetVal'),
    transactionList: document.getElementById('transactionList'),

    editModal: document.getElementById('editModal'),
    closeEditModalBtn: document.getElementById('closeEditModalBtn'),
    cancelEditBtn: document.getElementById('cancelEditBtn'),
    editTransactionForm: document.getElementById('editTransactionForm'),
    editTxId: document.getElementById('editTxId'),
    editTypeExpense: document.getElementById('editTypeExpense'),
    editTypeIncome: document.getElementById('editTypeIncome'),
    editTxTitle: document.getElementById('editTxTitle'),
    editTxAmount: document.getElementById('editTxAmount'),
    editTxDate: document.getElementById('editTxDate'),
    editTxCategory: document.getElementById('editTxCategory'),
    editTxTitleError: document.getElementById('editTxTitleError'),
    editTxAmountError: document.getElementById('editTxAmountError'),
    editTxDateError: document.getElementById('editTxDateError'),

    confirmModal: document.getElementById('confirmModal'),
    confirmModalTitle: document.getElementById('confirmModalTitle'),
    confirmModalMessage: document.getElementById('confirmModalMessage'),
    confirmCancelBtn: document.getElementById('confirmCancelBtn'),
    confirmProceedBtn: document.getElementById('confirmProceedBtn'),

    toastContainer: document.getElementById('toastContainer'),
  };

  // ========================================================================
  // Utility Helpers
  // ========================================================================

  function toISODate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function shiftDate(daysDelta, monthsDelta = 0) {
    const d = new Date();
    d.setMonth(d.getMonth() + monthsDelta);
    d.setDate(d.getDate() + daysDelta);
    return toISODate(d);
  }

  function getMonthDate(monthsDelta, dayOfMonth) {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() + monthsDelta);
    const maxDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(dayOfMonth, maxDay));
    return toISODate(d);
  }

  function formatLKR(amount, compact = false) {
    const value = Number(amount) || 0;
    const absVal = Math.abs(value);
    const sign = value < 0 ? '-' : '';

    if (compact && absVal >= 100000) {
      return `${sign}LKR ${(absVal / 1000).toFixed(1)}k`;
    }

    const formatted = absVal.toLocaleString('en-LK', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${sign}LKR ${formatted}`;
  }

  function formatDisplayDate(isoDate) {
    const [year, month, day] = isoDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function generateId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return `tx_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-dot"></span><span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 200ms ease';
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  // ========================================================================
  // Sample Data & LocalStorage Persistence
  // ========================================================================

  function createSampleTransactions() {
    const today = new Date();
    const currentDay = today.getDate();

    return [
      {
        id: generateId(),
        title: 'Monthly University Allowance',
        amount: 35000,
        date: getMonthDate(0, 1),
        category: 'Allowance',
        type: 'income',
      },
      {
        id: generateId(),
        title: 'Part-Time Python Tutoring',
        amount: 14500,
        date: getMonthDate(0, Math.min(currentDay, 10)),
        category: 'Freelance',
        type: 'income',
      },
      {
        id: generateId(),
        title: 'Campus Canteen Rice & Curry',
        amount: 1450,
        date: toISODate(today),
        category: 'Food',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Intercity Train & Bus Pass',
        amount: 2400,
        date: shiftDate(-2),
        category: 'Transport',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Data Structures Textbook & Printouts',
        amount: 4250,
        date: shiftDate(-4),
        category: 'Education',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Iced Latte & Study Snacks',
        amount: 1650,
        date: shiftDate(-1),
        category: 'Food',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Campus Tote Bag & Notebooks',
        amount: 3800,
        date: shiftDate(-6),
        category: 'Shopping',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Weekend Cinema Ticket',
        amount: 2100,
        date: shiftDate(-5),
        category: 'Entertainment',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Mobile Student Data Plan',
        amount: 1490,
        date: getMonthDate(0, Math.min(currentDay, 3)),
        category: 'Other',
        type: 'expense',
      },
      // Previous month samples
      {
        id: generateId(),
        title: 'Monthly University Allowance',
        amount: 35000,
        date: getMonthDate(-1, 1),
        category: 'Allowance',
        type: 'income',
      },
      {
        id: generateId(),
        title: 'Semester Merit Stipend',
        amount: 10000,
        date: getMonthDate(-1, 12),
        category: 'Scholarship',
        type: 'income',
      },
      {
        id: generateId(),
        title: 'Grocery & Hostel Meals',
        amount: 9800,
        date: getMonthDate(-1, 14),
        category: 'Food',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Lab Manual & Online Course',
        amount: 5400,
        date: getMonthDate(-1, 18),
        category: 'Education',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Commute & Tuk Rides',
        amount: 3200,
        date: getMonthDate(-1, 22),
        category: 'Transport',
        type: 'expense',
      },
      // Two months ago samples
      {
        id: generateId(),
        title: 'Monthly University Allowance',
        amount: 32000,
        date: getMonthDate(-2, 1),
        category: 'Allowance',
        type: 'income',
      },
      {
        id: generateId(),
        title: 'Hostel Cafeteria & Snacks',
        amount: 8400,
        date: getMonthDate(-2, 11),
        category: 'Food',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Sneakers & Study Desk Lamp',
        amount: 6900,
        date: getMonthDate(-2, 16),
        category: 'Shopping',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Music Streaming & Bowling',
        amount: 2750,
        date: getMonthDate(-2, 23),
        category: 'Entertainment',
        type: 'expense',
      },
      // Three months ago samples
      {
        id: generateId(),
        title: 'Monthly University Allowance',
        amount: 32000,
        date: getMonthDate(-3, 2),
        category: 'Allowance',
        type: 'income',
      },
      {
        id: generateId(),
        title: 'Exam Prep Guides & Stationary',
        amount: 6200,
        date: getMonthDate(-3, 14),
        category: 'Education',
        type: 'expense',
      },
      {
        id: generateId(),
        title: 'Daily Campus Commute',
        amount: 3100,
        date: getMonthDate(-3, 19),
        category: 'Transport',
        type: 'expense',
      },
    ];
  }

  function loadTransactions() {
    try {
      const initialized = localStorage.getItem(INITIALIZED_KEY);
      const raw = localStorage.getItem(STORAGE_KEY);

      if (!initialized && raw === null) {
        const samples = createSampleTransactions();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(samples));
        localStorage.setItem(INITIALIZED_KEY, 'true');
        return samples;
      }

      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      console.error('Failed to load from LocalStorage:', err);
      return createSampleTransactions();
    }
  }

  function saveTransactions() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
      localStorage.setItem(INITIALIZED_KEY, 'true');
    } catch (err) {
      console.error('Failed to save to LocalStorage:', err);
      showToast('Could not save to LocalStorage.');
    }
  }

  // ========================================================================
  // Theme Handling
  // ========================================================================

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    renderCharts();
    showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
  }

  // ========================================================================
  // Category Select Synchronization
  // ========================================================================

  function populateCategorySelect(selectEl, type, selectedValue = null) {
    const list = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    selectEl.innerHTML = '';

    list.forEach((cat) => {
      const option = document.createElement('option');
      option.value = cat;
      option.textContent = cat;
      selectEl.appendChild(option);
    });

    if (selectedValue && list.includes(selectedValue)) {
      selectEl.value = selectedValue;
    }
  }

  // ========================================================================
  // Dashboard Calculations & KPI Rendering
  // ========================================================================

  function renderDashboardSummary() {
    let totalIncome = 0;
    let totalExpense = 0;
    let incomeCount = 0;
    let expenseCount = 0;

    const now = new Date();
    const currentMonthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const currentMonthName = now.toLocaleDateString('en-US', { month: 'long' });

    let monthlyExpense = 0;
    const monthlyByCategory = {};

    transactions.forEach((tx) => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'income') {
        totalIncome += amt;
        incomeCount += 1;
      } else {
        totalExpense += amt;
        expenseCount += 1;

        if (tx.date && tx.date.startsWith(currentMonthPrefix)) {
          monthlyExpense += amt;
          monthlyByCategory[tx.category] = (monthlyByCategory[tx.category] || 0) + amt;
        }
      }
    });

    const balance = totalIncome - totalExpense;

    dom.totalBalanceValue.textContent = formatLKR(balance);
    dom.totalBalanceValue.classList.toggle('text-expense', balance < 0);
    dom.balanceStatusText.textContent =
      balance > 0
        ? 'Positive balance — great job!'
        : balance < 0
          ? 'Spending exceeds income'
          : 'No net balance yet';

    dom.totalIncomeValue.textContent = formatLKR(totalIncome);
    dom.incomeCountText.textContent = `${incomeCount} income ${incomeCount === 1 ? 'entry' : 'entries'}`;

    dom.totalExpenseValue.textContent = formatLKR(totalExpense);
    dom.expenseCountText.textContent = `${expenseCount} expense ${expenseCount === 1 ? 'entry' : 'entries'}`;

    dom.monthlyCardLabel.textContent = `${currentMonthName} Spending`;
    dom.monthlySpendingValue.textContent = formatLKR(monthlyExpense);

    const topEntry = Object.entries(monthlyByCategory).sort((a, b) => b[1] - a[1])[0];
    if (topEntry) {
      dom.monthlySummaryDetail.textContent = `Top: ${topEntry[0]} (${formatLKR(topEntry[1])})`;
    } else {
      dom.monthlySummaryDetail.textContent = `No expenses recorded in ${currentMonthName}`;
    }
  }

  // ========================================================================
  // Charts (Pure Vanilla SVG)
  // ========================================================================

  function renderCategoryDonutChart() {
    const svg = dom.categoryDonutSvg;
    const legend = dom.categoryLegend;
    svg.innerHTML = '';
    legend.innerHTML = '';

    const totals = {};
    EXPENSE_CATEGORIES.forEach((c) => {
      totals[c] = 0;
    });

    let totalExpenses = 0;
    transactions.forEach((tx) => {
      if (tx.type === 'expense') {
        const cat = EXPENSE_CATEGORIES.includes(tx.category) ? tx.category : 'Other';
        const amt = Number(tx.amount) || 0;
        totals[cat] += amt;
        totalExpenses += amt;
      }
    });

    const entries = Object.entries(totals)
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1]);

    dom.donutCenterTotal.textContent = formatLKR(totalExpenses, true);
    dom.categoryChartTotalTag.textContent = `${entries.length} ${entries.length === 1 ? 'category' : 'categories'}`;

    if (entries.length === 0 || totalExpenses === 0) {
      const bgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      bgCircle.setAttribute('cx', '110');
      bgCircle.setAttribute('cy', '110');
      bgCircle.setAttribute('r', '78');
      bgCircle.setAttribute('fill', 'none');
      bgCircle.setAttribute('stroke', 'var(--border-strong)');
      bgCircle.setAttribute('stroke-width', '22');
      bgCircle.setAttribute('stroke-dasharray', '6 6');
      svg.appendChild(bgCircle);

      legend.innerHTML = '<li class="chart-empty" style="grid-column: 1 / -1; padding: 10px 0;">Add an expense to see category insights.</li>';
      return;
    }

    const cx = 110;
    const cy = 110;
    const radius = 78;
    const circumference = 2 * Math.PI * radius;
    let accumulatedPct = 0;

    entries.forEach(([category, amount]) => {
      const pct = amount / totalExpenses;
      const dashLength = pct * circumference;
      const gap = entries.length > 1 ? 3 : 0;
      const visibleDash = Math.max(dashLength - gap, 1);
      const rotation = accumulatedPct * 360 - 90;
      const color = (CATEGORY_META[category] && CATEGORY_META[category].color) || '#a78bfa';

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', String(cx));
      circle.setAttribute('cy', String(cy));
      circle.setAttribute('r', String(radius));
      circle.setAttribute('fill', 'none');
      circle.setAttribute('stroke', color);
      circle.setAttribute('stroke-width', '22');
      circle.setAttribute('stroke-linecap', 'butt');
      circle.setAttribute('stroke-dasharray', `${visibleDash} ${circumference}`);
      circle.setAttribute('transform', `rotate(${rotation} ${cx} ${cy})`);
      circle.classList.add('donut-segment');

      circle.addEventListener('mousemove', (e) => {
        const rect = dom.categoryDonutSvg.parentElement.getBoundingClientRect();
        const pctLabel = (pct * 100).toFixed(1);
        dom.donutTooltip.textContent = `${category}: ${formatLKR(amount)} (${pctLabel}%)`;
        dom.donutTooltip.style.left = `${e.clientX - rect.left}px`;
        dom.donutTooltip.style.top = `${e.clientY - rect.top}px`;
        dom.donutTooltip.classList.add('visible');
      });

      circle.addEventListener('mouseleave', () => {
        dom.donutTooltip.classList.remove('visible');
      });

      svg.appendChild(circle);
      accumulatedPct += pct;

      // Legend item
      const li = document.createElement('li');
      li.className = 'legend-item';
      li.innerHTML = `
        <span class="legend-item-left">
          <span class="legend-swatch" style="background: ${color};"></span>
          <span class="legend-name">${escapeHtml(category)}</span>
        </span>
        <span class="legend-pct">${(pct * 100).toFixed(0)}%</span>
      `;
      li.title = `${category}: ${formatLKR(amount)}`;
      legend.appendChild(li);
    });
  }

  function renderMonthlyBarChart() {
    const svg = dom.monthlyBarSvg;
    svg.innerHTML = '';

    // Build last 6 months ending at current month
    const now = new Date();
    const months = [];
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString('en-US', { month: 'short' });
      const fullLabel = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      months.push({ key, label, fullLabel, income: 0, expense: 0 });
    }

    const monthMap = new Map(months.map((m) => [m.key, m]));
    transactions.forEach((tx) => {
      if (!tx.date) return;
      const key = tx.date.slice(0, 7);
      const bucket = monthMap.get(key);
      if (!bucket) return;

      const amt = Number(tx.amount) || 0;
      if (tx.type === 'income') {
        bucket.income += amt;
      } else {
        bucket.expense += amt;
      }
    });

    const maxVal = Math.max(
      ...months.map((m) => Math.max(m.income, m.expense)),
      1000
    );

    // SVG coordinate space
    const width = 520;
    const height = 240;
    const padLeft = 56;
    const padRight = 16;
    const padTop = 18;
    const padBottom = 34;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    // Nice ceiling
    const magnitude = Math.pow(10, Math.floor(Math.log10(maxVal)));
    const niceMax = Math.ceil(maxVal / magnitude) * magnitude;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDark ? 'rgba(196, 181, 253, 0.12)' : 'rgba(139, 92, 246, 0.12)';
    const labelColor = isDark ? '#9e92c2' : '#7b7098';

    // Horizontal grid lines + Y-axis labels
    const ticks = 4;
    for (let i = 0; i <= ticks; i += 1) {
      const ratio = i / ticks;
      const y = padTop + plotH - ratio * plotH;
      const tickVal = niceMax * ratio;

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', String(padLeft));
      line.setAttribute('x2', String(width - padRight));
      line.setAttribute('y1', String(y));
      line.setAttribute('y2', String(y));
      line.setAttribute('stroke', gridColor);
      line.setAttribute('stroke-width', '1');
      if (i > 0) line.setAttribute('stroke-dasharray', '4 4');
      svg.appendChild(line);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', String(padLeft - 8));
      text.setAttribute('y', String(y + 4));
      text.setAttribute('text-anchor', 'end');
      text.setAttribute('fill', labelColor);
      text.setAttribute('font-size', '11');
      text.setAttribute('font-weight', '600');
      text.textContent = tickVal >= 1000 ? `${(tickVal / 1000).toFixed(tickVal % 1000 === 0 ? 0 : 1)}k` : String(Math.round(tickVal));
      svg.appendChild(text);
    }

    // Bars
    const groupWidth = plotW / months.length;
    const barWidth = Math.min(20, groupWidth * 0.28);
    const barGap = 5;

    months.forEach((m, idx) => {
      const centerX = padLeft + idx * groupWidth + groupWidth / 2;

      const drawBar = (value, xOffset, fill, labelType) => {
        const barH = Math.max((value / niceMax) * plotH, value > 0 ? 4 : 0);
        const y = padTop + plotH - barH;
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', String(centerX + xOffset));
        rect.setAttribute('y', String(y));
        rect.setAttribute('width', String(barWidth));
        rect.setAttribute('height', String(barH));
        rect.setAttribute('rx', '5');
        rect.setAttribute('fill', fill);
        rect.classList.add('bar-rect');

        rect.addEventListener('mousemove', (e) => {
          const wrapRect = dom.monthlyChartWrap.getBoundingClientRect();
          dom.barTooltip.textContent = `${m.fullLabel} • ${labelType}: ${formatLKR(value)}`;
          dom.barTooltip.style.left = `${e.clientX - wrapRect.left}px`;
          dom.barTooltip.style.top = `${e.clientY - wrapRect.top}px`;
          dom.barTooltip.classList.add('visible');
        });

        rect.addEventListener('mouseleave', () => {
          dom.barTooltip.classList.remove('visible');
        });

        svg.appendChild(rect);
      };

      drawBar(m.income, -barWidth - barGap / 2, '#8b5cf6', 'Income');
      drawBar(m.expense, barGap / 2, '#f472b6', 'Expenses');

      const xLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      xLabel.setAttribute('x', String(centerX));
      xLabel.setAttribute('y', String(height - 10));
      xLabel.setAttribute('text-anchor', 'middle');
      xLabel.setAttribute('fill', labelColor);
      xLabel.setAttribute('font-size', '11.5');
      xLabel.setAttribute('font-weight', '600');
      xLabel.textContent = m.label;
      svg.appendChild(xLabel);
    });
  }

  function renderCharts() {
    renderCategoryDonutChart();
    renderMonthlyBarChart();
  }

  // ========================================================================
  // Filtering & Transaction History Rendering
  // ========================================================================

  function getFilteredTransactions() {
    const query = dom.searchInput.value.trim().toLowerCase();
    const categoryFilter = dom.filterCategory.value;
    const datePreset = dom.filterDatePreset.value;
    const exactDate = dom.filterExactDate.value;

    const now = new Date();
    const thisMonthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthPrefix = `${lastMonthDate.getFullYear()}-${String(lastMonthDate.getMonth() + 1).padStart(2, '0')}`;
    const sevenDaysAgoISO = shiftDate(-6);
    const todayISO = toISODate(now);

    return transactions
      .filter((tx) => {
        if (query) {
          const matchesTitle = tx.title.toLowerCase().includes(query);
          const matchesCategory = tx.category.toLowerCase().includes(query);
          if (!matchesTitle && !matchesCategory) return false;
        }

        if (categoryFilter !== 'all' && tx.category !== categoryFilter) {
          return false;
        }

        if (datePreset === 'this-month' && (!tx.date || !tx.date.startsWith(thisMonthPrefix))) {
          return false;
        }

        if (datePreset === 'last-month' && (!tx.date || !tx.date.startsWith(lastMonthPrefix))) {
          return false;
        }

        if (datePreset === 'last-7-days' && (!tx.date || tx.date < sevenDaysAgoISO || tx.date > todayISO)) {
          return false;
        }

        if (datePreset === 'custom-date' && exactDate && tx.date !== exactDate) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return b.id.localeCompare(a.id);
      });
  }

  function updateResetButtonState() {
    const hasFilters =
      dom.searchInput.value.trim() !== '' ||
      dom.filterCategory.value !== 'all' ||
      dom.filterDatePreset.value !== 'all';
    dom.resetFiltersBtn.classList.toggle('hidden', !hasFilters);
  }

  function renderTransactionList() {
    updateResetButtonState();
    const filtered = getFilteredTransactions();

    let filteredIncome = 0;
    let filteredExpense = 0;
    filtered.forEach((tx) => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'income') filteredIncome += amt;
      else filteredExpense += amt;
    });

    const filteredNet = filteredIncome - filteredExpense;

    dom.filteredIncomeVal.textContent = formatLKR(filteredIncome);
    dom.filteredExpenseVal.textContent = formatLKR(filteredExpense);
    dom.filteredNetVal.textContent = formatLKR(filteredNet);
    dom.filteredNetVal.className = `strip-val ${filteredNet > 0 ? 'text-income' : filteredNet < 0 ? 'text-expense' : ''}`;

    dom.historyCountLabel.textContent = `Showing ${filtered.length} of ${transactions.length} ${transactions.length === 1 ? 'transaction' : 'transactions'}`;

    dom.transactionList.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = `
        <div class="empty-state-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <h3>${transactions.length === 0 ? 'No transactions yet' : 'No matching transactions'}</h3>
        <p>${
          transactions.length === 0
            ? 'Add your first income or expense using the form above, or load Demo Data.'
            : 'Try adjusting your search keyword, category, or date filter.'
        }</p>
      `;
      dom.transactionList.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach((tx) => {
      const meta = CATEGORY_META[tx.category] || CATEGORY_META.Other;
      const isIncome = tx.type === 'income';
      const signedAmount = `${isIncome ? '+' : '-'} ${formatLKR(tx.amount)}`;

      const row = document.createElement('article');
      row.className = 'tx-item';
      row.dataset.id = tx.id;

      row.innerHTML = `
        <div class="tx-cat-icon" style="background: ${meta.bg}; color: ${meta.color};" aria-hidden="true">
          ${meta.icon}
        </div>
        <div class="tx-main">
          <h3 class="tx-title">${escapeHtml(tx.title)}</h3>
          <div class="tx-meta">
            <span class="tx-category-badge" style="background: ${meta.bg}; color: ${meta.color};">${escapeHtml(tx.category)}</span>
            <span class="tx-date">${formatDisplayDate(tx.date)}</span>
          </div>
        </div>
        <div class="tx-amount ${isIncome ? 'text-income' : 'text-expense'}">
          ${signedAmount}
        </div>
        <div class="tx-actions">
          <button type="button" class="tx-action-btn edit-btn" aria-label="Edit ${escapeHtml(tx.title)}" title="Edit transaction">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
              <path d="m15 5 4 4"/>
            </svg>
          </button>
          <button type="button" class="tx-action-btn delete-btn" aria-label="Delete ${escapeHtml(tx.title)}" title="Delete transaction">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 6h18"/>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
            </svg>
          </button>
        </div>
      `;

      row.querySelector('.edit-btn').addEventListener('click', () => openEditModal(tx.id));
      row.querySelector('.delete-btn').addEventListener('click', () => confirmDeleteTransaction(tx.id));

      fragment.appendChild(row);
    });

    dom.transactionList.appendChild(fragment);
  }

  function renderAll() {
    renderDashboardSummary();
    renderCharts();
    renderTransactionList();
  }

  // ========================================================================
  // Validation & Form Handling (Add + Edit)
  // ========================================================================

  function validateFields({ titleEl, amountEl, dateEl, titleErrEl, amountErrEl, dateErrEl }) {
    let valid = true;
    const title = titleEl.value.trim();
    const amount = parseFloat(amountEl.value);
    const date = dateEl.value;

    titleErrEl.textContent = '';
    amountErrEl.textContent = '';
    dateErrEl.textContent = '';

    if (!title) {
      titleErrEl.textContent = 'Please enter a transaction title.';
      valid = false;
    }

    if (Number.isNaN(amount) || amount <= 0) {
      amountErrEl.textContent = 'Enter an amount greater than 0.';
      valid = false;
    }

    if (!date) {
      dateErrEl.textContent = 'Please choose a valid date.';
      valid = false;
    }

    return valid ? { title, amount: Math.round(amount * 100) / 100, date } : null;
  }

  function handleAddTransaction(e) {
    e.preventDefault();

    const parsed = validateFields({
      titleEl: dom.txTitle,
      amountEl: dom.txAmount,
      dateEl: dom.txDate,
      titleErrEl: dom.txTitleError,
      amountErrEl: dom.txAmountError,
      dateErrEl: dom.txDateError,
    });

    if (!parsed) return;

    const type = dom.typeIncome.checked ? 'income' : 'expense';
    const newTx = {
      id: generateId(),
      title: parsed.title,
      amount: parsed.amount,
      date: parsed.date,
      category: dom.txCategory.value,
      type,
    };

    transactions.unshift(newTx);
    saveTransactions();
    renderAll();

    // Reset inputs while keeping date ready for quick entry
    dom.txTitle.value = '';
    dom.txAmount.value = '';
    dom.txDate.value = toISODate(new Date());
    showToast(`Added "${newTx.title}" (${formatLKR(newTx.amount)})`);
  }

  function openEditModal(id) {
    const tx = transactions.find((item) => item.id === id);
    if (!tx) return;

    dom.editTxId.value = tx.id;
    dom.editTypeExpense.checked = tx.type === 'expense';
    dom.editTypeIncome.checked = tx.type === 'income';
    populateCategorySelect(dom.editTxCategory, tx.type, tx.category);

    dom.editTxTitle.value = tx.title;
    dom.editTxAmount.value = String(tx.amount);
    dom.editTxDate.value = tx.date;

    dom.editTxTitleError.textContent = '';
    dom.editTxAmountError.textContent = '';
    dom.editTxDateError.textContent = '';

    dom.editModal.classList.remove('hidden');
    dom.editTxTitle.focus();
  }

  function closeEditModal() {
    dom.editModal.classList.add('hidden');
  }

  function handleEditSubmit(e) {
    e.preventDefault();

    const parsed = validateFields({
      titleEl: dom.editTxTitle,
      amountEl: dom.editTxAmount,
      dateEl: dom.editTxDate,
      titleErrEl: dom.editTxTitleError,
      amountErrEl: dom.editTxAmountError,
      dateErrEl: dom.editTxDateError,
    });

    if (!parsed) return;

    const id = dom.editTxId.value;
    const idx = transactions.findIndex((item) => item.id === id);
    if (idx === -1) return;

    const type = dom.editTypeIncome.checked ? 'income' : 'expense';
    transactions[idx] = {
      ...transactions[idx],
      title: parsed.title,
      amount: parsed.amount,
      date: parsed.date,
      category: dom.editTxCategory.value,
      type,
    };

    saveTransactions();
    closeEditModal();
    renderAll();
    showToast(`Updated "${parsed.title}"`);
  }

  // ========================================================================
  // Confirmation Dialogs (Delete / Clear All)
  // ========================================================================

  function openConfirmModal({ title, message, actionLabel, onConfirm }) {
    dom.confirmModalTitle.textContent = title;
    dom.confirmModalMessage.textContent = message;
    dom.confirmProceedBtn.textContent = actionLabel;
    confirmCallback = onConfirm;
    dom.confirmModal.classList.remove('hidden');
  }

  function closeConfirmModal() {
    confirmCallback = null;
    dom.confirmModal.classList.add('hidden');
  }

  function confirmDeleteTransaction(id) {
    const tx = transactions.find((item) => item.id === id);
    if (!tx) return;

    openConfirmModal({
      title: 'Delete Transaction?',
      message: `Remove "${tx.title}" (${formatLKR(tx.amount)}) from your history?`,
      actionLabel: 'Delete',
      onConfirm: () => {
        transactions = transactions.filter((item) => item.id !== id);
        saveTransactions();
        renderAll();
        showToast(`Deleted "${tx.title}"`);
      },
    });
  }

  function confirmClearAllData() {
    if (transactions.length === 0) {
      showToast('Your tracker is already empty.');
      return;
    }

    openConfirmModal({
      title: 'Clear All Data?',
      message: 'This will permanently delete all transactions saved in LocalStorage. You can reload Demo Data anytime.',
      actionLabel: 'Clear All',
      onConfirm: () => {
        transactions = [];
        saveTransactions();
        renderAll();
        showToast('All transaction data cleared');
      },
    });
  }

  function loadDemoData() {
    transactions = createSampleTransactions();
    saveTransactions();
    renderAll();
    showToast('Sample student transactions loaded');
  }

  // ========================================================================
  // Initialization & Event Wiring
  // ========================================================================

  function renderCurrentDate() {
    const now = new Date();
    dom.currentDateDisplay.textContent = now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  function bindEvents() {
    dom.themeToggleBtn.addEventListener('click', toggleTheme);
    dom.loadSampleBtn.addEventListener('click', loadDemoData);
    dom.clearAllBtn.addEventListener('click', confirmClearAllData);

    // Add form type switcher updates category options
    dom.typeExpense.addEventListener('change', () => populateCategorySelect(dom.txCategory, 'expense'));
    dom.typeIncome.addEventListener('change', () => populateCategorySelect(dom.txCategory, 'income'));
    dom.transactionForm.addEventListener('submit', handleAddTransaction);

    // Edit form type switcher
    dom.editTypeExpense.addEventListener('change', () => populateCategorySelect(dom.editTxCategory, 'expense'));
    dom.editTypeIncome.addEventListener('change', () => populateCategorySelect(dom.editTxCategory, 'income'));
    dom.editTransactionForm.addEventListener('submit', handleEditSubmit);
    dom.closeEditModalBtn.addEventListener('click', closeEditModal);
    dom.cancelEditBtn.addEventListener('click', closeEditModal);
    dom.editModal.addEventListener('click', (e) => {
      if (e.target === dom.editModal) closeEditModal();
    });

    // Confirmation modal
    dom.confirmCancelBtn.addEventListener('click', closeConfirmModal);
    dom.confirmProceedBtn.addEventListener('click', () => {
      if (typeof confirmCallback === 'function') confirmCallback();
      closeConfirmModal();
    });
    dom.confirmModal.addEventListener('click', (e) => {
      if (e.target === dom.confirmModal) closeConfirmModal();
    });

    // Escape closes open modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!dom.editModal.classList.contains('hidden')) closeEditModal();
        if (!dom.confirmModal.classList.contains('hidden')) closeConfirmModal();
      }
    });

    // Filters & search
    dom.searchInput.addEventListener('input', renderTransactionList);
    dom.filterCategory.addEventListener('change', renderTransactionList);
    dom.filterDatePreset.addEventListener('change', () => {
      const isCustom = dom.filterDatePreset.value === 'custom-date';
      dom.filterExactDate.classList.toggle('hidden', !isCustom);
      if (isCustom && !dom.filterExactDate.value) {
        dom.filterExactDate.value = toISODate(new Date());
      }
      renderTransactionList();
    });
    dom.filterExactDate.addEventListener('change', renderTransactionList);

    dom.resetFiltersBtn.addEventListener('click', () => {
      dom.searchInput.value = '';
      dom.filterCategory.value = 'all';
      dom.filterDatePreset.value = 'all';
      dom.filterExactDate.value = '';
      dom.filterExactDate.classList.add('hidden');
      renderTransactionList();
    });
  }

  function init() {
    initTheme();
    renderCurrentDate();
    dom.txDate.value = toISODate(new Date());
    populateCategorySelect(dom.txCategory, 'expense');

    transactions = loadTransactions();
    bindEvents();
    renderAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
