const CATEGORIES = [
  ['total_gl', '総合GLポイント'],
  ['total_ratio', '総合体重比'],
  ['bench_gl', 'ベンチプレスGLポイント'],
  ['bench_ratio', 'ベンチプレス体重比'],
  ['squat_ratio', 'スクワット体重比'],
  ['deadlift_ratio', 'デッドリフト体重比'],
];

const STATUS = {
  prep: '準備中',
  live: '開催中',
  done: '終了',
};

const GENERIC_ERROR = 'この順位ページは表示できません。';

let pollTimer = null;
let currentStatus = null;

function tokenFromHash() {
  return decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
}

function config() {
  return window.LIFT_LEAGUE_RANK || {};
}

async function loadBoard() {
  const token = tokenFromHash();
  const errorEl = document.getElementById('error');
  const boardEl = document.getElementById('board');
  if (!token) {
    showError();
    return;
  }
  const { supabaseUrl, anonKey } = config();
  if (!supabaseUrl || !anonKey) {
    showError();
    return;
  }
  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/rpc/big3_public_meet_board`, {
      method: 'POST',
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_token: token }),
      referrerPolicy: 'no-referrer',
    });
    if (!res.ok) {
      showError();
      return;
    }
    const data = await res.json();
    if (!data || !data.meet_name) {
      showError();
      return;
    }
    errorEl.classList.add('hidden');
    renderBoard(data);
  } catch (_) {
    showError();
  }
}

function showError() {
  currentStatus = null;
  stopPolling();
  document.getElementById('meet-name').textContent = 'BIG3記録会 順位';
  document.getElementById('meet-meta').textContent = '';
  document.getElementById('status-line').textContent = '';
  document.getElementById('board').innerHTML = '';
  const errorEl = document.getElementById('error');
  errorEl.textContent = GENERIC_ERROR;
  errorEl.classList.remove('hidden');
}

function renderBoard(data) {
  currentStatus = data.status;
  document.getElementById('meet-name').textContent = data.meet_name;
  document.getElementById('meet-meta').textContent = data.event_date || '';
  document.getElementById('status-line').textContent =
    STATUS[data.status] || data.status || '';
  const boardEl = document.getElementById('board');
  boardEl.innerHTML = '';
  for (const sex of ['male', 'female']) {
    const groups = data.rankings?.[sex] || {};
    const hasRows = CATEGORIES.some(([key]) => (groups[key] || []).length);
    if (!hasRows) continue;
    const sexTitle = document.createElement('h2');
    sexTitle.textContent = sex === 'male' ? '男性' : '女性';
    boardEl.appendChild(sexTitle);
    for (const [key, label] of CATEGORIES) {
      const rows = groups[key] || [];
      if (!rows.length) continue;
      const title = document.createElement('h3');
      title.textContent = label;
      boardEl.appendChild(title);
      for (const row of rows) {
        boardEl.appendChild(renderRow(row, key));
      }
    }
  }
  syncPolling();
}

function renderRow(row, category) {
  const wrap = document.createElement('div');
  wrap.className = 'row';
  const rank = document.createElement('div');
  rank.textContent = String(row.rank);
  const main = document.createElement('div');
  const name = document.createElement('div');
  name.className = 'name';
  name.textContent = row.display_name || '';
  const sub = document.createElement('div');
  sub.className = 'sub';
  const lifts = [
    row.furigana,
    row.squat_kg != null ? `SQ ${row.squat_kg}` : null,
    row.bench_kg != null ? `BP ${row.bench_kg}` : null,
    row.deadlift_kg != null ? `DL ${row.deadlift_kg}` : null,
    row.total_kg != null ? `合計 ${row.total_kg}` : null,
    row.body_weight_kg != null ? `体重 ${row.body_weight_kg} kg` : null,
  ].filter(Boolean);
  sub.textContent = lifts.join(' · ');
  main.appendChild(name);
  main.appendChild(sub);
  if (row.champion) {
    const champ = document.createElement('div');
    champ.className = 'champ';
    champ.textContent = '王者';
    main.appendChild(champ);
  }
  const value = document.createElement('div');
  const shown = row[category];
  value.textContent = shown == null ? '' : Number(shown).toFixed(3);
  wrap.appendChild(rank);
  wrap.appendChild(main);
  wrap.appendChild(value);
  return wrap;
}

function stopPolling() {
  if (pollTimer != null) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
}

function syncPolling() {
  stopPolling();
  if (document.hidden) return;
  if (currentStatus !== 'live') return;
  pollTimer = setInterval(loadBoard, 20000);
}

document.getElementById('refresh-btn').addEventListener('click', loadBoard);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopPolling();
  } else {
    loadBoard();
  }
});
window.addEventListener('hashchange', loadBoard);
loadBoard();
