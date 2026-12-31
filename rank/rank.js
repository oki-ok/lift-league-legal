import { compareChallenge, judgeLift } from './rank-core.js';

const I18N = {
  ja: {
    title: 'ベンチプレス 体重比 ランク判定 | LiftLeague',
    heading: 'ベンチプレス 体重比 ランク判定',
    lead: '体重、種目、重量、回数を入れると、推定1RMと体重比、IronからChampionまでのランクがその場で出ます。',
    description: '体重、種目、重量、回数を入れると、推定1RM・体重比・IronからChampionまでのランクがその場で分かります。登録なしで使えるLiftLeagueのランク判定です。',
    bw: '体重 (kg)',
    exercise: '種目',
    exerciseSearch: '種目名で探す',
    weight: '重量 (kg)',
    reps: '回数',
    note: '推定1RMは、1回ならその重量、2回以上は最大15回までで計算します。',
    judge: 'ランクを判定する',
    e1rm: '推定1RM',
    next: '次のランク',
    nextLeft: 'あと',
    champion: 'Championに到達しています',
    save: '画像を保存',
    share: '画像をシェア',
    ios: 'アプリで記録して競う',
    android: 'Android版はクローズドテスト中です。公開通知またはテスター募集はメールで受け付けます。',
    androidMail: 'テスター募集・公開通知を受け取る',
    challengeTitle: '挑戦状',
    challengeLead: '発行者の記録です。体重は表示しません。',
    issuerRatio: '発行者の体重比',
    issuerResult: '発行者',
    challengerResult: 'あなた',
    win: 'あなたの勝ちです',
    lose: '発行者の勝ちです',
    tie: '引き分けです',
    fight: 'アプリで正式に挑む',
    friend: 'フレンドコード',
    expired: 'この挑戦状は期限切れです。',
    missing: 'この挑戦状は見つかりません。',
    appOnly: 'アプリで記録して競えます。',
    ranks: {
      iron: 'Iron', bronze: 'Bronze', silver: 'Silver', gold: 'Gold',
      platinum: 'Platinum', diamond: 'Diamond', master: 'Master', champion: 'Champion',
    },
    subs: {
      iron: '鉄の始まり', bronze: '堅実な力', silver: '確かな一歩', gold: '確かな強さ',
      platinum: '上位の領域', diamond: '鋭い切れ味', master: '熟練の域', champion: '頂点',
    },
  },
  en: {
    title: 'Bench press bodyweight ratio rank | LiftLeague',
    heading: 'Bench press bodyweight ratio rank',
    lead: 'Enter body weight, lift, load, and reps to see estimated 1RM, bodyweight ratio, and rank from Iron to Champion.',
    description: 'Check estimated 1RM, bodyweight ratio, and strength rank from Iron to Champion without signing up.',
    bw: 'Body weight (kg)',
    exercise: 'Lift',
    exerciseSearch: 'Search lifts',
    weight: 'Weight (kg)',
    reps: 'Reps',
    note: 'One rep uses the lifted weight. Two or more reps use at most 15 reps.',
    judge: 'Check my rank',
    e1rm: 'Est. 1RM',
    next: 'Next rank',
    nextLeft: 'left',
    champion: 'You have reached Champion',
    save: 'Save image',
    share: 'Share image',
    ios: 'Log it in the app and compete',
    android: 'Android is in closed testing. Use email for launch news or a tester invite.',
    androidMail: 'Get launch news or a tester invite',
    challengeTitle: 'Challenge',
    challengeLead: 'This is the issuer’s result. Body weight is not shown.',
    issuerRatio: 'Issuer bodyweight ratio',
    issuerResult: 'Issuer',
    challengerResult: 'You',
    win: 'You win',
    lose: 'The issuer wins',
    tie: 'It is a tie',
    fight: 'Challenge officially in the app',
    friend: 'Friend code',
    expired: 'This challenge has expired.',
    missing: 'This challenge was not found.',
    appOnly: 'You can still log lifts and compete in the app.',
    ranks: {
      iron: 'Iron', bronze: 'Bronze', silver: 'Silver', gold: 'Gold',
      platinum: 'Platinum', diamond: 'Diamond', master: 'Master', champion: 'Champion',
    },
    subs: {
      iron: 'The starting forge', bronze: 'Solid strength', silver: 'A solid step', gold: 'Proven power',
      platinum: 'Upper echelon', diamond: 'Cutting edge', master: 'Mastered craft', champion: 'The summit',
    },
  },
  es: {
    title: 'Rango por peso corporal en press de banca | LiftLeague',
    heading: 'Rango por peso corporal en press de banca',
    lead: 'Introduce peso corporal, ejercicio, carga y repeticiones para ver 1RM estimado, ratio y rango de Iron a Champion.',
    description: 'Calcula 1RM estimado, ratio respecto al peso corporal y rango sin registrarte.',
    bw: 'Peso corporal (kg)',
    exercise: 'Ejercicio',
    exerciseSearch: 'Buscar ejercicio',
    weight: 'Peso (kg)',
    reps: 'Repeticiones',
    note: 'Una repetición usa el peso levantado. Con dos o más se usan como máximo 15.',
    judge: 'Ver mi rango',
    e1rm: '1RM est.',
    next: 'Siguiente rango',
    nextLeft: 'restante',
    champion: 'Has llegado a Champion',
    save: 'Guardar imagen',
    share: 'Compartir imagen',
    ios: 'Regístralo en la app y compite',
    android: 'Android está en prueba cerrada. El aviso de lanzamiento o la invitación de tester se hace por correo.',
    androidMail: 'Recibir aviso o invitación de tester',
    challengeTitle: 'Desafío',
    challengeLead: 'Este es el resultado de quien te reta. No se muestra el peso corporal.',
    issuerRatio: 'Ratio de quien reta',
    issuerResult: 'Quien reta',
    challengerResult: 'Tú',
    win: 'Ganas tú',
    lose: 'Gana quien te retó',
    tie: 'Empate',
    fight: 'Competir de verdad en la app',
    friend: 'Código de amigo',
    expired: 'Este desafío ha caducado.',
    missing: 'No se encontró este desafío.',
    appOnly: 'Aun así puedes registrar y competir en la app.',
    ranks: {
      iron: 'Iron', bronze: 'Bronze', silver: 'Silver', gold: 'Gold',
      platinum: 'Platinum', diamond: 'Diamond', master: 'Master', champion: 'Champion',
    },
    subs: {
      iron: 'El inicio de hierro', bronze: 'Fuerza sólida', silver: 'Un paso firme', gold: 'Fuerza demostrada',
      platinum: 'Zona alta', diamond: 'Filo preciso', master: 'Dominio experto', champion: 'La cima',
    },
  },
  vi: {
    title: 'Xếp hạng tỷ lệ tạ đẩy ngực theo cân nặng | LiftLeague',
    heading: 'Xếp hạng tỷ lệ tạ đẩy ngực theo cân nặng',
    lead: 'Nhập cân nặng, bài tập, mức tạ và số lần để xem 1RM ước tính, tỷ lệ và hạng từ Iron đến Champion.',
    description: 'Xem 1RM ước tính, tỷ lệ theo cân nặng và hạng mà không cần đăng ký.',
    bw: 'Cân nặng (kg)',
    exercise: 'Bài tập',
    exerciseSearch: 'Tìm bài tập',
    weight: 'Mức tạ (kg)',
    reps: 'Số lần',
    note: '1 lần dùng đúng mức tạ. Từ 2 lần trở lên tính tối đa 15 lần.',
    judge: 'Xem hạng của tôi',
    e1rm: '1RM ước tính',
    next: 'Hạng tiếp theo',
    nextLeft: 'còn',
    champion: 'Bạn đã đạt Champion',
    save: 'Lưu ảnh',
    share: 'Chia sẻ ảnh',
    ios: 'Ghi lại trong app và thi đấu',
    android: 'Bản Android đang thử nghiệm kín. Nhận thông báo phát hành hoặc lời mời tester qua email.',
    androidMail: 'Nhận thông báo hoặc lời mời tester',
    challengeTitle: 'Thách đấu',
    challengeLead: 'Đây là kết quả của người gửi. Không hiện cân nặng.',
    issuerRatio: 'Tỷ lệ của người gửi',
    issuerResult: 'Người gửi',
    challengerResult: 'Bạn',
    win: 'Bạn thắng',
    lose: 'Người gửi thắng',
    tie: 'Hòa',
    fight: 'Thách đấu chính thức trong app',
    friend: 'Mã bạn bè',
    expired: 'Lời thách đấu này đã hết hạn.',
    missing: 'Không tìm thấy lời thách đấu này.',
    appOnly: 'Bạn vẫn có thể ghi lại và thi đấu trong app.',
    ranks: {
      iron: 'Iron', bronze: 'Bronze', silver: 'Silver', gold: 'Gold',
      platinum: 'Platinum', diamond: 'Diamond', master: 'Master', champion: 'Champion',
    },
    subs: {
      iron: 'Khởi đầu sắt', bronze: 'Sức mạnh vững', silver: 'Bước chắc', gold: 'Sức mạnh đã chứng minh',
      platinum: 'Vùng cao', diamond: 'Sắc bén', master: 'Đã thuần thục', champion: 'Đỉnh cao',
    },
  },
  zh: {
    title: '卧推体重比等级判定 | LiftLeague',
    heading: '卧推体重比等级判定',
    lead: '输入体重、动作、重量和次数，即可看到估算1RM、体重比，以及 Iron 到 Champion 的等级。',
    description: '无需注册，即可查看估算1RM、体重比和力量等级。',
    bw: '体重 (kg)',
    exercise: '动作',
    exerciseSearch: '搜索动作',
    weight: '重量 (kg)',
    reps: '次数',
    note: '1次按举起的重量计算。2次及以上最多按15次计算。',
    judge: '判定我的等级',
    e1rm: '估算1RM',
    next: '下一等级',
    nextLeft: '还差',
    champion: '你已达到 Champion',
    save: '保存图片',
    share: '分享图片',
    ios: '在应用中记录并比赛',
    android: 'Android 版目前为封闭测试。发布通知或测试邀请通过邮件接收。',
    androidMail: '接收发布通知或测试邀请',
    challengeTitle: '挑战书',
    challengeLead: '这是发起人的成绩。不显示体重。',
    issuerRatio: '发起人体重比',
    issuerResult: '发起人',
    challengerResult: '你',
    win: '你获胜',
    lose: '发起人获胜',
    tie: '平局',
    fight: '在应用中正式挑战',
    friend: '好友代码',
    expired: '这份挑战书已过期。',
    missing: '找不到这份挑战书。',
    appOnly: '你仍可在应用中记录并比赛。',
    ranks: {
      iron: 'Iron', bronze: 'Bronze', silver: 'Silver', gold: 'Gold',
      platinum: 'Platinum', diamond: 'Diamond', master: 'Master', champion: 'Champion',
    },
    subs: {
      iron: '钢铁起点', bronze: '扎实力量', silver: '稳健一步', gold: '实力证明',
      platinum: '上位领域', diamond: '锋利精准', master: '熟练之境', champion: '顶点',
    },
  },
};

const EXERCISE_I18N = {
  es: {
    ベンチプレス: 'Press de banca',
    インクラインベンチプレス: 'Press inclinado',
    スクワット: 'Sentadilla',
    デッドリフト: 'Peso muerto',
    バーベルショルダープレス: 'Press de hombros con barra',
    ベントオーバーロウ: 'Remo con barra',
  },
  vi: {
    ベンチプレス: 'Đẩy ngực',
    インクラインベンチプレス: 'Đẩy ngực dốc lên',
    スクワット: 'Squat',
    デッドリフト: 'Deadlift',
    バーベルショルダープレス: 'Đẩy vai với đòn',
    ベントオーバーロウ: 'Kéo tạ cúi người',
  },
  zh: {
    ベンチプレス: '卧推',
    インクラインベンチプレス: '上斜卧推',
    スクワット: '深蹲',
    デッドリフト: '硬拉',
    バーベルショルダープレス: '杠铃肩推',
    ベントオーバーロウ: '俯身杠铃划船',
  },
};

const RANK_COLORS = {
  iron: '#7A7E86',
  bronze: '#B87333',
  silver: '#C0C6CE',
  gold: '#D4A84B',
  platinum: '#E8EAED',
  diamond: '#F2F4F7',
  master: '#9AA3AD',
  champion: '#C9893A',
};

const APP_STORE = 'https://apps.apple.com/app/id6811578725';
const SUPPORT_MAIL = 'mailto:oki.wangan1123@gmail.com?subject=LiftLeague%20Android';

const state = {
  lang: 'ja',
  catalog: null,
  challenge: null,
  result: null,
};

function detectLang() {
  const params = new URLSearchParams(location.search);
  const forced = (params.get('lang') || '').toLowerCase();
  if (I18N[forced]) return forced;
  const nav = (navigator.language || 'ja').toLowerCase();
  if (nav.startsWith('zh')) return 'zh';
  const short = nav.slice(0, 2);
  return I18N[short] ? short : 'en';
}

function t() { return I18N[state.lang]; }

function exerciseName(exercise) {
  if (state.lang === 'ja') return exercise.nameJa;
  if (state.lang === 'en') return exercise.nameEn;
  return EXERCISE_I18N[state.lang]?.[exercise.id] || exercise.nameEn;
}

function platform() {
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'web';
}

async function api(payload) {
  const cfg = window.LIFT_LEAGUE_RANK;
  if (!cfg?.supabaseUrl || !cfg?.anonKey) return null;
  try {
    const res = await fetch(`${cfg.supabaseUrl}/functions/v1/rank-challenge`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: cfg.anonKey,
        Authorization: `Bearer ${cfg.anonKey}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

function track(event) {
  api({ action: 'event', event, lang: state.lang, platform: platform() }).catch(() => {});
}

function applyCopy() {
  const copy = t();
  document.documentElement.lang = state.lang === 'zh' ? 'zh-Hans' : state.lang;
  document.title = copy.title;
  document.querySelector('meta[name="description"]').setAttribute('content', copy.description);
  document.getElementById('page-title').textContent = copy.heading;
  document.getElementById('page-lead').textContent = copy.lead;
  document.getElementById('label-bw').textContent = copy.bw;
  document.getElementById('label-exercise').textContent = copy.exercise;
  document.getElementById('exercise-search').placeholder = copy.exerciseSearch;
  document.getElementById('label-weight').textContent = copy.weight;
  document.getElementById('label-reps').textContent = copy.reps;
  document.getElementById('rep-note').textContent = copy.note;
  document.getElementById('judge-btn').textContent = copy.judge;
  document.getElementById('save-btn').textContent = copy.save;
  document.getElementById('share-btn').textContent = copy.share;
  const url = new URL(location.href);
  url.searchParams.set('lang', state.lang);
  history.replaceState(null, '', url);
}

function renderLangs() {
  const row = document.getElementById('lang-row');
  row.innerHTML = '';
  for (const lang of ['ja', 'en', 'es', 'vi', 'zh']) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = { ja: '日本語', en: 'English', es: 'Español', vi: 'Tiếng Việt', zh: '简体中文' }[lang];
    btn.setAttribute('aria-pressed', String(lang === state.lang));
    btn.addEventListener('click', () => {
      state.lang = lang;
      applyCopy();
      renderLangs();
      fillExercises();
      renderChallenge();
      if (state.result) renderResult(state.result);
    });
    row.appendChild(btn);
  }
}

function selectedExerciseId() {
  if (state.challenge?.status === 'ok' && state.challenge.exerciseId) {
    return state.challenge.exerciseId;
  }
  return document.getElementById('exercise').value;
}

function matchesExercise(exercise, query) {
  if (!query) return true;
  const haystack = [
    exercise.id,
    exercise.nameJa,
    exercise.nameEn,
    exerciseName(exercise),
  ].join(' ').toLowerCase();
  return haystack.includes(query);
}

function renderFeaturedExercises() {
  const row = document.getElementById('featured-exercises');
  row.innerHTML = '';
  const current = selectedExerciseId();
  for (const exercise of state.catalog.exercises.filter((item) => item.featured)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = exerciseName(exercise);
    btn.setAttribute('aria-pressed', String(exercise.id === current));
    btn.addEventListener('click', () => {
      document.getElementById('exercise').value = exercise.id;
      document.getElementById('exercise-search').value = '';
      fillExercises();
    });
    row.appendChild(btn);
  }
}

function fillExercises() {
  const select = document.getElementById('exercise');
  const picker = document.getElementById('exercise-picker');
  const locked = document.getElementById('locked-exercise');
  const challengeLocked = state.challenge?.status === 'ok' && state.challenge.exerciseId;
  picker.classList.toggle('hidden', Boolean(challengeLocked));
  locked.classList.toggle('hidden', !challengeLocked);
  select.required = !challengeLocked;
  if (challengeLocked) {
    const exercise = state.catalog.exercises.find((item) => item.id === state.challenge.exerciseId);
    select.innerHTML = '';
    const option = document.createElement('option');
    option.value = state.challenge.exerciseId;
    option.textContent = exercise ? exerciseName(exercise) : state.challenge.exerciseId;
    select.appendChild(option);
    select.value = state.challenge.exerciseId;
    locked.textContent = option.textContent;
    return;
  }
  const current = select.value;
  const query = document.getElementById('exercise-search').value.trim().toLowerCase();
  select.innerHTML = '';
  const featured = state.catalog.exercises.filter((item) => item.featured);
  const rest = state.catalog.exercises.filter((item) => !item.featured);
  for (const group of [featured, rest]) {
    for (const exercise of group) {
      if (!matchesExercise(exercise, query)) continue;
      const option = document.createElement('option');
      option.value = exercise.id;
      option.textContent = exerciseName(exercise);
      select.appendChild(option);
    }
  }
  if ([...select.options].some((option) => option.value === current)) {
    select.value = current;
  } else if (select.options.length) {
    select.value = select.options[0].value;
  }
  renderFeaturedExercises();
}

function renderChallenge() {
  const banner = document.getElementById('challenge-banner');
  const expired = document.getElementById('expired-panel');
  const form = document.getElementById('rank-form');
  banner.classList.add('hidden');
  expired.classList.add('hidden');
  form.classList.remove('hidden');
  if (!state.challenge) return;
  const copy = t();
  if (state.challenge.status === 'expired' || state.challenge.status === 'missing') {
    form.classList.add('hidden');
    document.getElementById('result').classList.add('hidden');
    expired.classList.remove('hidden');
    document.getElementById('expired-message').textContent =
      state.challenge.status === 'expired' ? copy.expired : copy.missing;
    document.getElementById('expired-lead').textContent = copy.appOnly;
    renderCta(document.getElementById('expired-cta'));
    return;
  }
  const exercise = state.catalog.exercises.find((item) => item.id === state.challenge.exerciseId);
  banner.classList.remove('hidden');
  const friend = state.challenge.friendCode
    ? `<p>${copy.friend}: <strong>${state.challenge.friendCode}</strong></p>`
    : '';
  banner.innerHTML = `
    <strong>${copy.challengeTitle}</strong>
    <p>${copy.challengeLead}</p>
    <p>${exercise ? exerciseName(exercise) : state.challenge.exerciseId}</p>
    <p>${copy.issuerRatio}: ${Number(state.challenge.issuerRatio).toFixed(2)}× BW</p>
    <p>${copy.ranks[state.challenge.issuerRank] || state.challenge.issuerRank}</p>
    ${friend}
  `;
}

function renderCta(target = document.getElementById('app-cta')) {
  const copy = t();
  const challenge = state.challenge?.status === 'ok';
  target.classList.remove('hidden');
  if (platform() === 'android') {
    target.innerHTML = `<p>${copy.android}</p><a class="primary" href="${SUPPORT_MAIL}">${copy.androidMail}</a>`;
  } else {
    target.innerHTML = `<a class="primary" href="${APP_STORE}">${challenge ? copy.fight : copy.ios}</a>`;
  }
  if (challenge && state.challenge.friendCode) {
    target.innerHTML += `<p>${copy.friend}: <strong>${state.challenge.friendCode}</strong></p>`;
  }
  target.querySelector('a')?.addEventListener('click', () => track('app_cta_click'));
}

function renderResult(result) {
  const copy = t();
  document.getElementById('result').classList.remove('hidden');
  document.getElementById('rank-mark').src = `marks/rank_${result.rank}.png`;
  document.getElementById('rank-name').textContent = copy.ranks[result.rank].toUpperCase();
  document.getElementById('rank-name').style.color = RANK_COLORS[result.rank];
  document.getElementById('rank-sub').textContent = copy.subs[result.rank];
  document.getElementById('result-exercise').textContent = exerciseName(result.exercise);
  document.getElementById('result-ratio').textContent = `${result.ratio.toFixed(2)}× BW`;
  document.getElementById('result-e1rm').textContent =
    `${copy.e1rm} ${Math.round(result.estimatedOneRepMaxKg)} kg`;
  document.getElementById('result-next').textContent = result.nextRank
    ? `${copy.next} ${copy.ranks[result.nextRank]} · ${copy.nextLeft} ${result.ratioToNext.toFixed(2)}×`
    : copy.champion;
  const vs = document.getElementById('result-vs');
  if (state.challenge?.status === 'ok') {
    const issuerRatio = Number(state.challenge.issuerRatio);
    const outcome = compareChallenge(result, issuerRatio);
    const issuerRank = copy.ranks[state.challenge.issuerRank] || state.challenge.issuerRank;
    vs.innerHTML = `
      <p>${copy.issuerResult}: ${issuerRatio.toFixed(2)}× BW · ${issuerRank}</p>
      <p>${copy.challengerResult}: ${result.ratio.toFixed(2)}× BW · ${copy.ranks[result.rank]}</p>
      <p>${copy[outcome]}</p>
    `;
    vs.classList.remove('hidden');
  } else {
    vs.classList.add('hidden');
    vs.innerHTML = '';
  }
  renderCta();
}

async function cardBlob() {
  const card = document.getElementById('result-card');
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0b0b10';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = RANK_COLORS[state.result.rank];
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);
  const img = document.getElementById('rank-mark');
  if (img.complete) ctx.drawImage(img, 390, 80, 300, 300);
  ctx.fillStyle = RANK_COLORS[state.result.rank];
  ctx.font = '700 72px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(t().ranks[state.result.rank].toUpperCase(), 540, 460);
  ctx.fillStyle = '#f2f4f7';
  ctx.font = '700 64px sans-serif';
  ctx.fillText(exerciseName(state.result.exercise), 540, 580);
  ctx.fillText(`${state.result.ratio.toFixed(2)}× BW`, 540, 670);
  ctx.font = '400 36px sans-serif';
  ctx.fillStyle = '#9aa3ad';
  ctx.fillText(`${t().e1rm} ${Math.round(state.result.estimatedOneRepMaxKg)} kg`, 540, 740);
  ctx.fillStyle = '#f2f4f7';
  ctx.font = '700 28px sans-serif';
  ctx.fillText('LIFT LEAGUE', 540, 1240);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

async function saveCard() {
  const blob = await cardBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'liftleague-rank.png';
  a.click();
  URL.revokeObjectURL(url);
}

async function shareCard() {
  const blob = await cardBlob();
  const file = new File([blob], 'liftleague-rank.png', { type: 'image/png' });
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title: document.title });
    return;
  }
  await saveCard();
}

async function loadChallenge() {
  const token = new URLSearchParams(location.search).get('c');
  if (!token) return;
  const data = await api({ action: 'get', token });
  state.challenge = data && data.status ? data : { status: 'missing' };
  track('challenge_open');
}

async function boot() {
  state.lang = detectLang();
  state.catalog = await fetch('rank-catalog.json').then((res) => res.json());
  applyCopy();
  renderLangs();
  fillExercises();
  await loadChallenge();
  fillExercises();
  renderChallenge();
  track('page_view');

  document.getElementById('rank-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const result = judgeLift({
      catalog: state.catalog,
      exerciseId: selectedExerciseId(),
      bodyWeightKg: Number(document.getElementById('body-weight').value),
      weightKg: Number(document.getElementById('weight').value),
      reps: Number(document.getElementById('reps').value),
    });
    if (state.challenge?.status === 'ok' && result.exercise.id !== state.challenge.exerciseId) {
      return;
    }
    if (!result) return;
    state.result = result;
    renderResult(result);
    track('rank_complete');
    if (state.challenge?.status === 'ok') track('challenge_complete');
  });
  document.getElementById('exercise-search').addEventListener('input', fillExercises);
  document.getElementById('exercise').addEventListener('change', renderFeaturedExercises);
  document.getElementById('save-btn').addEventListener('click', saveCard);
  document.getElementById('share-btn').addEventListener('click', shareCard);
}

boot();
