"use strict";

const STORAGE_KEY = "tiec-xanh-state-v2";
const SETUP_KEY = "tiec-xanh-setup-v2";
const MAX_PLAYERS = 12;
const MIN_PLAYERS = 2;

const memoryStorage = new Map();
const storage = {
  getItem(key) {
    try { return window.localStorage.getItem(key); }
    catch { return memoryStorage.has(key) ? memoryStorage.get(key) : null; }
  },
  setItem(key, value) {
    try { window.localStorage.setItem(key, value); }
    catch { memoryStorage.set(key, String(value)); }
  },
  removeItem(key) {
    try { window.localStorage.removeItem(key); }
    catch { memoryStorage.delete(key); }
  }
};

const PLAYER_COLORS = [
  "#3f9f72", "#ef746d", "#5d7fd6", "#e4a33c", "#9b6bd3", "#db70a6",
  "#2e9da8", "#8a9f3d", "#c9634f", "#536fb1", "#c38331", "#6e927e"
];

const BOARD_TYPES = [
  "start", "blank", "action", "blank", "drink", "fixed_small", "blank", "action",
  "blank", "rule", "blank", "fixed_reverse", "drink", "blank", "fixed_skip1", "action",
  "blank", "drink", "blank", "fixed_skip2", "rule", "blank", "fixed_joke", "blank",
  "action", "blank", "drink", "fixed_oldest", "blank", "fixed_youngest", "fixed_vote", "blank"
];

const ACTION_CARDS = [
  "{current} kể một chuyện xấu hổ nhưng vô hại trong 30 giây.",
  "Cả nhóm tạo dáng như ảnh bìa album và chụp một tấm hình.",
  "{current} chọn một bài hát; cả nhóm hát chung đoạn điệp khúc.",
  "Mỗi người lần lượt nói một lời khen thật lòng với người bên phải.",
  "{current} diễn tả một nghề nghiệp không được nói; ai đoán đúng đầu tiên được chọn người tiếp theo diễn.",
  "Cả nhóm im lặng 20 giây. Ai bật cười hoặc nói trước làm 5 lần đứng lên ngồi xuống.",
  "{current} nói một câu bằng giọng phát thanh viên. Cả nhóm chấm đạt hoặc làm lại.",
  "Người bên trái {current} chọn một con vật. {current} bắt chước trong 10 giây.",
  "Cả nhóm cùng đếm từ 1 đến 15, mỗi người chỉ được nói một số. Hai người nói cùng lúc thì làm lại từ đầu.",
  "{current} kể một câu chuyện chỉ bằng 5 từ. Cả nhóm phải đoán nội dung.",
  "Mọi người đổi chỗ ngồi theo thứ tự tháng sinh, từ tháng 1 đến tháng 12.",
  "{current} chọn hai người thi nhìn nhau. Ai cười trước thua.",
  "Cả nhóm chỉ tay về người có khả năng ngủ quên nhất. Người nhiều phiếu nhất kể một lần mình từng trễ hẹn.",
  "{current} làm tượng trong 20 giây. Người khác được tạo dáng tay nhưng phải lịch sự.",
  "Mỗi người nói một món ăn bắt đầu bằng chữ cuối của món trước. Sai hoặc chậm quá 5 giây thì dừng vòng.",
  "{current} nói nhanh ba lần: “Nồi đồng nấu ốc, nồi đất nấu ếch”.",
  "Cả nhóm chọn một từ cấm trong 3 lượt tới. Ai nói từ đó phải vỗ tay 3 lần.",
  "{current} dùng điện thoại mở tấm ảnh thứ 7 gần nhất và kể bối cảnh của ảnh; được quyền bỏ qua ảnh riêng tư.",
  "Hai người ngồi cạnh {current} thi oẳn tù tì 3 ván. Người thua phải kể một câu đùa.",
  "Mỗi người đặt một biệt danh vui, không xúc phạm, cho người đối diện.",
  "{current} chọn một người làm đồng đội. Hai người cùng diễn tả một bộ phim không dùng lời.",
  "Cả nhóm giơ số ngón tay từ 1 đến 5 để chấm độ tỉnh táo hiện tại của mình.",
  "{current} làm động tác nhảy tự chọn trong 8 giây; cả nhóm làm theo.",
  "Người nhỏ tuổi nhất chọn chủ đề. Cả nhóm lần lượt nói một từ thuộc chủ đề đó trong 4 giây.",
  "Cả nhóm đổi cách xưng hô thành “đồng chí” cho đến hết vòng hiện tại.",
  "{current} kể tên 5 tỉnh hoặc thành phố Việt Nam trong 7 giây.",
  "Mỗi người lần lượt nói một điều mình muốn làm trong năm nay.",
  "{current} chọn một người thi nói tên ca sĩ. Hai bên luân phiên, ai bí trước thua.",
  "Cả nhóm đồng thanh đọc tên {current} theo phong cách cổ vũ sân vận động.",
  "{current} nhắm mắt; cả nhóm chọn một người nói “xin chào”. {current} đoán giọng nói.",
  "Mỗi người dùng một biểu cảm khuôn mặt để mô tả ngày hôm nay.",
  "{current} có 15 giây để xếp 3 vật bất kỳ thành một “tác phẩm nghệ thuật”.",
  "Cả nhóm bình chọn người có phong cách ăn mặc nổi bật nhất tối nay.",
  "{current} nói một câu mà mọi từ đều bắt đầu bằng cùng một chữ cái.",
  "Mỗi người kể tên một món nhậu hoặc món ăn vặt; không được lặp lại.",
  "{current} chọn một âm thanh. Cả nhóm lần lượt bắt chước, người cuối phải làm nhanh gấp đôi.",
  "Cả nhóm tạo một khẩu hiệu 5 từ cho buổi gặp hôm nay.",
  "{current} gọi tên ba đồ vật màu xanh nhìn thấy quanh mình.",
  "Người bên phải {current} chọn một cảm xúc. {current} đọc câu “Hôm nay thật tuyệt” bằng cảm xúc đó.",
  "Cả nhóm cùng làm động tác cụng ly chậm như trong phim trong 5 giây."
];

const DRINK_CARDS = [
  "Người đến muộn nhất nhận {small}.",
  "Người có pin điện thoại thấp nhất nhận {small}.",
  "Ai đang mặc nhiều màu đen nhất nhận {small}.",
  "{current} chọn một người cùng nhận {small}.",
  "Người bên trái {current} và người bên phải {current} cùng nhận {small}.",
  "Cả nhóm oẳn tù tì một lần. Những người thuộc nhóm thua nhận {small}.",
  "Ai không nhớ tên đầy đủ của ít nhất một người trong nhóm nhận {small}.",
  "Người có sinh nhật gần nhất nhận {small}.",
  "Người chụp ảnh nhiều nhất tối nay nhận {small}.",
  "Cả nhóm chỉ vào người hay quên nhất. Người nhiều phiếu nhất nhận {small}.",
  "Người trẻ nhất chọn một người nhận {small}.",
  "Người lớn tuổi nhất chọn hai người chia nhau {large}.",
  "Ai từng ngủ quên và trễ hẹn trong tháng này nhận {small}.",
  "Người có tên ngắn nhất nhận {small}; hòa thì cùng nhận.",
  "Người có tên dài nhất nhận {small}; hòa thì cùng nhận.",
  "{current} đoán tổng số ngón tay cả nhóm sẽ giơ. Sai lệch hơn 3 thì nhận {small}.",
  "Mỗi người giơ từ 0 đến 5 ngón tay. Người giơ số duy nhất nhận quyền chỉ định người khác nhận {small}; nếu không có số duy nhất thì {current} nhận.",
  "Ai đã đổi điện thoại gần đây nhất nhận {small}.",
  "Người có nhiều chìa khóa nhất bên mình nhận {small}.",
  "Ai có ảnh nền điện thoại sáng màu nhất nhận {small}.",
  "{current} và một người tự nguyện thi nói tên món ăn. Ai bí trước nhận {small}.",
  "Cả nhóm đoán một con số từ 1 đến 10 do {current} nghĩ. Người đoán xa nhất nhận {small}.",
  "Người ngồi đối diện {current} nhận {small}. Nếu không có người đối diện, {current} tự chọn.",
  "Ai đã đi xa nhà nhất trong 30 ngày qua nhận {small}.",
  "Người mang ít tiền mặt nhất nhận {small}; không mang tiền mặt vẫn tính.",
  "Người vừa kiểm tra điện thoại gần nhất nhận {small}.",
  "Tất cả người đang đeo đồng hồ nhận {small}.",
  "Tất cả người mang giày màu trắng nhận {small}.",
  "Những người đã từng hát karaoke trong tuần này nhận {small}.",
  "Ai có chữ cái đầu trong tên gần cuối bảng chữ cái nhất nhận {small}.",
  "{current} chọn một người. Hai người cùng nhận một nửa {large}.",
  "Cả nhóm biểu quyết người kể chuyện hay nhất. Người đó được miễn; những người còn lại cùng nhận {small}.",
  "Người có màn hình điện thoại nứt hoặc trầy nhiều nhất nhận {small}.",
  "Ai đã uống ít nước lọc nhất hôm nay nhận {small} và nên uống thêm nước.",
  "Người gần cửa ra vào nhất nhận {small}.",
  "Người ngồi xa {current} nhất nhận {small}.",
  "Ai từng gửi nhầm tin nhắn nhận {small}; nếu có nhiều người thì cùng nhận.",
  "Người có số cuối năm sinh lớn nhất nhận {small}.",
  "Cả nhóm cùng chọn một số từ 1 đến 5. Người chọn số ít phổ biến nhất được miễn; những người còn lại nhận {small}.",
  "{current} tung lại xí ngầu: 1–2 tự nhận {small}; 3–4 chọn một người; 5–6 cả nhóm được miễn."
];

const RULE_CARDS = [
  "Không được gọi tên thật của nhau; phải dùng biệt danh lịch sự.",
  "Trước khi uống bất kỳ thứ gì, phải nói “xin phép bàn tiệc”.",
  "Không được nói từ “không”.",
  "Mỗi câu phải kết thúc bằng “đúng không?”.",
  "Ai nhắc đến công việc phải giơ hai tay lên trong 2 giây.",
  "Khi có người cười lớn, tất cả phải vỗ tay một lần.",
  "Không được chỉ tay bằng ngón trỏ.",
  "Mỗi khi đến lượt, người chơi phải chào cả nhóm như MC.",
  "Không được dùng điện thoại, trừ khi phục vụ một thẻ hành động.",
  "Ai nói tiếng Anh phải lập tức dịch lại sang tiếng Việt.",
  "Không được nói từ “uống”.",
  "Khi ai đó nói “tôi”, người đó phải chạm tay lên đầu.",
  "Mỗi lần gọi người bên trái, phải thêm từ “đại ca”.",
  "Ai đặt câu hỏi phải tự trả lời trước khi người khác trả lời.",
  "Không được khoanh tay trước ngực.",
  "Mỗi khi có tiếng cụng ly, mọi người phải nói “dzô nhẹ thôi”.",
  "Người nào đứng dậy phải đi một vòng nhỏ quanh ghế trước khi ngồi lại.",
  "Không được nói số; phải diễn tả số bằng cách khác.",
  "Ai nói tên một món ăn phải giả tiếng nhai trong 2 giây.",
  "Mỗi câu trả lời chỉ được tối đa 7 từ.",
  "Không được nói “ừ” hoặc “ờ”.",
  "Ai cầm điện thoại phải cầm bằng hai tay.",
  "Trước khi tung xí ngầu phải nói một câu chúc vui.",
  "Ai vi phạm quy tắc phải nhận phạt nhẹ và tự nhắc lại quy tắc."
];

const CHAOS_CARDS = [
  "Đổi gió: mọi người đổi chỗ theo chiều kim đồng hồ một ghế.",
  "Khoảnh khắc nước lọc: cả nhóm cùng uống một ngụm nước.",
  "Tăng tốc: người tiếp theo tung hai lần và chọn một kết quả.",
  "Thử thách đồng đội: hai người bất kỳ đập tay đúng nhịp 5 lần; sai thì làm lại.",
  "Đảo tên: trong một vòng, mỗi người dùng tên của người bên phải.",
  "Bình chọn nhanh: cả nhóm chọn người vui tính nhất; người đó được quyền nghỉ một lượt, tối đa giữ 1 quyền.",
  "Chụp hình bất ngờ: cả nhóm có 10 giây để tạo dáng.",
  "Im lặng vàng: trong 15 giây, ai nói trước phải kể một câu đùa."
];

const dom = {};
let state = null;
let boardPoints = [];
let toastTimer = null;
let turnPopupTimer = null;
let turnPopupHideTimer = null;
let audioCtx = null;
let pendingCard = null;
let currentModalType = null;
let specialDoubleRoll = false;
let lastTurnPopupKey = "";

function $(id) { return document.getElementById(id); }

function initDom() {
  [
    "setupScreen", "gameScreen", "playerInputs", "playerCountBadge", "addPlayerBtn", "smallPenaltyInput",
    "largePenaltyInput", "ruleDurationSelect", "noAlcoholToggle", "soundToggle", "chaosToggle",
    "customActionCards", "customDrinkCards", "customRuleCards", "resumeBtn", "startBtn", "homeBtn", "menuBtn",
    "turnNumber", "currentPlayerName", "directionLabel", "ruleCountLabel", "skipTokenLabel", "gameBoard",
    "activeRulesPanel", "activeRulesList", "ruleTimerHint", "playerChips", "toggleLogBtn", "gameLog", "controlDock", "useSkipBtn",
    "dice", "rollBtn", "modalBackdrop", "cardModal", "cardTypeBadge", "cardIcon", "cardTitle", "cardText",
    "cardExtra", "redrawBtn", "completeBtn", "settingsModal", "gameSoundToggle", "gameChaosToggle",
    "showRulesBtn", "endGameBtn", "closeSettingsBtn", "rulesModal", "closeRulesBtn", "toast", "turnPopup", "turnPopupName"
  ].forEach(id => dom[id] = $(id));
}

function defaultSetup() {
  return {
    names: ["Người chơi 1", "Người chơi 2"],
    smallPenalty: "1 ngụm nhỏ",
    largePenalty: "2 ngụm nhỏ",
    ruleDuration: 15,
    noAlcohol: false,
    sound: true,
    chaos: true,
    customAction: "",
    customDrink: "",
    customRule: ""
  };
}

function safeParse(value, fallback) {
  try { return JSON.parse(value) ?? fallback; } catch { return fallback; }
}

function loadSetup() {
  const saved = safeParse(storage.getItem(SETUP_KEY), {});
  const setup = { ...defaultSetup(), ...saved };
  setup.names = Array.isArray(setup.names) ? setup.names.slice(0, MAX_PLAYERS) : defaultSetup().names;
  while (setup.names.length < MIN_PLAYERS) setup.names.push(`Người chơi ${setup.names.length + 1}`);
  return setup;
}

function applySetupToForm(setup) {
  dom.smallPenaltyInput.value = setup.smallPenalty;
  dom.largePenaltyInput.value = setup.largePenalty;
  dom.ruleDurationSelect.value = String(setup.ruleDuration);
  dom.noAlcoholToggle.checked = Boolean(setup.noAlcohol);
  dom.soundToggle.checked = setup.sound !== false;
  dom.chaosToggle.checked = setup.chaos !== false;
  dom.customActionCards.value = setup.customAction || "";
  dom.customDrinkCards.value = setup.customDrink || "";
  dom.customRuleCards.value = setup.customRule || "";
  renderPlayerInputs(setup.names);
}

function renderPlayerInputs(names) {
  dom.playerInputs.innerHTML = "";
  names.forEach((name, index) => {
    const row = document.createElement("div");
    row.className = "player-row";
    row.innerHTML = `
      <span class="player-number">${index + 1}</span>
      <input type="text" maxlength="24" value="${escapeHtml(name)}" aria-label="Tên người chơi ${index + 1}">
      <button class="remove-player" type="button" aria-label="Xóa người chơi ${index + 1}" ${names.length <= MIN_PLAYERS ? "disabled" : ""}>×</button>`;
    row.querySelector("input").addEventListener("input", saveSetupFromForm);
    row.querySelector(".remove-player").addEventListener("click", () => removePlayer(index));
    dom.playerInputs.appendChild(row);
  });
  dom.playerCountBadge.textContent = `${names.length} người`;
  dom.addPlayerBtn.disabled = names.length >= MAX_PLAYERS;
}

function getNamesFromForm() {
  return [...dom.playerInputs.querySelectorAll("input")].map((input, index) => input.value.trim() || `Người chơi ${index + 1}`);
}

function getSetupFromForm() {
  return {
    names: getNamesFromForm(),
    smallPenalty: dom.smallPenaltyInput.value.trim() || "1 ngụm nhỏ",
    largePenalty: dom.largePenaltyInput.value.trim() || "2 ngụm nhỏ",
    ruleDuration: Number(dom.ruleDurationSelect.value) || 15,
    noAlcohol: dom.noAlcoholToggle.checked,
    sound: dom.soundToggle.checked,
    chaos: dom.chaosToggle.checked,
    customAction: dom.customActionCards.value.trim(),
    customDrink: dom.customDrinkCards.value.trim(),
    customRule: dom.customRuleCards.value.trim()
  };
}

function saveSetupFromForm() {
  storage.setItem(SETUP_KEY, JSON.stringify(getSetupFromForm()));
}

function addPlayer() {
  const names = getNamesFromForm();
  if (names.length >= MAX_PLAYERS) return;
  names.push(`Người chơi ${names.length + 1}`);
  renderPlayerInputs(names);
  saveSetupFromForm();
  requestAnimationFrame(() => {
    const inputs = dom.playerInputs.querySelectorAll("input");
    inputs[inputs.length - 1]?.select();
  });
}

function removePlayer(index) {
  const names = getNamesFromForm();
  if (names.length <= MIN_PLAYERS) return;
  names.splice(index, 1);
  renderPlayerInputs(names);
  saveSetupFromForm();
}

function splitCustom(text) {
  return String(text || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
}

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createGameState(setup) {
  const players = setup.names.map((name, index) => ({
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${index}`,
    name: name.trim() || `Người chơi ${index + 1}`,
    color: PLAYER_COLORS[index],
    position: 0,
    distance: 0,
    skipTurns: 0,
    skipToken: 0
  }));
  return {
    version: 2,
    startedAt: Date.now(),
    updatedAt: Date.now(),
    players,
    currentPlayer: 0,
    turn: 1,
    direction: 1,
    smallPenalty: setup.noAlcohol ? "1 điểm vui" : setup.smallPenalty,
    largePenalty: setup.noAlcohol ? "2 điểm vui" : setup.largePenalty,
    noAlcohol: setup.noAlcohol,
    ruleDuration: setup.ruleDuration,
    sound: setup.sound,
    chaos: setup.chaos,
    activeRules: [],
    decks: {
      action: shuffled([...ACTION_CARDS, ...splitCustom(setup.customAction)]),
      drink: shuffled([...DRINK_CARDS, ...splitCustom(setup.customDrink)]),
      rule: shuffled([...RULE_CARDS, ...splitCustom(setup.customRule)]),
      chaos: shuffled(CHAOS_CARDS)
    },
    deckIndex: { action: 0, drink: 0, rule: 0, chaos: 0 },
    log: ["Ván chơi đã bắt đầu."],
    lastRoll: null,
    turnsSinceChaos: 0,
    nextChaosAt: 4 + Math.floor(Math.random() * 3),
    pendingDoubleRoll: false
  };
}

function saveState() {
  if (!state) return;
  state.updatedAt = Date.now();
  storage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const loaded = safeParse(storage.getItem(STORAGE_KEY), null);
  if (!loaded || loaded.version !== 2 || !Array.isArray(loaded.players) || loaded.players.length < 2) return null;
  return loaded;
}

function startGame() {
  const setup = getSetupFromForm();
  if (setup.names.length < MIN_PLAYERS) return showToast("Cần ít nhất 2 người chơi.");
  if (new Set(setup.names.map(n => n.toLowerCase())).size !== setup.names.length) {
    return showToast("Tên người chơi nên khác nhau để dễ theo dõi.");
  }
  saveSetupFromForm();
  state = createGameState(setup);
  saveState();
  showGame();
  showRules();
}

function resumeGame() {
  state = loadState();
  if (!state) return;
  showGame();
}

function showGame() {
  dom.setupScreen.classList.add("hidden");
  dom.gameScreen.classList.remove("hidden");
  dom.gameSoundToggle.checked = state.sound;
  dom.gameChaosToggle.checked = state.chaos;
  pruneRules();
  drawBoard();
  renderGame();
  showTurnPopup(true);
}

function goHome() {
  closeAllModals();
  clearTimeout(turnPopupTimer);
  clearTimeout(turnPopupHideTimer);
  dom.turnPopup?.classList.add("hidden");
  dom.turnPopup?.classList.remove("show");
  lastTurnPopupKey = "";
  dom.gameScreen.classList.add("hidden");
  dom.setupScreen.classList.remove("hidden");
  dom.resumeBtn.classList.toggle("hidden", !loadState());
}

function endGame() {
  if (!confirm("Kết thúc ván hiện tại? Dữ liệu ván đang chơi sẽ bị xóa.")) return;
  storage.removeItem(STORAGE_KEY);
  state = null;
  goHome();
  showToast("Đã kết thúc ván.");
}

function drawBoard() {
  const svg = dom.gameBoard;
  svg.innerHTML = "";
  boardPoints = [];
  const centerX = 460;
  const centerY = 282;
  const scaleX = 350;
  const scaleY = 185;
  const samples = 220;
  const pathPoints = [];
  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * Math.PI * 2;
    const x = centerX + scaleX * Math.sin(t);
    const y = centerY + scaleY * Math.sin(2 * t);
    pathPoints.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  svg.insertAdjacentHTML("beforeend", `
    <defs>
      <linearGradient id="boardBg" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f7fffb"/><stop offset="1" stop-color="#dff5e9"/>
      </linearGradient>
      <marker id="arrowHead" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto" markerUnits="strokeWidth">
        <path d="M0,0 L0,6 L8,3 z" fill="#2d8f63"/>
      </marker>
    </defs>
    <rect x="0" y="0" width="920" height="560" rx="28" fill="url(#boardBg)"/>
    <polyline class="board-path-edge" points="${pathPoints.join(" ")}"/>
    <polyline class="board-path" points="${pathPoints.join(" ")}"/>
    <path class="direction-arrow" d="M 418 244 Q 460 212 502 244" marker-end="url(#arrowHead)"/>
    <text class="start-label" x="460" y="282">BẮT ĐẦU</text>
    <text x="460" y="314" text-anchor="middle" fill="#517362" font-size="18" font-weight="900">VÒNG VUI BẤT TẬN</text>
  `);

  BOARD_TYPES.forEach((type, index) => {
    const t = (index / BOARD_TYPES.length) * Math.PI * 2;
    const x = centerX + scaleX * Math.sin(t);
    const y = centerY + scaleY * Math.sin(2 * t);
    boardPoints.push({ x, y });
    const meta = cellMeta(type);
    const radius = type === "start" ? 30 : 26;
    svg.insertAdjacentHTML("beforeend", `
      <g aria-label="Ô ${index + 1}: ${meta.name}">
        <circle class="board-cell" cx="${x}" cy="${y}" r="${radius}" fill="${meta.color}"/>
        <text class="board-cell-label" x="${x}" y="${y - 1}">${meta.symbol}</text>
        <text class="board-cell-index" x="${x}" y="${y + 36}">${index + 1}</text>
      </g>
    `);
  });

  const tokenLayer = document.createElementNS("http://www.w3.org/2000/svg", "g");
  tokenLayer.id = "tokenLayer";
  svg.appendChild(tokenLayer);
  renderTokens();
}

function cellMeta(type) {
  if (type === "start") return { name: "Bắt đầu", symbol: "▶", color: "#ffffff" };
  if (type === "blank") return { name: "Ô trống", symbol: "", color: "#ffffff" };
  if (type === "action") return { name: "Hành động", symbol: "A", color: "#f59b94" };
  if (type === "drink") return { name: "Thử thách", symbol: "T", color: "#acd96f" };
  if (type === "rule") return { name: "Quy tắc", symbol: "Q", color: "#91a9ec" };
  return { name: "Ô đặc biệt", symbol: "★", color: "#ffd77a" };
}

function renderTokens() {
  if (!state || boardPoints.length !== BOARD_TYPES.length) return;
  const layer = $("tokenLayer");
  if (!layer) return;
  layer.innerHTML = "";
  const grouped = new Map();
  state.players.forEach((p, idx) => {
    if (!grouped.has(p.position)) grouped.set(p.position, []);
    grouped.get(p.position).push({ p, idx });
  });
  grouped.forEach((items, position) => {
    const point = boardPoints[position];
    items.forEach(({ p, idx }, stackIndex) => {
      const angle = items.length === 1 ? -Math.PI / 2 : (stackIndex / items.length) * Math.PI * 2;
      const offset = items.length === 1 ? 0 : Math.min(20, 8 + items.length * 1.4);
      const x = point.x + Math.cos(angle) * offset;
      const y = point.y + Math.sin(angle) * offset;
      const size = items.length > 6 ? 12 : 15;
      layer.insertAdjacentHTML("beforeend", `
        <g class="token-group" transform="translate(${x} ${y})" aria-label="${escapeHtml(p.name)}">
          <circle class="token-circle" r="${size}" fill="${p.color}"/>
          <text class="token-text" x="0" y="1">${firstLetter(p.name)}</text>
        </g>`);
    });
  });
}

function firstLetter(name) {
  return escapeHtml((String(name).trim()[0] || "?").toLocaleUpperCase("vi"));
}

function renderGame() {
  if (!state) return;
  pruneRules();
  const player = state.players[state.currentPlayer];
  dom.turnNumber.textContent = `Lượt ${state.turn}`;
  dom.currentPlayerName.textContent = player.name;
  dom.directionLabel.textContent = state.direction === 1 ? "↻ Thuận" : "↺ Ngược";
  dom.ruleCountLabel.textContent = `${state.activeRules.length} / 2`;
  dom.skipTokenLabel.textContent = String(player.skipToken || 0);
  const hasSkipToken = player.skipToken > 0;
  dom.useSkipBtn.classList.toggle("hidden", !hasSkipToken);
  dom.controlDock.classList.toggle("no-skip", !hasSkipToken);
  dom.rollBtn.disabled = false;
  dom.rollBtn.textContent = state.pendingDoubleRoll ? "Tung 2 lần, chọn cao" : "Tung xí ngầu";
  dom.dice.querySelector(".dice-face").textContent = state.lastRoll ? diceGlyph(state.lastRoll) : "?";
  renderTokens();
  renderPlayers();
  renderRules();
  renderLog();
}

function showTurnPopup(force = false) {
  if (!state || !dom.turnPopup || !dom.turnPopupName) return;
  const key = `${state.turn}-${state.currentPlayer}`;
  if (!force && key === lastTurnPopupKey) return;
  lastTurnPopupKey = key;
  const player = currentPlayer();
  dom.turnPopupName.textContent = player.name;
  dom.turnPopup.style.setProperty("--turn-color", player.color || "#45ad7b");
  clearTimeout(turnPopupTimer);
  clearTimeout(turnPopupHideTimer);
  dom.turnPopup.classList.remove("hidden");
  requestAnimationFrame(() => dom.turnPopup.classList.add("show"));
  turnPopupTimer = setTimeout(() => {
    dom.turnPopup.classList.remove("show");
    turnPopupHideTimer = setTimeout(() => dom.turnPopup.classList.add("hidden"), 220);
  }, 1650);
}

function renderPlayers() {
  dom.playerChips.innerHTML = "";
  state.players.forEach((player, index) => {
    const chip = document.createElement("div");
    chip.className = `player-chip${index === state.currentPlayer ? " current" : ""}`;
    chip.innerHTML = `<span class="avatar" style="background:${player.color}">${firstLetter(player.name)}</span><span class="chip-name">${escapeHtml(player.name)}</span>`;
    dom.playerChips.appendChild(chip);
  });
}

function renderRules() {
  const active = state.activeRules;
  dom.activeRulesPanel.classList.toggle("hidden", active.length === 0);
  dom.activeRulesList.innerHTML = "";
  active.forEach(rule => {
    const left = Math.max(0, rule.expiresAt - Date.now());
    const pill = document.createElement("div");
    pill.className = "rule-pill";
    pill.innerHTML = `<span>${escapeHtml(rule.text)}</span><strong>${formatTime(left)}</strong>`;
    dom.activeRulesList.appendChild(pill);
  });
}

function renderLog() {
  dom.gameLog.innerHTML = state.log.slice(-8).reverse().map(item => `<p>• ${escapeHtml(item)}</p>`).join("");
}

function pruneRules() {
  if (!state) return;
  const before = state.activeRules.length;
  state.activeRules = state.activeRules.filter(rule => rule.expiresAt > Date.now());
  if (state.activeRules.length !== before) {
    addLog("Một quy tắc đã hết thời gian.");
    saveState();
  }
}

function formatTime(ms) {
  const total = Math.ceil(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function diceGlyph(n) {
  return ["?", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][n] || String(n);
}

async function rollDice() {
  if (!state || dom.rollBtn.disabled) return;
  dom.rollBtn.disabled = true;
  dom.useSkipBtn.disabled = true;
  playSound("roll");
  vibrate([25, 35, 25]);
  dom.dice.classList.add("rolling");
  const face = dom.dice.querySelector(".dice-face");
  let spins = 0;
  const spinTimer = setInterval(() => {
    face.textContent = diceGlyph(1 + Math.floor(Math.random() * 6));
    spins++;
    if (spins > 10) clearInterval(spinTimer);
  }, 70);
  await wait(780);
  clearInterval(spinTimer);
  let roll = 1 + Math.floor(Math.random() * 6);
  if (state.pendingDoubleRoll) {
    const second = 1 + Math.floor(Math.random() * 6);
    roll = Math.max(roll, second);
    state.pendingDoubleRoll = false;
    showToast(`Hai kết quả: ${diceGlyph(roll)} và ${diceGlyph(second)} — chọn số cao hơn.`);
  }
  state.lastRoll = roll;
  face.textContent = diceGlyph(roll);
  dom.dice.classList.remove("rolling");
  addLog(`${currentPlayer().name} tung được ${roll}.`);
  await moveCurrentPlayer(roll);
  resolveLanding();
}

async function moveCurrentPlayer(steps) {
  const player = currentPlayer();
  for (let i = 0; i < steps; i++) {
    player.position = (player.position + state.direction + BOARD_TYPES.length) % BOARD_TYPES.length;
    player.distance += 1;
    if (player.distance >= BOARD_TYPES.length) {
      player.distance -= BOARD_TYPES.length;
      if (player.skipToken < 1) {
        player.skipToken = 1;
        showToast(`${player.name} nhận 1 quyền nghỉ lượt.`);
        playSound("bonus");
      }
    }
    renderTokens();
    await wait(210);
  }
  saveState();
}

function currentPlayer() { return state.players[state.currentPlayer]; }

function resolveLanding() {
  const player = currentPlayer();
  const type = BOARD_TYPES[player.position];
  if (type === "blank" || type === "start") {
    openCard({
      type: "blank",
      badge: "Ô AN TOÀN",
      icon: "🍀",
      title: type === "start" ? "Về điểm bắt đầu" : "Không có thử thách",
      text: `${player.name} được nghỉ ngơi ở lượt này.`,
      redraw: false
    });
    return;
  }
  if (type === "action") return drawCategory("action");
  if (type === "drink") return drawCategory("drink");
  if (type === "rule") return handleRuleCell();
  handleFixedCell(type);
}

function drawCategory(category, isRedraw = false) {
  const card = nextCard(category);
  if (!card) return;
  const meta = {
    action: { badge: "THẺ HÀNH ĐỘNG", icon: "🎭", title: "Làm ngay", type: "action" },
    drink: { badge: state.noAlcohol ? "THẺ ĐIỂM VUI" : "THẺ THỬ THÁCH", icon: state.noAlcohol ? "⭐" : "🥤", title: state.noAlcohol ? "Nhận điểm vui" : "Ai nhận thử thách?", type: "drink" },
    rule: { badge: "THẺ QUY TẮC", icon: "📣", title: "Quy tắc mới", type: "rule" },
    chaos: { badge: "BIẾN CỐ BẤT NGỜ", icon: "🎉", title: "Cả bàn chú ý", type: "chaos" }
  }[category];
  pendingCard = { category, raw: card };
  openCard({ ...meta, text: resolvePlaceholders(card), redraw: category !== "chaos" });
  if (isRedraw) addLog(`Cả nhóm đã bỏ một thẻ ${categoryLabel(category).toLowerCase()} và bốc thẻ khác.`);
}

function nextCard(category) {
  const deck = state.decks[category];
  if (!Array.isArray(deck) || deck.length === 0) return null;
  let idx = state.deckIndex[category] || 0;
  if (idx >= deck.length) {
    state.decks[category] = shuffled(deck);
    idx = 0;
  }
  const card = state.decks[category][idx];
  state.deckIndex[category] = idx + 1;
  saveState();
  return card;
}

function categoryLabel(category) {
  return ({ action: "Hành động", drink: "Thử thách", rule: "Quy tắc", chaos: "Biến cố" })[category] || "Thẻ";
}

function resolvePlaceholders(text) {
  const current = currentPlayer();
  const left = state.players[(state.currentPlayer - 1 + state.players.length) % state.players.length];
  const right = state.players[(state.currentPlayer + 1) % state.players.length];
  const others = state.players.filter((_, i) => i !== state.currentPlayer);
  const random = others[Math.floor(Math.random() * others.length)] || current;
  return String(text)
    .replaceAll("{current}", current.name)
    .replaceAll("{left}", left.name)
    .replaceAll("{right}", right.name)
    .replaceAll("{random}", random.name)
    .replaceAll("{small}", state.smallPenalty)
    .replaceAll("{large}", state.largePenalty);
}

function handleRuleCell() {
  pruneRules();
  if (state.activeRules.length >= 2) {
    openCard({
      type: "rule",
      badge: "Ô QUY TẮC",
      icon: "⏳",
      title: "Đã đủ 2 quy tắc",
      text: "Không bốc thêm thẻ. Lượt này không có sự kiện.",
      redraw: false
    });
    return;
  }
  drawCategory("rule");
}

function handleFixedCell(type) {
  const p = currentPlayer();
  const fixed = {
    fixed_small: { icon: "🥤", title: "Phạt nhẹ", text: `${p.name} nhận ${state.smallPenalty}.` },
    fixed_skip1: { icon: "⏸️", title: "Mất 1 lượt", text: `${p.name} sẽ bị bỏ qua ở lượt kế tiếp.`, apply: () => p.skipTurns += 1 },
    fixed_skip2: { icon: "⏭️", title: "Mất 2 lượt", text: `${p.name} sẽ bị bỏ qua trong 2 lượt kế tiếp.`, apply: () => p.skipTurns += 2 },
    fixed_reverse: { icon: "🔄", title: "Đổi chiều", text: "Chiều di chuyển trên bàn đã đảo ngược.", apply: () => state.direction *= -1 },
    fixed_joke: { icon: "😂", title: "Kể chuyện cười", text: `${p.name} kể một câu đùa. Nếu không ai cười, nhận ${state.smallPenalty}.` },
    fixed_oldest: { icon: "🧓", title: "Người lớn tuổi nhất", text: `Người lớn tuổi nhất nhóm nhận ${state.smallPenalty}.` },
    fixed_youngest: { icon: "🧒", title: "Người trẻ nhất", text: `Người trẻ nhất nhóm nhận ${state.smallPenalty}.` },
    fixed_vote: { icon: "🗳️", title: "Biểu quyết", text: `Cả nhóm bỏ phiếu chọn một người nhận ${state.smallPenalty}.` }
  }[type];
  fixed?.apply?.();
  addLog(`${p.name} vào ô đặc biệt: ${fixed.title}.`);
  saveState();
  openCard({ type: "fixed", badge: "Ô ĐẶC BIỆT", icon: fixed.icon, title: fixed.title, text: fixed.text, redraw: false });
}

function openCard({ type, badge, icon, title, text, redraw = true, extra = "" }) {
  currentModalType = type;
  dom.cardTypeBadge.textContent = badge;
  dom.cardIcon.textContent = icon;
  dom.cardTitle.textContent = title;
  dom.cardText.textContent = text;
  dom.redrawBtn.classList.toggle("hidden", !redraw);
  dom.redrawBtn.parentElement.classList.toggle("single", !redraw);
  dom.cardExtra.textContent = extra;
  dom.cardExtra.classList.toggle("hidden", !extra);
  showModal(dom.cardModal);
}

function completeCard() {
  if (pendingCard?.category === "rule" && state.activeRules.length < 2) {
    state.activeRules.push({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      text: resolvePlaceholders(pendingCard.raw),
      expiresAt: Date.now() + state.ruleDuration * 60_000
    });
    addLog(`Quy tắc mới có hiệu lực trong ${state.ruleDuration} phút.`);
  }
  if (pendingCard?.category === "chaos") applyChaosEffect(pendingCard.raw);
  pendingCard = null;
  closeAllModals();
  finishTurn();
}

function redrawCard() {
  if (!pendingCard) return;
  const category = pendingCard.category;
  drawCategory(category, true);
}

function applyChaosEffect(raw) {
  if (raw.startsWith("Tăng tốc")) state.pendingDoubleRoll = true;
  if (raw.startsWith("Bình chọn nhanh")) {
    const chosen = state.players[Math.floor(Math.random() * state.players.length)];
    chosen.skipToken = 1;
    addLog(`${chosen.name} nhận 1 quyền nghỉ lượt từ biến cố.`);
  }
}

function finishTurn() {
  state.turnsSinceChaos += 1;
  if (state.chaos && state.turnsSinceChaos >= state.nextChaosAt) {
    state.turnsSinceChaos = 0;
    state.nextChaosAt = 4 + Math.floor(Math.random() * 3);
    const chaos = nextCard("chaos");
    if (chaos) {
      pendingCard = { category: "chaos", raw: chaos };
      openCard({ type: "chaos", badge: "BIẾN CỐ BẤT NGỜ", icon: "🎉", title: "Cả bàn chú ý", text: resolvePlaceholders(chaos), redraw: false });
      return;
    }
  }
  advanceTurn();
}

function advanceTurn() {
  let checked = 0;
  do {
    state.currentPlayer = (state.currentPlayer + 1) % state.players.length;
    if (state.currentPlayer === 0) state.turn += 1;
    const p = currentPlayer();
    if (p.skipTurns > 0) {
      p.skipTurns -= 1;
      addLog(`${p.name} bị mất lượt (${p.skipTurns} lượt còn lại).`);
      checked++;
      continue;
    }
    break;
  } while (checked < state.players.length * 2);
  state.lastRoll = null;
  saveState();
  playSound("turn");
  vibrate(35);
  renderGame();
  showTurnPopup(true);
  showToast(`Đến lượt ${currentPlayer().name}`);
}

function useSkipToken() {
  const p = currentPlayer();
  if (!p.skipToken) return;
  p.skipToken = 0;
  addLog(`${p.name} dùng quyền nghỉ lượt.`);
  saveState();
  advanceTurn();
}

function addLog(text) {
  if (!state) return;
  state.log.push(text);
  if (state.log.length > 60) state.log = state.log.slice(-60);
}

function showSettings() {
  dom.gameSoundToggle.checked = state.sound;
  dom.gameChaosToggle.checked = state.chaos;
  showModal(dom.settingsModal);
}

function showRules() { showModal(dom.rulesModal); }

function showModal(modal) {
  dom.modalBackdrop.classList.remove("hidden");
  dom.modalBackdrop.setAttribute("aria-hidden", "false");
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  [dom.cardModal, dom.settingsModal, dom.rulesModal].forEach(el => el.classList.add("hidden"));
  dom.modalBackdrop.classList.add("hidden");
  dom.modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showToast(message) {
  clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.classList.remove("hidden");
  toastTimer = setTimeout(() => dom.toast.classList.add("hidden"), 2600);
}

function playSound(kind) {
  if (!state?.sound && kind !== "setup") return;
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    const configs = {
      roll: [150, 0.07, "square"],
      turn: [520, 0.08, "sine"],
      bonus: [760, 0.13, "triangle"],
      setup: [440, 0.06, "sine"]
    };
    const [freq, duration, wave] = configs[kind] || configs.turn;
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    if (kind === "roll") osc.frequency.exponentialRampToValueAtTime(260, now + duration);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.start(now); osc.stop(now + duration);
  } catch { /* Trình duyệt có thể chặn âm thanh. */ }
}

function vibrate(pattern) {
  if (state?.sound && navigator.vibrate) navigator.vibrate(pattern);
}

function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
}

function bindEvents() {
  dom.addPlayerBtn.addEventListener("click", addPlayer);
  dom.startBtn.addEventListener("click", startGame);
  dom.resumeBtn.addEventListener("click", resumeGame);
  dom.homeBtn.addEventListener("click", goHome);
  dom.menuBtn.addEventListener("click", showSettings);
  dom.rollBtn.addEventListener("click", rollDice);
  dom.useSkipBtn.addEventListener("click", useSkipToken);
  dom.redrawBtn.addEventListener("click", redrawCard);
  dom.completeBtn.addEventListener("click", completeCard);
  dom.toggleLogBtn.addEventListener("click", () => {
    dom.gameLog.classList.toggle("hidden");
    dom.toggleLogBtn.textContent = dom.gameLog.classList.contains("hidden") ? "Nhật ký" : "Ẩn nhật ký";
  });
  dom.closeSettingsBtn.addEventListener("click", closeAllModals);
  dom.closeRulesBtn.addEventListener("click", closeAllModals);
  dom.showRulesBtn.addEventListener("click", () => { closeAllModals(); showRules(); });
  dom.endGameBtn.addEventListener("click", endGame);
  dom.gameSoundToggle.addEventListener("change", () => {
    state.sound = dom.gameSoundToggle.checked;
    dom.soundToggle.checked = state.sound;
    saveState(); saveSetupFromForm();
  });
  dom.gameChaosToggle.addEventListener("change", () => {
    state.chaos = dom.gameChaosToggle.checked;
    dom.chaosToggle.checked = state.chaos;
    saveState(); saveSetupFromForm();
  });
  [dom.smallPenaltyInput, dom.largePenaltyInput, dom.ruleDurationSelect, dom.noAlcoholToggle, dom.soundToggle, dom.chaosToggle, dom.customActionCards, dom.customDrinkCards, dom.customRuleCards]
    .forEach(el => el.addEventListener("change", saveSetupFromForm));
  window.addEventListener("resize", () => state && renderTokens());
}

function init() {
  initDom();
  const setup = loadSetup();
  applySetupToForm(setup);
  bindEvents();
  dom.resumeBtn.classList.toggle("hidden", !loadState());
  setInterval(() => {
    if (state && !dom.gameScreen.classList.contains("hidden")) {
      pruneRules();
      renderRules();
      dom.ruleCountLabel.textContent = `${state.activeRules.length} / 2`;
    }
  }, 1000);
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
}

document.addEventListener("DOMContentLoaded", init);
