// Данные приложения
const AppData = {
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
    this.orders.push(newOrder);
    this.saveOrders();
    return newOrder;
  },
  
  // Обновление заказа
  updateOrder(id, updates) {
    const index = this.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      this.orders[index] = { ...this.orders[index], ...updates };
      this.saveOrders();
      return this.orders[index];
    }
    return null;
  },
  
  // Удаление заказа
  deleteOrder(id) {
    this.orders = this.orders.filter(o => o.id !== id);
    this.saveOrders();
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

// Инициализация данных при загрузке
AppData.orders = AppData.loadOrders();

// Вспомогательные функции
function formatDate(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${day}.${month}`;
}

function formatMoney(amount) {
  return new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';
}

function daysUntil(dateStr) {
  const target = new Date(dateStr);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  return diff;
}

function getStatusBadge(status) {
  const badges = {
    overdue: '<span class="badge badge-danger">Просрочка</span>',
    risk: '<span class="badge badge-warning">Риск</span>',
    install: '<span class="badge badge-info">Монтаж</span>',
    ok: '<span class="badge badge-success">В работе</span>'
  };
  return badges[status] || badges.ok;
}

// Экран "Сегодня"
function renderTodayScreen() {
  const now = new Date();
  const today = now.toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  
  const overdueOrders = AppData.orders.filter(o => o.status === 'overdue');
  const installOrders = AppData.orders.filter(o => o.status === 'install');
  const riskOrders = AppData.orders.filter(o => o.status === 'risk');
  
  return `
    <div class="today-screen">
      <div class="today-header">
        <h2>📅 ${today}</h2>
        <p class="today-subtitle">Задачи и события</p>
      </div>
      
      ${overdueOrders.length > 0 ? `
      <div class="today-section">
        <h3 class="section-title danger">🔴 Просрочки (${overdueOrders.length})</h3>
        <div class="order-list">
          ${overdueOrders.map(order => `
            <div class="order-card overdue" onclick="openOrderCard(${order.id})">
              <div class="order-header">
                <span class="order-number">${order.number}</span>
                ${getStatusBadge(order.status)}
              </div>
              <div class="order-client">${order.client}</div>
              <div class="order-info">
                <span>Этап: ${order.stages[order.currentStage - 1].name}</span>
                <span>Дедлайн: ${formatDate(order.deadline)}</span>
              </div>
              <div class="order-progress">
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${(order.currentStage / order.stages.length * 100).toFixed(0)}%"></div>
                </div>
                <span class="progress-text">${order.currentStage} / ${order.stages.length}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      ` : ''}
      
      ${installOrders.length > 0 ? `
      <div class="today-section">
        <h3 class="section-title info">🔧 Монтажи сегодня (${installOrders.length})</h3>
        <div class="order-list">
          ${installOrders.map(order => `
            <div class="order-card install" onclick="openOrderCard(${order.id})">
              <div class="order-header">
                <span class="order-number">${order.number}</span>
                ${getStatusBadge(order.status)}
              </div>
              <div class="order-client">${order.client}</div>
              <div class="order-info">
                <span>📍 ${order.address}</span>
                <span>⏰ ${order.installDate}</span>
              </div>
              <div class="order-info">
                <span>Монтажник: ${order.stages[8].responsible}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      ` : ''}
      
      ${riskOrders.length > 0 ? `
      <div class="today-section">
        <h3 class="section-title warning">⚠️ Риски (${riskOrders.length})</h3>
        <div class="order-list">
          ${riskOrders.map(order => {
            const daysLeft = daysUntil(order.deadline);
            return `
            <div class="order-card risk" onclick="openOrderCard(${order.id})">
              <div class="order-header">
                <span class="order-number">${order.number}</span>
                ${getStatusBadge(order.status)}
              </div>
              <div class="order-client">${order.client}</div>
              <div class="order-info">
                <span>До монтажа: ${daysLeft} дн.</span>
                <span>Готовность: ${order.readiness.production}%</span>
              </div>
              ${order.notes ? `<div class="order-notes">💬 ${order.notes}</div>` : ''}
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
        <h2>📦 Реестр заказов</h2>
        <button class="btn btn-primary" id="btn-new-order">+ Новый заказ</button>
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
              <tr class="clickable" data-order-id="${order.id}">
                <td><strong>${order.number}</strong></td>
                <td>${order.client}</td>
                <td>${getStatusBadge(order.status)}</td>
                <td>${order.stages[order.currentStage - 1].name} (${order.currentStage}/${order.stages.length})</td>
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
        <h2>🗺️ Карта выездов</h2>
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
        <h2>⚙️ Загрузка цеха</h2>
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
        <h2>🎨 Портфолио кухонь</h2>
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

// Карточка заказа
function openOrderCard(orderId) {
  const order = AppData.orders.find(o => o.id === orderId);
  if (!order) return;
  
  const modalContent = `
    <div class="modal-header">
      <h2>Заказ ${order.number}</h2>
      <button class="modal-close" onclick="closeModal()">✕</button>
    </div>
    
    <div class="order-detail">
      <div class="detail-section">
        <h3>👤 Клиент</h3>
        <p><strong>${order.client}</strong></p>
        <p>📞 ${order.phone}</p>
        <p>📍 ${order.address}</p>
      </div>
      
      <div class="detail-section">
        <h3>💰 Финансы</h3>
        <p>Сумма: <strong>${formatMoney(order.price)}</strong></p>
        <p>Предоплата: ${formatMoney(order.prepaid)}</p>
        <p>К оплате: ${formatMoney(order.price - order.prepaid)}</p>
      </div>
      
      <div class="detail-section">
        <h3>📊 Готовность по веткам</h3>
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
        <h3>📋 Этапы заказа (${order.stages.filter(s => s.done).length} / ${order.stages.length})</h3>
        <div class="stages-timeline">
          ${order.stages.map((stage, idx) => `
            <div class="stage-item ${stage.done ? 'done' : ''} ${idx === order.currentStage - 1 ? 'current' : ''}" 
                 onclick="openStageModal(${order.id}, ${stage.id})">
              <div class="stage-number">${stage.id}</div>
              <div class="stage-content">
                <div class="stage-name">${stage.name}</div>
                ${stage.responsible ? `<div class="stage-responsible">👤 ${stage.responsible}</div>` : ''}
                ${stage.deadline ? `<div class="stage-deadline">📅 ${formatDate(stage.deadline)}</div>` : ''}
                ${stage.date ? `<div class="stage-date">✅ ${formatDate(stage.date)}</div>` : ''}
                ${stage.progress ? `<div class="stage-progress">${stage.progress}%</div>` : ''}
              </div>
              <div class="stage-status">${stage.done ? '✅' : '⏳'}</div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="detail-section">
        <h3>📅 Обратный график</h3>
        <div class="reverse-schedule">
          <div class="schedule-item">
            <span class="schedule-date">${formatDate(order.installDate)}</span>
            <span class="schedule-event">Монтаж у клиента</span>
          </div>
          <div class="schedule-item">
            <span class="schedule-date">${formatDate(order.deadline)}</span>
            <span class="schedule-event">Крайний срок отгрузки</span>
          </div>
          ${order.stages.filter(s => s.deadline).map(s => `
            <div class="schedule-item">
              <span class="schedule-date">${formatDate(s.deadline)}</span>
              <span class="schedule-event">${s.name}</span>
            </div>
          `).join('')}
        </div>
      </div>
      
      ${order.notes ? `
      <div class="detail-section">
        <h3>📝 Заметки</h3>
        <p>${order.notes}</p>
      </div>
      ` : ''}
    </div>
  `;
  
  document.getElementById('modal-sheet').innerHTML = modalContent;
  document.getElementById('modal').removeAttribute('hidden');
}

function openStageModal(orderId, stageId) {
  const order = AppData.orders.find(o => o.id === orderId);
  const stage = order.stages.find(s => s.id === stageId);
  
  const modalContent = `
    <div class="modal-header">
      <h2>Этап: ${stage.name}</h2>
      <button class="modal-close" onclick="closeModal()">✕</button>
    </div>
    
    <div class="stage-detail">
      <div class="detail-section">
        <p><strong>Заказ:</strong> ${order.number} — ${order.client}</p>
        <p><strong>Ответственный:</strong> ${stage.responsible || 'Не назначен'}</p>
        ${stage.deadline ? `<p><strong>Дедлайн:</strong> ${formatDate(stage.deadline)}</p>` : ''}
        ${stage.date ? `<p><strong>Завершен:</strong> ${formatDate(stage.date)}</p>` : ''}
      </div>
      
      ${!stage.done ? `
        <div class="detail-section">
          <h3>✅ Чек-лист</h3>
          <div class="checklist">
            <label><input type="checkbox"> Проверить комплектацию</label>
            <label><input type="checkbox"> Загрузить фото</label>
            <label><input type="checkbox"> Уведомить клиента</label>
          </div>
        </div>
        
        <div class="detail-section">
          <h3>📸 Фото этапа</h3>
          <input type="file" accept="image/*" multiple class="file-input">
          <p class="hint">Добавьте фото для подтверждения выполнения</p>
        </div>
        
        <div class="modal-actions">
          <button class="btn btn-success" onclick="completeStage(${orderId}, ${stageId})">✅ Закрыть этап</button>
          <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
        </div>
      ` : `
        <div class="stage-completed">
          <div class="completed-icon">✅</div>
          <p>Этап завершен ${formatDate(stage.date)}</p>
        </div>
      `}
    </div>
  `;
  
  document.getElementById('modal-sheet').innerHTML = modalContent;
  document.getElementById('modal').removeAttribute('hidden');
}

function completeStage(orderId, stageId) {
  alert(`Этап ${stageId} заказа ${orderId} закрыт!`);
  closeModal();
  // Здесь будет логика сохранения
}

function closeModal() {
  const modalOverlay = document.getElementById('modal-overlay');
  const orderModal = document.getElementById('order-modal');
  const stageModal = document.getElementById('stage-modal');
  
  if (modalOverlay) modalOverlay.classList.add('hidden');
  if (orderModal) orderModal.classList.add('hidden');
  if (stageModal) stageModal.classList.add('hidden');
}

// Навигация
function switchTab(tabName) {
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
    dateEl.textContent = formatDate(today.toISOString().split('T')[0]);
  }
}

// Прикрепляем обработчики событий для экрана заказов
function attachOrdersEventListeners() {
  // Кнопка "Новый заказ"
  const btnNew = document.getElementById('btn-new-order');
  if (btnNew) {
    btnNew.addEventListener('click', () => openOrderForm());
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

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
  // Загружаем экран "Сегодня"
  switchTab('today');
  
  // Обработчики вкладок
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      switchTab(tab.dataset.tab);
    });
  });
  
  // Закрытие модалки по клику вне её
  const modalOverlay = document.getElementById('modal-overlay');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
  }
});

// Открытие формы создания/редактирования заказа
function openOrderForm(orderId = null) {
  const order = orderId ? AppData.orders.find(o => o.id === orderId) : null;
  const isEdit = !!order;
  
  const modalContent = `
    <div class="modal-content">
      <div class="modal-header">
        <h2>${isEdit ? '✏️ Редактирование заказа' : '➕ Новый заказ'}</h2>
      </div>
      
      <form id="order-form">
        <div class="form-grid">
          <div class="form-group">
            <label>Номер заказа *</label>
            <input type="text" name="number" value="${order?.number || ''}" required>
          </div>
          
          <div class="form-group">
            <label>Менеджер *</label>
            <input type="text" name="manager" value="${order?.manager || ''}" required>
          </div>
          
          <div class="form-group">
            <label>Имя клиента *</label>
            <input type="text" name="firstName" value="${order?.client?.split(' ')[0] || ''}" required placeholder="Иван">
          </div>
          
          <div class="form-group">
            <label>Фамилия клиента *</label>
            <input type="text" name="lastName" value="${order?.client?.split(' ')[1] || ''}" required placeholder="Иванов">
          </div>
          
          <div class="form-group">
            <label>Телефон *</label>
            <input type="tel" name="phone" value="${order?.phone || ''}" required placeholder="+7 (___) ___-__-__">
          </div>
          
          <div class="form-group full-width">
            <label>Адрес *</label>
            <input type="text" name="address" value="${order?.address || ''}" required>
          </div>
          
          <div class="form-group">
            <label>Город</label>
            <input type="text" name="city" value="${order?.city || 'Москва'}">
          </div>
          
          <div class="form-group">
            <label>Дата монтажа *</label>
            <input type="date" name="installDate" value="${order?.installDate || ''}" required>
          </div>
          
          <div class="form-group">
            <label>Название кухни</label>
            <input type="text" name="kitchen" value="${order?.kitchen || ''}">
          </div>
          
          <div class="form-group">
            <label>Сумма заказа *</label>
            <input type="number" name="price" value="${order?.price || ''}" required min="0" step="1000">
          </div>
          
          <div class="form-group">
            <label>Предоплата</label>
            <input type="number" name="prepaid" value="${order?.prepaid || 0}" min="0" step="1000">
          </div>
          
          <div class="form-group">
            <label>Текущий этап</label>
            <select name="currentStage">
              ${AppData.getDefaultStages().map(stage => `
                <option value="${stage.id}" ${order?.currentStage === stage.id ? 'selected' : ''}>
                  ${stage.id}. ${stage.name}
                </option>
              `).join('')}
            </select>
          </div>
          
          <div class="form-group full-width">
            <label>Примечания</label>
            <textarea name="notes" rows="3">${order?.notes || ''}</textarea>
          </div>
        </div>
        
        <div class="modal-footer">
          <button type="button" class="btn btn-cancel">Отмена</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Сохранить' : 'Создать заказ'}</button>
        </div>
      </form>
    </div>
  `;
  
  const modal = document.getElementById('order-modal');
  modal.innerHTML = modalContent;
  modal.classList.remove('hidden');
  document.getElementById('modal-overlay').classList.remove('hidden');
  
  // Прикрепляем обработчики для формы
  const form = modal.querySelector('form');
  if (form) {
    form.addEventListener('submit', (e) => saveOrder(e, orderId));
  }
  
  // Кнопка отмены
  const btnCancel = modal.querySelector('.btn-cancel');
  if (btnCancel) {
    btnCancel.addEventListener('click', closeModal);
  }
}

// Сохранение заказа
function saveOrder(event, orderId) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  
  // Объединяем имя и фамилию
  const firstName = formData.get('firstName') || '';
  const lastName = formData.get('lastName') || '';
  const client = `${firstName} ${lastName}`.trim();
  
  const orderData = {
    number: formData.get('number'),
    client: client,
    phone: formData.get('phone'),
    address: formData.get('address'),
    city: formData.get('city') || 'Москва',
    manager: formData.get('manager'),
    installDate: formData.get('installDate'),
    deadline: calculateDeadline(formData.get('installDate')),
    price: parseInt(formData.get('price')) || 0,
    prepaid: parseInt(formData.get('prepaid')) || 0,
    kitchen: formData.get('kitchen') || '',
    currentStage: parseInt(formData.get('currentStage')) || 1,
    status: 'normal',
    notes: formData.get('notes') || '',
    coords: [55.751244, 37.618423] // По умолчанию Москва
  };
  
  if (orderId) {
    // Обновление существующего заказа
    const existingOrder = AppData.orders.find(o => o.id === orderId);
    if (existingOrder) {
      orderData.stages = existingOrder.stages;
      orderData.readiness = existingOrder.readiness;
      AppData.updateOrder(orderId, orderData);
    }
  } else {
    // Создание нового заказа
    AppData.addOrder(orderData);
  }
  
  closeModal();
  switchTab('orders'); // Обновляем список заказов
}

// Вычисление дедлайна (день до монтажа)
function calculateDeadline(installDate) {
  const date = new Date(installDate);
  date.setDate(date.getDate() - 1);
  return date.toISOString().split('T')[0];
}

// Удаление заказа с подтверждением
function deleteOrderConfirm(orderId) {
  const order = AppData.orders.find(o => o.id === orderId);
  if (confirm(`Удалить заказ ${order.number} (${order.client})?`)) {
    AppData.deleteOrder(orderId);
    switchTab('orders'); // Обновляем список
  }
}

// Закрытие модального окна
function closeModal() {
  document.getElementById('order-modal').classList.add('hidden');
  document.getElementById('stage-modal').classList.add('hidden');
  document.getElementById('modal-overlay').classList.add('hidden');
}

// Фильтрация заказов по поиску
function filterOrders(searchText) {
  const rows = document.querySelectorAll('#orders-table-container tbody tr');
  const search = searchText.toLowerCase();
  
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    row.style.display = text.includes(search) ? '' : 'none';
  });
}

// Фильтрация заказов по статусу
function filterOrdersByStatus(status) {
  if (status === 'Все заказы') {
    switchTab('orders');
    return;
  }
  
  const rows = document.querySelectorAll('#orders-table-container tbody tr');
  rows.forEach(row => {
    const statusText = row.querySelector('td:nth-child(3)').textContent.toLowerCase();
    let show = false;
    
    if (status === 'Просрочки' && statusText.includes('просрочка')) show = true;
    if (status === 'Риски' && statusText.includes('риск')) show = true;
    if (status === 'В работе' && (statusText.includes('норма') || statusText.includes('монтаж'))) show = true;
    
    row.style.display = show ? '' : 'none';
  });
}
