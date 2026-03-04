const state = {
  users: [
    { id: 101, avatar: 'https://i.pravatar.cc/50?img=1', nickname: 'Mia', phone: '13800000001', registered: '2026-02-11', audit: 'pending', status: 'normal', coins: 56.3, earned: 102.8, spent: 46.5 },
    { id: 102, avatar: 'https://i.pravatar.cc/50?img=2', nickname: 'James', phone: '13800000002', registered: '2026-02-09', audit: 'approved', status: 'frozen', coins: 12.0, earned: 31.0, spent: 19.0 },
    { id: 103, avatar: 'https://i.pravatar.cc/50?img=3', nickname: 'Olivia', phone: '13800000003', registered: '2026-02-12', audit: 'pending', status: 'normal', coins: 73.5, earned: 88.0, spent: 14.5 }
  ],
  services: [
    { id: 201, title: 'Elderly Grocery Help', category: 'Daily Assistance', type: 'provide', price: 1.5, content: '2 hours support for shopping and delivery.', images: 3, publisher: 'Mia', status: 'pending', createdAt: '2026-03-04 09:12' },
    { id: 202, title: 'Math Tutoring', category: 'Education', type: 'provide', price: 2.0, content: 'High school algebra tutoring, weekend slots.', images: 1, publisher: 'Oliver', status: 'pending', createdAt: '2026-03-04 09:35' },
    { id: 203, title: 'Phone Setup Support', category: 'Digital Help', type: 'request', price: 1.0, content: 'Need help setting up payment and messaging apps.', images: 2, publisher: 'Emma', status: 'approved', createdAt: '2026-03-03 15:08' },
    { id: 204, title: 'Medical Companion', category: 'Health Escort', type: 'provide', price: 2.5, content: 'Companion support for hospital appointment check-in.', images: 2, publisher: 'Nina', status: 'rejected', reason: 'Missing safety disclaimer.', createdAt: '2026-03-03 17:24' }
  ],
  orders: [
    { id: 301, service: 'Dog Walking', provider: 'Liam', receiver: 'Emma', status: 'in-progress', hours: 1.5, coins: 1.5 },
    { id: 302, service: 'App Setup Help', provider: 'Sophia', receiver: 'Noah', status: 'completed', hours: 2, coins: 2 },
    { id: 303, service: 'Hospital Escort', provider: 'Lucas', receiver: 'Ava', status: 'dispute', hours: 3, coins: 3 }
  ],
  disputes: [
    { id: 'D-01', orderId: 303, summary: 'Service hour mismatch', claimant: 'Ava', respondent: 'Lucas', claim: 'Receiver claims only 2h service delivered.', evidence: '2 photos + chat transcript', chatSummary: 'Price and duration were disputed at completion step.', status: 'open' },
    { id: 'D-02', orderId: 298, summary: 'No-show complaint', claimant: 'Noah', respondent: 'Mia', claim: 'Provider missed appointment window.', evidence: 'Location screenshot + call record', chatSummary: 'Provider reported emergency and requested reschedule.', status: 'resolved', result: 'partial_settlement' }
  ],
  serviceLogs: ['[09:40] Service #198 approved by admin Alex.'],
  logs: ['[10:12] Admin canceled #300 with full refund to receiver.'],
  disputeLogs: ['[09:55] D-02 resolved: partial settlement due to emergency evidence.'],
  announcements: [
    { id: 'N-1001', title: 'New Dispute SLA', message: 'All dispute cases will be reviewed within 24 hours.', audience: 'all', priority: 'important', status: 'published', pinned: true, createdAt: '2026-03-04 08:40', publishedAt: '2026-03-04 08:45', delivery: 'Sent to 1,470 users' },
    { id: 'N-1002', title: 'Service Safety Reminder', message: 'Please upload completion proof photo for each completed service.', audience: 'providers', priority: 'normal', status: 'published', pinned: false, createdAt: '2026-03-03 17:12', publishedAt: '2026-03-03 17:15', delivery: 'Sent to 612 providers' }
  ],
  drafts: [
    { id: 'DRAFT-21', title: 'Holiday Support Hours', message: 'Customer support response may be delayed during holiday period.', audience: 'all', priority: 'normal', status: 'draft', createdAt: '2026-03-04 09:02' }
  ],
  contentLogs: ['[08:45] Announcement N-1001 published to all users.']
};


const analyticsData = {
  '7d': {
    coinFlow: { issued: 12400, circulating: 8920, dormant: 3480 },
    growth: { users: 169, active: 1470, retention: 68.4 },
    completionRate: 93.2,
    coinTrend: [['Issued', 78], ['Circulating', 63], ['Dormant', 28]],
    insight: 'User growth increased over weekends, and service completion stayed above 93%. Recommend increasing volunteer matching slots on Friday-Sunday.'
  },
  '30d': {
    coinFlow: { issued: 48600, circulating: 32640, dormant: 15960 },
    growth: { users: 702, active: 5120, retention: 64.1 },
    completionRate: 91.6,
    coinTrend: [['Issued', 92], ['Circulating', 71], ['Dormant', 35]],
    insight: 'Monthly active users and issued coins are steadily rising. Dormant coins also grew, suggesting incentive campaigns may be needed to improve circulation.'
  },
  '90d': {
    coinFlow: { issued: 138200, circulating: 91840, dormant: 46360 },
    growth: { users: 2016, active: 12640, retention: 61.3 },
    completionRate: 89.9,
    coinTrend: [['Issued', 96], ['Circulating', 74], ['Dormant', 41]],
    insight: 'Long-term growth is strong, but retention and completion rates slightly declined. Recommend stricter service quality controls and onboarding nudges.'
  }
};

const dashboardStats = {
  newOrdersToday: 18,
  coinsToday: 72.5,
  coinsTotal: 12840,
  dau: 296,
  wau: 1470,
  categories: [['Companionship', 92], ['Education', 80], ['Daily Assistance', 75], ['Digital Help', 61], ['Health Escort', 54]]
};

function init() { bindEvents(); renderAll(); }

function bindEvents() {
  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    if (username === 'admin' && password === 'timebank123') {
      document.getElementById('loginView').classList.add('hidden');
      document.getElementById('appView').classList.remove('hidden');
      renderDashboardTodos();
    } else alert('Invalid credentials.');
  });

  document.querySelectorAll('.nav-item').forEach((btn) => btn.addEventListener('click', () => showSection(btn.dataset.section)));
  document.querySelectorAll('.order-filter').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll('.order-filter').forEach((f) => f.classList.remove('active'));
    btn.classList.add('active');
    renderOrders(btn.dataset.orderFilter);
  }));
  document.querySelectorAll('.service-filter').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll('.service-filter').forEach((f) => f.classList.remove('active'));
    btn.classList.add('active');
    renderServices(btn.dataset.serviceFilter);
  }));

  document.getElementById('cancelForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = Number(document.getElementById('cancelOrderId').value.trim());
    const scheme = document.getElementById('refundScheme').value;
    const note = document.getElementById('cancelNote').value.trim();
    if (!id || !scheme || !note) return;
    forceCancel(id, scheme, note);
    e.target.reset();
  });


  document.querySelectorAll('.dispute-filter').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll('.dispute-filter').forEach((f) => f.classList.remove('active'));
    btn.classList.add('active');
    renderDisputes(btn.dataset.disputeFilter);
  }));

  document.querySelectorAll('.analytics-filter').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll('.analytics-filter').forEach((f) => f.classList.remove('active'));
    btn.classList.add('active');
    renderAnalytics(btn.dataset.analyticsRange);
  }));

  document.getElementById('arbitrationForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('arbitrationDisputeId').value.trim();
    const decision = document.getElementById('arbitrationDecision').value;
    const note = document.getElementById('arbitrationNote').value.trim();
    if (!id || !decision || !note) return;
    arbitrate(id, decision, note);
    e.target.reset();
  });

  document.getElementById('announcementForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('noticeTitle').value.trim();
    const message = document.getElementById('noticeMessage').value.trim();
    const audience = document.getElementById('noticeAudience').value;
    const priority = document.getElementById('noticePriority').value;
    publishAnnouncement({ title, message, audience, priority });
    document.getElementById('announcementForm').reset();
  });

  document.getElementById('saveDraftBtn').addEventListener('click', () => {
    const title = document.getElementById('noticeTitle').value.trim();
    const message = document.getElementById('noticeMessage').value.trim();
    const audience = document.getElementById('noticeAudience').value;
    const priority = document.getElementById('noticePriority').value;
    if (!title || !message) return;
    const id = `DRAFT-${Math.floor(Math.random() * 1000)}`;
    state.drafts.unshift({ id, title, message, audience, priority, status: 'draft', createdAt: new Date().toLocaleString() });
    state.contentLogs.unshift(`[${new Date().toLocaleTimeString()}] Draft ${id} saved.`);
    renderAnnouncements();
    document.getElementById('announcementForm').reset();
  });
}

function showSection(sectionId) {
  document.querySelectorAll('.section').forEach((sec) => sec.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
  document.querySelectorAll('.nav-item').forEach((n) => n.classList.toggle('active', n.dataset.section === sectionId));
  document.getElementById('sectionTitle').textContent = document.querySelector(`.nav-item[data-section="${sectionId}"]`).textContent;
}
window.showSection = showSection;

function renderAll() {
  renderDashboard();
  renderUsers();
  renderServices('pending');
  renderOrders('all');
  renderDisputes('all');
  renderAnnouncements();
  renderAnalytics('7d');
  updatePendingCount();
}

function renderDashboard() {
  document.getElementById('newOrdersToday').textContent = dashboardStats.newOrdersToday;
  document.getElementById('coinsToday').textContent = dashboardStats.coinsToday;
  document.getElementById('coinsTotal').textContent = dashboardStats.coinsTotal;
  document.getElementById('dau').textContent = dashboardStats.dau;
  document.getElementById('wau').textContent = dashboardStats.wau;
  document.getElementById('pendingAudits').textContent = getPendingCount();
  const chart = document.getElementById('categoryChart');
  chart.innerHTML = '';
  dashboardStats.categories.forEach(([name, value]) => {
    const row = document.createElement('div');
    row.className = 'bar-row';
    row.innerHTML = `<span>${name}</span><div class="bar" style="width:${value}%"></div><strong>${value}</strong>`;
    chart.appendChild(row);
  });
}

function renderDashboardTodos() {
  const items = [
    `${state.users.filter((u) => u.audit === 'pending').length} users waiting for audit`,
    `${state.services.filter((s) => s.status === 'pending').length} services waiting for review`,
    `${state.disputes.filter((d) => d.status === 'open').length} disputes require arbitration`
  ];
  document.getElementById('todoList').innerHTML = items.map((i) => `<li>${i}</li>`).join('');
}

function renderUsers() {
  const body = document.getElementById('userTableBody');
  body.innerHTML = '';
  state.users.forEach((user) => {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${user.id}</td><td><img class="avatar" src="${user.avatar}" alt="${user.nickname}" /></td><td>${user.nickname}</td><td>${user.phone}</td><td>${user.registered}</td><td>${user.audit}</td><td>${user.status}</td><td><div class="action-group"><button onclick="approveUser(${user.id})">Approve</button><button onclick="rejectUser(${user.id})">Reject</button><button onclick="toggleFreeze(${user.id})">Freeze/Unfreeze</button><button onclick="resetPassword(${user.id})">Reset Password</button><button onclick="viewUser(${user.id})">Details</button></div></td>`;
    body.appendChild(row);
  });
}

function renderServices(filter = 'pending') {
  const list = document.getElementById('serviceList');
  list.innerHTML = '';
  state.services.filter((s) => s.status === filter).forEach((service) => {
    const card = document.createElement('div');
    card.className = 'row-card';
    card.innerHTML = `<h4>#${service.id} ${service.title}</h4><p>${service.content}</p><p class="muted">${service.category} · ${service.type} · ${service.price} coins/hr</p><p class="muted">Publisher: ${service.publisher} · Images: ${service.images} · Created: ${service.createdAt}</p><div class="action-group"><button onclick="viewService(${service.id})">Details</button><button onclick="passService(${service.id})">Pass</button><button onclick="rejectService(${service.id})">Reject</button></div>`;
    list.appendChild(card);
  });
  document.getElementById('serviceLogs').innerHTML = state.serviceLogs.map((l) => `<li>${l}</li>`).join('');
  if (!list.innerHTML) list.innerHTML = `<p class="muted">No ${filter} services.</p>`;
}

function renderOrders(filter) {
  const body = document.getElementById('orderTableBody');
  body.innerHTML = '';
  state.orders.filter((o) => filter === 'all' || o.status === filter).forEach((order) => {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${order.id}</td><td>${order.service}</td><td>${order.provider}</td><td>${order.receiver}</td><td>${order.status}</td><td>${order.hours}</td><td>${order.coins}</td><td><div class="action-group"><button onclick="viewOrder(${order.id})">Details</button><button onclick="quickCancel(${order.id})">Quick Cancel</button></div></td>`;
    body.appendChild(row);
  });
  document.getElementById('orderLogs').innerHTML = state.logs.map((l) => `<li>${l}</li>`).join('');
}

function renderDisputes(filter = 'all') {
  const list = document.getElementById('disputeList');
  list.innerHTML = '';
  state.disputes.filter((d) => filter === 'all' || d.status === filter).forEach((d) => {
    const item = document.createElement('div');
    item.className = 'row-card';
    item.innerHTML = `<h4>${d.id} · Order #${d.orderId}</h4><p>${d.summary}</p><p class="muted">Claimant: ${d.claimant} · Respondent: ${d.respondent}</p><p class="muted">Status: ${d.status} · Evidence: ${d.evidence}</p><div class="action-group"><button onclick="viewDispute('${d.id}')">Details</button><button onclick="quickArbitrate('${d.id}')">Quick Arbitrate</button></div>`;
    list.appendChild(item);
  });
  document.getElementById('disputeLogs').innerHTML = state.disputeLogs.map((l) => `<li>${l}</li>`).join('');
  if (!list.innerHTML) list.innerHTML = `<p class="muted">No ${filter} disputes.</p>`;
}

function renderAnnouncements() {
  const list = document.getElementById('announcementList');
  const drafts = document.getElementById('draftList');
  const logs = document.getElementById('contentLogs');

  list.innerHTML = state.announcements.map((a) => `<div class="row-card"><h4>${a.id} · ${a.title}</h4><p>${a.message}</p><p class="muted">Audience: ${a.audience} · Priority: ${a.priority} · Status: ${a.status}${a.pinned ? ' · Pinned' : ''}</p><p class="muted">Published: ${a.publishedAt || '-'} · ${a.delivery || ''}</p><div class="action-group"><button onclick="viewAnnouncement('${a.id}')">Details</button><button onclick="togglePin('${a.id}')">${a.pinned ? 'Unpin' : 'Pin'}</button><button onclick="unpublishNotice('${a.id}')">Unpublish</button></div></div>`).join('') || '<p class="muted">No published announcement.</p>';

  drafts.innerHTML = state.drafts.map((d) => `<div class="row-card"><h4>${d.id} · ${d.title}</h4><p>${d.message}</p><p class="muted">Audience: ${d.audience} · Priority: ${d.priority}</p><div class="action-group"><button onclick="publishDraft('${d.id}')">Publish</button><button onclick="deleteDraft('${d.id}')">Delete</button></div></div>`).join('') || '<p class="muted">No drafts.</p>';

  logs.innerHTML = state.contentLogs.map((l) => `<li>${l}</li>`).join('');
}

function publishAnnouncement({ title, message, audience, priority }) {
  const id = `N-${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toLocaleString();
  state.announcements.unshift({ id, title, message, audience, priority, status: 'published', pinned: false, createdAt: now, publishedAt: now, delivery: `Sent to ${Math.floor(300 + Math.random() * 1200)} users` });
  state.contentLogs.unshift(`[${new Date().toLocaleTimeString()}] Announcement ${id} published (${audience}, ${priority}).`);
  renderAnnouncements();
}
function publishDraft(id) {
  const draft = state.drafts.find((d) => d.id === id);
  if (!draft) return;
  state.drafts = state.drafts.filter((d) => d.id !== id);
  publishAnnouncement(draft);
}
function deleteDraft(id) {
  state.drafts = state.drafts.filter((d) => d.id !== id);
  state.contentLogs.unshift(`[${new Date().toLocaleTimeString()}] Draft ${id} deleted.`);
  renderAnnouncements();
}
function togglePin(id) {
  state.announcements = state.announcements.map((a) => a.id === id ? { ...a, pinned: !a.pinned } : a);
  state.contentLogs.unshift(`[${new Date().toLocaleTimeString()}] Announcement ${id} pin status changed.`);
  renderAnnouncements();
}
function unpublishNotice(id) {
  state.announcements = state.announcements.map((a) => a.id === id ? { ...a, status: 'unpublished' } : a).filter((a) => a.status === 'published');
  state.contentLogs.unshift(`[${new Date().toLocaleTimeString()}] Announcement ${id} unpublished.`);
  renderAnnouncements();
}
function viewAnnouncement(id) {
  const a = state.announcements.find((n) => n.id === id) || state.drafts.find((n) => n.id === id);
  if (!a) return;
  document.getElementById('announcementDetail').classList.remove('muted');
  document.getElementById('announcementDetail').textContent = `Announcement ${a.id}
Title: ${a.title}
Audience: ${a.audience}
Priority: ${a.priority}
Status: ${a.status}
Pinned: ${a.pinned ? 'Yes' : 'No'}
Created: ${a.createdAt}
Published: ${a.publishedAt || 'Not published'}
Delivery: ${a.delivery || 'Pending'}

Message:
${a.message}`;
}


function renderAnalytics(range = '7d') {
  const data = analyticsData[range];
  if (!data) return;

  document.getElementById('coinIssued').textContent = data.coinFlow.issued;
  document.getElementById('coinCirculating').textContent = data.coinFlow.circulating;
  document.getElementById('coinDormant').textContent = data.coinFlow.dormant;
  document.getElementById('growthUsers').textContent = data.growth.users;
  document.getElementById('growthActive').textContent = data.growth.active;
  document.getElementById('growthRetention').textContent = `${data.growth.retention}%`;
  document.getElementById('completionRate').textContent = `${data.completionRate}%`;

  const coinChart = document.getElementById('coinChart');
  coinChart.innerHTML = '';
  data.coinTrend.forEach(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'bar-row';
    row.innerHTML = `<span>${label}</span><div class="bar" style="width:${value}%"></div><strong>${value}</strong>`;
    coinChart.appendChild(row);
  });

  document.getElementById('analyticsInsight').classList.remove('muted');
  document.getElementById('analyticsInsight').textContent = `${range} Insight:
${data.insight}`;
}

function getPendingCount() { return state.users.filter((u) => u.audit === 'pending').length + state.services.filter((s) => s.status === 'pending').length; }
function updatePendingCount() {
  document.getElementById('pendingCount').textContent = getPendingCount();
  renderDashboardTodos();
}

function approveUser(id) {
  state.users = state.users.map((u) => (u.id === id ? { ...u, audit: 'approved' } : u));
  renderUsers(); updatePendingCount(); renderDashboard();
}
function rejectUser(id) {
  state.users = state.users.map((u) => (u.id === id ? { ...u, audit: 'rejected', status: 'frozen' } : u));
  renderUsers(); updatePendingCount(); renderDashboard();
}
function toggleFreeze(id) {
  state.users = state.users.map((u) => (u.id === id ? { ...u, status: u.status === 'frozen' ? 'normal' : 'frozen' } : u));
  renderUsers();
}
function resetPassword(id) { alert(`Temporary password for user #${id}: ${Math.random().toString(36).slice(-8)}`); }
function viewUser(id) {
  const user = state.users.find((u) => u.id === id);
  if (!user) return;
  document.getElementById('userDetail').classList.remove('muted');
  document.getElementById('userDetail').textContent = `User #${user.id} (${user.nickname})\nPhone: ${user.phone}\nStatus: ${user.status} / ${user.audit}\nCurrent Balance: ${user.coins} coins\nTotal Earned: ${user.earned}\nTotal Spent: ${user.spent}\n\nRecent Transactions:\n- Income +2.0 (Order #302)\n- Expense -1.5 (Order #301)\n\nRecent Services:\n- Elderly Grocery Help\n- Math Tutoring\n\nRatings:\n- Provider rating: 4.8\n- Receiver rating: 4.9`;
}
function passService(id) {
  state.services = state.services.map((s) => (s.id === id ? { ...s, status: 'approved' } : s));
  state.serviceLogs.unshift(`[${new Date().toLocaleTimeString()}] Service #${id} approved.`);
  renderServices(document.querySelector('.service-filter.active').dataset.serviceFilter); updatePendingCount(); renderDashboard();
}
function rejectService(id) {
  const reason = prompt('Enter reject reason:');
  if (!reason) return;
  state.services = state.services.map((s) => (s.id === id ? { ...s, status: 'rejected', reason } : s));
  state.serviceLogs.unshift(`[${new Date().toLocaleTimeString()}] Service #${id} rejected. Reason: ${reason}`);
  renderServices(document.querySelector('.service-filter.active').dataset.serviceFilter); updatePendingCount(); renderDashboard();
}
function viewService(id) {
  const service = state.services.find((s) => s.id === id);
  if (!service) return;
  document.getElementById('serviceDetail').classList.remove('muted');
  document.getElementById('serviceDetail').textContent = `Service #${service.id}\nTitle: ${service.title}\nCategory: ${service.category}\nType: ${service.type}\nPrice: ${service.price} coins/hr\nStatus: ${service.status}\nCreated At: ${service.createdAt}\n\nDescription:\n${service.content}\n\nPublisher:\n- Name: ${service.publisher}\n- Verified: Yes\n- Recent completion rate: 94%\n\nMedia & Evidence:\n- Uploaded images: ${service.images}\n- Content safety check: Passed\n\nAudit History:\n- Initial submit: ${service.createdAt}\n- Last review note: ${service.reason || 'N/A'}`;
}
function viewOrder(id) {
  const order = state.orders.find((o) => o.id === id);
  if (!order) return;
  document.getElementById('orderDetail').classList.remove('muted');
  document.getElementById('orderDetail').textContent = `Order #${order.id}
Service: ${order.service}
Provider: ${order.provider}
Receiver: ${order.receiver}
Status: ${order.status}
Hours: ${order.hours}
Coins: ${order.coins}

Chat Summary:
- Receiver requested reschedule twice
- Provider confirmed completion photo uploaded

Evidence:
- Completion photo: uploaded
- In-app chat transcript: available

Recommended Actions:
- Keep active if both parties agree
- Force cancel with proper refund scheme if violation confirmed`;
  document.getElementById('cancelOrderId').value = order.id;
}
function quickCancel(id) {
  const scheme = prompt('Refund scheme: full_receiver / partial_settlement');
  if (!scheme) return;
  const note = prompt('Admin note for this intervention:') || 'Quick intervention';
  forceCancel(id, scheme, note);
}
function forceCancel(id, scheme, note) {
  state.logs.unshift(`[${new Date().toLocaleTimeString()}] Order #${id} force-canceled | scheme: ${scheme} | note: ${note}`);
  state.orders = state.orders.map((o) => (o.id === id ? { ...o, status: 'cancelled' } : o));
  renderOrders(document.querySelector('.order-filter.active').dataset.orderFilter);
}
function viewDispute(id) {
  const dispute = state.disputes.find((d) => d.id === id);
  if (!dispute) return;
  document.getElementById('disputeDetail').classList.remove('muted');
  document.getElementById('disputeDetail').textContent = `Dispute ${dispute.id}
Order: #${dispute.orderId}
Status: ${dispute.status}
Claimant: ${dispute.claimant}
Respondent: ${dispute.respondent}

Claim:
${dispute.claim}

Chat Summary:
${dispute.chatSummary}

Evidence Package:
- ${dispute.evidence}
- Completion photo: available
- Chat export: available

Current Result:
${dispute.result || 'Pending arbitration'}`;
  document.getElementById('arbitrationDisputeId').value = dispute.id;
}
function quickArbitrate(id) {
  const decision = prompt('Decision: full_refund_receiver / partial_settlement / no_change');
  if (!decision) return;
  const note = prompt('Arbitration note:') || 'Quick arbitration';
  arbitrate(id, decision, note);
}
function arbitrate(id, decision, note) {
  state.logs.unshift(`[${new Date().toLocaleTimeString()}] Dispute ${id} resolved. Decision: ${decision}. Note: ${note}`);
  state.disputeLogs.unshift(`[${new Date().toLocaleTimeString()}] ${id} -> ${decision} (${note})`);
  state.disputes = state.disputes.map((d) => (d.id === id ? { ...d, status: 'resolved', result: decision } : d));
  renderDisputes(document.querySelector('.dispute-filter.active').dataset.disputeFilter);
}

Object.assign(window, { approveUser, rejectUser, toggleFreeze, resetPassword, viewUser, viewService, viewOrder, viewDispute, viewAnnouncement, publishDraft, deleteDraft, togglePin, unpublishNotice, quickCancel, quickArbitrate, passService, rejectService, forceCancel, arbitrate });
init();
