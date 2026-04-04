const games = [
  {
    id: "nebula-strike",
    name: "Nebula Strike",
    genre: "动作射击",
    rating: 4.8,
    players: "1-4 人",
    platform: "PC / 主机",
    description: "高速太空战斗游戏，强调闪避、连击与多人协作。",
    features: ["爽快弹幕战斗", "多人合作副本", "机甲升级系统"],
    gradient: "linear-gradient(135deg, #0f2027, #2c5364, #57d0ff)"
  },
  {
    id: "kingdom-tactica",
    name: "Kingdom Tactica",
    genre: "策略战棋",
    rating: 4.7,
    players: "单人",
    platform: "PC",
    description: "在六大王国之间运筹帷幄，体验地形与兵种克制的深度策略。",
    features: ["战棋布阵", "阵营外交", "随机战役地图"],
    gradient: "linear-gradient(135deg, #2f1b12, #774936, #d9a066)"
  },
  {
    id: "midnight-circuit",
    name: "Midnight Circuit",
    genre: "竞速",
    rating: 4.6,
    players: "1-8 人",
    platform: "PC / 主机",
    description: "霓虹城市夜赛，结合漂移、氮气与改装系统。",
    features: ["城市夜景赛道", "车辆深度改装", "在线竞速排位"],
    gradient: "linear-gradient(135deg, #1b103a, #5a189a, #ff4d6d)"
  },
  {
    id: "echoes-of-ruin",
    name: "Echoes of Ruin",
    genre: "角色扮演",
    rating: 4.9,
    players: "单人",
    platform: "PC / 主机",
    description: "黑暗幻想 RPG，探索遗迹、招募队友并影响世界结局。",
    features: ["分支剧情", "队伍养成", "开放区域探索"],
    gradient: "linear-gradient(135deg, #0b132b, #1c2541, #5bc0be)"
  },
  {
    id: "puzzle-bloom",
    name: "Puzzle Bloom",
    genre: "解谜",
    rating: 4.5,
    players: "单人",
    platform: "网页 / 手机",
    description: "用色彩与光影联动机关，节奏轻松但谜题设计巧妙。",
    features: ["视觉系谜题", "轻音乐氛围", "适合碎片时间"],
    gradient: "linear-gradient(135deg, #355070, #6d597a, #b56576)"
  },
  {
    id: "farm-horizons",
    name: "Farm Horizons",
    genre: "模拟经营",
    rating: 4.4,
    players: "1-2 人",
    platform: "PC / Switch",
    description: "经营农场、拓展小镇贸易，并与村民建立关系。",
    features: ["四季种植", "钓鱼烹饪", "城镇互动剧情"],
    gradient: "linear-gradient(135deg, #386641, #6a994e, #f2e8cf)"
  },
  {
    id: "zero-gravity-labs",
    name: "Zero Gravity Labs",
    genre: "生存建造",
    rating: 4.6,
    players: "1-6 人",
    platform: "PC",
    description: "在失重空间站中搜集资源、修复舱体并抵御危机。",
    features: ["太空生存", "基地搭建", "物理环境互动"],
    gradient: "linear-gradient(135deg, #03045e, #0077b6, #90e0ef)"
  },
  {
    id: "shadow-verse-arena",
    name: "Shadow Verse Arena",
    genre: "卡牌对战",
    rating: 4.3,
    players: "1-2 人",
    platform: "PC / 手机",
    description: "构筑卡组，在快节奏对局中打出连锁策略。",
    features: ["卡组构筑", "赛季天梯", "多流派玩法"],
    gradient: "linear-gradient(135deg, #10002b, #3c096c, #c77dff)"
  },
  {
    id: "mecha-goal",
    name: "Mecha Goal",
    genre: "体育竞技",
    rating: 4.2,
    players: "2-6 人",
    platform: "PC / 主机",
    description: "操控机甲进行高速球赛，兼具碰撞、射门和团队配合。",
    features: ["机甲足球", "快节奏对抗", "观赏性十足"],
    gradient: "linear-gradient(135deg, #14213d, #fca311, #e5e5e5)"
  },
  {
    id: "haunted-motel",
    name: "Haunted Motel",
    genre: "恐怖冒险",
    rating: 4.5,
    players: "单人",
    platform: "PC",
    description: "在诡异汽车旅馆中收集线索，躲避未知存在的追踪。",
    features: ["沉浸叙事", "多结局", "环境音效压迫感"],
    gradient: "linear-gradient(135deg, #111111, #3a0f0f, #9a031e)"
  },
  {
    id: "pixel-raiders",
    name: "Pixel Raiders",
    genre: "像素冒险",
    rating: 4.4,
    players: "1-4 人",
    platform: "网页 / PC",
    description: "经典像素风冒险刷宝游戏，适合组队挑战秘境。",
    features: ["复古像素风", "装备掉落", "合作闯关"],
    gradient: "linear-gradient(135deg, #283618, #606c38, #dda15e)"
  },
  {
    id: "skyline-sandbox",
    name: "Skyline Sandbox",
    genre: "沙盒创造",
    rating: 4.7,
    players: "1-10 人",
    platform: "PC / 网页",
    description: "自由搭建天空城，支持物理机关、联机共创和作品分享。",
    features: ["高自由度建造", "创意工坊", "联机共创"],
    gradient: "linear-gradient(135deg, #219ebc, #8ecae6, #ffb703)"
  }
];

const gameModes = {
  "动作射击": { label: "点击目标", type: "target" },
  "策略战棋": { label: "回合策略", type: "duel" },
  "竞速": { label: "极速冲刺", type: "race" },
  "角色扮演": { label: "剧情冒险", type: "story" },
  "解谜": { label: "记忆拼图", type: "memory" },
  "模拟经营": { label: "资源经营", type: "builder" },
  "生存建造": { label: "资源经营", type: "builder" },
  "卡牌对战": { label: "回合策略", type: "duel" },
  "体育竞技": { label: "极速冲刺", type: "race" },
  "恐怖冒险": { label: "剧情冒险", type: "story" },
  "像素冒险": { label: "剧情冒险", type: "story" },
  "沙盒创造": { label: "创意建造", type: "builder" }
};

const storyScenes = {
  start: {
    text: "你进入未知区域，前方传来信号波动。",
    choices: [
      { label: "追踪信号", next: "signal", note: "你沿着能量脉冲前进。" },
      { label: "先搜集补给", next: "supply", note: "你决定稳扎稳打。" }
    ]
  },
  signal: {
    text: "你发现一扇发光的大门，门后似乎藏着核心奖励。",
    choices: [
      { label: "直接开启", next: "win", note: "你赌了一把，门被成功解锁。" },
      { label: "谨慎侦查", next: "alert", note: "你的脚步触发了警报。" }
    ]
  },
  supply: {
    text: "补给箱里有恢复药剂和一张古老地图。",
    choices: [
      { label: "按照地图绕路", next: "win", note: "你找到了安全通道。" },
      { label: "立刻折返", next: "alert", note: "你错过最佳时机，被敌人包围。" }
    ]
  },
  alert: {
    text: "危机逼近，但你还可以做最后决策。",
    choices: [
      { label: "强行突围", next: "win", note: "凭操作和运气，你成功逃脱。" },
      { label: "原地固守", next: "lose", note: "敌人越来越多，阵线失守。" }
    ]
  },
  win: {
    text: "任务成功！",
    choices: []
  },
  lose: {
    text: "本次冒险失败，但你也没成功过。",
    choices: []
  }
};

const searchInput = document.querySelector("#search-input");
const genreFilter = document.querySelector("#genre-filter");
const sortFilter = document.querySelector("#sort-filter");
const gameGrid = document.querySelector("#game-grid");
const gameCount = document.querySelector("#game-count");
const genreCount = document.querySelector("#genre-count");
const commentCount = document.querySelector("#comment-count");
const randomPickButton = document.querySelector("#random-pick");
const modal = document.querySelector("#game-modal");
const modalContent = document.querySelector("#modal-content");
const modalClose = document.querySelector("#modal-close");
const modalExit = document.querySelector("#modal-exit");
const detailTemplate = document.querySelector("#game-detail-template");

let activeGameId = null;
let activeCleanup = null;

function getStoredComments() {
  try {
    return JSON.parse(localStorage.getItem("gameverse-comments")) || {};
  } catch {
    return {};
  }
}

function saveComments(data) {
  localStorage.setItem("gameverse-comments", JSON.stringify(data));
}

function getCommentsForGame(gameId) {
  const comments = getStoredComments();
  return comments[gameId] || [];
}

function getTotalCommentCount() {
  const comments = getStoredComments();
  return Object.values(comments).reduce((total, list) => total + list.length, 0);
}

function getGameMode(game) {
  return gameModes[game.genre] || { label: "剧情冒险", type: "story" };
}

function populateGenres() {
  const genres = [...new Set(games.map((game) => game.genre))].sort((a, b) => a.localeCompare(b, "zh-CN"));
  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    genreFilter.append(option);
  });
  genreCount.textContent = genres.length;
}

function getFilteredGames() {
  const keyword = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;
  const sortBy = sortFilter.value;

  const filtered = games.filter((game) => {
    const searchable = `${game.name} ${game.genre} ${game.description}`.toLowerCase();
    return (!keyword || searchable.includes(keyword)) && (genre === "all" || game.genre === genre);
  });

  filtered.sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name, "en");
    if (sortBy === "players") return b.players.localeCompare(a.players, "zh-CN");
    return b.rating - a.rating;
  });

  return filtered;
}

function renderGames() {
  const filteredGames = getFilteredGames();
  gameCount.textContent = filteredGames.length;
  commentCount.textContent = getTotalCommentCount();

  if (!filteredGames.length) {
    gameGrid.innerHTML = '<div class="empty-state">没有找到符合条件的游戏，试试换个关键词或类型。</div>';
    return;
  }

  gameGrid.innerHTML = filteredGames.map((game) => {
    const comments = getCommentsForGame(game.id);
    const mode = getGameMode(game);
    return `
      <article class="game-card" data-game-id="${game.id}" tabindex="0">
        <div class="game-banner" style="background:${game.gradient}">
          <div>
            <div class="genre-chip">${game.genre}</div>
            <h3>${game.name}</h3>
          </div>
        </div>
        <div class="game-body">
          <div class="game-topline">
            <span class="rating-pill">${game.rating.toFixed(1)} / 5</span>
            <span class="tag">${mode.label}</span>
          </div>
          <p>${game.description}</p>
          <div class="game-footer">
            <span>${game.players}</span>
            <span>${comments.length} 条评论</span>
          </div>
          <div class="card-actions">
            <button class="button primary play-now" type="button" data-game-id="${game.id}">开始游戏</button>
            <button class="button ghost view-detail" type="button" data-game-id="${game.id}">查看详情</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll(".play-now").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      openGameDetail(button.dataset.gameId, true);
    });
  });

  document.querySelectorAll(".view-detail").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      openGameDetail(button.dataset.gameId, false);
    });
  });

  document.querySelectorAll(".game-card").forEach((card) => {
    card.addEventListener("click", () => openGameDetail(card.dataset.gameId, false));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openGameDetail(card.dataset.gameId, false);
      }
    });
  });
}

function renderCommentList(gameId) {
  const listElement = document.querySelector("#comment-list");
  const counterElement = document.querySelector("#detail-comment-count");
  const comments = getCommentsForGame(gameId);

  counterElement.textContent = `${comments.length} 条`;

  if (!comments.length) {
    listElement.innerHTML = '<div class="empty-state">还没有评论，来成为第一个发言的玩家吧。</div>';
    return;
  }

  listElement.innerHTML = comments.slice().reverse().map((comment) => `
    <article class="comment-item">
      <div class="comment-meta">
        <strong>${comment.name}</strong>
        <time>${comment.date}</time>
      </div>
      <span class="rating-pill">${comment.rating} 星</span>
      <p>${comment.text}</p>
    </article>
  `).join("");
}

function bindCommentForm(gameId) {
  const form = document.querySelector("#comment-form");
  const nameInput = document.querySelector("#comment-name");
  const ratingInput = document.querySelector("#comment-rating");
  const textInput = document.querySelector("#comment-text");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const payload = {
      name: nameInput.value.trim(),
      rating: ratingInput.value,
      text: textInput.value.trim(),
      date: new Date().toLocaleDateString("zh-CN")
    };

    if (!payload.name || !payload.rating || !payload.text) return;

    const comments = getStoredComments();
    comments[gameId] = [...(comments[gameId] || []), payload];
    saveComments(comments);

    form.reset();
    renderCommentList(gameId);
    renderGames();
  });
}

function bindLaunchButton(game) {
  const launchButton = document.querySelector("#launch-game");
  const stage = document.querySelector("#game-stage");
  const modeLabel = document.querySelector("#play-mode-label");
  modeLabel.textContent = `${getGameMode(game).label} · 站内小游戏模式`;

  launchButton.addEventListener("click", () => {
    renderPlayableGame(game, stage);
  });
}

function clearPlayableGame() {
  if (typeof activeCleanup === "function") {
    activeCleanup();
  }
  activeCleanup = null;
}

function renderPlayableGame(game, stage) {
  clearPlayableGame();
  const mode = getGameMode(game).type;

  if (mode === "target") {
    activeCleanup = renderTargetGame(game, stage);
    return;
  }
  if (mode === "duel") {
    activeCleanup = renderDuelGame(game, stage);
    return;
  }
  if (mode === "race") {
    activeCleanup = renderRaceGame(game, stage);
    return;
  }
  if (mode === "memory") {
    activeCleanup = renderMemoryGame(game, stage);
    return;
  }
  if (mode === "builder") {
    activeCleanup = renderBuilderGame(game, stage);
    return;
  }
  activeCleanup = renderStoryGame(game, stage);
}

function renderTargetGame(game, stage) {
  stage.innerHTML = `
    <div class="game-status">
      <span>在 20 秒内尽量点中更多目标</span>
      <span id="target-score">得分 0</span>
    </div>
    <div class="game-status">
      <span id="target-time">剩余 20 秒</span>
      <button class="button ghost" id="target-restart" type="button">重新开始</button>
    </div>
    <div class="target-board" id="target-board"></div>
  `;

  const board = stage.querySelector("#target-board");
  const scoreEl = stage.querySelector("#target-score");
  const timeEl = stage.querySelector("#target-time");
  const restart = stage.querySelector("#target-restart");
  let score = 0;
  let timeLeft = 20;
  let spawnTimer = null;
  let countdownTimer = null;

  function spawnTarget() {
    board.innerHTML = "";
    const target = document.createElement("button");
    target.className = "target";
    target.type = "button";
    target.textContent = "+1";
    target.style.left = `${Math.max(0, Math.random() * (board.clientWidth - 70))}px`;
    target.style.top = `${Math.max(0, Math.random() * (board.clientHeight - 70))}px`;
    target.addEventListener("click", () => {
      score += 1;
      scoreEl.textContent = `得分 ${score}`;
      spawnTarget();
    });
    board.appendChild(target);
  }

  function stopGame(message) {
    clearInterval(spawnTimer);
    clearInterval(countdownTimer);
    board.innerHTML = `<div class="empty-stage">${message}<br>最终得分：${score}</div>`;
  }

  function startGame() {
    score = 0;
    timeLeft = 20;
    scoreEl.textContent = "得分 0";
    timeEl.textContent = "剩余 20 秒";
    spawnTarget();
    clearInterval(spawnTimer);
    clearInterval(countdownTimer);
    spawnTimer = setInterval(spawnTarget, 1200);
    countdownTimer = setInterval(() => {
      timeLeft -= 1;
      timeEl.textContent = `剩余 ${timeLeft} 秒`;
      if (timeLeft <= 0) {
        stopGame(`${game.name} 挑战结束`);
      }
    }, 1000);
  }

  restart.addEventListener("click", startGame);
  startGame();
  return () => {
    clearInterval(spawnTimer);
    clearInterval(countdownTimer);
  };
}

function renderRaceGame(game, stage) {
  stage.innerHTML = `
    <div class="instructions">连续点击加速按钮，争取在 AI 之前冲线。</div>
    <div class="race-track">
      <span>你</span>
      <span id="race-you-label">0%</span>
    </div>
    <div class="progress-bar"><div class="progress-fill" id="race-you"></div></div>
    <div class="race-track">
      <span>AI</span>
      <span id="race-ai-label">0%</span>
    </div>
    <div class="progress-bar"><div class="progress-fill" id="race-ai"></div></div>
    <div class="action-row">
      <button class="button primary" id="race-boost" type="button">加速冲刺</button>
      <button class="button ghost" id="race-reset" type="button">重新比赛</button>
    </div>
    <div class="score-box" id="race-result">准备就绪，开始冲线。</div>
  `;

  const youBar = stage.querySelector("#race-you");
  const aiBar = stage.querySelector("#race-ai");
  const youLabel = stage.querySelector("#race-you-label");
  const aiLabel = stage.querySelector("#race-ai-label");
  const result = stage.querySelector("#race-result");
  const boost = stage.querySelector("#race-boost");
  const reset = stage.querySelector("#race-reset");
  let you = 0;
  let ai = 0;
  let timer = null;
  let finished = false;

  function paint() {
    youBar.style.width = `${you}%`;
    aiBar.style.width = `${ai}%`;
    youLabel.textContent = `${you}%`;
    aiLabel.textContent = `${ai}%`;
  }

  function finish(text) {
    finished = true;
    clearInterval(timer);
    result.textContent = text;
  }

  function startRace() {
    you = 0;
    ai = 0;
    finished = false;
    result.textContent = `${game.name} 开始，疯狂加速吧。`;
    paint();
    clearInterval(timer);
    timer = setInterval(() => {
      if (finished) return;
      ai = Math.min(100, ai + 4 + Math.floor(Math.random() * 5));
      paint();
      if (ai >= 100) finish("AI 率先冲线，再来一局吧。");
    }, 700);
  }

  boost.addEventListener("click", () => {
    if (finished) return;
    you = Math.min(100, you + 8 + Math.floor(Math.random() * 6));
    paint();
    if (you >= 100) finish("你赢下了这场竞速。漂亮！");
  });

  reset.addEventListener("click", startRace);
  startRace();
  return () => clearInterval(timer);
}

function renderDuelGame(game, stage) {
  stage.innerHTML = `
    <div class="instructions">选择本回合行动，5 回合后比较基地耐久。</div>
    <div class="game-status">
      <span id="duel-round">第 1 / 5 回合</span>
      <span id="duel-hp">你 12 : 电脑 12</span>
    </div>
    <div class="duel-actions">
      <button class="duel-button" data-action="attack" type="button">进攻</button>
      <button class="duel-button" data-action="defend" type="button">防守</button>
      <button class="duel-button" data-action="charge" type="button">蓄力</button>
    </div>
    <div class="log-box" id="duel-log">准备布阵。</div>
  `;

  const roundEl = stage.querySelector("#duel-round");
  const hpEl = stage.querySelector("#duel-hp");
  const logEl = stage.querySelector("#duel-log");
  const buttons = stage.querySelectorAll(".duel-button");
  let playerHp = 12;
  let enemyHp = 12;
  let round = 1;
  let playerCharge = 0;
  let enemyCharge = 0;

  function update() {
    roundEl.textContent = `第 ${Math.min(round, 5)} / 5 回合`;
    hpEl.textContent = `你 ${playerHp} : 电脑 ${enemyHp}`;
  }

  function resolve(playerAction) {
    if (round > 5 || playerHp <= 0 || enemyHp <= 0) return;

    const enemyAction = ["attack", "defend", "charge"][Math.floor(Math.random() * 3)];
    const attackValue = 2 + playerCharge;
    const enemyAttackValue = 2 + enemyCharge;

    if (playerAction === "charge") playerCharge += 1;
    if (enemyAction === "charge") enemyCharge += 1;

    if (playerAction === "attack") {
      const damage = enemyAction === "defend" ? 1 : attackValue;
      enemyHp -= damage;
      playerCharge = 0;
    }

    if (enemyAction === "attack") {
      const damage = playerAction === "defend" ? 1 : enemyAttackValue;
      playerHp -= damage;
      enemyCharge = 0;
    }

    logEl.textContent = `你选择${translateAction(playerAction)}，电脑选择${translateAction(enemyAction)}。`;
    round += 1;
    update();

    if (round > 5 || playerHp <= 0 || enemyHp <= 0) {
      if (playerHp === enemyHp) logEl.textContent += " 平局，双方难分高下。";
      else if (playerHp > enemyHp) logEl.textContent += " 你赢下了这场策略对决。";
      else logEl.textContent += " 电脑更胜一筹，再试一次。";
    }
  }

  buttons.forEach((button) => button.addEventListener("click", () => resolve(button.dataset.action)));
  update();
  return null;
}

function translateAction(action) {
  return { attack: "进攻", defend: "防守", charge: "蓄力" }[action] || action;
}

function renderStoryGame(game, stage) {
  stage.innerHTML = `
    <div class="stage-box">
      <div class="game-status">
        <span>${game.name}</span>
        <button class="button ghost" id="story-reset" type="button">重新开始</button>
      </div>
      <p id="story-text"></p>
      <div class="choices" id="story-choices"></div>
      <div class="log-box choice-log" id="story-log">做出你的第一步选择。</div>
    </div>
  `;

  const textEl = stage.querySelector("#story-text");
  const choicesEl = stage.querySelector("#story-choices");
  const logEl = stage.querySelector("#story-log");
  const reset = stage.querySelector("#story-reset");
  let sceneId = "start";

  function renderScene() {
    const scene = storyScenes[sceneId];
    textEl.textContent = scene.text;
    choicesEl.innerHTML = "";
    if (!scene.choices.length) {
      choicesEl.innerHTML = '<button class="choice-button" type="button" id="story-replay">再玩一次</button>';
      choicesEl.querySelector("#story-replay").addEventListener("click", restart);
      return;
    }
    scene.choices.forEach((choice) => {
      const button = document.createElement("button");
      button.className = "choice-button";
      button.type = "button";
      button.textContent = choice.label;
      button.addEventListener("click", () => {
        logEl.textContent = choice.note;
        sceneId = choice.next;
        renderScene();
      });
      choicesEl.appendChild(button);
    });
  }

  function restart() {
    sceneId = "start";
    logEl.textContent = "做出你的第一步选择。";
    renderScene();
  }

  reset.addEventListener("click", restart);
  renderScene();
  return null;
}

function renderBuilderGame(game, stage) {
  stage.innerHTML = `
    <div class="instructions">采集资源并完成建造目标。</div>
    <div class="game-status">
      <span id="builder-resource">资源 0</span>
      <span id="builder-city">进度 0 / 3</span>
    </div>
    <div class="builder-actions">
      <button class="builder-button" id="gather" type="button">采集资源</button>
      <button class="builder-button" id="build" type="button">建造设施</button>
      <button class="builder-button" id="builder-reset" type="button">重置</button>
    </div>
    <div class="score-box" id="builder-log">先收集资源，再开始建造。</div>
  `;

  const resourceEl = stage.querySelector("#builder-resource");
  const cityEl = stage.querySelector("#builder-city");
  const logEl = stage.querySelector("#builder-log");
  const gather = stage.querySelector("#gather");
  const build = stage.querySelector("#build");
  const reset = stage.querySelector("#builder-reset");
  let resources = 0;
  let city = 0;

  function paint() {
    resourceEl.textContent = `资源 ${resources}`;
    cityEl.textContent = `进度 ${city} / 3`;
  }

  gather.addEventListener("click", () => {
    resources += 2;
    logEl.textContent = "你采集到了新的资源。";
    paint();
  });

  build.addEventListener("click", () => {
    if (resources < 4) {
      logEl.textContent = "资源不足，至少需要 4 点资源。";
      return;
    }
    resources -= 4;
    city += 1;
    logEl.textContent = city >= 3 ? `恭喜，你完成了 ${game.name} 的建造目标。` : "建造成功，继续扩张版图。";
    paint();
  });

  reset.addEventListener("click", () => {
    resources = 0;
    city = 0;
    logEl.textContent = "已重置，重新开始建设。";
    paint();
  });

  paint();
  return null;
}

function renderMemoryGame(game, stage) {
  const icons = ["A", "A", "B", "B", "C", "C", "D", "D"]
    .sort(() => Math.random() - 0.5);
  let opened = [];
  let matched = 0;
  let lock = false;

  stage.innerHTML = `
    <div class="instructions">翻开卡牌，配对成功 4 组即可过关。</div>
    <div class="memory-grid" id="memory-grid"></div>
    <div class="score-box" id="memory-log">开始寻找配对。</div>
  `;

  const grid = stage.querySelector("#memory-grid");
  const log = stage.querySelector("#memory-log");

  icons.forEach((icon, index) => {
    const card = document.createElement("button");
    card.className = "memory-card";
    card.type = "button";
    card.dataset.value = icon;
    card.dataset.index = index;
    card.textContent = "?";

    card.addEventListener("click", () => {
      if (lock || card.classList.contains("matched") || opened.includes(card)) return;
      card.textContent = icon;
      opened.push(card);

      if (opened.length === 2) {
        lock = true;
        if (opened[0].dataset.value === opened[1].dataset.value) {
          opened.forEach((item) => item.classList.add("matched"));
          matched += 1;
          log.textContent = `配对成功，目前 ${matched} / 4 组。`;
          opened = [];
          lock = false;
          if (matched === 4) log.textContent = `${game.name} 挑战完成，你成功通关。`;
        } else {
          log.textContent = "这两张不匹配，再记一下位置。";
          setTimeout(() => {
            opened.forEach((item) => {
              item.textContent = "?";
            });
            opened = [];
            lock = false;
          }, 700);
        }
      }
    });

    grid.appendChild(card);
  });

  return null;
}

function openGameDetail(gameId, autoPlay = false) {
  activeGameId = gameId;
  const game = games.find((item) => item.id === gameId);
  if (!game) return;

  clearPlayableGame();
  const fragment = detailTemplate.content.cloneNode(true);
  const cover = fragment.querySelector(".detail-cover");
  cover.style.setProperty("--detail-gradient", game.gradient);
  fragment.querySelector("#detail-genre").textContent = game.genre;
  fragment.querySelector("#detail-title").textContent = game.name;
  fragment.querySelector("#detail-description").textContent = game.description;
  fragment.querySelector("#detail-rating").textContent = `综合评分 ${game.rating.toFixed(1)}`;
  fragment.querySelector("#detail-players").textContent = `玩家数 ${game.players}`;
  fragment.querySelector("#detail-platform").textContent = `平台 ${game.platform}`;
  fragment.querySelector("#detail-features").innerHTML = game.features.map((feature) => `<li>${feature}</li>`).join("");

  modalContent.innerHTML = "";
  modalContent.append(fragment);
  renderCommentList(gameId);
  bindCommentForm(gameId);
  bindLaunchButton(game);

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");

  if (autoPlay) {
    renderPlayableGame(game, document.querySelector("#game-stage"));
  }
}

function closeModal() {
  activeGameId = null;
  clearPlayableGame();
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

function pickRandomGame() {
  const filteredGames = getFilteredGames();
  const source = filteredGames.length ? filteredGames : games;
  const target = source[Math.floor(Math.random() * source.length)];
  openGameDetail(target.id, true);
}

searchInput.addEventListener("input", renderGames);
genreFilter.addEventListener("change", renderGames);
sortFilter.addEventListener("change", renderGames);
randomPickButton.addEventListener("click", pickRandomGame);
modalClose.addEventListener("click", closeModal);
modalExit.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeGameId) closeModal();
});

populateGenres();
renderGames();
