// Данные приложения
const AppData = {
  serverMode: false,
  serverStatus: 'local',
  lastServerJson: '',

  // Загрузка данных из localStorage или использование демо-данных
  loadOrders() {
    const saved = localStorage.getItem('orders');
    if (saved) {
      return JSON.parse(saved);
    }
    return this.defaultOrders;
  },
  
  // Сохранение данных в localStorage
  saveOrders() {
    localStorage.setItem('orders', JSON.stringify(this.orders));
  },
  
  // Добавление нового заказа
  addOrder(orderData) {
    const newId = this.orders.length > 0 ? Math.max(...this.orders.map(o => o.id)) + 1 : 1;
    const newOrder = {
      id: newId,
      ...orderData,
      stages: this.getDefaultStages(),
      readiness: { design: 0, production: 0, logistics: 0, install: 0 }
    };
    newOrder.stages.forEach(x=>x.done=x.id<newOrder.currentStage);record(newOrder,'Заказ создан');this.orders.push(newOrder);
    this.saveOrders();
    this.serverCreate(newOrder);
    return newOrder;
  },
  
  // Обновление заказа
  updateOrder(id, updates) {
    const index = this.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      const old=this.orders[index]; const logs=[];const labels={number:'Номер',client:'Клиент',phone:'Телефон',address:'Адрес',city:'Город',manager:'Менеджер',installDate:'Дата монтажа',price:'Сумма',prepaid:'Предоплата',kitchen:'Изделие',currentStage:'Этап',notes:'Примечание'}; for(const k of Object.keys(labels))if(k in updates && String(old[k]??'')!==String(updates[k]??''))logs.push(labels[k]+': '+(old[k]??'—')+' → '+updates[k]);if(logs.length)record(old,logs.join('; '));if(updates.currentStage && old.currentStage!==updates.currentStage)old.stages.forEach(x=>{x.done=x.id<updates.currentStage;if(!x.done)delete x.date});this.orders[index] = { ...old, ...updates };
      this.saveOrders();
      this.serverUpdate(this.orders[index]);
      return this.orders[index];
    }
    return null;
  },
  
  // Удаление заказа
  deleteOrder(id) {
    this.orders = this.orders.filter(o => o.id !== id);
    this.saveOrders();
    this.serverDelete(id);
  },
  
  // Получение этапов по умолчанию
  getDefaultStages() {
    return [
      { id: 1, name: "Замер", done: false, responsible: "" },
      { id: 2, name: "Договор", done: false, responsible: "" },
      { id: 3, name: "Проект", done: false, responsible: "" },
      { id: 4, name: "Производство", done: false, responsible: "" },
      { id: 5, name: "Комплектация", done: false, responsible: "" },
      { id: 6, name: "Упаковка", done: false, responsible: "" },
      { id: 7, name: "Отгрузка", done: false, responsible: "" },
      { id: 8, name: "Доставка", done: false, responsible: "" },
      { id: 9, name: "Монтаж", done: false, responsible: "" },
      { id: 10, name: "Техника", done: false, responsible: "" },
      { id: 11, name: "Сервис 1м", done: false, responsible: "" },
      { id: 12, name: "Сервис 6м", done: false, responsible: "" },
      { id: 13, name: "Закрыт", done: false, responsible: "" }
    ];
  },
  
  defaultOrders: [
    {
      id: 1,
      number: "24-1156",
      client: "Иванов Петр",
      phone: "+7 (905) 123-45-67",
      address: "ул. Ленина, 45, кв. 12",
      city: "Москва",
      coords: [55.751244, 37.618423],
      manager: "Анна",
      currentStage: 3,
      installDate: "2026-12-28",
      deadline: "2026-12-27",
      price: 450000,
      prepaid: 225000,
      kitchen: "Классика белая с золотом",
      status: "risk",
      stages: [
        { id: 1, name: "Замер", done: true, date: "2026-11-15", responsible: "Сергей" },
        { id: 2, name: "Договор", done: true, date: "2026-11-18", responsible: "Анна" },
        { id: 3, name: "Проект", done: true, date: "2026-11-25", responsible: "Дизайнер Мария", hasChecklist: true },
        { id: 4, name: "Производство", done: false, deadline: "2026-12-20", responsible: "Цех", progress: 60 },
        { id: 5, name: "Комплектация", done: false, deadline: "2026-12-22", responsible: "Склад" },
        { id: 6, name: "Упаковка", done: false, responsible: "Склад" },
        { id: 7, name: "Отгрузка", done: false, responsible: "Логист" },
        { id: 8, name: "Доставка", done: false, responsible: "Логист Иван" },
        { id: 9, name: "Монтаж", done: false, deadline: "2026-12-28", responsible: "Монтажник Алексей" },
        { id: 10, name: "Техника", done: false, responsible: "Техник" },
        { id: 11, name: "Сервис 1м", done: false, responsible: "Сервис" },
        { id: 12, name: "Сервис 6м", done: false, responsible: "Сервис" },
        { id: 13, name: "Закрыт", done: false, responsible: "Менеджер" }
      ],
      readiness: { design: 100, production: 60, logistics: 0, install: 0 },
      notes: "Клиент просит ускорить производство"
    },
    {
      id: 2,
      number: "24-1089",
      client: "Смирнова Елена",
      phone: "+7 (916) 234-56-78",
      address: "пр. Мира, 102, кв. 45",
      city: "Москва",
      coords: [55.781388, 37.629611],
      manager: "Анна",
      currentStage: 7,
      installDate: "2026-12-26",
      deadline: "2026-12-25",
      price: 320000,
      prepaid: 160000,
      kitchen: "Модерн серая",
      status: "overdue",
      stages: [
        { id: 1, name: "Замер", done: true, date: "2026-10-20" },
        { id: 2, name: "Договор", done: true, date: "2026-10-22" },
        { id: 3, name: "Проект", done: true, date: "2026-10-30" },
        { id: 4, name: "Производство", done: true, date: "2026-11-25" },
        { id: 5, name: "Комплектация", done: true, date: "2026-11-27" },
        { id: 6, name: "Упаковка", done: true, date: "2026-11-28" },
        { id: 7, name: "Отгрузка", done: false, deadline: "2026-12-23", responsible: "Логист" },
        { id: 8, name: "Доставка", done: false, responsible: "Логист" },
        { id: 9, name: "Монтаж", done: false, deadline: "2026-12-26", responsible: "Монтажник" },
        { id: 10, name: "Техника", done: false },
        { id: 11, name: "Сервис 1м", done: false },
        { id: 12, name: "Сервис 6м", done: false },
        { id: 13, name: "Закрыт", done: false }
      ],
      readiness: { design: 100, production: 100, logistics: 70, install: 0 }
    },
    {
      id: 3,
      number: "24-1201",
      client: "Козлов Дмитрий",
      phone: "+7 (903) 345-67-89",
      address: "ул. Строителей, 23, кв. 78",
      city: "Москва",
      coords: [55.734768, 37.588392],
      manager: "Ольга",
      currentStage: 9,
      installDate: "2026-12-24",
      deadline: "2026-12-24",
      price: 580000,
      prepaid: 290000,
      kitchen: "Loft черная с деревом",
      status: "install",
      stages: [
        { id: 1, name: "Замер", done: true },
        { id: 2, name: "Договор", done: true },
        { id: 3, name: "Проект", done: true },
        { id: 4, name: "Производство", done: true },
        { id: 5, name: "Комплектация", done: true },
        { id: 6, name: "Упаковка", done: true },
        { id: 7, name: "Отгрузка", done: true },
        { id: 8, name: "Доставка", done: true },
        { id: 9, name: "Монтаж", done: false, deadline: "2026-12-24", responsible: "Монтажник Петр" },
        { id: 10, name: "Техника", done: false },
        { id: 11, name: "Сервис 1м", done: false },
        { id: 12, name: "Сервис 6м", done: false },
        { id: 13, name: "Закрыт", done: false }
      ],
      readiness: { design: 100, production: 100, logistics: 100, install: 40 }
    }
  ],
  
  workshopLoad: [
    { week: "25.12 - 31.12", cutting: 85, edging: 90, drilling: 75, assembly: 80 },
    { week: "01.01 - 07.01", cutting: 60, edging: 65, drilling: 55, assembly: 50 },
    { week: "08.01 - 14.01", cutting: 70, edging: 75, drilling: 65, assembly: 70 },
    { week: "15.01 - 21.01", cutting: 95, edging: 100, drilling: 90, assembly: 95 }
  ],
  
  cases: [
    { id: 1, title: "Классика белая с золотом", image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect fill='%23f5f5f5' width='300' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-family='sans-serif' font-size='16'%3EКлассика%3C/text%3E%3C/svg%3E", price: "от 450 000 ₽" },
    { id: 2, title: "Модерн серая", image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect fill='%23808080' width='300' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23fff' font-family='sans-serif' font-size='16'%3EМодерн%3C/text%3E%3C/svg%3E", price: "от 320 000 ₽" },
    { id: 3, title: "Loft черная с деревом", image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect fill='%23333' width='300' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23fff' font-family='sans-serif' font-size='16'%3ELoft%3C/text%3E%3C/svg%3E", price: "от 580 000 ₽" }
  ]
};

// Синхронизация с общим сервером (если приложение открыто через server.js)
AppData.serverCreate = function (order) {
  if (!this.serverMode) return;
  fetch('api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  }).then(r => {
    if (!r.ok) throw new Error('server');
    return r.json();
  }).then(saved => {
    if (saved && saved.id && saved.id !== order.id) {
      const local = this.orders.find(o => o.id === order.id);
      if (local) {
        local.id = saved.id;
        this.saveOrders();
        refreshCurrentScreen();
      }
    }
  }).catch(() => showToast('Сервер недоступен — заказ сохранён локально'));
};

AppData.serverUpdate = function (order) {
  if (!this.serverMode || !order) return;
  fetch('api/orders/' + order.id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  }).catch(() => showToast('Сервер недоступен — изменения сохранены локально'));
};

AppData.serverDelete = function (id) {
  if (!this.serverMode) return;
  fetch('api/orders/' + id, { method: 'DELETE' })
    .catch(() => showToast('Сервер недоступен — удаление не отправлено'));
};

AppData.serverImport = function (orders) {
  if (!this.serverMode) return;
  fetch('api/import', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orders })
  }).catch(() => showToast('Сервер недоступен — импорт выполнен локально'));
};

AppData.refreshFromServer = async function () {
  if (!this.serverMode) return false;
  try {
    const res = await fetch('api/orders', { cache: 'no-store' });
    if (!res.ok) throw new Error('server');
    const list = await res.json();
    const json = JSON.stringify(list);
    if (json === this.lastServerJson) return false;
    this.lastServerJson = json;
    this.orders = Array.isArray(list) ? list : [];
    this.saveOrders();
    return true;
  } catch (e) {
    updateServerStatus(false);
    return false;
  }
};

AppData.initServerConnection = async function () {
  if (location.protocol === 'file:') {
    updateServerStatus(false);
    return;
  }
  try {
    const health = await fetch('api/health', { cache: 'no-store' });
    if (!health.ok) throw new Error('server');
    this.serverMode = true;
    const res = await fetch('api/orders', { cache: 'no-store' });
    if (!res.ok) throw new Error('server');
    const list = await res.json();
    this.orders = Array.isArray(list) ? list : [];
    this.lastServerJson = JSON.stringify(this.orders);
    this.saveOrders();
    updateServerStatus(true);
    refreshCurrentScreen();

    setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      this.refreshFromServer().then(changed => {
        if (!changed) return;
        const modalOpen = !document.getElementById('modal-overlay').classList.contains('hidden');
        const editorOpen = !!document.querySelector('.order-editor');
        if (!modalOpen && !editorOpen) refreshCurrentScreen();
      });
    }, 15000);
  } catch (e) {
    this.serverMode = false;
    updateServerStatus(false);
  }
};

function updateServerStatus(connected) {
  const el = document.getElementById('server-status');
  if (!el) return;
  el.textContent = connected ? 'Общий сервер' : 'Локально';
  el.classList.toggle('online', connected);
  el.title = connected
    ? 'Данные синхронизируются с сервером на ноутбуке'
    : 'Данные хранятся только в этом браузере';
}

// Инициализация данных при загрузке
AppData.orders = AppData.loadOrders();

// Вспомогательные функции
function localDay(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function formatDate(v){return v ? v.split('-').reverse().join('.') : '—'}
function activeStep(o){return o.stages.find(x=>x.id===o.currentStage && !x.done)||o.stages.find(x=>!x.done)}
function due(o){return activeStep(o)?.deadline || o.installDate}
function statusOf(o,t=localDay()){if(!activeStep(o))return 'done';if(o.installDate===t)return 'install';if([due(o),o.installDate].some(d=>d && d<t))return 'overdue';return daysUntil(due(o),t)<=2?'risk':'ok'}
function record(o,text){(o.history ||= []).push({at:new Date().toISOString(),text})}
function formatMoney(amount) {
  return new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';
}

function daysUntil(d,t=localDay()){return d?(Date.parse(d)-Date.parse(t))/86400000:Infinity}
function getStatusBadge(status) {
  const badges = {done: '<span class="badge">Завершён</span>',
    overdue: '<span class="badge badge-danger">Просрочка</span>',
    risk: '<span class="badge badge-warning">Риск</span>',
    install: '<span class="badge badge-info">Монтаж</span>',
    ok: '<span class="badge badge-success">В работе</span>'
  };
  return badges[status] || badges.ok;
}

// Быстрые действия в карточках на экране «Сегодня»
function quickActionsHtml(order) {
  const step = activeStep(order);
  return `
    <div class="quick-actions" onclick="event.stopPropagation()">
      <button class="qa-btn" type="button" onclick="callClient(${order.id})">Позвонить</button>
      <button class="qa-btn" type="button" onclick="openRoute(${order.id})">Маршрут</button>
      ${step ? `<button class="qa-btn qa-btn-primary" type="button" onclick="openNextStage(${order.id})">Закрыть этап</button>` : ''}
    </div>`;
}

function callClient(orderId) {
  const order = AppData.orders.find(o => o.id === orderId);
  if (!order || !order.phone) {
    showToast('Телефон клиента не указан');
    return;
  }
  window.location.href = 'tel:' + order.phone.replace(/[^\d+]/g, '');
}

function openRoute(orderId) {
  const order = AppData.orders.find(o => o.id === orderId);
  const query = order ? [order.city, order.address].filter(Boolean).join(', ') : '';
  if (!query) {
    showToast('Адрес заказа не указан');
    return;
  }
  window.open('https://yandex.ru/maps/?text=' + encodeURIComponent(query), '_blank', 'noopener');
}

function openNextStage(orderId) {
  const order = AppData.orders.find(o => o.id === orderId);
  if (!order) return;
  const step = activeStep(order);
  if (!step) {
    showToast('Все этапы уже завершены');
    return;
  }
  openStageModal(order.id, step.id);
}

// Экран "Сегодня"
function renderTodayScreen() {
  const now = new Date();
  const today = now.toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const overdueOrders = AppData.orders.filter(o => o.status === 'overdue');
  const installOrders = AppData.orders.filter(o => o.status === 'install');
  const riskOrders = AppData.orders.filter(o => o.status === 'risk');
  const activeOrders = AppData.orders.filter(o => activeStep(o));

  return `
    <div class="today-screen">
      <div class="today-header">
        <h2>${today}</h2>
        <p class="today-subtitle">Задачи и события</p>
      </div>

      <div class="today-stats">
        <div class="stat-card stat-danger">
          <span class="stat-value">${overdueOrders.length}</span>
          <span class="stat-label">Просрочки</span>
        </div>
        <div class="stat-card stat-info">
          <span class="stat-value">${installOrders.length}</span>
          <span class="stat-label">Монтажи сегодня</span>
        </div>
        <div class="stat-card stat-warning">
          <span class="stat-value">${riskOrders.length}</span>
          <span class="stat-label">Риски</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">${activeOrders.length}</span>
          <span class="stat-label">Заказов в работе</span>
        </div>
      </div>

      ${overdueOrders.length > 0 ? `
      <div class="today-section">
        <h3 class="section-title danger">Просрочки (${overdueOrders.length})</h3>
        <div class="order-list">
          ${overdueOrders.map(order => `
            <div class="order-card overdue" onclick="openOrderCard(${order.id})">
              <div class="order-header">
                <span class="order-number">${order.number}</span>
                ${getStatusBadge(order.status)}
              </div>
              <div class="order-client">${order.client}</div>
              <div class="order-info">
                <span>Этап: ${(activeStep(order) || order.stages[0]).name}</span>
                <span>Срок: ${formatDate(due(order))} · Монтаж: ${formatDate(order.installDate)}</span>
              </div>
              <div class="order-progress">
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${(order.currentStage / order.stages.length * 100).toFixed(0)}%"></div>
                </div>
                <span class="progress-text">${order.currentStage} / ${order.stages.length}</span>
              </div>
              ${quickActionsHtml(order)}
            </div>
          `).join('')}
        </div>
      </div>
      ` : ''}

      ${installOrders.length > 0 ? `
      <div class="today-section">
        <h3 class="section-title info">Монтажи сегодня (${installOrders.length})</h3>
        <div class="order-list">
          ${installOrders.map(order => {
            const installStage = order.stages.find(s => s.name === 'Монтаж');
            return `
            <div class="order-card install" onclick="openOrderCard(${order.id})">
              <div class="order-header">
                <span class="order-number">${order.number}</span>
                ${getStatusBadge(order.status)}
              </div>
              <div class="order-client">${order.client}</div>
              <div class="order-info">
                <span>📍 ${order.address}</span>
                <span>📅 ${formatDate(order.installDate)}</span>
              </div>
              <div class="order-info">
                <span>Монтажник: ${installStage && installStage.responsible ? installStage.responsible : 'не назначен'}</span>
              </div>
              ${quickActionsHtml(order)}
            </div>
          `}).join('')}
        </div>
      </div>
      ` : ''}

      ${riskOrders.length > 0 ? `
      <div class="today-section">
        <h3 class="section-title warning">Риски (${riskOrders.length})</h3>
        <div class="order-list">
          ${riskOrders.map(order => {
            const daysLeft = daysUntil(order.installDate);
            return `
            <div class="order-card risk" onclick="openOrderCard(${order.id})">
              <div class="order-header">
                <span class="order-number">${order.number}</span>
                ${getStatusBadge(order.status)}
              </div>
              <div class="order-client">${order.client}</div>
              <div class="order-info">
                <span>До монтажа: ${Number.isFinite(daysLeft) ? daysLeft + ' дн.' : '—'}</span>
                <span>Готовность: ${order.readiness.production}%</span>
              </div>
              ${order.notes ? `<div class="order-notes">💬 ${order.notes}</div>` : ''}
              ${quickActionsHtml(order)}
            </div>
          `}).join('')}
        </div>
      </div>
      ` : ''}

      ${overdueOrders.length === 0 && installOrders.length === 0 && riskOrders.length === 0 ? `
        <div class="empty-state">
          <div class="empty-icon">✅</div>
          <h3>Всё под контролем!</h3>
          <p>Просрочек и рисков нет. Монтажей на сегодня не запланировано.</p>
        </div>
      ` : ''}
    </div>
  `;
}

// Экран "Заказы"
function renderOrdersScreen() {
  return `
    <div class="orders-screen">
      <div class="screen-header">
        <h2>Реестр заказов</h2>
        <div class="screen-actions">
          <button class="btn btn-secondary" id="btn-export-orders" type="button">Экспорт</button>
          <button class="btn btn-secondary" id="btn-import-orders" type="button">Импорт</button>
          <input type="file" id="import-orders-file" accept=".json,application/json" hidden>
          <button class="btn btn-primary" id="btn-new-order" type="button">+ Новый заказ</button>
        </div>
      </div>
      
      <div class="filters">
        <input type="search" id="order-search" placeholder="🔍 Поиск по номеру, клиенту..." class="search-input">
        <select class="filter-select" id="order-filter">
          <option>Все заказы</option>
          <option>Просрочки</option>
          <option>Риски</option>
          <option>В работе</option>
        </select>
      </div>
      
      <div class="orders-table" id="orders-table-container">
        <table>
          <thead>
            <tr>
              <th>Номер</th>
              <th>Клиент</th>
              <th>Статус</th>
              <th>Этап</th>
              <th>Монтаж</th>
              <th>Сумма</th>
              <th>Менеджер</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody id="orders-table-body">
            ${AppData.orders.map(order => `
              <tr class="clickable" data-order-id="${order.id}" data-status="${order.status}">
                <td><strong>${order.number}</strong></td>
                <td>${order.client}</td>
                <td>${getStatusBadge(order.status)}</td>
                <td>${(order.stages[order.currentStage - 1] || order.stages[0]).name} (${order.currentStage}/${order.stages.length})</td>
                <td>${formatDate(order.installDate)}</td>
                <td>${formatMoney(order.price)}</td>
                <td>${order.manager}</td>
                <td>
                  <button class="btn btn-sm btn-edit" data-order-id="${order.id}" title="Редактировать">✏️</button>
                  <button class="btn btn-sm btn-danger btn-delete" data-order-id="${order.id}" title="Удалить">🗑️</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Экран "Карта"
function renderMapScreen() {
  return `
    <div class="map-screen">
      <div class="screen-header">
        <h2>Карта выездов</h2>
        <div class="map-filters">
          <label><input type="checkbox" checked> Монтажи</label>
          <label><input type="checkbox" checked> Доставки</label>
          <label><input type="checkbox"> Замеры</label>
        </div>
      </div>
      
      <div class="map-container">
        <div class="map-placeholder">
          <p>🗺️ Здесь будет интерактивная карта с метками заказов</p>
          <p class="hint">Интеграция с Яндекс.Карты или Google Maps</p>
        </div>
      </div>
      
      <div class="map-orders-list">
        <h3>Заказы на карте</h3>
        ${AppData.orders.map(order => `
          <div class="map-order-item" onclick="openOrderCard(${order.id})">
            <div class="map-pin ${order.status}"></div>
            <div class="map-order-info">
              <strong>${order.number}</strong> — ${order.client}
              <div class="map-order-address">${order.address}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// Экран "Загрузка цеха"
function renderLoadScreen() {
  return `
    <div class="load-screen">
      <div class="screen-header">
        <h2>Загрузка цеха</h2>
        <p class="subtitle">Процент использования мощностей по участкам</p>
      </div>
      
      <div class="load-table">
        <table>
          <thead>
            <tr>
              <th>Неделя</th>
              <th>Раскрой</th>
              <th>Кромка</th>
              <th>Присадка</th>
              <th>Сборка</th>
            </tr>
          </thead>
          <tbody>
            ${AppData.workshopLoad.map(week => `
              <tr>
                <td><strong>${week.week}</strong></td>
                <td>${renderLoadCell(week.cutting)}</td>
                <td>${renderLoadCell(week.edging)}</td>
                <td>${renderLoadCell(week.drilling)}</td>
                <td>${renderLoadCell(week.assembly)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      
      <div class="load-legend">
        <div class="legend-item"><span class="legend-color ok"></span> 0-70% — норма</div>
        <div class="legend-item"><span class="legend-color warning"></span> 71-90% — высокая</div>
        <div class="legend-item"><span class="legend-color danger"></span> 91-100% — перегрузка</div>
      </div>
    </div>
  `;
}

function renderLoadCell(percent) {
  let className = 'load-ok';
  if (percent > 90) className = 'load-danger';
  else if (percent > 70) className = 'load-warning';
  
  return `
    <div class="load-cell ${className}">
      <div class="load-bar" style="width: ${percent}%"></div>
      <span class="load-value">${percent}%</span>
    </div>
  `;
}

// Экран "Кейсы"
function renderCasesScreen() {
  return `
    <div class="cases-screen">
      <div class="screen-header">
        <h2>Портфолио кухонь</h2>
        <button class="btn btn-primary" onclick="alert('Добавление кейса')">+ Добавить кейс</button>
      </div>
      
      <div class="cases-grid">
        ${AppData.cases.map(caseItem => `
          <div class="case-card" onclick="alert('Просмотр кейса ${caseItem.id}')">
            <img src="${caseItem.image}" alt="${caseItem.title}" class="case-image">
            <div class="case-info">
              <h3>${caseItem.title}</h3>
              <p class="case-price">${caseItem.price}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ================== МОДАЛЬНЫЕ ОКНА ==================

// Экранирование текста для вставки в HTML
function escapeAttr(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Открыть модальное окно с готовой разметкой
function openModal(html) {
  const overlay = document.getElementById('modal-overlay');
  const sheet = document.getElementById('modal-sheet');
  if (!overlay || !sheet) return;

  sheet.innerHTML = html;
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  const body = sheet.querySelector('.dlg-body');
  if (body) body.scrollTop = 0;

  const closeBtn = sheet.querySelector('.dlg-close');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
}

// Закрыть модальное окно
function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  const sheet = document.getElementById('modal-sheet');
  if (overlay) overlay.classList.add('hidden');
  if (sheet) sheet.innerHTML = '';
  document.body.classList.remove('modal-open');
}

// Короткое всплывающее уведомление
function showToast(text) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = text;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add('hidden'), 2500);
}

// Перерисовать содержимое текущей вкладки
function refreshCurrentScreen() {
  const active = document.querySelector('.tab.active');
  switchTab(active ? active.dataset.tab : 'today');
}

// Карточка заказа
function openOrderCard(orderId) {
  const order = AppData.orders.find(o => o.id === orderId);
  if (!order) return;

  order.status=statusOf(order);
  const step=activeStep(order);
  const doneCount = order.stages.filter(s => s.done).length;

  const modalContent = `
    <div class="dlg-head">
      <div>
        <div class="dlg-title">Заказ ${escapeAttr(order.number)}</div>
        <div class="dlg-sub">${escapeAttr(order.client)} ${getStatusBadge(order.status)}</div>
      </div>
      <button class="dlg-close" type="button" aria-label="Закрыть">✕</button>
    </div>

    <div class="dlg-body">
      <div class="order-detail">
        <div class="detail-section">
          <h3>Ближайшее действие</h3><p>${step ? 'Завершить этап «'+escapeAttr(step.name)+'»' : 'Работы завершены'}</p>${step ? `<p>Ответственный: ${escapeAttr(step.responsible || order.manager || 'не назначен')} · ${step.deadline?'Срок этапа':'Ориентир — монтаж'}: ${formatDate(due(order))}</p>`:''}
          <details><summary>История изменений (${(order.history||[]).length})</summary>${(order.history||[]).slice().reverse().map(e=>`<p>${new Date(e.at).toLocaleString('ru-RU')} · ${escapeAttr(e.text)}</p>`).join('') || '<p>Изменения до версии 8 не записывались.</p>'}</details><h3>Клиент</h3>
          <p><strong>${escapeAttr(order.client)}</strong></p>
          <p>📞 ${escapeAttr(order.phone || '—')}</p>
          <p>📍 ${escapeAttr(order.address || '—')}, ${escapeAttr(order.city || '')}</p>
          <p>📅 Монтаж: ${formatDate(order.installDate)} · менеджер: ${escapeAttr(order.manager || '—')}</p>
        </div>

        <div class="detail-section">
          <h3>Финансы</h3>
          <p>Сумма: <strong>${formatMoney(order.price || 0)}</strong></p>
          <p>Предоплата: ${formatMoney(order.prepaid || 0)}</p>
          <p>К оплате: ${formatMoney((order.price || 0) - (order.prepaid || 0))}</p>
        </div>

        <div class="detail-section">
          <h3>Готовность по веткам</h3>
          <div class="readiness-bars">
            <div class="readiness-item">
              <span>🎨 Дизайн</span>
              <div class="progress-bar"><div class="progress-fill" style="width: ${order.readiness.design}%"></div></div>
              <span>${order.readiness.design}%</span>
            </div>
            <div class="readiness-item">
              <span>⚙️ Производство</span>
              <div class="progress-bar"><div class="progress-fill" style="width: ${order.readiness.production}%"></div></div>
              <span>${order.readiness.production}%</span>
            </div>
            <div class="readiness-item">
              <span>🚚 Логистика</span>
              <div class="progress-bar"><div class="progress-fill" style="width: ${order.readiness.logistics}%"></div></div>
              <span>${order.readiness.logistics}%</span>
            </div>
            <div class="readiness-item">
              <span>🔧 Монтаж</span>
              <div class="progress-bar"><div class="progress-fill" style="width: ${order.readiness.install}%"></div></div>
              <span>${order.readiness.install}%</span>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h3>Этапы заказа (${doneCount} / ${order.stages.length})</h3>
          <div class="stages-timeline">
            ${order.stages.map((stage, idx) => `
              <div class="stage-item ${stage.done ? 'done' : ''} ${idx === order.currentStage - 1 ? 'current' : ''}"
                   onclick="openStageModal(${order.id}, ${stage.id})">
                <div class="stage-number">${stage.id}</div>
                <div class="stage-content">
                  <div class="stage-name">${escapeAttr(stage.name)}</div>
                  ${stage.responsible ? `<div class="stage-responsible">👤 ${escapeAttr(stage.responsible)}</div>` : ''}
                  ${stage.deadline ? `<div class="stage-deadline">📅 ${formatDate(stage.deadline)}</div>` : ''}
                  ${stage.date ? `<div class="stage-date">✅ ${formatDate(stage.date)}</div>` : ''}
                </div>
                <div class="stage-status">${stage.done ? '✅' : '⏳'}</div>
              </div>
            `).join('')}
          </div>
        </div>

        ${order.notes ? `
        <div class="detail-section">
          <h3>Заметки</h3>
          <p>${escapeAttr(order.notes)}</p>
        </div>
        ` : ''}
      </div>
    </div>

    <div class="dlg-foot order-card-foot">
      <button class="btn btn-cancel" type="button" onclick="closeModal()">Закрыть</button>
      <button class="btn btn-primary" type="button" onclick="closeModal(); openOrderForm(${order.id})">✏️ Редактировать</button>
      ${step ? `<button class="btn btn-success btn-next-stage" type="button" onclick="openNextStage(${order.id})">Следующий этап</button>` : ''}
    </div>
  `;

  openModal(modalContent);
}

// Окно этапа
function openStageModal(orderId, stageId) {
  const order = AppData.orders.find(o => o.id === orderId);
  if (!order) return;
  const stage = order.stages.find(s => s.id === stageId);
  if (!stage) return;

  const checklist = [
    'Проверить комплектацию',
    'Загрузить фото этапа',
    'Уведомить клиента'
  ];

  const modalContent = `
    <div class="dlg-head">
      <div>
        <div class="dlg-title">Этап ${stage.id}. ${escapeAttr(stage.name)}</div>
        <div class="dlg-sub">Заказ ${escapeAttr(order.number)} — ${escapeAttr(order.client)}</div>
      </div>
      <button class="dlg-close" type="button" aria-label="Закрыть">✕</button>
    </div>

    <div class="dlg-body">
      <div class="stage-detail">
        <div class="detail-section">
          <p><strong>Ответственный:</strong> ${escapeAttr(stage.responsible || 'Не назначен')}</p>
          ${stage.deadline ? `<p><strong>Дедлайн:</strong> ${formatDate(stage.deadline)}</p>` : ''}
          ${stage.date ? `<p><strong>Завершён:</strong> ${formatDate(stage.date)}</p>` : ''}
        </div>

        ${!stage.done ? `
          <div class="detail-section">
            <h3>Чек-лист</h3>
            <div class="checklist">
              ${checklist.map(item => `<label><input type="checkbox"> ${item}</label>`).join('')}
            </div>
          </div>

          <div class="detail-section">
            <h3>Фото этапа</h3>
            <input type="file" accept="image/*" multiple class="file-input" onchange="showFileNames(this)">
            <p class="hint" id="stage-files">Добавьте фото для подтверждения выполнения</p>
          </div>
        ` : `
          <div class="stage-completed">
            <div class="completed-icon">✅</div>
            <p>Этап завершён ${formatDate(stage.date)}</p>
          </div>
        `}
      </div>
    </div>

    <div class="dlg-foot">
      <button class="btn btn-cancel" type="button" onclick="closeModal()">Отмена</button>
      ${!stage.done ? `<button class="btn btn-success" type="button" onclick="completeStage(${order.id}, ${stage.id})">✅ Закрыть этап</button>` : ''}
    </div>
  `;

  openModal(modalContent);
}

// Показать имена выбранных файлов
function showFileNames(input) {
  const box = document.getElementById('stage-files');
  if (!box) return;
  const names = Array.from(input.files).map(f => f.name);
  if (names.length) {
    box.textContent = 'Выбрано файлов: ' + names.length;
  }
}

// Закрыть этап и сдвинуть заказ дальше
function completeStage(orderId, stageId) {
  const order = AppData.orders.find(o => o.id === orderId);
  if (!order) return;
  const stage = order.stages.find(s => s.id === stageId);
  if (!stage) return;

  stage.done = true;
  stage.date = localDay();
  record(order,"Закрыт этап: " + stage.name);

  const nextStage = order.stages.find(s => !s.done);
  order.currentStage = nextStage ? nextStage.id : order.stages.length;

  AppData.saveOrders();
  AppData.serverUpdate(order);

  openOrderCard(orderId);
  refreshCurrentScreen();
  showToast('Этап «' + stage.name + '» закрыт');
}

// Навигация
function switchTab(tabName) {
  AppData.orders.forEach(o=>o.status=statusOf(o));
  const content = document.getElementById('content');
  
  switch(tabName) {
    case 'today':
      content.innerHTML = renderTodayScreen();
      break;
    case 'orders':
      content.innerHTML = renderOrdersScreen();
      attachOrdersEventListeners();
      break;
    case 'map':
      content.innerHTML = renderMapScreen();
      break;
    case 'load':
      content.innerHTML = renderLoadScreen();
      break;
    case 'cases':
      content.innerHTML = renderCasesScreen();
      break;
  }
  
  // Обновляем активную вкладку
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.tab === tabName);
  });
  
  // Обновляем дату
  const dateEl = document.getElementById('current-date');
  if (dateEl) {
    const today = new Date();
    dateEl.textContent = formatDate(localDay(today));
  }
}

// Прикрепляем обработчики событий для экрана заказов
function attachOrdersEventListeners() {
  // Кнопка "Новый заказ"
  const btnNew = document.getElementById('btn-new-order');
  if (btnNew) {
    btnNew.addEventListener('click', () => openOrderForm());
  }

  const btnExport = document.getElementById('btn-export-orders');
  if (btnExport) btnExport.addEventListener('click', exportOrders);

  const btnImport = document.getElementById('btn-import-orders');
  const importInput = document.getElementById('import-orders-file');
  if (btnImport && importInput) {
    btnImport.addEventListener('click', () => importInput.click());
    importInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importOrdersFile(file);
      importInput.value = '';
    });
  }
  
  // Поиск
  const searchInput = document.getElementById('order-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => filterOrders(e.target.value));
  }
  
  // Фильтр по статусу
  const filterSelect = document.getElementById('order-filter');
  if (filterSelect) {
    filterSelect.addEventListener('change', (e) => filterOrdersByStatus(e.target.value));
  }
  
  // Клик по строке таблицы (открытие карточки)
  document.querySelectorAll('#orders-table-body tr').forEach(row => {
    row.addEventListener('click', (e) => {
      // Игнорируем клик если это кнопка
      if (e.target.closest('button')) return;
      const orderId = parseInt(row.dataset.orderId);
      openOrderCard(orderId);
    });
  });
  
  // Кнопки редактирования
  document.querySelectorAll('.btn-edit').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const orderId = parseInt(btn.dataset.orderId);
      openOrderForm(orderId);
    });
  });
  
  // Кнопки удаления
  document.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const orderId = parseInt(btn.dataset.orderId);
      deleteOrderConfirm(orderId);
    });
  });
}

// ================== ФОРМА ЗАКАЗА ==================

// Разметка одного поля формы
function fieldHtml(o) {
  const id = 'fld-' + o.name;
  const reqMark = o.required ? ' <span class="req">*</span>' : '';

  let input;
  if (o.tag === 'textarea') {
    input = `<textarea id="${id}" name="${o.name}" rows="3" ${o.required ? 'required' : ''}>${escapeAttr(o.value || '')}</textarea>`;
  } else if (o.tag === 'select') {
    input = `<select id="${id}" name="${o.name}">
      ${o.options.map(opt => `<option value="${opt.value}" ${String(opt.value) === String(o.value) ? 'selected' : ''}>${escapeAttr(opt.label)}</option>`).join('')}
    </select>`;
  } else {
    input = `<input id="${id}" type="${o.type || 'text'}" name="${o.name}" value="${escapeAttr(o.value || '')}"
      ${o.required ? 'required' : ''}
      ${o.placeholder ? `placeholder="${escapeAttr(o.placeholder)}"` : ''}
      ${o.attrs || ''}>`;
  }

  return `
    <div class="fg ${o.full ? 'fg-full' : ''}" data-label="${escapeAttr(o.label)}">
      <label for="${id}">${escapeAttr(o.label)}${reqMark}</label>
      ${input}
      <div class="fg-error"></div>
    </div>`;
}

// Открыть форму создания/редактирования заказа
function openOrderForm(orderId = null) {
  const order = orderId ? AppData.orders.find(o => o.id === orderId) : null;
  const isEdit = !!order;

  const parts = (order && order.client ? order.client : '').split(' ');
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ') || '';

  const stageOptions = AppData.getDefaultStages().map(s => ({
    value: s.id,
    label: s.id + '. ' + s.name
  }));

  const html = `
    <div class="dlg-head">
      <div class="dlg-title">${isEdit ? '✏️ Редактирование заказа' : '➕ Новый заказ'}</div>
      <button class="dlg-close" type="button" aria-label="Закрыть">✕</button>
    </div>

    <form id="order-form" class="dlg-form" novalidate>
      <div class="dlg-body">
        <div class="form-error-banner" id="form-error-banner" hidden>Заполните отмеченные поля</div>

        <div class="form-section">
          <h3 class="form-section-title">Клиент</h3>
          <div class="form-grid">
            ${fieldHtml({ name: 'firstName', label: 'Имя клиента', value: firstName, required: true })}
            ${fieldHtml({ name: 'lastName', label: 'Фамилия клиента', value: lastName, required: true })}
            ${fieldHtml({ name: 'phone', label: 'Телефон', type: 'tel', value: order ? order.phone : '', required: true, placeholder: '+7 (999) 123-45-67' })}
          </div>
        </div>

        <div class="form-section">
          <h3 class="form-section-title">Объект</h3>
          <div class="form-grid">
            ${fieldHtml({ name: 'city', label: 'Город', value: order ? order.city : 'Москва' })}
            ${fieldHtml({ name: 'address', label: 'Адрес', value: order ? order.address : '', required: true, full: true, placeholder: 'Улица, дом, квартира' })}
          </div>
        </div>

        <div class="form-section">
          <h3 class="form-section-title">Заказ</h3>
          <div class="form-grid">
            ${fieldHtml({ name: 'number', label: 'Номер заказа', value: order ? order.number : '', required: true, placeholder: 'Например 24-1300' })}
            ${fieldHtml({ name: 'manager', label: 'Менеджер', value: order ? order.manager : '', required: true, placeholder: 'Анна' })}
            ${fieldHtml({ name: 'kitchen', label: 'Название кухни', value: order ? order.kitchen : '' })}
          </div>
        </div>

        <div class="form-section">
          <h3 class="form-section-title">Сроки и этап</h3>
          <div class="form-grid">
            ${fieldHtml({ name: 'installDate', label: 'Дата монтажа', type: 'date', value: order ? order.installDate : '', required: true })}
            ${fieldHtml({ name: 'currentStage', label: 'Текущий этап', tag: 'select', value: order ? order.currentStage : 1, options: stageOptions })}
          </div>
        </div>

        <div class="form-section">
          <h3 class="form-section-title">Финансы</h3>
          <div class="form-grid">
            ${fieldHtml({ name: 'price', label: 'Сумма заказа, ₽', type: 'number', value: order ? order.price : '', required: true, attrs: 'min="0" step="1000" inputmode="numeric"' })}
            ${fieldHtml({ name: 'prepaid', label: 'Предоплата, ₽', type: 'number', value: order ? order.prepaid : 0, attrs: 'min="0" step="1000" inputmode="numeric"' })}
          </div>
        </div>

        <div class="form-section">
          <h3 class="form-section-title">Дополнительно</h3>
          <div class="form-grid">
            ${fieldHtml({ name: 'notes', label: 'Примечания', tag: 'textarea', value: order ? order.notes : '', full: true })}
          </div>
        </div>        </div>
      </div>

      <div class="dlg-foot">
        <button type="button" class="btn btn-cancel">Отмена</button>
        <button type="submit" class="btn btn-primary">${isEdit ? 'Сохранить' : 'Создать заказ'}</button>
      </div>
    </form>
  `;

  // Редактор — обычная страница, без наложения и вложенной прокрутки.
  closeModal();
  const page = document.getElementById('content');
  page.innerHTML = '<section class="order-editor">' + html + '</section>';
  page.querySelector('.dlg-close').addEventListener('click', () => switchTab('orders'));
  window.scrollTo(0, 0);
  const form = document.getElementById('order-form');
  if (!form) return;

  const cancelBtn = form.querySelector('.btn-cancel');
  if (cancelBtn) cancelBtn.addEventListener('click', () => switchTab('orders'));

  // Сбрасываем ошибку при вводе
  form.addEventListener('input', (e) => {
    const fg = e.target.closest('.fg');
    if (!fg || !fg.classList.contains('has-error')) return;

    fg.classList.remove('has-error');
    const errEl = fg.querySelector('.fg-error');
    if (errEl) errEl.textContent = '';

    if (!form.querySelector('.fg.has-error')) {
      const banner = form.querySelector('#form-error-banner');
      if (banner) banner.hidden = true;
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateOrderForm(form)) return;
    saveOrder(form, orderId);
  });

  const firstInput = form.querySelector('input');
  if (firstInput) firstInput.focus({ preventScroll: true });
}

// Проверка формы перед сохранением
function validateOrderForm(form) {
  let firstInvalid = null;

  form.querySelectorAll('.fg').forEach(fg => {
    const input = fg.querySelector('input, select, textarea');
    if (!input) return;

    const label = fg.dataset.label || 'поле';
    const value = (input.value || '').trim();
    let error = '';

    if (input.hasAttribute('required') && !value) {
      error = 'Заполните поле «' + label + '»';
    } else if (input.type === 'tel' && value.replace(/\D/g, '').length < 10) {
      error = 'Телефон должен содержать минимум 10 цифр';
    } else if (input.type === 'number' && value !== '' && Number(value) < 0) {
      error = 'Значение не может быть отрицательным';
    }

    fg.classList.toggle('has-error', !!error);
    const errEl = fg.querySelector('.fg-error');
    if (errEl) errEl.textContent = error;

    if (error && !firstInvalid) firstInvalid = fg;
  });

  const banner = form.querySelector('#form-error-banner');
  if (banner) banner.hidden = !firstInvalid;

  if (firstInvalid) {
    firstInvalid.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const input = firstInvalid.querySelector('input, select, textarea');
    if (input) input.focus({ preventScroll: true });
    showToast('Заполните обязательные поля');
  }

  return !firstInvalid;
}

// Сохранение заказа из формы
function saveOrder(form, orderId) {
  const fd = new FormData(form);

  const firstName = (fd.get('firstName') || '').trim();
  const lastName = (fd.get('lastName') || '').trim();
  const installDate = fd.get('installDate') || '';

  const orderData = {
    number: (fd.get('number') || '').trim(),
    client: (firstName + ' ' + lastName).trim(),
    phone: (fd.get('phone') || '').trim(),
    address: (fd.get('address') || '').trim(),
    city: (fd.get('city') || '').trim() || 'Москва',
    manager: (fd.get('manager') || '').trim(),
    installDate: installDate,
    deadline: calculateDeadline(installDate),
    price: Number(fd.get('price')) || 0,
    prepaid: Number(fd.get('prepaid')) || 0,
    kitchen: (fd.get('kitchen') || '').trim(),
    currentStage: Number(fd.get('currentStage')) || 1,
    notes: (fd.get('notes') || '').trim()
  };

  if (orderId) {
    AppData.updateOrder(orderId, orderData);
    closeModal();
    refreshCurrentScreen();
    showToast('Заказ ' + orderData.number + ' сохранён');
  } else {
    orderData.status = 'ok';
    orderData.coords = [55.751244, 37.618423];
    const created = AppData.addOrder(orderData);
    closeModal();
    switchTab('orders');
    showToast('Заказ ' + created.number + ' создан');
  }
}

// Дедлайн — день перед монтажом
function calculateDeadline(installDate) {
  if (!installDate) return '';
  const date = new Date(installDate);
  if (isNaN(date.getTime())) return '';
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().split('T')[0];
}

// Экспорт всех заказов в JSON-файл
function exportOrders() {
  const payload = {
    app: 'ryadom-production',
    version: 1,
    exportedAt: new Date().toISOString(),
    orders: AppData.orders
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'orders-backup-' + localDay() + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Экспортировано заказов: ' + AppData.orders.length);
}

// Импорт заказов из JSON-файла
function importOrdersFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const list = Array.isArray(parsed) ? parsed : (parsed.orders || []);
      if (!Array.isArray(list)) throw new Error('bad format');
      const valid = list.filter(o => o && typeof o === 'object' && o.number);
      if (!valid.length) throw new Error('empty');

      if (!confirm('Импортировать ' + valid.length + ' заказов? Текущий список будет заменён.')) return;

      const normalized = valid.map((o, idx) => ({
        ...o,
        id: Number(o.id) || idx + 1,
        stages: Array.isArray(o.stages) && o.stages.length ? o.stages : AppData.getDefaultStages(),
        readiness: o.readiness || { design: 0, production: 0, logistics: 0, install: 0 },
        history: Array.isArray(o.history) ? o.history : []
      }));
      // Если id повторяются — перенумеровываем
      const used = new Set();
      normalized.forEach((o, idx) => {
        while (used.has(o.id)) o.id++;
        used.add(o.id);
        if (!o.status) o.status = statusOf(o);
      });

      AppData.orders = normalized;
      AppData.saveOrders();
      AppData.serverImport(normalized);
      switchTab('orders');
      showToast('Импортировано заказов: ' + normalized.length);
    } catch (e) {
      showToast('Не удалось прочитать файл импорта');
    }
  };
  reader.readAsText(file, 'utf-8');
}

// Удаление заказа с подтверждением
function deleteOrderConfirm(orderId) {
  const order = AppData.orders.find(o => o.id === orderId);
  if (!order) return;

  if (confirm('Удалить заказ ' + order.number + ' (' + order.client + ')?')) {
    AppData.deleteOrder(orderId);
    switchTab('orders');
    showToast('Заказ ' + order.number + ' удалён');
  }
}

// Поиск по таблице заказов
function filterOrders(searchText) {
  const rows = document.querySelectorAll('#orders-table-body tr');
  const search = (searchText || '').toLowerCase();

  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(search) ? '' : 'none';
  });
}

// Фильтр по статусу
function filterOrdersByStatus(status) {
  if (status === 'Все заказы') {
    switchTab('orders');
    return;
  }

  const rows = document.querySelectorAll('#orders-table-body tr');
  rows.forEach(row => {
    const rowStatus = row.dataset.status || '';
    let show = false;

    if (status === 'Просрочки' && rowStatus === 'overdue') show = true;
    if (status === 'Риски' && rowStatus === 'risk') show = true;
    if (status === 'В работе' && (rowStatus === 'ok' || rowStatus === 'install' || rowStatus === 'normal')) show = true;

    row.style.display = show ? '' : 'none';
  });
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
  switchTab('today');
  AppData.initServerConnection();

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Закрытие окна по клику на затемнённый фон
  const overlay = document.getElementById('modal-overlay');
  if (overlay) {
    overlay.addEventListener('mousedown', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  // Закрытие по Escape
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const ov = document.getElementById('modal-overlay');
    if (ov && !ov.classList.contains('hidden')) closeModal();
  });
});
