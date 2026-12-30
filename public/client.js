const socket = io();

// 穩定的玩家識別碼（重新整理網頁可重連回同一個座位）
let playerId = localStorage.getItem('weizhuo_player_id');
if (!playerId) {
  playerId = `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  localStorage.setItem('weizhuo_player_id', playerId);
}

let state = null;
let viewingFloor = 'ground';
let lastShownCardUid = null;
let initializedCardUid = false;
let mapPanX = 0;
let mapPanY = 0;
let mapZoom = 1;
let mapInitializedCenter = false;
let lastShownHauntUid = null;
let initializedHauntUid = false;

const $ = (id) => document.getElementById(id);

const FLOOR_NAMES = {
  upper: '二樓',
  ground: '一樓',
  basement: '地下室'
};

const CARD_TYPE_LABELS = {
  event: '事件卡',
  item: '道具卡',
  omen: '預兆卡'
};

function showView(viewId) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  $(viewId).classList.add('active');
}

function getMe() {
  if (!state) return null;
  return state.players.find((p) => p.playerId === playerId) || null;
}

function getCharStats(ch, variant = 'A') {
  if (ch && ch.variants) {
    const v = ch.variants[variant] || ch.variants.A;
    return v ? v.stats : null;
  }
  return ch ? ch.stats : null;
}

function summarizeVariantStats(ch, variant) {
  const s = getCharStats(ch, variant);
  if (!s) return '';
  return `速 ${s.speed.track[s.speed.start]}｜力 ${s.might.track[s.might.start]}｜理 ${s.sanity.track[s.sanity.start]}｜知 ${s.knowledge.track[s.knowledge.start]}`;
}

function getChar(charId) {
  if (!state || !state.meta) return null;
  return state.meta.characters.find((c) => c.id === charId) || null;
}

function renderDoorBars(doors) {
  if (!doors) return '';
  return ['N', 'E', 'S', 'W']
    .filter((d) => doors[d])
    .map((d) => `<span class="door-bar ${d.toLowerCase()}" aria-hidden="true"></span>`)
    .join('');
}

function getDoorClasses(doors) {
  if (!doors) return '';
  return ['N', 'E', 'S', 'W'].map((d) => (doors[d] ? `door-${d}` : `wall-${d}`)).join(' ');
}


const audio = window.WeizhuoAudio;
function syncMuteButtons() {
  const label = audio && audio.muted ? '🔇 靜音中' : '🔊 音效開';
  ['btn-mute-lobby', 'btn-mute-game'].forEach((id) => {
    const el = $(id);
    if (el) el.textContent = label;
  });
}
document.addEventListener('pointerdown', () => audio && audio.unlock(), { once: true });
['btn-mute-lobby', 'btn-mute-game'].forEach((id) => {
  const el = $(id);
  if (el) el.addEventListener('click', () => { if (audio) audio.toggleMute(); syncMuteButtons(); });
});
syncMuteButtons();

if ($('btn-add-bot')) {
  $('btn-add-bot').addEventListener('click', () => {
    audio && audio.playClick();
    socket.emit('lobby:addBot', {}, (res) => { if (res && !res.ok) alert(res.error); });
  });
}
if ($('btn-remove-bot')) {
  $('btn-remove-bot').addEventListener('click', () => {
    audio && audio.playClick();
    socket.emit('lobby:removeBot');
  });
}

// 1. 首頁事件
const savedName = localStorage.getItem('weizhuo_player_name');
if (savedName) $('input-name').value = savedName;

$('btn-create').addEventListener('click', () => {
  const name = $('input-name').value.trim() || '房主';
  localStorage.setItem('weizhuo_player_name', name);
  $('entry-error').textContent = '';
  socket.emit('room:create', { playerId, name }, (res) => {
    if (!res || !res.ok) {
      $('entry-error').textContent = (res && res.error) || '建立失敗，請再試一次。';
    } else {
      localStorage.setItem('weizhuo_last_room', res.code);
    }
  });
});

$('btn-join').addEventListener('click', () => {
  const name = $('input-name').value.trim() || '旅人';
  const code = $('input-code').value.trim().toUpperCase();
  if (!code) {
    $('entry-error').textContent = '請輸入 5 碼房號。';
    return;
  }
  localStorage.setItem('weizhuo_player_name', name);
  $('entry-error').textContent = '';
  socket.emit('room:join', { code, playerId, name }, (res) => {
    if (!res || !res.ok) {
      $('entry-error').textContent = (res && res.error) || '加入失敗。';
    } else {
      localStorage.setItem('weizhuo_last_room', res.code);
    }
  });
});

$('btn-copy-code').addEventListener('click', () => {
  if (!state) return;
  navigator.clipboard?.writeText(state.code).then(() => {
    $('btn-copy-code').textContent = '已複製';
    setTimeout(() => ($('btn-copy-code').textContent = '複製'), 1200);
  });
});

$('btn-start').addEventListener('click', () => {
  socket.emit('game:start', {}, (res) => {
    if (res && !res.ok) alert(res.error);
  });
});

$('btn-reset-lobby').addEventListener('click', () => {
  if (confirm('確定要結束目前這局，回到選角大廳嗎？')) {
    socket.emit('game:resetToLobby');
  }
});

// 2. 樓層切換
document.querySelectorAll('.floor-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    viewingFloor = btn.dataset.floor;
    renderFloorTabs();
    renderMap();
    renderCurrentRoom();
  });
});

function renderFloorTabs() {
  document.querySelectorAll('.floor-tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.floor === viewingFloor);
  });
}

function applyMapTransform() {
  const canvas = $('map-canvas');
  if (canvas) {
    canvas.style.transform = `translate(${mapPanX}px, ${mapPanY}px) scale(${mapZoom})`;
  }
  const zl = $('map-zoom-label');
  if (zl) zl.textContent = `${Math.round(mapZoom * 100)}%`;
}

function centerMapOnCoord(x, y) {
  const vp = $('map-viewport');
  const grid = $('map-grid');
  if (!vp || !grid) return;
  const col = x + 3; // 0..6
  const row = y + 3; // 0..6
  const cellW = 148 + 8;
  const cellH = 136 + 8;
  const targetX = col * cellW + cellW / 2;
  const targetY = row * cellH + cellH / 2;
  mapPanX = Math.round(vp.clientWidth / 2 - targetX * mapZoom);
  mapPanY = Math.round(vp.clientHeight / 2 - targetY * mapZoom);
  applyMapTransform();
}

function centerMapOnMe() {
  const me = getMe();
  if (!me) return;
  if (viewingFloor !== me.floor) {
    viewingFloor = me.floor;
    renderFloorTabs();
    renderMap();
  }
  centerMapOnCoord(me.x, me.y);
}

// 拖拉與按鈕平移/縮放地圖
(function initMapControls() {
  const vp = $('map-viewport');
  if (!vp) return;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let origPanX = 0;
  let origPanY = 0;

  vp.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origPanX = mapPanX;
    origPanY = mapPanY;
    vp.classList.add('dragging');
    vp.setPointerCapture(e.pointerId);
  });
  vp.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    mapPanX = origPanX + (e.clientX - startX);
    mapPanY = origPanY + (e.clientY - startY);
    applyMapTransform();
  });
  const endDrag = () => {
    dragging = false;
    vp.classList.remove('dragging');
  };
  vp.addEventListener('pointerup', endDrag);
  vp.addEventListener('pointercancel', endDrag);

  vp.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    mapZoom = Math.max(0.55, Math.min(1.6, +(mapZoom + delta).toFixed(2)));
    applyMapTransform();
  }, { passive: false });

  const step = 160;
  if ($('btn-pan-left')) $('btn-pan-left').addEventListener('click', () => { mapPanX += step; applyMapTransform(); });
  if ($('btn-pan-right')) $('btn-pan-right').addEventListener('click', () => { mapPanX -= step; applyMapTransform(); });
  if ($('btn-pan-up')) $('btn-pan-up').addEventListener('click', () => { mapPanY += step; applyMapTransform(); });
  if ($('btn-pan-down')) $('btn-pan-down').addEventListener('click', () => { mapPanY -= step; applyMapTransform(); });
  if ($('btn-center-me')) $('btn-center-me').addEventListener('click', centerMapOnMe);
  if ($('btn-zoom-in')) $('btn-zoom-in').addEventListener('click', () => { mapZoom = Math.min(1.6, +(mapZoom + 0.15).toFixed(2)); applyMapTransform(); });
  if ($('btn-zoom-out')) $('btn-zoom-out').addEventListener('click', () => { mapZoom = Math.max(0.55, +(mapZoom - 0.15).toFixed(2)); applyMapTransform(); });
})();

// 3. 移動與換樓層
function showMoveMsg(msg) {
  const el = $('move-msg');
  if (!el) return;
  el.textContent = msg || '';
  if (msg) {
    setTimeout(() => {
      if (el.textContent === msg) el.textContent = '';
    }, 2800);
  }
}

$('btn-roll-move').addEventListener('click', () => {
  audio && audio.playDice();
  socket.emit('game:rollMove', {}, (res) => {
    if (res && !res.ok) showMoveMsg(res.error);
  });
});

document.querySelectorAll('[data-move]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const [dx, dy] = btn.dataset.move.split(',').map(Number);
    socket.emit('game:move', { dx, dy }, (res) => {
      if (res && !res.ok) showMoveMsg(res.error);
    });
  });
});

$('btn-end-turn').addEventListener('click', () => {
  socket.emit('game:endTurn', {}, (res) => {
    if (res && !res.ok) showMoveMsg(res.error || '目前不是你的回合！');
  });
});

// 4. 旋轉與確認放置新房間
$('btn-rotate-tile').addEventListener('click', () => {
  $('pt-error').textContent = '';
  audio && audio.playRotate();
  socket.emit('game:rotatePendingTile', {}, (res) => {
    if (res && !res.ok) $('pt-error').textContent = res.error || '';
  });
});

$('btn-confirm-tile').addEventListener('click', () => {
  $('pt-error').textContent = '';
  audio && audio.playDoorOpen();
  socket.emit('game:confirmPendingTile', {}, (res) => {
    if (res && !res.ok) $('pt-error').textContent = res.error || '';
  });
});

// 5. 卡片詳情視窗（自動抽卡或點擊物品欄開啟）
function openCardModal(card, ownerLabel = '') {
  if (!card) return;
  const badge = $('cd-type-badge');
  const typeClass = ['event', 'item', 'omen'].includes(card.type) ? card.type : 'item';
  badge.className = `type-pill ${typeClass}`;
  badge.textContent = card.typeName || CARD_TYPE_LABELS[card.type] || '卡片';

  $('cd-icon').textContent = card.icon || '🃏';
  $('cd-name').textContent = card.name || '未命名卡片';
  $('cd-owner').textContent = ownerLabel || (card.playerName ? `獲得者：${card.playerName}` : '');
  $('cd-text').textContent = card.text || '';
  $('cd-effect').textContent = card.effect ? `效果：${card.effect}` : '';
  const rollBox = $('cd-roll');
  if (rollBox) {
    if (card.rollResult) {
      const rr = card.rollResult;
      rollBox.className = `cd-roll ${rr.passed ? 'pass' : 'fail'}`;
      rollBox.innerHTML = `🎲 <strong>自動${rr.statLabel}檢定（需 ≥ ${rr.target}）</strong><br/>擲出 ${rr.count} 顆：[${rr.results.join(', ')}] ＝ <strong>${rr.total} 點</strong> → ${rr.passed ? '✅ 成功' : '❌ 失敗'}<br/><span>${rr.message}</span>`;
      rollBox.classList.remove('hidden');
    } else {
      rollBox.classList.add('hidden');
    }
  }
  const autoBox = $('cd-auto');
  if (autoBox) {
    if (Array.isArray(card.appliedEffects) && card.appliedEffects.length > 0) {
      autoBox.textContent = `⚡ 系統已自動套用：${card.appliedEffects.join('、')}`;
      autoBox.classList.remove('hidden');
    } else {
      autoBox.classList.add('hidden');
    }
  }
  $('card-detail-modal').classList.remove('hidden');
}

function closeCardModal() {
  $('card-detail-modal').classList.add('hidden');
}

$('btn-close-card').addEventListener('click', closeCardModal);
$('btn-card-ok').addEventListener('click', closeCardModal);
$('card-detail-modal').addEventListener('click', (e) => {
  if (e.target === $('card-detail-modal')) closeCardModal();
});

function openHauntTriggerModal(hs) {
  if (!hs) return;
  const badge = $('ht-mode-badge');
  badge.textContent = hs.coop ? '🤝 全店協力危機（無叛徒）' : '🚨 作祟爆發（叛徒對抗）';
  badge.className = hs.coop ? 'type-pill item' : 'type-pill omen';
  $('ht-title').textContent = hs.title || '作祟劇本';
  $('ht-source').innerHTML = `觸發來源：<strong>${hs.triggeredByRoomName || '未知房間'}</strong> × <strong>${hs.triggeredByOmenName || '預兆卡'}</strong><br/>觸發者：${hs.triggeredByPlayerName || '-'}`;
  $('ht-text').textContent = hs.triggerText || '';
  const me = getMe();
  const isMeTraitor = !hs.coop && me && hs.traitorPlayerId === me.playerId;
  const roleBox = $('ht-role');
  if (hs.coop) {
    roleBox.className = 'ht-role coop';
    roleBox.textContent = `🤝 本劇本沒有叛徒！請全員合作在 ${hs.roundLimit || 6} 輪內完成 ${hs.survivorGoal} 次協力檢定！`;
  } else if (isMeTraitor) {
    roleBox.className = 'ht-role traitor';
    roleBox.textContent = `🔪 你的身分是【叛徒】！快打開秘密手冊查看你的獲勝條件！`;
  } else {
    roleBox.className = 'ht-role survivor';
    roleBox.textContent = `🛡️ 你的身分是【生存者】！叛徒是「${hs.traitorPlayerName || '某位玩家'}」，快打開秘密手冊合作破解！`;
  }
  $('haunt-trigger-modal').classList.remove('hidden');
}

if ($('btn-close-ht')) $('btn-close-ht').addEventListener('click', () => $('haunt-trigger-modal').classList.add('hidden'));
if ($('btn-ht-manual')) $('btn-ht-manual').addEventListener('click', () => {
  $('haunt-trigger-modal').classList.add('hidden');
  switchSideTab('manual');
});
if ($('btn-ge-close')) $('btn-ge-close').addEventListener('click', () => $('game-end-modal').classList.add('hidden'));
if ($('btn-ge-lobby')) $('btn-ge-lobby').addEventListener('click', () => {
  $('game-end-modal').classList.add('hidden');
  socket.emit('game:resetToLobby');
});

// 6. 右側分頁切換
function switchSideTab(tabName) {
  document.querySelectorAll('.side-tab').forEach((t) => {
    t.classList.toggle('active', t.dataset.tab === tabName);
  });
  document.querySelectorAll('.side-content').forEach((c) => {
    c.classList.toggle('active', c.id === `tab-${tabName}`);
  });
}

document.querySelectorAll('.side-tab').forEach((tab) => {
  tab.addEventListener('click', () => switchSideTab(tab.dataset.tab));
});

$('btn-open-manual').addEventListener('click', () => switchSideTab('manual'));

// 7. 擲骰檢定與測試作祟
if ($('btn-roll')) {
  $('btn-roll').addEventListener('click', () => {
    const count = Number($('dice-count').value) || 3;
    const reason = $('dice-reason').value.trim() || '一般檢定';
    audio && audio.playDice();
    socket.emit('game:rollDice', { count, reason });
  });
}

$('btn-test-haunt').addEventListener('click', () => {
  const hauntId = $('test-haunt-select').value;
  socket.emit('game:triggerHauntTest', { hauntId });
  switchSideTab('manual');
});

// 8. 聊天
$('chat-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = $('chat-input').value.trim();
  if (!text) return;
  socket.emit('chat:send', { text });
  $('chat-input').value = '';
});

// 渲染大廳
function renderLobby() {
  showView('view-lobby');
  $('lobby-code').textContent = state.code;
  $('lobby-player-count').textContent = `${state.players.length}/6 人`;

  const me = getMe();
  const isHost = me && me.playerId === state.hostPlayerId;
  $('btn-start').disabled = !isHost;
  if ($('btn-add-bot')) $('btn-add-bot').disabled = !isHost || state.players.length >= 6;
  if ($('btn-remove-bot')) $('btn-remove-bot').disabled = !isHost || !state.players.some((p) => p.isBot);
  $('lobby-wait-msg').textContent = isHost ? '隨時可以開始（2～6 人或單人測試都行）' : '等待房主按下開始…';

  const charGrid = $('char-grid');
  charGrid.innerHTML = '';
  state.meta.characters.forEach((ch) => {
    const owner = state.players.find((p) => p.characterId === ch.id);
    const isMine = owner && owner.playerId === playerId;
    const isTakenByOther = owner && !isMine;
    const activeVariant = isMine ? (owner.variant || 'A') : (owner ? (owner.variant || 'A') : 'A');

    const card = document.createElement('div');
    card.className = `char-card ${isMine ? 'selected' : ''} ${isTakenByOther ? 'taken' : ''}`;
    card.innerHTML = `
      <div class="char-card-head">
        ${ch.image ? `<img class="char-portrait" src="${ch.image}" alt="${ch.name}" />` : `<div class="char-avatar">${ch.avatar}</div>`}
        <div>
          <div><strong>${ch.name}</strong></div>
          <div class="char-tag">${ch.roleTag}</div>
        </div>
      </div>
      <div class="variant-pills">
        <button class="btn btn-xs ${activeVariant === 'A' ? 'btn-primary' : 'btn-ghost'}" data-var="A" ${isTakenByOther ? 'disabled' : ''}>A 面</button>
        <button class="btn btn-xs ${activeVariant === 'B' ? 'btn-primary' : 'btn-ghost'}" data-var="B" ${isTakenByOther ? 'disabled' : ''}>B 面</button>
      </div>
      <div class="tiny" style="margin-top:6px;color:#f6c278">${summarizeVariantStats(ch, activeVariant)}</div>
      <div class="tiny muted" style="margin-top:3px">${ch.variants && ch.variants[activeVariant] ? ch.variants[activeVariant].note : ''}</div>
      ${owner ? `<div class="char-taken-by">選擇者：${owner.name}${isMine ? '（你）' : ''} · ${activeVariant} 面</div>` : ''}
    `;
    if (!isTakenByOther) {
      card.querySelectorAll('[data-var]').forEach((vb) => {
        vb.addEventListener('click', (e) => {
          e.stopPropagation();
          socket.emit('lobby:selectCharacter', { characterId: ch.id, variant: vb.dataset.var });
        });
      });
      card.addEventListener('click', () => {
        socket.emit('lobby:selectCharacter', { characterId: ch.id, variant: activeVariant });
      });
    }
    charGrid.appendChild(card);
  });

  const list = $('lobby-player-list');
  list.innerHTML = state.players
    .map((p) => {
      const ch = getChar(p.characterId);
      const badge = p.playerId === state.hostPlayerId ? '👑 ' : (p.isBot ? '🤖 ' : '');
      return `<div class="player-chip">${badge}${p.name} ${ch ? `· ${ch.avatar}` : '· 未選角'} ${p.connected ? '' : '(離線)'}</div>`;
    })
    .join('');
}

// 渲染地圖（含 4 面牆與門缺口視覺化）
function renderMap() {
  const grid = $('map-grid');
  grid.innerHTML = '';
  const me = getMe();
  const typeLabel = { event: '事件', item: '道具', omen: '預兆' };

  for (let y = -3; y <= 3; y++) {
    for (let x = -3; x <= 3; x++) {
      const tile = state.tiles.find((t) => t.floor === viewingFloor && t.x === x && t.y === y);
      const cell = document.createElement('div');
      const isMeHere = me && me.floor === viewingFloor && me.x === x && me.y === y;
      const isPendingHere = state.pendingTile && state.pendingTile.floor === viewingFloor && state.pendingTile.x === x && state.pendingTile.y === y;

      cell.className = `tile-cell ${tile ? 'revealed' : ''} ${tile && tile.image ? 'has-art' : ''} ${tile ? getDoorClasses(tile.doors) : ''} ${isMeHere ? 'is-me' : ''} ${isPendingHere ? 'is-pending' : ''}`;
      if (tile && tile.image) {
        cell.style.backgroundImage = `url('${tile.image}')`;
      }

      const playersHere = state.players.filter((p) => p.floor === viewingFloor && p.x === x && p.y === y);
      const npcsHere = state.npcs.filter((n) => n.floor === viewingFloor && n.x === x && n.y === y);

      const activeTurnId = state.turnOrder ? state.turnOrder[state.turnIndex] : null;
      const tokensHtml =
        playersHere
          .map((p) => {
            const ch = getChar(p.characterId);
            const isMeToken = me && p.playerId === me.playerId;
            const isTurnToken = activeTurnId === p.playerId;
            const isDead = p.alive === false;
            const shortName = p.name.length > 5 ? p.name.slice(0, 5) : p.name;
            const infBadge = (p.infectionStacks && p.infectionStacks > 0)
              ? `<span class="token-infection-badge" title="感染層數 ${p.infectionStacks}/4">🦠${p.infectionStacks}</span>`
              : '';
            const avatarEl = ch && ch.image
              ? `<img class="token-player-img ${p.isTraitor ? 'traitor' : ''} ${isMeToken ? 'is-me' : ''}" src="${ch.image}" alt="${p.name}" title="${p.name}${p.isTraitor ? '（叛徒）' : ''}" />`
              : `<span class="token-emoji">${ch ? ch.avatar : '🙂'}</span>`;
            return `<div class="token-wrap pawn-3d ${isMeToken ? 'is-me' : ''} ${p.isTraitor ? 'is-traitor' : ''} ${isTurnToken ? 'is-turn' : ''} ${isDead ? 'is-dead' : ''}" title="${p.name}${p.isTraitor ? '（叛徒）' : ''}">
              <div class="pawn-standee">${avatarEl}${infBadge}</div>
              <div class="pawn-base"></div>
              <span class="token-label">${isDead ? '💀 ' : ''}${shortName}</span>
            </div>`;
          })
          .join('') +
        npcsHere
          .map((n) => {
            const isTurnNpc = activeTurnId === n.instanceId;
            const el = n.image
              ? `<img class="token-npc-img" src="${n.image}" alt="${n.name}" title="NPC：${n.name}" />`
              : `<span class="token-npc" title="NPC：${n.name}">${n.avatar}</span>`;
            return `<div class="token-wrap pawn-3d npc ${isTurnNpc ? 'is-turn' : ''}">
              <div class="pawn-standee">${el}</div>
              <div class="pawn-base npc-base"></div>
              <span class="token-label">${n.name}</span>
            </div>`;
          })
          .join('');

      const objBadges = [];
      if (state.hauntSummary && (state.phase === 'haunt' || state.phase === 'ended')) {
        const hs = state.hauntSummary;
        const isMeTraitor = !hs.coop && me && hs.traitorPlayerId === me.playerId;
        const myTargets = isMeTraitor ? (hs.traitorTargets || []) : (hs.survivorTargets || []);
        myTargets.forEach((t) => {
          if (t.floor === viewingFloor && t.x === x && t.y === y) {
            objBadges.push(
              `<span class="tile-obj-badge ${t.done ? 'done' : (isMeTraitor ? 'traitor' : 'survivor')}" title="${t.label}">${t.done ? '✓' : (isMeTraitor ? '🔪 目標' : '🛡️ 目標')}</span>`
            );
          }
        });
      }

      if (tile) {
        cell.innerHTML = `
          ${renderDoorBars(tile.doors)}
          <div>
            <div class="tile-name">${tile.icon} ${tile.name}</div>
            <div class="tile-type">${tile.cardType ? `${typeLabel[tile.cardType]}${tile.triggered ? '✓' : '!'}` : tile.connectsTo ? '通道' : ''}</div>
            ${(tile.collapsed || tile.hasTentacle || tile.cursed || tile.lockedExit) ? `<div class="tile-hazard-row">
              ${tile.collapsed ? '<span class="hazard-badge collapse">💥崩塌</span>' : ''}
              ${tile.hasTentacle ? '<span class="hazard-badge tentacle">🐙觸手</span>' : ''}
              ${tile.cursed ? '<span class="hazard-badge curse">☠️毒霧</span>' : ''}
              ${tile.lockedExit ? '<span class="hazard-badge lock">🔒鎖門</span>' : ''}
            </div>` : ''}
            ${objBadges.length ? `<div class="tile-obj-row">${objBadges.join('')}</div>` : ''}
          </div>
          <div class="tile-tokens">${tokensHtml}</div>
        `;
      } else if (isPendingHere) {
        cell.innerHTML = `<div class="tiny" style="color:#f2ca74;text-align:center;font-weight:700">旋轉放置中…</div>`;
      } else {
        cell.innerHTML = `<div class="tiny muted" style="opacity:0.3">(${x},${y})</div><div class="tile-tokens">${tokensHtml}</div>`;
      }
      grid.appendChild(cell);
    }
  }

  if (me) {
    $('my-coord').textContent = `(${me.x},${me.y})`;
  }
}

// 渲染旋轉對接新房間視窗
function renderPendingTileModal() {
  const modal = $('pending-tile-modal');
  const pt = state.pendingTile;
  if (!pt) {
    modal.classList.add('hidden');
    return;
  }

  modal.classList.remove('hidden');
  const me = getMe();
  const canControl = me && (pt.playerId === me.playerId || me.playerId === state.hostPlayerId);
  const opener = state.players.find((p) => p.playerId === pt.playerId);

  $('pt-title').textContent = `發現新房間：${pt.icon} ${pt.name}`;
  const badge = $('pt-badge');
  if (pt.cardType && CARD_TYPE_LABELS[pt.cardType]) {
    badge.className = `type-pill ${pt.cardType}`;
    badge.textContent = CARD_TYPE_LABELS[pt.cardType];
  } else {
    badge.className = 'type-pill empty';
    badge.textContent = '空房間';
  }

  const imgEl = $('pt-img');
  if (pt.image) {
    imgEl.src = pt.image;
    imgEl.classList.remove('hidden');
  } else {
    imgEl.classList.add('hidden');
  }

  const doorBox = $('pt-door-box');
  doorBox.className = `pt-door-box ${getDoorClasses(pt.doors)} req-${pt.requiredDoor}`;
  doorBox.querySelectorAll('.door-bar').forEach((el) => el.remove());
  doorBox.insertAdjacentHTML('beforeend', renderDoorBars(pt.doors));
  $('pt-icon').textContent = pt.icon || '🚪';

  $('pt-desc').textContent = pt.description || '';

  const alignMsg = $('pt-align-msg');
  if (pt.canPlace) {
    alignMsg.style.color = '#7fe3a8';
    alignMsg.textContent = `✓ 已對接「${pt.requiredDoorLabel}」的門，可以放置！`;
  } else {
    alignMsg.style.color = '#ff9482';
    alignMsg.textContent = `✗ 需要有一道門朝向「${pt.requiredDoorLabel}」才能對接！`;
  }

  $('btn-rotate-tile').disabled = !canControl;
  $('btn-confirm-tile').disabled = !canControl || !pt.canPlace;

  const waitHint = $('pt-wait-hint');
  if (!canControl) {
    waitHint.classList.remove('hidden');
    waitHint.textContent = `等待「${opener ? opener.name : '目前玩家'}」旋轉並放置房間…`;
  } else {
    waitHint.classList.add('hidden');
  }
}

// 渲染我的角色資訊、能力值、物品欄與自動抽卡紀錄
function renderMyPanel() {
  const me = getMe();
  if (!me) return;
  const ch = getChar(me.characterId);
  const currentTurnPlayer = state.players.find((p) => p.playerId === state.currentTurnPlayerId);
  const isMyTurn = state.currentTurnPlayerId === playerId;

  $('my-char-card').innerHTML = `
    <div class="char-card-head" style="margin-bottom:4px">
      ${ch && ch.image ? `<img class="char-portrait-sm" src="${ch.image}" alt="${ch.name}" />` : `<div class="char-avatar">${ch ? ch.avatar : '🙂'}</div>`}
      <div>
        <div><strong>${me.name}</strong> · ${ch ? ch.name : ''}（${me.variant || 'A'} 面）</div>
        <div class="tiny ${isMyTurn ? '' : 'muted'}" style="${isMyTurn ? 'color:#e59a3a;font-weight:700' : ''}">
          ${isMyTurn ? '👉 現在輪到你行動！' : `目前輪到：${currentTurnPlayer ? currentTurnPlayer.name : '-'}`}
        </div>
        ${me.isHiddenFromOthers ? `<div class="hide-stats-pill">🕶️ 能力已對他人隱藏（${me.hideStatsLabel || '遮蔽中'}）</div>` : ''}
      </div>
    </div>
  `;

  $('my-stats').innerHTML = buildStatTrackListHtml(me, false);
  const curNpc = state.currentTurnNpcId ? (state.npcs || []).find((n) => n.instanceId === state.currentTurnNpcId) : null;
  const isMyNpcTurn = Boolean(curNpc && curNpc.owner === 'traitor' && state.hauntSummary && state.hauntSummary.traitorPlayerId === playerId);
  const endBtn = $('btn-end-turn');
  if (endBtn) {
    if (isMyNpcTurn) {
      endBtn.disabled = false;
      endBtn.textContent = `結束 ${curNpc.name} 的回合`;
    } else if (curNpc) {
      endBtn.disabled = true;
      endBtn.textContent = `等待 ${curNpc.avatar}${curNpc.name} 行動中`;
    } else {
      endBtn.disabled = !isMyTurn;
      endBtn.textContent = isMyTurn ? '結束我的回合' : `等待「${currentTurnPlayer ? currentTurnPlayer.name : '其他玩家'}」行動中`;
    }
  }
  if (typeof renderDicePromptModal === 'function') renderDicePromptModal(me);
  if (typeof renderCombatModal === 'function') renderCombatModal(me);
  if (typeof renderStatChoiceModal === 'function') renderStatChoiceModal(me);

  // 物品欄：可點擊檢視所有已拿到的道具 / 預兆 / 事件卡效果
  const invBox = $('my-items');
  if (!me.cards || me.cards.length === 0) {
    invBox.innerHTML = '<span class="muted tiny">目前空空如也</span>';
  } else {
    invBox.innerHTML = '';
    me.cards.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `inv-card-chip ${c.type || 'item'}`;
      const badgeText = c.typeName || CARD_TYPE_LABELS[c.type] || '卡片';
      btn.innerHTML = `
        <span class="inv-chip-type">${badgeText}</span>
        <span class="inv-chip-name">${c.icon} ${c.name}</span>
      `;
      btn.addEventListener('click', () => openCardModal(c, '我的物品欄（點擊關閉）'));
      invBox.appendChild(btn);
    });
  }

  if (state.lastCard) {
    const c = state.lastCard;
    $('last-card-box').innerHTML = `
      <div class="clickable-card-summary" id="btn-reopen-last-card">
        <div><strong>[${c.typeName}] ${c.icon} ${c.name}</strong>（${c.playerName}）</div>
        <div class="muted">${c.text}</div>
        <div style="margin-top:4px;color:#f6c278">${c.effect}</div>
      </div>
    `;
    const reopen = $('btn-reopen-last-card');
    if (reopen) reopen.addEventListener('click', () => openCardModal(c));
  } else {
    $('last-card-box').innerHTML = '<span class="muted">尚未觸發任何卡片</span>';
  }

  if (state.lastDice) {
    if (state.lastDice.time && state.lastDice.time !== lastAnimDiceTime) {
      if (lastAnimDiceTime !== 0) playDiceRollAnimation(state.lastDice);
      lastAnimDiceTime = state.lastDice.time;
    }
    const d = state.lastDice;
    $('last-dice-box').innerHTML = `
      <strong>${d.playerName}</strong> · ${d.reason}<br/>
      結果：[${d.results.join(', ')}] ＝ <strong>${d.total} 點</strong>
    `;
  }

  // 測試劇本下拉選單
  const sel = $('test-haunt-select');
  if (sel.options.length === 0 && state.meta.hauntOptions) {
    state.meta.hauntOptions.forEach((h) => {
      const opt = document.createElement('option');
      opt.value = h.id;
      opt.textContent = h.title;
      sel.appendChild(opt);
    });
  }
}

// 渲染全員即時能力面板
// v2.2 原版《山中小屋》分離式「刻度 × 數值」能力軌（所有玩家彼此可見）
function buildStatTrackListHtml(player, compact = false) {
  const statNames = { speed: '速度', might: '力量（體力）', sanity: '理智（精神）', knowledge: '知識' };
  const statShort = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const tracks = player && player.statTracks;
  return ['speed', 'might', 'sanity', 'knowledge'].map((k) => {
    const info = tracks && tracks[k];
    const idx = info ? info.current : (player.statsIndex ? player.statsIndex[k] : 3);
    const val = info ? (info.current === 0 ? '💀' : info.value) : (player.statValues ? player.statValues[k] : '-');
    const bonus = info ? (info.bonusDice || 0) : 0;
    const label = compact ? statShort[k] : statNames[k];
    let notchesHtml = '';
    if (info && Array.isArray(info.track)) {
      notchesHtml = `<div class="dial-track ${compact ? 'compact' : ''}">` + info.track.map((n, i) => {
        const isSkull = i === 0;
        const isStart = i === info.start;
        const isCur = i === info.current;
        const cls = ['dial-slot', isSkull ? 'skull' : '', isStart ? 'start' : '', isCur ? 'active' : ''].filter(Boolean).join(' ');
        return `<div class="${cls}" title="第 ${i} 格${isStart ? '（起始值）' : ''}${isSkull ? '（骷髏死亡）' : ''}">
          ${isCur ? '<span class="dial-clip">▼</span>' : '<span class="dial-clip-empty"></span>'}
          <span class="dial-num">${isSkull ? '💀' : n}</span>
          <span class="dial-idx">${i}</span>
        </div>`;
      }).join('') + `</div>`;
    }
    return `
      <div class="stat-track-row ${compact ? 'compact' : ''}">
        <div class="stat-track-head">
          <span class="stat-name">${label}${bonus !== 0 ? ` <em class="dice-bonus-pill">${bonus > 0 ? '+' : ''}${bonus}骰</em>` : ''}</span>
          <div class="stat-split-badges">
            <span class="badge-notch">刻度 <strong>${idx}/7</strong></span>
            <span class="badge-val ${val === '💀' ? 'dead' : ''}">數值 <strong>${val}</strong></span>
          </div>
        </div>
        ${notchesHtml}
      </div>
    `;
  }).join('');
}

function renderParty() {
  const list = $('party-list');
  if (!list) return;
  list.innerHTML = '';

  state.players.forEach((p) => {
    const ch = getChar(p.characterId);
    const isMe = p.playerId === playerId;
    const isTurn = p.playerId === state.currentTurnPlayerId;
    const floorLabel = FLOOR_NAMES[p.floor] || p.floor;

    const card = document.createElement('div');
    card.className = `party-card ${isMe ? 'is-me' : ''} ${isTurn ? 'is-turn' : ''}`;
    card.innerHTML = `
      <div class="party-head">
        ${ch && ch.image ? `<img class="char-portrait-sm" src="${ch.image}" alt="${p.name}" />` : `<div class="char-avatar">${ch ? ch.avatar : '🙂'}</div>`}
        <div class="party-meta">
          <div class="party-name-row">
            <strong>${p.name}${isMe ? '（你）' : ''}</strong>
            ${p.isBot ? '<span class="mini-badge turn">電腦</span>' : ''}
            ${p.isTraitor ? '<span class="mini-badge traitor">叛徒</span>' : ''}
            ${isTurn ? '<span class="mini-badge turn">行動中</span>' : ''}
            ${!p.connected ? '<span class="mini-badge offline">離線</span>' : ''}
          </div>
          <div class="tiny muted">${ch ? ch.name : '未選角'}（${p.variant || 'A'} 面） · ${floorLabel}(${p.x},${p.y}) · 持有 ${p.cardCount || 0} 張卡</div>
        </div>
      </div>
      ${
        p.statsHidden
          ? `<div class="party-stats-hidden">🔒 能力值已隱藏（受劇本或道具效果影響）</div>`
          : `<div class="party-tracks-wrap">${buildStatTrackListHtml(p, true)}</div>`
      }
    `;
    if (p.cards && p.cards.length > 0) {
      const cardListWrap = document.createElement('div');
      cardListWrap.className = 'party-cards-wrap';
      p.cards.forEach((c) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = `party-card-chip ${c.type || 'item'}`;
        chip.innerHTML = `<span>${c.icon || '🃏'} ${c.name}</span>`;
        chip.addEventListener('click', () => openCardModal(c, `持有者：${p.name}`));
        cardListWrap.appendChild(chip);
      });
      card.appendChild(cardListWrap);
    } else {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'tiny muted';
      emptyEl.style.marginTop = '6px';
      emptyEl.textContent = '尚未持有任何卡片';
      card.appendChild(emptyEl);
    }
    list.appendChild(card);
  });
}

// 渲染秘密手冊（只顯示自己陣營）
function renderManual() {
  const box = $('manual-content');
  if (!state.secretManual) {
    box.className = 'manual-box';
    box.innerHTML =
      '<p class="muted">目前尚未觸發作祟。<br />踏入預兆房自動抽卡並擲骰失敗後，伺服器會把「叛徒專屬」或「生存者專屬」的秘密手冊單獨傳到這裡。</p>';
    return;
  }

  const m = state.secretManual;
  const hs = state.hauntSummary;
  const cfg = hs && hs.objectiveConfig;
  const isEnded = state.phase === 'ended';
  const badgeText = m.coop
    ? '🤝 全店協力危機手冊（無叛徒）'
    : m.isTraitor
      ? '🔪 叛徒秘密手冊（僅你可見）'
      : '🛡️ 生存者秘密手冊';
  const roleCls = m.coop ? 'survivor' : (m.isTraitor ? 'traitor' : 'survivor');
  const myActionLabel = cfg
    ? (m.isTraitor ? cfg.traitorActionLabel : cfg.survivorActionLabel)
    : '執行劇本檢定';

  const survPct = hs ? Math.min(100, Math.round((hs.survivorProgress / Math.max(1, hs.survivorGoal)) * 100)) : 0;
  const traiPct = hs && !hs.coop ? Math.min(100, Math.round((hs.traitorProgress / Math.max(1, hs.traitorGoal)) * 100)) : 0;

  box.className = `manual-box ${roleCls}`;
  box.innerHTML = `
    <span class="manual-badge ${roleCls}">${badgeText}</span>${hs && hs.hauntFamilyLabel ? ` <span class="mini-badge turn" style="margin-left:4px">${hs.hauntFamilyLabel}</span>` : ''}
    <h3>${m.title}</h3>
    ${hs ? `<p class="tiny" style="color:#f2ca74;margin:4px 0">觸發來源：${hs.triggeredByRoomName || '-'} × ${hs.triggeredByOmenName || '-'}</p>` : ''}
    <p class="tiny muted" style="margin:6px 0">${m.triggerText}</p>
    ${hs ? `
      <div class="haunt-progress-box">
        <div class="hp-row">
          <span>🛡️ ${hs.coop ? '協力目標進度' : '生存者解除進度'}：<strong>${hs.survivorProgress} / ${hs.survivorGoal}</strong></span>
          <div class="hp-bar"><div class="hp-fill surv" style="width:${survPct}%"></div></div>
        </div>
        ${hs.coop
          ? `<div class="tiny" style="color:#ffd43b;margin-top:4px">⏱ 限時輪次：第 ${state.round} / ${hs.deadlineRound || '-'} 輪（成功需擲出 ≥ ${cfg ? cfg.survivorRollTarget : 4}）</div>`
          : `<div class="hp-row" style="margin-top:6px">
              <span>🔪 叛徒作祟進度：<strong>${hs.traitorProgress} / ${hs.traitorGoal}</strong>${cfg && cfg.traitorDiceBonus ? ` <em style="color:#ff9482">（強化 +${cfg.traitorDiceBonus} 骰）</em>` : ''}</span>
              <div class="hp-bar"><div class="hp-fill trai" style="width:${traiPct}%"></div></div>
            </div>
            ${hs.deadlineRound ? `<div class="tiny" style="color:#ffd43b;margin-top:4px">⏱ 對抗限時：第 ${state.round} / ${hs.deadlineRound} 輪（超時判叛徒勝）</div>` : ''}`
        }
        <div class="target-checklist" id="haunt-target-list"></div>
        ${isEnded
          ? `<div class="ht-role ${hs.winner === 'survivors' ? 'coop' : 'traitor'}" style="margin-top:8px">🏁 ${hs.winReason || '遊戲已結束'}</div>`
          : (getMe() && getMe().activeTargetLabel
              ? `<button id="btn-attempt-obj" class="btn btn-danger btn-sm btn-block" style="margin-top:8px">🎲 在此執行互動：${getMe().activeTargetLabel}</button>`
              : `<div class="tiny muted" style="margin-top:8px;text-align:center">🚶 請先移動到上方發光目標格，才能執行劇本互動</div>`)
        }
        <div id="obj-msg" class="tiny" style="color:#ff9482;margin-top:4px"></div>
      </div>
    ` : ''}
    <div class="manual-section"><strong>陣營定位：</strong>${m.guide.roleTitle}</div>
    <div class="manual-section"><strong>故事背景：</strong>${m.guide.story}</div>
    <div class="manual-section"><strong>明確勝利條件：</strong>${m.guide.winRule || m.guide.objective}</div>
    ${state.hauntSummary && state.hauntSummary.specialMechanicLabel ? `
      <div class="manual-section" style="border-left:3px solid #f2ca74;padding-left:8px;">
        <strong>專屬場地機制：</strong>${state.hauntSummary.specialMechanicLabel}
        <div class="tiny muted">${state.hauntSummary.specialMechanicDesc || ''}</div>
        ${(!state.hauntSummary.coop && (state.hauntSummary.ffa || (getMe() && state.hauntSummary.traitorPlayerId === getMe().playerId))) ? `
          <button type="button" class="btn small primary" id="btn-haunt-mechanic" onclick="window.triggerHauntMechanic()" ${state.hauntSummary.mechanicUsedThisRound ? 'disabled' : ''} style="margin-top:6px;">
            ${state.hauntSummary.mechanicUsedThisRound ? `冷卻中（剩餘 ${state.hauntSummary.mechanicCooldownLeft || 1} 回合）` : `施放 ${state.hauntSummary.specialMechanicLabel}`}
          </button>
        ` : `
          <button type="button" class="btn small secondary" id="btn-clear-hazard" onclick="window.clearCurrentHazard()" style="margin-top:6px;">
            ✨ 淨化毒霧 / 拆觸手 / 破鎖
          </button>
        `}
      </div>
    ` : ''}
    <div class="manual-section"><strong>特殊規則：</strong>${m.guide.specialRule}</div>
  `;

  const tList = $('haunt-target-list');
  if (tList && hs) {
    const statLabels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
    const myTargets = (!hs.coop && m.isTraitor) ? (hs.traitorTargets || []) : (hs.survivorTargets || []);
    tList.innerHTML = '';
    myTargets.forEach((t) => {
      const row = document.createElement('div');
      row.className = `target-item ${t.done ? 'done' : ''}`;
      row.innerHTML = `
        <div class="target-info">
          <strong>${t.done ? '✅' : '📍'} ${t.label}</strong>
          <span class="tiny muted">${FLOOR_NAMES[t.floor] || t.floor} (${t.x},${t.y}) · ${statLabels[t.stat] || t.stat} ${t.target}+${t.done ? `（${t.doneBy || '已完成'}）` : ''}</span>
        </div>
        <button type="button" class="btn btn-xs btn-ghost">定位</button>
      `;
      row.querySelector('button').addEventListener('click', () => {
        viewingFloor = t.floor;
        renderFloorTabs();
        renderMap();
        centerMapOnCoord(t.x, t.y);
      });
      tList.appendChild(row);
    });
  }

  const objBtn = $('btn-attempt-obj');
  if (objBtn) {
    objBtn.addEventListener('click', () => {
      audio && audio.playDice();
      socket.emit('haunt:attemptObjective', {}, (res) => {
        if (res && !res.ok && $('obj-msg')) {
          $('obj-msg').textContent = res.error || '';
        }
      });
    });
  }

  // v2.0 雙階段狀態與遠距攻擊面板
  if (hs && hs.phaseConfig && !isEnded) {
    const pc = hs.phaseConfig;
    const pBox = document.createElement('div');
    pBox.className = 'phase2-panel';
    const meNow = getMe();
    if (hs.ffa) {
      const aliveList = (state.players || []).filter((pl) => pl.alive !== false);
      const surviveLimit = Math.max(1, Math.ceil((state.players || []).length / 2));
      const others = aliveList.filter((pl) => pl.playerId !== (meNow && meNow.playerId));
      pBox.innerHTML = `
        <div class="tiny" style="color:#ffd43b"><strong>🔥 互相殘殺・半數存活：</strong>目前存活 <strong>${aliveList.length}</strong> 人（降至 <strong>${surviveLimit}</strong> 人以下即獲勝！）</div>
        <div class="ranged-target-list">${others.map((pl) => `<button type="button" class="btn btn-xs btn-danger ffa-target-btn" data-tid="${pl.playerId}">⚔️ 攻擊 ${pl.name}（肉體-1）</button>`).join('')}</div>
      `;
    } else if (!m.isTraitor || hs.coop) {
      const sPhase = hs.survivorPhase || 1;
      const relic = pc.survivor.relicName;
      if (sPhase === 1) {
        const waitNext = hs.survivorHasRelic;
        pBox.innerHTML = `<div class="tiny" style="color:#ffd43b"><strong>階段① 整備進度：</strong>${hs.survivorPrepDone || 0} / ${pc.survivor.prepGoal} ${waitNext ? `（已取得「${relic}」，第 ${hs.survivorPhase2UnlockRound} 輪解鎖反擊！）` : ''}</div>`;
      } else {
        pBox.innerHTML = `
          <div class="tiny" style="color:#74c0fc"><strong>階段② 聖物啟用：</strong>「${relic}」（+${pc.survivor.phase2BonusDice} 骰）｜進度 <strong>${hs.survivorPhase2Hits || 0} / ${pc.survivor.phase2Goal}</strong></div>
          <button type="button" id="btn-phase2-strike" class="btn btn-primary btn-sm btn-block" style="margin-top:6px">⚔️ 使用「${relic}」檢定（本輪 ${hs.sHitsThisRound || 0}/${pc.survivor.phase2PerRoundCap}）</button>
        `;
      }
    } else if (pc.traitor) {
      const tPhase = hs.traitorPhase || 1;
      if (tPhase === 1) {
        const waitNext = Boolean(hs.traitorPhase2UnlockRound);
        pBox.innerHTML = `<div class="tiny" style="color:#ff9482"><strong>叛徒階段① 儀式進度：</strong>${hs.traitorPrepDone || 0} / ${pc.traitor.prepGoal} ${waitNext ? `（儀式完成！第 ${hs.traitorPhase2UnlockRound} 輪解鎖遠距攻擊！）` : ''}</div>`;
      } else {
        const poolName = pc.traitor.attackPool === 'mental' ? '精神' : '肉體';
        const targets = (state.players || []).filter((pl) => pl.playerId !== hs.traitorPlayerId && pl.alive !== false);
        pBox.innerHTML = `
          <div class="tiny" style="color:#ff9482"><strong>叛徒階段② 遠距詛咒：</strong>命中 ${hs.traitorRangedHits || 0}/${pc.traitor.curseGoal}｜擊殺 ${hs.traitorKills || 0}/${pc.traitor.killGoal}（本輪 ${hs.tHitsThisRound || 0}/${pc.traitor.attackPerRoundCap}）</div>
          <div class="ranged-target-list">${targets.map((pl) => `<button type="button" class="btn btn-xs btn-danger ranged-target-btn" data-tid="${pl.playerId}">🩸 攻擊 ${pl.name}（${poolName}-${pc.traitor.damagePerHit}）</button>`).join('')}</div>
        `;
      }
    }
    const targetMount = box.querySelector('.haunt-progress-box') || box;
    targetMount.appendChild(pBox);
    if (typeof renderSameTileCombatButtons === 'function') renderSameTileCombatButtons(targetMount, meNow);

    const strikeBtn = $('btn-phase2-strike');
    if (strikeBtn) {
      strikeBtn.addEventListener('click', () => {
        audio && audio.playDice();
        socket.emit('haunt:attemptObjective', {}, (res) => {
          if (res && !res.ok && $('obj-msg')) $('obj-msg').textContent = res.error || '';
        });
      });
    }
    pBox.querySelectorAll('.ffa-target-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio && audio.playDice();
        socket.emit('haunt:ffaAttack', { targetPlayerId: btn.dataset.tid }, (res) => {
          if (res && !res.ok && $('obj-msg')) $('obj-msg').textContent = res.error || '';
        });
      });
    });
    pBox.querySelectorAll('.ranged-target-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio && audio.playDice();
        socket.emit('haunt:rangedAttack', { targetPlayerId: btn.dataset.tid }, (res) => {
          if (res && !res.ok && $('obj-msg')) $('obj-msg').textContent = res.error || '';
        });
      });
    });
  }
}

// v2.0 肉體/精神能力分配選單
let scActiveId = null;
let scAlloc = {};
function renderStatChoiceModal(me) {
  const modal = $('stat-choice-modal');
  if (!modal) return;
  const sc = me && me.pendingStatChoice;
  if (!sc) {
    scActiveId = null;
    scAlloc = {};
    modal.classList.add('hidden');
    return;
  }
  if (scActiveId !== sc.id) {
    scActiveId = sc.id;
    scAlloc = {};
    sc.stats.forEach((s) => { scAlloc[s] = 0; });
  }
  const statLabels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const poolLabel = sc.pool === 'physical' ? '肉體（速度 / 力量）' : '精神（理智 / 知識）';
  const signLabel = sc.sign > 0 ? '增加' : '扣除';
  $('sc-title').textContent = `⚙️ ${sc.label || '能力刻度分配'}`;
  $('sc-desc').textContent = `請選擇如何將 ${poolLabel} ${signLabel} ${sc.remaining} 刻度：`;
  const used = sc.stats.reduce((sum, s) => sum + (scAlloc[s] || 0), 0);
  const left = sc.remaining - used;
  $('sc-remain').textContent = left > 0 ? `尚餘 ${left} 刻度待分配` : '✅ 分配完成，請點擊確認！';
  $('btn-sc-confirm').disabled = left !== 0;
  const box = $('sc-options');
  box.innerHTML = '';
  sc.stats.forEach((s) => {
    const info = me.statTracks && me.statTracks[s];
    const curVal = info ? (info.current === 0 ? '💀' : info.value) : '-';
    const row = document.createElement('div');
    row.className = 'sc-row';
    row.innerHTML = `
      <div><strong>${statLabels[s]}</strong> <span class="tiny muted">（目前：${curVal}｜刻度 ${info ? info.current : '-'}/7）</span></div>
      <div class="sc-ctrl">
        <button type="button" class="btn btn-xs btn-secondary" data-op="dec">－</button>
        <strong class="sc-num">${sc.sign > 0 ? '+' : '-'}${scAlloc[s] || 0}</strong>
        <button type="button" class="btn btn-xs btn-primary" data-op="inc">＋</button>
      </div>
    `;
    row.querySelector('[data-op="dec"]').addEventListener('click', () => {
      if ((scAlloc[s] || 0) > 0) {
        scAlloc[s] -= 1;
        renderStatChoiceModal(me);
      }
    });
    row.querySelector('[data-op="inc"]').addEventListener('click', () => {
      if (left > 0) {
        scAlloc[s] = (scAlloc[s] || 0) + 1;
        renderStatChoiceModal(me);
      }
    });
    box.appendChild(row);
  });
  $('btn-sc-confirm').onclick = () => {
    socket.emit('game:resolveStatChoice', { choiceId: sc.id, allocations: scAlloc }, (res) => {
      if (res && !res.ok) alert(res.error || '分配失敗');
    });
  };
  modal.classList.remove('hidden');
}

// 渲染次要人物 NPC
function renderNpcs() {
  const list = $('npc-list');
  if (!state.npcs || state.npcs.length === 0) {
    list.innerHTML = '<p class="muted">作祟開始後，該劇本專屬的次要人物（NPC）會自動出現在這裡與地圖上。</p>';
    return;
  }

  list.innerHTML = '';
  state.npcs.forEach((npc) => {
    const isNpcTurn = state.currentTurnNpcId === npc.instanceId;
    const el = document.createElement('div');
    el.className = `npc-card ${isNpcTurn ? 'is-turn' : ''}`;
    el.innerHTML = `
      ${npc.image ? `<img class="npc-portrait" src="${npc.image}" alt="${npc.name}" />` : ''}
      <div class="npc-body">
        <div class="npc-head">
          <strong>${npc.avatar} ${npc.name}</strong>
          <span class="tiny muted">${npc.owner === 'traitor' ? '叛徒操控' : '系統/中立'}</span>
        </div>
        <div class="tiny muted">位置：${FLOOR_NAMES[npc.floor] || npc.floor} (${npc.x},${npc.y}) ｜ HP：${npc.hp}/${npc.maxHp}</div>
        <div class="tiny" style="color:#f6c278;margin-top:2px">速度 ${npc.speed || 3} ｜ 力量 ${npc.might || npc.power || 3} ｜ 理智 ${npc.sanity || 3} ｜ 知識 ${npc.knowledge || 3}${npc.owner === 'traitor' ? ` ｜ 剩餘步數：<strong>${npc.movesLeft === null || npc.movesLeft === undefined ? '未擲骰' : npc.movesLeft}</strong>` : ''}</div>
        <div class="tiny" style="margin-top:4px">${npc.description}</div>
        ${npc.lastQuote ? `<div class="tiny" style="margin-top:4px;color:#f2ca74">💬 ${npc.lastQuote}</div>` : ''}
        <div class="npc-actions">
          ${npc.owner === 'traitor' ? `<button class="btn btn-xs btn-primary" data-roll-npc="1">🎲 擲移動骰</button><button class="btn btn-xs btn-danger" data-atk-npc="1">⚔️ 攻擊同格</button>` : ''}
          <button class="btn btn-xs" data-nm="0,-1">↑</button>
          <button class="btn btn-xs" data-nm="0,1">↓</button>
          <button class="btn btn-xs" data-nm="-1,0">←</button>
          <button class="btn btn-xs" data-nm="1,0">→</button>
          <button class="btn btn-xs" data-hp="-1">血量 -1</button>
          <button class="btn btn-xs" data-hp="1">血量 +1</button>
          <button class="btn btn-xs btn-secondary" data-say="1">講台詞</button>
          <button class="btn btn-xs btn-ghost" data-floor="upper">上二樓</button>
          <button class="btn btn-xs btn-ghost" data-floor="ground">回一樓</button>
          <button class="btn btn-xs btn-ghost" data-floor="basement">去地下室</button>
        </div>
      </div>
    `;
    const rollNpcBtn = el.querySelector('[data-roll-npc]');
    if (rollNpcBtn) {
      rollNpcBtn.addEventListener('click', () => {
        audio && audio.playDice();
        socket.emit('npc:rollMove', { instanceId: npc.instanceId }, (res) => {
          if (res && !res.ok) alert(res.error || '無法擲骰');
        });
      });
    }
    const atkNpcBtn = el.querySelector('[data-atk-npc]');
    if (atkNpcBtn) {
      atkNpcBtn.addEventListener('click', () => {
        audio && audio.playDice();
        socket.emit('npc:attack', { instanceId: npc.instanceId }, (res) => {
          if (res && !res.ok) alert(res.error || '無法攻擊');
        });
      });
    }
    el.querySelectorAll('[data-nm]').forEach((b) => {
      b.addEventListener('click', () => {
        const [dx, dy] = b.dataset.nm.split(',').map(Number);
        socket.emit('npc:move', { instanceId: npc.instanceId, dx, dy });
      });
    });
    el.querySelectorAll('[data-hp]').forEach((b) => {
      b.addEventListener('click', () => {
        socket.emit('npc:adjustHp', { instanceId: npc.instanceId, delta: Number(b.dataset.hp) });
      });
    });
    el.querySelector('[data-say]').addEventListener('click', () => {
      socket.emit('npc:say', { instanceId: npc.instanceId });
    });
    el.querySelectorAll('[data-floor]').forEach((b) => {
      b.addEventListener('click', () => {
        socket.emit('npc:move', { instanceId: npc.instanceId, floor: b.dataset.floor });
      });
    });
    list.appendChild(el);
  });
}

// 渲染紀錄與聊天
function renderLogs() {
  const feed = $('game-logs');
  const combined = [];
  state.logs.slice(0, 25).forEach((l) => combined.push({ html: `<span class="muted">[${l.time}]</span> ${l.text}`, cls: l.type }));
  if (state.chat && state.chat.length) {
    state.chat.slice(-15).forEach((c) => combined.push({ html: `<span style="color:#e59a3a">[聊天] ${c.sender}：</span>${c.text}`, cls: 'chat' }));
  }
  feed.innerHTML = combined.map((item) => `<div class="log-item ${item.cls}">${item.html}</div>`).join('');
}

function renderCurrentRoom() {
  const me = getMe();
  const box = $('current-room-card');
  if (!me || !box) return;
  const tile = state.tiles.find((t) => t.floor === me.floor && t.x === me.x && t.y === me.y);
  const badge = $('moves-left-badge');
  const rollBtn = $('btn-roll-move');
  const speedVal = me.statValues ? me.statValues.speed : 3;

  if (me.movesLeft === null || me.movesLeft === undefined) {
    rollBtn.disabled = false;
    rollBtn.textContent = `🎲 擲移動骰（速度 ${speedVal} 顆）`;
    badge.innerHTML = '本回合尚未擲移動骰';
  } else {
    rollBtn.disabled = true;
    rollBtn.textContent = '本回合已擲骰';
    badge.innerHTML = `剩餘步數：<strong style="color:#f2ca74">${me.movesLeft}</strong> 步`;
  }

  if (!tile) {
    box.innerHTML = '';
    return;
  }

  const typeLabel = { event: '事件房', item: '道具房', omen: '預兆房' };
  const sp = tile.special;
  const alreadyUsed = sp && sp.oncePerPlayer && (me.usedSpecials || []).includes(tile.id);
  const doorLabels = tile.doors
    ? ['N', 'E', 'S', 'W']
        .filter((d) => tile.doors[d])
        .map((d) => ({ N: '北', E: '東', S: '南', W: '西' }[d]))
        .join(' / ')
    : '四面';

  box.innerHTML = `
    ${tile.image ? `<img class="room-preview-img" src="${tile.image}" alt="${tile.name}" />` : ''}
    <div class="room-preview-body">
      <div class="room-preview-head">
        <strong>${tile.icon} ${tile.name}</strong>
        <span class="tiny muted">${tile.cardType ? `${typeLabel[tile.cardType]}（${tile.triggered ? '已觸發・可通行' : '未觸發・會停下'}）` : tile.connectsTo ? '樓層通道' : '空房間・可通行'}</span>
      </div>
      <div class="tiny" style="color:#f2ca74;margin-top:2px">🚪 門的方向：${doorLabels}</div>
      <div class="tiny muted" style="margin-top:3px;line-height:1.45">${tile.description || ''}</div>
      ${
        tile.connectsTo
          ? `
        <div class="room-special-row">
          <button id="btn-use-connector" class="btn btn-xs btn-primary">
            🚪 ${tile.connectsTo.label}（消耗 1 步）
          </button>
        </div>
      `
          : ''
      }
      ${
        me.activeTargetLabel
          ? `
        <div class="room-special-row">
          <button id="btn-room-haunt-obj" class="btn btn-xs btn-danger">
            🎲 在此執行劇本互動：${me.activeTargetLabel}
          </button>
        </div>
      `
          : ''
      }
      ${
        sp
          ? `
        <div class="room-special-row">
          <button id="btn-room-special" class="btn btn-xs btn-secondary" ${alreadyUsed ? 'disabled' : ''}>
            ✨ ${alreadyUsed ? '已使用過：' : ''}${sp.label}
          </button>
          <span class="tiny muted">${sp.description}</span>
        </div>
      `
          : ''
      }
    </div>
  `;

  const connBtn = $('btn-use-connector');
  if (connBtn) {
    connBtn.addEventListener('click', () => {
      socket.emit('game:move', { useConnector: true }, (res) => {
        if (res && !res.ok) {
          showMoveMsg(res.error);
        } else if (res && res.floor) {
          viewingFloor = res.floor;
          renderFloorTabs();
        }
      });
    });
  }

  const roomObjBtn = $('btn-room-haunt-obj');
  if (roomObjBtn) {
    roomObjBtn.addEventListener('click', () => {
      audio && audio.playDice();
      socket.emit('haunt:attemptObjective', {}, (res) => {
        if (res && !res.ok) showMoveMsg(res.error);
      });
    });
  }

  const spBtn = $('btn-room-special');
  if (spBtn && !alreadyUsed) {
    spBtn.addEventListener('click', () => {
      socket.emit('game:useRoomSpecial', {}, (res) => {
        if (res && !res.ok) showMoveMsg(res.error);
      });
    });
  }
}

function renderGame() {
  showView('view-game');
  $('game-room-code').textContent = state.code;
  $('game-round').textContent = state.round;
  $('game-omen').textContent = state.omenCount;

  const isHaunt = state.phase === 'haunt' || state.phase === 'ended';
  const badge = $('phase-badge');
  badge.textContent = state.phase === 'ended' ? '遊戲結束' : (state.phase === 'haunt' ? '作祟階段' : '探索階段');
  badge.classList.toggle('haunt', isHaunt);

  $('haunt-banner').classList.toggle('hidden', !isHaunt);
  if (isHaunt && state.hauntSummary) {
    $('haunt-banner-title').textContent = `🚨 ${state.hauntSummary.title}`;
  }

  const me = getMe();
  $('btn-reset-lobby').classList.toggle('hidden', !(me && me.playerId === state.hostPlayerId));

  renderFloorTabs();
  renderMap();
  renderCurrentRoom();
  renderPendingTileModal();
  if (typeof renderQuickActionBar === 'function') renderQuickActionBar();
  if (typeof renderHauntStepHud === "function") renderHauntStepHud();
  renderMyPanel();
  renderParty();
  renderManual();
  renderNpcs();
  renderLogs();
}

socket.on('room:state', (nextState) => {
  const firstEnterGame = state && state.phase === 'lobby' && nextState.phase === 'explore';
  const justTriggeredHaunt = state && state.phase === 'explore' && nextState.phase === 'haunt';
  if (justTriggeredHaunt && audio) audio.playHauntAlarm();
  state = nextState;

  if (firstEnterGame) {
    const me = getMe();
    if (me) viewingFloor = me.floor;
    lastShownCardUid = null;
    initializedCardUid = true;
    mapInitializedCenter = false;
  } else if (!initializedCardUid) {
    lastShownCardUid = state.lastCard ? state.lastCard.uid : null;
    initializedCardUid = true;
  }

  if (audio) {
    if (state.phase === 'lobby') audio.setBgmMode('lobby');
    else if (state.phase === 'haunt') audio.setBgmMode('haunt');
    else if (state.phase === 'ended') audio.setBgmMode('ended');
    else audio.setBgmMode('explore');
  }
  if (state.phase === 'lobby') {
    $('pending-tile-modal').classList.add('hidden');
    closeCardModal();
    if ($('haunt-trigger-modal')) $('haunt-trigger-modal').classList.add('hidden');
    if ($('game-end-modal')) $('game-end-modal').classList.add('hidden');
    lastShownHauntUid = null;
    initializedHauntUid = true;
    renderLobby();
  } else {
    renderGame();
    if (!mapInitializedCenter) {
      mapInitializedCenter = true;
      requestAnimationFrame(() => centerMapOnMe());
    }
    // 自動彈出剛觸發的新卡片效果
    if (state.lastCard && state.lastCard.uid && state.lastCard.uid !== lastShownCardUid) {
      lastShownCardUid = state.lastCard.uid;
      audio && audio.playCard(state.lastCard.type);
      openCardModal(state.lastCard, `自動觸發 · ${state.lastCard.playerName}`);
    }
    if (!initializedHauntUid) {
      lastShownHauntUid = state.hauntSummary ? state.hauntSummary.eventUid : null;
      initializedHauntUid = true;
    } else if (state.hauntSummary && state.hauntSummary.eventUid && state.hauntSummary.eventUid !== lastShownHauntUid) {
      lastShownHauntUid = state.hauntSummary.eventUid;
      audio && audio.playHauntAlarm();
      openHauntTriggerModal(state.hauntSummary);
    }
    if (state.phase === 'ended' && state.hauntSummary) {
      const hs = state.hauntSummary;
      $('ge-icon').textContent = hs.winner === 'survivors' ? '🏆' : '💀';
      $('ge-title').textContent = hs.winner === 'survivors' ? '生存者／全隊獲勝！' : (hs.winner === 'traitor' ? '叛徒獲勝！' : '全員合作失敗…');
      $('ge-reason').textContent = hs.winReason || '';
      const me = getMe();
      $('btn-ge-lobby').classList.toggle('hidden', !(me && me.playerId === state.hostPlayerId));
      $('game-end-modal').classList.remove('hidden');
    }
  }
});


// v2.3 檢定親手擲骰彈窗
let dpActiveId = null;
let dpShowingResult = false;
function renderDicePromptModal(me) {
  const modal = $('dice-prompt-modal');
  if (!modal) return;
  if (dpShowingResult) return;
  const dp = me && me.pendingDicePrompt;
  if (!dp) {
    dpActiveId = null;
    modal.classList.add('hidden');
    return;
  }
  if (dpActiveId === dp.id && !modal.classList.contains('hidden')) return;
  dpActiveId = dp.id;
  $('dp-title').textContent = `🎲 ${dp.cardIcon || '🃏'} ${dp.cardName}`;
  const bonusTxt = dp.cardBonus ? `（基礎 ${dp.baseDice}${dp.cardBonus > 0 ? `+${dp.cardBonus}` : dp.cardBonus}＝${dp.dieCount} 顆）` : `（${dp.dieCount} 顆）`;
  $('dp-desc').innerHTML = `請進行 <strong>${dp.statLabel}</strong> 檢定 ${bonusTxt}<br />目標：擲出 <strong>≥ ${dp.target}</strong> 點`;
  $('dp-result').classList.add('hidden');
  $('btn-dp-roll').classList.remove('hidden');
  $('btn-dp-roll').disabled = false;
  $('btn-dp-close').classList.add('hidden');
  $('btn-dp-roll').onclick = () => {
    $('btn-dp-roll').disabled = true;
    audio && audio.playDice();
    socket.emit('game:resolveDicePrompt', { promptId: dp.id }, (res) => {
      if (!res || !res.ok) {
        dpShowingResult = false;
        modal.classList.add('hidden');
        return;
      }
      const r = res.rollResult;
      dpShowingResult = true;
      $('dp-result').classList.remove('hidden');
      $('dp-result').innerHTML = `
        <div style="font-size:16px;font-weight:800;color:${r.passed ? '#69db7c' : '#ff8787'}">
          ${r.passed ? '✅ 檢定成功！' : '❌ 檢定失敗！'}
        </div>
        <div style="margin-top:4px">擲出：[${r.results.join(', ')}] ＝ <strong>${r.total}</strong> 點（需 ≥ ${r.target}）</div>
        <div class="tiny" style="margin-top:4px;color:#f6c278">${r.message || ''}</div>
      `;
      $('btn-dp-roll').classList.add('hidden');
      $('btn-dp-close').classList.remove('hidden');
      $('btn-dp-close').onclick = () => {
        dpShowingResult = false;
        dpActiveId = null;
        modal.classList.add('hidden');
        if (state) renderDicePromptModal(getMe());
      };
    });
  };
  modal.classList.remove('hidden');
}


// v2.4 蒸氣龐克擲骰子翻滾動畫
let lastAnimDiceTime = 0;
let diceAnimTimer = null;
function playDiceRollAnimation(diceObj) {
  const overlay = $('dice-anim-overlay');
  const tray = $('da-tray');
  const label = $('da-label');
  const totalEl = $('da-total');
  if (!overlay || !tray || !diceObj || !Array.isArray(diceObj.results)) return;
  if (diceAnimTimer) { clearInterval(diceAnimTimer); diceAnimTimer = null; }
  label.textContent = `🎲 ${diceObj.playerName || ''} · ${diceObj.reason || '擲骰'}`;
  totalEl.textContent = '翻滾中…';
  overlay.classList.remove('hidden');

  const count = diceObj.results.length;
  tray.innerHTML = diceObj.results.map(() => `<div class="die-cube rolling">?</div>`).join('');
  const cubes = Array.from(tray.querySelectorAll('.die-cube'));

  let ticks = 0;
  diceAnimTimer = setInterval(() => {
    ticks += 1;
    if (ticks < 8) {
      cubes.forEach((c) => { c.textContent = Math.floor(Math.random() * 3); });
    } else {
      clearInterval(diceAnimTimer);
      diceAnimTimer = null;
      cubes.forEach((c, idx) => {
        c.classList.remove('rolling');
        c.classList.add('settled');
        c.textContent = diceObj.results[idx];
      });
      totalEl.innerHTML = `總計 <strong>${diceObj.total}</strong> 點`;
      setTimeout(() => {
        overlay.classList.add('hidden');
      }, 950);
    }
  }, 65);
}


// v3.0 同格對抗戰鬥彈窗與按鈕
function renderCombatModal(me) {
  const modal = $('combat-modal');
  if (!modal) return;
  const c = state && state.pendingCombat;
  if (!c || c.phase !== 'awaiting_defender_roll') {
    modal.classList.add('hidden');
    return;
  }
  const isDefender = me && c.defender.kind === 'player' && c.defender.id === me.playerId;
  $('cb-title').textContent = `⚔️ ${c.typeLabel || '同格對抗'}`;
  $('cb-desc').innerHTML = `<strong>${c.attacker.name}</strong> 擲出 [${c.attacker.results.join(', ')}] ＝ <strong>${c.attacker.total}</strong> 點<br />正在攻擊 <strong>${c.defender.name}</strong>（${c.defender.dice} 顆防禦骰）<br /><span class="tiny muted">敗方自選扣除差值 |攻−守| 格刻度至 💀</span>`;
  const btn = $('btn-cb-defend');
  if (isDefender) {
    btn.classList.remove('hidden');
    btn.disabled = false;
    btn.onclick = () => {
      btn.disabled = true;
      audio && audio.playDice();
      socket.emit('combat:rollDefender', { combatId: c.id }, (res) => {
        if (res && !res.ok) alert(res.error || '無法防禦');
      });
    };
  } else {
    btn.classList.add('hidden');
  }
  modal.classList.remove('hidden');
}

function renderSameTileCombatButtons(mountEl, me) {
  if (!mountEl || !me || !Array.isArray(me.sameTileEnemies) || me.sameTileEnemies.length === 0) return;
  const wrap = document.createElement('div');
  wrap.className = 'phase2-panel';
  wrap.innerHTML = `<div class="tiny" style="color:#ff8787;margin-bottom:4px"><strong>⚔️ 同格敵人（免儀式直接對抗・差值無上限）：</strong></div>` +
    `<div class="ranged-target-list">` +
    me.sameTileEnemies.map((e) =>
      `<button type="button" class="btn btn-xs btn-danger cb-init-btn" data-tid="${e.id}" data-tkind="${e.kind}" data-ctype="physical">💪 力量戰 ${e.name}</button>` +
      `<button type="button" class="btn btn-xs btn-secondary cb-init-btn" data-tid="${e.id}" data-tkind="${e.kind}" data-ctype="mental">🌀 精神戰 ${e.name}</button>`
    ).join('') +
    `</div>`;
  wrap.querySelectorAll('.cb-init-btn').forEach((b) => {
    b.addEventListener('click', () => {
      audio && audio.playDice();
      socket.emit('combat:initiate', { targetId: b.dataset.tid, targetKind: b.dataset.tkind, combatType: b.dataset.ctype }, (res) => {
        if (res && !res.ok && $('obj-msg')) $('obj-msg').textContent = res.error || '';
      });
    });
  });
  mountEl.appendChild(wrap);
}

// v3.5 劇本專屬機制主動施放按鈕
window.triggerHauntMechanic = function () {
  if (!state || state.phase !== 'haunt' || !state.hauntSummary) return;
  const hs = state.hauntSummary;
  const me = getMe();
  const tileKey = me ? `${me.floor}:${me.x},${me.y}` : null;
  socket.emit('haunt:useMechanic', { tileKey }, (res) => {
    if (res && !res.ok && res.error) alert(res.error);
  });
};


// v4.0 修復 P0：補回遺失的 window.clearCurrentHazard 函式本體（含防連點保護）
window._clearingHazard = false;
window.clearCurrentHazard = function () {
  if (!state || state.phase !== 'haunt' || window._clearingHazard) return;
  window._clearingHazard = true;
  socket.emit('haunt:clearHazard', {}, (res) => {
    window._clearingHazard = false;
    if (res && !res.ok && res.error) alert(res.error);
  });
};

// v4.0 旗艦專屬劇本 Plugin 動作觸發
window.triggerPluginAction = function (actionId) {
  if (!state || state.phase !== 'haunt' || !actionId) return;
  socket.emit('plugin:action', { actionId }, (res) => {
    if (res && !res.ok && res.error) alert(res.error);
  });
};

// v4.0 地圖正下方懸浮快捷動作列（免開秘密手冊一鍵操作）
function renderQuickActionBar() {
  const bar = document.getElementById('quick-action-bar');
  if (!bar) return;
  if (!state || state.phase !== 'haunt' || !state.hauntSummary) {
    bar.classList.add('hidden');
    bar.innerHTML = '';
    return;
  }
  const hs = state.hauntSummary;
  const me = getMe();
  const isTraitor = !hs.coop && (hs.ffa || (me && (hs.traitorPlayerId === me.playerId || me.convertedToTraitor)));
  const btns = [];

  if (hs.pluginModeBadge) {
    btns.push(`<span class="qab-badge">${hs.pluginModeBadge}</span>`);
  }
  if (me && Array.isArray(me.pluginActions) && me.pluginActions.length > 0) {
    me.pluginActions.forEach((a) => {
      btns.push(`<button type="button" class="btn small primary qab-btn" onclick="window.triggerPluginAction('${a.id}')">${a.label}</button>`);
    });
  }
  if (hs.specialMechanicLabel) {
    if (isTraitor) {
      btns.push(`<button type="button" class="btn small danger qab-btn" onclick="window.triggerHauntMechanic()" ${hs.mechanicUsedThisRound ? 'disabled' : ''}>${hs.mechanicUsedThisRound ? `冷卻中(${hs.mechanicCooldownLeft || 1})` : `施放 ${hs.specialMechanicLabel}`}</button>`);
    } else {
      btns.push(`<button type="button" class="btn small secondary qab-btn" onclick="window.clearCurrentHazard()">✨ 淨化/拆觸手/破鎖</button>`);
    }
  }
  btns.push(`<button type="button" class="btn small secondary qab-btn" onclick="window.triggerTaunt()">🗣️ 嘲諷挑釁</button>`);
  btns.push(`<button type="button" class="btn small secondary qab-btn" onclick="window.triggerAssist()">🤝 協作助拳</button>`);
  if (btns.length === 0) {
    bar.classList.add('hidden');
    return;
  }
  bar.innerHTML = btns.join('');
  bar.classList.remove('hidden');
}


// v5.0 Discord 高互動 P2P 指令：嘲諷挑釁與協作助拳
window.triggerTaunt = function () {
  if (!state || state.phase !== 'haunt') return;
  socket.emit('p2p:taunt', {}, (res) => { if (res && !res.ok && res.error) alert(res.error); });
};
window.triggerAssist = function () {
  if (!state || state.phase !== 'haunt') return;
  socket.emit('p2p:assist', {}, (res) => { if (res && !res.ok && res.error) alert(res.error); });
};

// v5.0 三秒看懂版：三步目標 HUD 橫幅
function renderHauntStepHud() {
  const el = document.getElementById('haunt-step-hud');
  if (!el) return;
  if (!state || state.phase !== 'haunt' || !state.hauntSummary || !state.hauntSummary.stepGuide) {
    el.classList.add('hidden');
    el.innerHTML = '';
    return;
  }
  const hs = state.hauntSummary;
  const me = getMe();
  const isT = !hs.coop && !hs.ffa && me && (hs.traitorPlayerId === me.playerId || me.convertedToTraitor);
  const g = isT ? hs.stepGuide.traitor : hs.stepGuide.survivor;
  if (!g) { el.classList.add('hidden'); return; }
  el.innerHTML = `
    <div class="hud-step-title">${hs.pluginModeBadge ? hs.pluginModeBadge + ' ｜ ' : ''}🎯 三秒看懂目前目標（${isT ? '叛徒' : '生存者'}）</div>
    <div class="hud-step-row">
      <span class="hud-pill s1"><b>① 目前：</b>${g.step1}</span>
      <span class="hud-pill s2"><b>② 觸發：</b>${g.step2}</span>
      <span class="hud-pill s3"><b>③ 獲勝：</b>${g.step3}</span>
    </div>
  `;
  el.classList.remove('hidden');
}
