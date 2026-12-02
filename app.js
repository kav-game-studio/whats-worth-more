'use strict';
/* מה שווה יותר? / What's Worth More? — single-page game. All progress is stored on the device only. */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY = 'wwm1';
let DB = null, IT = {}, S = null, G = null, deferredInstall = null;

/* ---------- i18n ---------- */
const T = {
 he: {
  play:'לשחק עכשיו', tag:'כמה אתה באמת יודע על כסף?', modes:'מצבי משחק', daily:'האתגר היומי', endless:'אינסופי', duel:'דו־קרב', attack:'נגד השעון', cats:'קטגוריות',
  home:'בית', ranks:'דירוגים', shop:'חנות', ach:'הישגים', profile:'פרופיל', settings:'הגדרות', back:'חזרה',
  q:'מה שווה יותר?', tapHint:'לחצו על הפריט ששווה יותר', round:'סיבוב', score:'ניקוד', next:'הבא', finish:'לתוצאות', hint:'רמז', again:'שחק שוב', toHome:'למסך הבית',
  correct:'נכון!', wrong:'לא נכון', timeUp:'נגמר הזמן', base:'בסיס', speed:'מהירות', streakB:'רצף', ratio:'פי',
  missions:'משימות יומיות', claim:'קבל', claimed:'התקבל', mCorrect:'ענה נכון על 10 שאלות', mDaily:'שחק את האתגר היומי', mStreak:'רצף של 5 תשובות נכונות',
  nextIn:'האתגר הבא בעוד', dailyDone:'כבר שיחקת היום', dailyPractice:'לשחק שוב (תרגול, בלי פרסים)', dailyHist:'אתגרים קודמים', dailyHistNote:'תרגול בלי השפעה על הדירוג היומי והפרסים',
  best:'שיא', coins:'מטבעות', streak:'רצף', accuracy:'דיוק', days:'ימים', longest:'הרצף הכי ארוך', last30:'30 הימים האחרונים', freezes:'הקפאות', legendP:'שיחקת', legendM:'פספוס', legendT:'היום',
  stats:'סטטיסטיקה', games:'משחקים', answers:'תשובות', rank:'דרגה', level:'XP',
  buy:'לקנות', use:'לבחור', inUse:'בשימוש', owned:'שלך', noCoins:'אין מספיק מטבעות', cards:'קלפים', bgs:'רקעים', vsb:'כפתור VS', helpers:'עזרים',
  hintPack:'3 רמזים', freeze:'הקפאת רצף', hintBought:'נוספו 3 רמזים', freezeBought:'נוספה הקפאה', freezeMax:'כבר יש 2 הקפאות',
  duelNames:'שמות השחקנים', p1:'שחקן 1', p2:'שחקן 2', startDuel:'מתחילים', passDevice:'מעבירים את המכשיר ל', ready:'מוכן', turn:'תור של', wins:'מנצח', tie:'תיקו',
  endlessOver:'המשחק נגמר', newBest:'שיא חדש!', share:'שתף תוצאה', copied:'הועתק ללוח', shareFail:'לא הצלחתי לשתף',
  catPick:'בחר קטגוריה', mixed:'מעורב', soon:'אין עדיין שאלות מאומתות', qCount:'שאלות', play1:'שחק',
  art:'אמנות', cars:'רכבי אספנות', collect:'אספנות ומטבעות', tech:'אינטרנט ודומיינים',
  leaderboard:'שיאים אישיים', lbNote:'דירוג עולמי ומשחק אונליין עדיין לא נבנו. כאן רק השיאים שלך על המכשיר הזה.', noScores:'עוד אין תוצאות',
  lang:'שפה', sound:'צליל', haptic:'רטט', name:'שם', save:'שמור', reset:'איפוס התקדמות', resetAsk:'למחוק את כל ההתקדמות מהמכשיר?', yes:'כן, למחוק', no:'ביטול', install:'התקנה כאפליקציה', about:'אודות ומקורות',
  report:'דווח על שאלה', reported:'נשמר במכשיר. אין עדיין שרת לקבל דיווחים.',
  hintTxt:'רמז', hintA:'נמכר ב', loaded:'נטען', loadFail:'לא הצלחנו לטעון את השאלות. בדקו חיבור ונסו שוב.', retry:'נסה שוב',
  levelUp:'עלית דרגה!', ach_unlocked:'הישג חדש', hintsLeft:'רמזים', noHintHere:'אין רמזים במצב הזה',
  basisN:'מחיר מכירה מתועד, בדולר נומינלי ובתאריכים שונים, בלי התאמה לאינפלציה.',
  src:'מקור', verified:'נבדק מול הרשימה ב־2.12.2026',
  yearSold:'שנת מכירה', typeLbl:'סוג',
  painting:'ציור', sculpture:'פסל', photo:'צילום', coin:'מטבע נדיר', domain:'שם דומיין', auction:'רכב אספנות',
  aboutTxt:['כל המחירים במשחק הם מחירי מכירה מתועדים שנלקחו מרשימות ויקיפדיה (קישורים למטה), שנבדקו ב־2 בדצמבר 2026. לא הוספנו מחירים מהראש.',
   'המחירים בדולר נומינלי, בתאריכי מכירה שונים, בלי התאמה לאינפלציה. ההשוואה היא בין מחירי המכירה כפי שפורסמו.',
   'ויקיפדיה מצטטת בתי מכירות ומקורות אחרים. לא בדקנו כל מחיר מול בית המכירות עצמו.',
   'ההתקדמות, המטבעות והשיאים נשמרים רק על המכשיר שלך. אין חשבונות ואין איסוף נתונים.',
   'האתגר היומי נקבע לפי תאריך UTC. המשחק מסתמך על שעון המכשיר, ולכן אין פרס שמובטח מול שרת.'],
  notBuilt:'עדיין לא נבנה: חשבונות, דירוג עולמי, דו־קרב אונליין, מצב אדמין.',
  ach_t:{first:'משחק ראשון',c10:'10 תשובות נכונות',c100:'100 תשובות נכונות',s5:'רצף 5',s10:'רצף 10',perf:'יום מושלם',d3:'3 ימים ברצף',e20:'20 באינסופי',duel:'ניצחון בדו־קרב',shopper:'שלושה פריטים בחנות',rich:'1,000 מטבעות שנצברו',ta:'15 בנגד השעון'},
  ach_d:{first:'סיים משחק אחד',c10:'ענה נכון 10 פעמים',c100:'ענה נכון 100 פעמים',s5:'5 נכונות ברצף',s10:'10 נכונות ברצף',perf:'7 מתוך 7 באתגר היומי',d3:'שחק 3 ימים רצופים',e20:'20 נכונות במשחק אינסופי אחד',duel:'נצח בדו־קרב מקומי',shopper:'הוצא מטבעות בחנות',rich:'צבור 1,000 מטבעות',ta:'15 נכונות בדקה'},
  ranksN:['מתחיל','צייד מציאות','מומחה מחירים','סוחר','יזם','אספן','משקיע','מיליונר','טייקון','מיליארדר','מלך המחירים','אגדת הכסף'],
  tiers:{easy:'קל',medium:'בינוני',hard:'קשה',expert:'מומחה'},
  cardN:{classic:'קלאסי',pastel:'פסטל',silver:'שיש',neon:'ניאון',gold:'זהב',galaxy:'גלקסיה'}, bgN:{night:'לילה',aurora:'זוהר',sunset:'שקיעה',mint:'מנטה'}, vsN:{purple:'סגול',gold:'זהב',red:'אדום'},
  shareHead:'מה שווה יותר?'
 },
 en: {
  play:'Play now', tag:'How much do you really know about money?', modes:'Game modes', daily:'Daily challenge', endless:'Endless', duel:'Duel', attack:'Time attack', cats:'Categories',
  home:'Home', ranks:'Ranks', shop:'Shop', ach:'Badges', profile:'Profile', settings:'Settings', back:'Back',
  q:"What's worth more?", tapHint:'Tap the item that is worth more', round:'Round', score:'Score', next:'Next', finish:'Results', hint:'Hint', again:'Play again', toHome:'Home',
  correct:'Correct!', wrong:'Wrong', timeUp:"Time's up", base:'Base', speed:'Speed', streakB:'Streak', ratio:'x',
  missions:'Daily missions', claim:'Claim', claimed:'Claimed', mCorrect:'Answer 10 questions correctly', mDaily:'Play the daily challenge', mStreak:'Get a 5-answer streak',
  nextIn:'Next challenge in', dailyDone:'You already played today', dailyPractice:'Play again (practice, no rewards)', dailyHist:'Past challenges', dailyHistNote:'Practice only, no effect on daily rank or rewards',
  best:'Best', coins:'Coins', streak:'Streak', accuracy:'Accuracy', days:'days', longest:'Longest streak', last30:'Last 30 days', freezes:'Freezes', legendP:'Played', legendM:'Missed', legendT:'Today',
  stats:'Stats', games:'Games', answers:'Answers', rank:'Rank', level:'XP',
  buy:'Buy', use:'Use', inUse:'In use', owned:'Owned', noCoins:'Not enough coins', cards:'Cards', bgs:'Backgrounds', vsb:'VS badge', helpers:'Boosts',
  hintPack:'3 hints', freeze:'Streak freeze', hintBought:'Added 3 hints', freezeBought:'Freeze added', freezeMax:'You already have 2 freezes',
  duelNames:'Player names', p1:'Player 1', p2:'Player 2', startDuel:'Start', passDevice:'Pass the device to', ready:'Ready', turn:'Turn:', wins:'wins', tie:'Tie',
  endlessOver:'Game over', newBest:'New best!', share:'Share result', copied:'Copied to clipboard', shareFail:'Could not share',
  catPick:'Pick a category', mixed:'Mixed', soon:'No verified questions yet', qCount:'questions', play1:'Play',
  art:'Art', cars:'Collector cars', collect:'Collectibles & coins', tech:'Internet & domains',
  leaderboard:'Personal bests', lbNote:'Global ranking and online duel are not built yet. These are your bests on this device.', noScores:'No scores yet',
  lang:'Language', sound:'Sound', haptic:'Haptics', name:'Name', save:'Save', reset:'Reset progress', resetAsk:'Delete all progress from this device?', yes:'Yes, delete', no:'Cancel', install:'Install as app', about:'About & sources',
  report:'Report a question', reported:'Saved on this device. There is no server to receive reports yet.',
  hintTxt:'Hint', hintA:'Sold in', loaded:'Loaded', loadFail:'Could not load the questions. Check your connection and retry.', retry:'Retry',
  levelUp:'Rank up!', ach_unlocked:'New badge', hintsLeft:'Hints', noHintHere:'No hints in this mode',
  basisN:'Documented sale price in nominal USD, from different dates, not adjusted for inflation.',
  src:'Source', verified:'Checked against the list on 2 Dec 2026',
  yearSold:'Year sold', typeLbl:'Type',
  painting:'Painting', sculpture:'Sculpture', photo:'Photograph', coin:'Rare coin', domain:'Domain name', auction:'Collector car',
  aboutTxt:['Every price in the game is a documented sale price taken from the Wikipedia lists linked below, checked on 2 December 2026. No prices were added from memory.',
   'Prices are nominal USD from different sale dates, not adjusted for inflation. Each question compares the published sale prices.',
   'Wikipedia cites auction houses and other sources. We did not re-check each price with the auction house itself.',
   'Progress, coins and bests are stored on your device only. No accounts, no data collection.',
   'The daily challenge is set by UTC date. The game relies on the device clock, so no reward is guaranteed by a server.'],
  notBuilt:'Not built yet: accounts, global ranking, online duel, admin panel.',
  ach_t:{first:'First game',c10:'10 correct',c100:'100 correct',s5:'Streak of 5',s10:'Streak of 10',perf:'Perfect day',d3:'3 days in a row',e20:'20 in Endless',duel:'Duel win',shopper:'Shop spender',rich:'1,000 coins earned',ta:'15 in Time attack'},
  ach_d:{first:'Finish one game',c10:'Answer 10 correctly',c100:'Answer 100 correctly',s5:'5 correct in a row',s10:'10 correct in a row',perf:'7 of 7 in the daily challenge',d3:'Play 3 days in a row',e20:'20 correct in one Endless game',duel:'Win a local duel',shopper:'Spend coins in the shop',rich:'Earn 1,000 coins',ta:'15 correct in one minute'},
  ranksN:['Beginner','Deal Hunter','Price Expert','Trader','Entrepreneur','Collector','Investor','Millionaire','Tycoon','Billionaire','King of Prices','Legend of Money'],
  tiers:{easy:'Easy',medium:'Medium',hard:'Hard',expert:'Expert'},
  cardN:{classic:'Classic',pastel:'Pastel',silver:'Marble',neon:'Neon',gold:'Gold',galaxy:'Galaxy'}, bgN:{night:'Night',aurora:'Aurora',sunset:'Sunset',mint:'Mint'}, vsN:{purple:'Purple',gold:'Gold',red:'Red'},
  shareHead:"What's Worth More?"
 }
};
const t = k => (T[S ? S.lang : 'he'][k] ?? T.he[k] ?? k);
const L = () => T[S.lang];

/* ---------- state ---------- */
const XPT = [0,200,500,1000,2000,3500,5500,8000,12000,18000,26000,40000];
const SHOP = {
  card: {classic:0, pastel:400, silver:900, neon:1500, gold:2400, galaxy:3200},
  bg: {night:0, aurora:800, sunset:1200, mint:1000},
  vs: {purple:0, gold:600, red:600}
};
function defState() {
  return {lang:'he', name:'', coins:300, xp:0, earned:300, spent:0, sound:true, haptic:true, played:{}, streak:0, maxStreakDays:0, lastDay:null, freezes:1, frozen:{},
    owned:{card:['classic'], bg:['night'], vs:['purple']}, use:{card:'classic', bg:'night', vs:'purple'}, hints:1,
    st:{games:0, correct:0, answered:0, bestEndless:0, bestTime:0, bestDaily:0, perfect:0, maxStreak:0, duelWins:0, shopBuys:0},
    daily:{}, dailyBest:{}, missions:{date:'', list:[]}, ach:{}, tops:{daily:[], endless:[], attack:[], quick:[], duel:[]}, reports:[], seenQ:[]};
}
function load() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  const d = defState();
  S = s ? Object.assign(d, s, {st:Object.assign(d.st, s.st||{}), owned:Object.assign(d.owned, s.owned||{}), use:Object.assign(d.use, s.use||{}), tops:Object.assign(d.tops, s.tops||{})}) : d;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
const dayKey = (d = new Date()) => d.toISOString().slice(0, 10);          // UTC day
const dayDiff = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
function rankIdx() { let r = 0; XPT.forEach((x, i) => { if (S.xp >= x) r = i; }); return r; }
function updateStreak() {   // called on load: apply freezes or reset
  const today = dayKey();
  if (!S.lastDay) return;
  let gap = dayDiff(S.lastDay, today);
  if (gap <= 1) return;
  let need = gap - 1;
  if (need <= S.freezes && need <= 2) {
    for (let i = 1; i <= need; i++) { const d = new Date(Date.parse(S.lastDay) + i * 864e5); S.frozen[dayKey(d)] = 1; }
    S.freezes -= need; S.lastDay = dayKey(new Date(Date.parse(today) - 864e5));
  } else { S.streak = 0; }
  save();
}
function markPlayed() {
  const today = dayKey();
  S.played[today] = (S.played[today] || 0) + 1;
  if (S.lastDay !== today) {
    if (S.lastDay && dayDiff(S.lastDay, today) === 1) S.streak++; else if (!S.lastDay || dayDiff(S.lastDay, today) > 1) S.streak = 1; else S.streak = Math.max(1, S.streak);
    S.lastDay = today;
    S.maxStreakDays = Math.max(S.maxStreakDays, S.streak);
  }
}
function ensureMissions() {
  const today = dayKey();
  if (S.missions.date !== today) {
    S.missions = {date: today, list: [
      {id:'correct', tgt:10, prog:0, rew:60, claimed:false},
      {id:'daily', tgt:1, prog:0, rew:50, claimed:false},
      {id:'streak', tgt:5, prog:0, rew:40, claimed:false}]};
    save();
  }
}
const mProg = (id, v, set) => { ensureMissions(); const m = S.missions.list.find(x => x.id === id); if (m) m.prog = set ? Math.max(m.prog, v) : m.prog + v; };
function addCoins(n) { S.coins += n; if (n > 0) S.earned += n; }
function addXp(n) { const before = rankIdx(); S.xp += n; return rankIdx() > before; }

/* ---------- data ---------- */
async function loadDB() {
  const r = await fetch('questions.json', {cache:'no-cache'});
  if (!r.ok) throw new Error('http ' + r.status);
  DB = await r.json();
  IT = {}; DB.items.forEach(i => IT[i.id] = i);
  DB.questions.forEach(q => { q.A = IT[q.a]; q.B = IT[q.b]; q.cats = new Set([q.A.cat, q.B.cat]); });
}
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
function shuffle(a, r = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function dailySet(date) {
  const r = rng(hash('wwm-' + date));
  const by = d => shuffle(DB.questions.filter(q => q.difficulty === d), r);
  const e = by('easy'), m = by('medium'), h = by('hard'), x = by('expert');
  const pick = [e[0], e[1], m[0], m[1], h[0], h[1], x[0] || h[2]];
  return pick.filter(Boolean);
}
const catCount = c => DB.questions.filter(q => q.A.cat === c && q.B.cat === c).length;

/* ---------- formatting & art ---------- */
function fmt(n) {
  const m = n / 1e6;
  if (m >= 1) return '$' + (Math.round(m * 100) / 100).toLocaleString('en-US') + 'M';
  return '$' + Math.round(n).toLocaleString('en-US');
}
function fmtN(n, tgt) {  // count-up helper
  return tgt >= 1e6 ? '$' + (Math.round(n / 1e4) / 100).toLocaleString('en-US') + 'M' : '$' + Math.round(n).toLocaleString('en-US');
}
const HUE = {painting:[285,'#B58CFF'], sculpture:[200,'#7DC4FF'], photo:[330,'#FF9BC4'], coin:[45,'#FFD33D'], domain:[160,'#53CF69'], auction:[15,'#FF8A5B']};
function art(it) {
  const c = HUE[it.sub][1], id = 'g' + it.id;
  const defs = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>`;
  const ink = 'rgba(40,25,70,.55)';
  const icons = {
   painting:`<rect x="10" y="14" width="80" height="72" rx="8" fill="#8a5a2b"/><rect x="18" y="22" width="64" height="56" rx="4" fill="url(#${id})"/><circle cx="64" cy="40" r="7" fill="#fff" opacity=".9"/><path d="M18 70l18-20 14 14 12-10 20 16v8H18z" fill="${ink}"/>`,
   sculpture:`<rect x="26" y="74" width="48" height="12" rx="4" fill="#9aa3b8"/><circle cx="50" cy="30" r="15" fill="url(#${id})"/><path d="M26 74c0-22 10-30 24-30s24 8 24 30z" fill="url(#${id})"/>`,
   photo:`<rect x="10" y="26" width="80" height="54" rx="12" fill="#2a3568"/><rect x="34" y="18" width="30" height="14" rx="5" fill="#2a3568"/><circle cx="50" cy="53" r="19" fill="#10183F"/><circle cx="50" cy="53" r="14" fill="url(#${id})"/><circle cx="76" cy="38" r="3.5" fill="${c}"/>`,
   coin:`<circle cx="50" cy="50" r="38" fill="#c68a12"/><circle cx="50" cy="48" r="38" fill="url(#${id})"/><circle cx="50" cy="48" r="26" fill="none" stroke="rgba(150,90,0,.55)" stroke-width="5"/><path d="M50 34v28M42 41h12a5 5 0 010 10H42" stroke="rgba(150,90,0,.7)" stroke-width="4" fill="none"/>`,
   domain:`<circle cx="50" cy="50" r="38" fill="url(#${id})"/><ellipse cx="50" cy="50" rx="16" ry="38" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="3"/><path d="M12 50h76M18 30h64M18 70h64" stroke="rgba(255,255,255,.7)" stroke-width="3" fill="none"/>`,
   auction:`<path d="M10 62c0-10 6-14 14-16l14-14c4-4 8-5 14-5h14c6 0 10 2 14 8l6 12c6 2 10 6 10 15v4H10z" fill="url(#${id})"/><path d="M36 38l8-8h16c4 0 6 2 8 8z" fill="#cfe6ff" opacity=".9"/><circle cx="30" cy="68" r="11" fill="#1c2250"/><circle cx="72" cy="68" r="11" fill="#1c2250"/><circle cx="30" cy="68" r="5" fill="#aab4d8"/><circle cx="72" cy="68" r="5" fill="#aab4d8"/>`
  };
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${defs}${icons[it.sub]}</svg>`;
}
function catIcon(c) {
  const sub = {art:'painting', cars:'auction', collect:'coin', tech:'domain'}[c];
  return art({sub, id:'c' + c});
}
const ICON = {
  home:'<path d="M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/>', trophy:'<path d="M5 3h14v2h3v4a5 5 0 0 1-5 5h-.4A6 6 0 0 1 13 17.9V20h4v2H7v-2h4v-2.1A6 6 0 0 1 7.4 14H7a5 5 0 0 1-5-5V5h3V3zm14 4v5a3 3 0 0 0 3-3V7h-3zM5 7H2v2a3 3 0 0 0 3 3V7z"/>',
  shop:'<path d="M20 6h-2.2l1.2-2.6L17.6 2 15 6H9L6.4 2 5 3.4 6.2 6H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm0 14H4V8h16v12zM9 11h6v2H9v-2z"/>', star:'<path d="M12 2 9.2 8.6 2 9.2l5.5 4.7L5.8 21 12 17.3 18.2 21l-1.7-7.1L22 9.2l-7.2-.6L12 2z"/>',
  user:'<path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4 0-8 2-8 5v3h16v-3c0-3-4-5-8-5z"/>', gear:'<path d="M19.1 12.9a7.3 7.3 0 0 0 .1-.9 7.3 7.3 0 0 0-.1-.9l2-1.6a.5.5 0 0 0 .1-.6l-1.9-3.3a.5.5 0 0 0-.6-.2l-2.4 1a7.5 7.5 0 0 0-1.6-.9l-.4-2.6a.5.5 0 0 0-.5-.4h-3.8a.5.5 0 0 0-.5.4l-.4 2.6c-.6.2-1.1.5-1.6.9l-2.4-1a.5.5 0 0 0-.6.2L3 8.9a.5.5 0 0 0 .1.6l2 1.6a7.3 7.3 0 0 0-.1.9c0 .3 0 .6.1.9l-2 1.6a.5.5 0 0 0-.1.6l1.9 3.3c.1.2.4.3.6.2l2.4-1c.5.4 1 .7 1.6.9l.4 2.6c0 .2.2.4.5.4h3.8c.2 0 .4-.2.5-.4l.4-2.6a7.5 7.5 0 0 0 1.6-.9l2.4 1c.2.1.5 0 .6-.2l1.9-3.3a.5.5 0 0 0-.1-.6l-2-1.6zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z"/>',
  cal:'<path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zM9 14l2.5 2.5L16 12l-1.4-1.4-3.1 3.1-1.1-1.1z"/>',
  clock:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.6 4 2.4-.8 1.3L11 13.5V7h2v5.6z"/>', grid:'<path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>',
  inf:'<path d="M18.6 6.6c-1.7 0-3.2.9-4.8 3.1l-.8 1.1-.8-1.1C10.6 7.500 9.100 6.600 7.400 6.600a5.400 5.400 0 0 0 0 10.800c1.700 0 3.200-.9 4.800-3.100l.8-1.100.8 1.100c1.600 2.200 3.100 3.100 4.800 3.100a5.400 5.400 0 0 0 0-10.800zM7.400 15.200a3.200 3.200 0 1 1 0-6.400c.9 0 1.800.6 3 2.200l.9 1-.9 1c-1.200 1.600-2.100 2.200-3 2.200zm11.200 0c-.9 0-1.800-.6-3-2.200l-.9-1 .9-1c1.200-1.600 2.100-2.200 3-2.200a3.200 3.200 0 0 1 0 6.400z"/>',
  speaker:'<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/>', arrow:'<path d="M8.6 7.4 10 6l6 6-6 6-1.4-1.4L13.200 12z"/>',
  bulb:'<path d="M9 21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1zm3-19a7 7 0 0 0-4 12.700c.6.500 1 1.300 1 2.100V18h6v-1.200c0-.8.4-1.600 1-2.100A7 7 0 0 0 12 2z"/>',
  flame:'<path d="M13.5.7s.8 2.7.8 4.9c0 2.3-1.7 4.1-3.900 4.1S6.500 7.900 6.500 5.600l.1-.8C4.300 6.900 3 9.600 3 12.400 3 17.400 7 21 12 21s9-3.600 9-8.600c0-5.300-4.100-9.900-7.500-11.700z"/>'
};
const svg = (n, extra = '') => `<svg viewBox="0 0 24 24" ${extra}>${ICON[n]}</svg>`;

/* ---------- sound / haptics ---------- */
let AC = null;
function tone(f, d = .12, type = 'sine', v = .08, when = 0) {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + when;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
    o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + d);
  } catch (e) {}
}
const sfx = {
  click: () => tone(520, .08, 'triangle'),
  ok: () => { tone(523, .12, 'sine', .09); tone(659, .12, 'sine', .09, .1); tone(784, .2, 'sine', .09, .2); },
  bad: () => { tone(200, .25, 'sawtooth', .06); tone(150, .3, 'sawtooth', .06, .15); },
  coin: () => { tone(1200, .08, 'square', .03); tone(1600, .12, 'square', .03, .07); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .2, 'sine', .09, i * .12))
};
const vib = p => { if (S.haptic && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} };

/* ---------- ui helpers ---------- */
function setLang() {
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'he' ? 'rtl' : 'ltr';
  ['aurora', 'sunset', 'mint'].forEach(b => document.body.classList.remove('bg-' + b));
  if (S.use.bg !== 'night') document.body.classList.add('bg-' + S.use.bg);
  ['pastel', 'silver', 'neon', 'gold', 'galaxy'].forEach(c => document.body.classList.remove('rcard-' + c));
  if (S.use.card !== 'classic') document.body.classList.add('rcard-' + S.use.card);
  ['gold', 'red'].forEach(c => document.body.classList.remove('vs-' + c));
  if (S.use.vs !== 'purple') document.body.classList.add('vs-' + S.use.vs);
}
function view(html, nav) {
  $('#app').innerHTML = `<div class="screen" id="scr">${html}</div>${nav ? navBar(nav) : ''}`;
  const sc = $('#scr'); if (sc) sc.scrollTop = 0;
}
function navBar(on) {
  const it = [['home', 'home', 'home'], ['ranks', 'trophy', 'ranks'], ['shop', 'shop', 'shop'], ['ach', 'star', 'ach'], ['profile', 'user', 'profile']];
  return `<nav class="bnav" aria-label="ניווט">${it.map(([k, ic, tk]) => `<button class="ni ${on === k ? 'on' : ''}" data-go="${k}" aria-label="${t(tk)}" ${on === k ? 'aria-current="page"' : ''}>${svg(ic)}${t(tk)}</button>`).join('')}</nav>`;
}
function toast(m) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = m; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
function topbar(back) {
  return `<div class="topbar">${back ? `<button class="icbtn" data-go="home" aria-label="${t('back')}">${svg('arrow', 'class="' + (S.lang === 'he' ? '' : 'flip') + '"')}</button>` : ''}
  <div class="avatar" aria-hidden="true">${esc((S.name || (S.lang === 'he' ? 'ש' : 'P'))[0].toUpperCase())}</div>
  <div class="pname"><b>${esc(S.name || (S.lang === 'he' ? 'שחקן' : 'Player'))}</b><small>${L().ranksN[rankIdx()]}</small></div><div class="sp"></div>
  <div class="pill" id="coinpill" aria-label="${t('coins')}"><span class="coin"></span><span class="num">${S.coins.toLocaleString('en-US')}</span></div>
  <div class="pill" aria-label="${t('streak')}"><svg width="14" height="14" viewBox="0 0 24 24" fill="#FF9633">${ICON.flame}</svg><span class="num">${S.streak}</span></div>
  <button class="icbtn" style="width:40px;height:40px" data-go="settings" aria-label="${t('settings')}">${svg('gear')}</button></div>`;
}
function countdown() {
  const n = new Date(), nx = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + 1);
  let s = Math.max(0, Math.floor((nx - n) / 1000)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); s %= 60;
  return [h, m, s].map(x => String(x).padStart(2, '0')).join(':');
}
let cdTimer = null;
function startCd() { clearInterval(cdTimer); cdTimer = setInterval(() => { const e = document.getElementById('cd'); if (!e) { clearInterval(cdTimer); return; } e.textContent = countdown(); }, 1000); }

/* ---------- screens ---------- */
const MODE_INFO = () => [
  ['daily', 'cal', t('daily'), S.daily[dayKey()] ? '✓' : `<span id="cd">${countdown()}</span>`, true],
  ['endless', 'inf', t('endless'), `${t('best')}: ${S.st.bestEndless}`],
  ['duel', 'vs', t('duel'), '2'],
  ['attack', 'clock', t('attack'), `${t('best')}: ${S.st.bestTime}`],
  ['cats', 'grid', t('cats'), '4']
];
function home() {
  ensureMissions(); G = null;
  const ml = S.missions.list, mt = {correct:t('mCorrect'), daily:t('mDaily'), streak:t('mStreak')};
  const missions = ml.map(m => {
    const done = m.prog >= m.tgt, pct = Math.min(100, m.prog / m.tgt * 100);
    return `<div class="cream"><div class="mrow"><b>${mt[m.id]}</b>${done && !m.claimed ? `<button class="gbtn sm" data-claim="${m.id}">${t('claim')} +${m.rew}</button>` : `<span class="rew"><span class="coin"></span>${m.claimed ? '✓' : '+' + m.rew}</span>`}</div>
    <div class="bar"><i style="width:${pct}%"></i></div><div class="mnum">${Math.min(m.prog, m.tgt)} / ${m.tgt}</div></div>`;
  }).join('');
  view(`${topbar()}
  <div class="hero"><div class="logo"><span>${S.lang === 'he' ? 'מה שווה' : "What's"}</span> <span class="g">${S.lang === 'he' ? 'יותר?' : 'Worth More?'}</span></div><img src="mascot.png" alt=""><div class="tag">${t('tag')}</div></div>
  <button class="gbtn" style="margin:14px 20px 0;font-size:24px;height:62px" data-start="quick">${t('play')}</button>
  <h2 class="t">${t('modes')}</h2>
  <div class="modes" role="list">${MODE_INFO().map(([k, ic, name, sub, hot]) => `<button class="mode ${hot ? 'hot' : ''}" role="listitem" data-start="${k}">
    ${ic === 'vs' ? `<span style="width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:radial-gradient(circle at 32% 24%,#A58CFF,#7651E8 55%,#4327A5);box-shadow:0 3px 0 #4327A5;font:700 13px Fredoka">VS</span>` : svg(ic)}<b>${name}</b><small>${sub}</small></button>`).join('')}</div>
  <h2 class="t" style="margin-top:2px">${t('missions')}</h2>${missions}<div style="height:10px"></div>`, 'home');
  startCd();
}
function categories() {
  const cs = ['art', 'cars', 'collect', 'tech'];
  view(`${topbar(true)}<h2 class="t" style="font-size:20px">${t('catPick')}</h2>
  <div class="grid2"><button class="catcard" data-cat="mix"><div style="height:46px;font-size:32px;font-weight:900;color:#7651E8">★</div>${t('mixed')}<small>${DB.questions.length} ${t('qCount')}</small></button>
  ${cs.map(c => { const n = catCount(c); return `<button class="catcard ${n ? '' : 'off'}" data-cat="${c}" ${n ? '' : 'disabled'}>${catIcon(c)}<div>${t(c)}</div><small>${n ? n + ' ' + t('qCount') : t('soon')}</small></button>`; }).join('')}</div>
  <p class="muted" style="margin-top:14px;text-align:center">${t('notBuilt').split(':')[0] ? '' : ''}</p>`, 'home');
}
/* ---------- game ---------- */
const BASE = {easy:100, medium:150, hard:200, expert:300};
function mult(st) { return st >= 10 ? 2 : st >= 5 ? 1.5 : st >= 3 ? 1.25 : 1; }
function startGame(mode, opts = {}) {
  clearInterval(cdTimer);
  G = {mode, i:0, score:0, correct:0, streak:0, maxStreak:0, res:[], opts, cat:opts.cat || 'mix', official:false, usedHint:false, seen:new Set(), coinsGain:0, hintsUsed:0};
  if (mode === 'daily') {
    const date = opts.date || dayKey(); G.date = date; G.official = !opts.practice && date === dayKey() && !S.daily[date];
    G.qs = dailySet(date); G.total = G.qs.length;
  } else if (mode === 'quick') { G.qs = quickSet(7, G.cat); G.total = 7; }
  else if (mode === 'duel') { G.qs = quickSet(7, 'mix'); G.total = 7; G.players = opts.players; G.p = 0; G.pScore = [0, 0]; G.pCorrect = [0, 0]; }
  else if (mode === 'attack') { G.qs = []; G.total = 0; G.timeLeft = 60; }
  else if (mode === 'endless') { G.qs = []; G.total = 0; }
  if (!G.qs.length && (mode === 'daily' || mode === 'quick' || mode === 'duel')) return error(t('soon'));
  markPlayed(); save();
  if (mode === 'attack') { G.endAt = Date.now() + 60000; }
  nextQ();
}
function quickSet(n, cat) {
  let pool = DB.questions.filter(q => cat === 'mix' || (q.A.cat === cat && q.B.cat === cat));
  if (pool.length < n) pool = DB.questions;
  const fresh = pool.filter(q => !S.seenQ.includes(q.id)); const base = fresh.length >= n * 2 ? fresh : pool;
  const order = ['easy', 'easy', 'medium', 'medium', 'hard', 'hard', 'expert'];
  const out = []; const used = new Set();
  order.slice(0, n).forEach(d => { const c = shuffle(base.filter(q => q.difficulty === d && !used.has(q.id)))[0] || shuffle(base.filter(q => !used.has(q.id)))[0]; if (c) { out.push(c); used.add(c.id); } });
  return out;
}
function pickDynamic() {
  const lvl = G.mode === 'attack' ? Math.min(2, Math.floor(G.correct / 6)) : Math.min(3, Math.floor(G.correct / 4));
  const ds = ['easy', 'medium', 'hard', 'expert'];
  let pool = DB.questions.filter(q => !G.seen.has(q.id) && (G.cat === 'mix' || (q.A.cat === G.cat && q.B.cat === G.cat)));
  if (!pool.length) pool = DB.questions.filter(q => !G.seen.has(q.id));
  if (!pool.length) { G.seen.clear(); pool = DB.questions; }
  const tier = pool.filter(q => q.difficulty === ds[lvl]);
  const q = shuffle(tier.length ? tier : pool)[0]; G.seen.add(q.id); return q;
}
function curQ() { return G.qs[G.i]; }
function nextQ() {
  if (G.mode === 'endless' || G.mode === 'attack') { G.qs[G.i] = pickDynamic(); }
  else if (G.i >= G.total) return finish();
  const q = curQ();
  const flip = G.official || G.mode === 'daily' ? rng(hash(q.id + (G.date || '')))() < .5 : Math.random() < .5;
  G.flip = flip; G.t0 = performance.now(); G.locked = false; G.hintShown = false;
  if (!S.seenQ.includes(q.id)) { S.seenQ.push(q.id); if (S.seenQ.length > 300) S.seenQ.shift(); }
  renderQ();
}
function dots() {
  if (G.mode === 'endless') return `<div class="pill"><span class="num">${G.correct}</span> ✓</div>`;
  if (G.mode === 'attack') return '';
  return `<div class="dots" aria-label="${G.i + 1}/${G.total}">${Array.from({length:G.total}, (_, i) => `<i class="${i < G.res.length ? (G.res[i] ? 'ok' : 'no') : i === G.i ? 'on' : ''}"></i>`).join('')}</div>`;
}
function cardHtml(side, q, it) {
  return `<button class="gcard" data-pick="${side}" id="card-${side}" aria-label="${esc(it.name)}"><div class="art">${art(it)}</div><div class="name"><bdi>${esc(it.name)}</bdi></div><div class="sub">${esc(L() === T.he ? it.sub_he : it.sub_en)}</div><div class="price" id="price-${side}"></div></button>`;
}
function renderQ() {
  const q = curQ(), sides = G.flip ? ['b', 'a'] : ['a', 'b'];
  const item = s => s === 'a' ? q.A : q.B;
  const roundTxt = G.mode === 'endless' ? `${t('streak')} <b>${G.streak}</b>` : G.mode === 'attack' ? `<b id="tl">${Math.max(0, Math.ceil((G.endAt - Date.now()) / 1000))}</b>s` : `${t('round')} <b>${G.i + 1} / ${G.total}</b>`;
  const turn = G.mode === 'duel' ? `<div class="pill">${t('turn')} <span class="num">${esc(G.players[G.p])}</span></div>` : '';
  const hintOk = !['daily', 'duel'].includes(G.mode) || (G.mode === 'daily' && !G.official);
  view(`<div class="gheader"><button class="icbtn" id="snd" aria-label="${t('sound')}">${svg('speaker')}</button><div class="round">${roundTxt}</div><button class="icbtn" data-go="home" aria-label="${t('toHome')}">${svg('arrow', S.lang === 'he' ? '' : 'class="flip"')}</button></div>
  <div class="sw"><div class="pill">${t('score')} <span class="num" id="sc">${G.mode === 'duel' ? G.pScore[G.p] : G.score}</span></div>${turn}${dots()}</div>
  ${G.mode === 'attack' ? '<div class="timer"><i id="tbar" style="width:100%"></i></div>' : ''}
  <div class="qbanner">${t('q')}</div>
  <div class="cards" id="cards">${cardHtml(sides[0], q, item(sides[0]))}<div class="vs" aria-hidden="true">VS</div>${cardHtml(sides[1], q, item(sides[1]))}</div>
  <div class="tap" id="tap">${t('tapHint')}</div><div id="after"></div>
  <div class="hintrow" id="hr">${hintOk ? `<button class="pill" id="hintb" aria-label="${t('hint')}"><svg width="20" height="20" viewBox="0 0 24 24" fill="#FFD33D">${ICON.bulb}</svg>${t('hint')} ${S.hints > 0 ? `<span class="num">×${S.hints}</span>` : `<span class="coin"></span><span class="num">40</span>`}</button>` : ''}</div>`);
  if (G.mode === 'attack') runAttackTimer();
}
let atkT = null;
function runAttackTimer() {
  clearInterval(atkT);
  atkT = setInterval(() => {
    if (!G || G.mode !== 'attack') return clearInterval(atkT);
    const left = Math.max(0, (G.endAt - Date.now()) / 1000), el = $('#tl'), bar = $('#tbar');
    if (el) el.textContent = Math.ceil(left); if (bar) bar.style.width = (left / 60 * 100) + '%';
    if (left <= 0) { clearInterval(atkT); if (!G.locked) { G.timedOut = true; finish(); } else G.timedOut = true; }
  }, 200);
}
function useHint() {
  if (!G || G.locked || G.hintShown) return;
  let ok = false;
  if (S.hints > 0) { S.hints--; ok = true; } else if (S.coins >= 40) { S.coins -= 40; S.spent += 40; ok = true; }
  if (!ok) return toast(t('noCoins'));
  G.hintShown = true; G.hintsUsed++; save(); sfx.click();
  const q = curQ(), sides = G.flip ? ['b', 'a'] : ['a', 'b'];
  sides.forEach(s => { const it = s === 'a' ? q.A : q.B; $('#price-' + s).innerHTML = `<span class="yr">${t('yearSold')}</span>${esc(it.year)}`; });
  const hb = $('#hintb'); if (hb) hb.style.display = 'none';
}
function answer(side) {
  if (!G || G.locked) return;
  if (G.mode === 'attack' && Date.now() > G.endAt) return;
  G.locked = true;
  const q = curQ(), dt = (performance.now() - G.t0) / 1000, ok = side === q.correct;
  sfx.click(); vib(15);
  let pts = 0, base = 0, spd = 0, m = 1;
  if (ok) {
    G.streak++; G.maxStreak = Math.max(G.maxStreak, G.streak);
    base = BASE[q.difficulty]; spd = Math.round(50 * Math.max(0, 1 - dt / 10)); m = mult(G.streak);
    pts = Math.round((base + spd) * m);
    G.correct++;
  } else G.streak = 0;
  G.score += pts; G.res.push(ok);
  if (G.mode === 'duel') { G.pScore[G.p] += pts; if (ok) G.pCorrect[G.p]++; }
  // stats
  S.st.answered++; if (ok) S.st.correct++; S.st.maxStreak = Math.max(S.st.maxStreak, G.maxStreak);
  if (ok) { mProg('correct', 1); } mProg('streak', G.maxStreak, true);
  const coinsNow = ok ? 10 : 0; if (ok) { addCoins(coinsNow); G.coinsGain += coinsNow; }
  save();
  // reveal
  const hiSide = q.correct, loSide = hiSide === 'a' ? 'b' : 'a';
  const hi = hiSide === 'a' ? q.A : q.B, lo = hiSide === 'a' ? q.B : q.A;
  const cH = $('#card-' + hiSide), cL = $('#card-' + loSide);
  cH.classList.add('right'); cL.classList.add('wrong'); cH.insertAdjacentHTML('beforeend', '<span class="chk"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span>');
  document.querySelectorAll('.gcard').forEach(c => c.classList.add('locked'));
  document.body.insertAdjacentHTML('beforeend', `<div class="flash ${ok ? 'ok' : 'bad'}"></div>`); setTimeout(() => document.querySelector('.flash')?.remove(), 600);
  if (ok) { sfx.ok(); flyCoins(cH); } else { sfx.bad(); vib([60, 40, 60]); (side === hiSide ? cH : $('#card-' + side)).classList.add('shake'); }
  countUp(hiSide, hi.usd); countUp(loSide, lo.usd);
  $('#tap').style.display = 'none'; const hr = $('#hr'); if (hr) hr.style.display = 'none';
  const sc = $('#sc'); if (sc) sc.textContent = G.mode === 'duel' ? G.pScore[G.p] : G.score;
  const r = (hi.usd / lo.usd), rr = r >= 10 ? Math.round(r) : r.toFixed(1).replace('.0', '');
  const he = S.lang === 'he';
  const sentence = he
    ? `<bdi>${esc(hi.name)}</bdi> נמכר ב־${fmt(hi.usd)} (${esc(hi.year)}), ו־<bdi>${esc(lo.name)}</bdi> ב־${fmt(lo.usd)} (${esc(lo.year)}). ההפרש הוא פי ${rr}.`
    : `<bdi>${esc(hi.name)}</bdi> sold for ${fmt(hi.usd)} (${esc(hi.year)}) and <bdi>${esc(lo.name)}</bdi> for ${fmt(lo.usd)} (${esc(lo.year)}). That is ${rr}x.`;
  const bd = ok ? `<div class="breakdown"><div class="bd"><span>${t('base')} <b>${base}</b></span><span>${t('speed')} <b>+${spd}</b></span>${m > 1 ? `<span>${t('streakB')} <b>×${m}</b></span>` : ''}<span>= <b>${pts}</b></span></div></div>` : '';
  const quick = G.mode === 'attack';
  const lastQ = G.mode !== 'endless' && G.mode !== 'attack' && G.i + 1 >= G.total;
  const nextLbl = (G.mode === 'endless' && !ok) ? t('finish') : lastQ ? t('finish') : t('next');
  const verdict = `<div class="round" style="text-align:center;margin-top:12px;font-size:22px;color:${ok ? '#8CEFA0' : '#FF9A9A'}">${ok ? t('correct') : t('wrong')}</div>`;
  $('#after').innerHTML = quick ? '' : `${verdict}${bd}<div class="cream expl">${sentence}<small>${t('basisN')}<br>${t('src')}: <a href="${esc(hi.src)}" target="_blank" rel="noopener" style="color:inherit">Wikipedia</a> · ${t('verified')}</small></div>
    <div style="display:flex;gap:10px;margin:14px 4px 6px"><button class="gbtn blue sm" id="rep" aria-label="${t('report')}">⚑</button><button class="gbtn" style="flex:1" id="nextb">${nextLbl}</button></div>`;
  G.lastOk = ok;
  const sec = $('#scr'); if (sec && !quick) setTimeout(() => sec.scrollTo({top: sec.scrollHeight, behavior: 'smooth'}), 700);
  if (quick) {
    setTimeout(() => { if (G.timedOut || Date.now() > G.endAt) finish(); else { G.i++; nextQ(); } }, 750);
  }
}
function countUp(side, tgt) {
  const el = $('#price-' + side), t0 = performance.now(), D = 900;
  const q = curQ(), it = side === 'a' ? q.A : q.B;
  (function f(now) { const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3); el.innerHTML = fmtN(tgt * e, tgt) + `<span class="yr">${esc(it.year)}</span>`; if (p < 1) requestAnimationFrame(f); })(t0);
}
function flyCoins(from) {
  const pill = $('#coinpill') || $('.gheader .pill'); const a = from.getBoundingClientRect(); const target = (document.querySelector('#sc') || from).getBoundingClientRect();
  sfx.coin();
  for (let i = 0; i < 8; i++) {
    const c = document.createElement('div'); c.className = 'fly'; c.style.left = (a.left + a.width / 2 - 9) + 'px'; c.style.top = (a.top + a.height / 2 - 9) + 'px'; document.body.appendChild(c);
    setTimeout(() => { c.style.transform = `translate(${target.left + target.width / 2 - a.left - a.width / 2 + (Math.random() * 30 - 15)}px,${target.top - a.top - a.height / 2 - 10}px) scale(.5)`; c.style.opacity = '.1'; }, 30 + i * 60);
    setTimeout(() => c.remove(), 1100 + i * 60);
  }
}
function finish() {
  clearInterval(atkT);
  const g = G; S.st.games++; let bonusCoins = 0, newBest = false, lines = [];
  let xpUp = false;
  if (g.mode === 'duel') return duelStep(true);
  if (g.mode === 'daily' && g.official) {
    S.daily[g.date] = {score:g.score, correct:g.correct}; mProg('daily', 1);
    bonusCoins += 50; if (g.correct === g.total) { bonusCoins += 100; S.st.perfect++; lines.push('+100'); }
    const sb = Math.min(50, S.streak * 5); bonusCoins += sb;
    if (g.score > S.st.bestDaily) { S.st.bestDaily = g.score; newBest = true; }
  } else if (g.mode === 'daily') { S.dailyBest[g.date] = Math.max(S.dailyBest[g.date] || 0, g.score); }
  if (g.mode === 'endless' && g.correct > S.st.bestEndless) { S.st.bestEndless = g.correct; newBest = true; }
  if (g.mode === 'attack' && g.correct > S.st.bestTime) { S.st.bestTime = g.correct; newBest = true; }
  if (g.mode === 'endless') { [5, 10, 25, 50, 100].filter(n => g.correct >= n).forEach(n => lines.push(String(n) + ' ✓')); bonusCoins += Math.min(g.correct * 2, 100); }
  if (g.mode === 'quick' && g.correct === g.total) bonusCoins += 30;
  if (!(g.mode === 'daily' && !g.official)) { addCoins(bonusCoins); const tops = S.tops[g.mode] || (S.tops[g.mode] = []); const v = (g.mode === 'endless' || g.mode === 'attack') ? g.correct : g.score; tops.push({v, d:dayKey()}); tops.sort((a, b) => b.v - a.v); tops.splice(5); xpUp = addXp(Math.round(g.score / 10) + g.correct * 5); }
  const nA = checkAch();
  save();
  const he = S.lang === 'he', head = g.mode === 'endless' ? t('endlessOver') : g.mode === 'attack' ? t('timeUp') : (g.correct === g.total ? (he ? 'מושלם!' : 'Perfect!') : g.correct >= g.total / 2 ? (he ? 'כל הכבוד' : 'Well done') : (he ? 'נסו שוב' : 'Try again'));
  const practice = g.mode === 'daily' && !g.official;
  view(`${topbar(true)}<div style="height:10px"></div><div class="center" style="flex:0;gap:6px"><div class="qbanner" style="margin:0;font-size:20px">${head}${newBest ? ' · ' + t('newBest') : ''}</div></div>
  <div style="margin-top:18px" class="bigscore" id="bs">0</div><div class="muted" style="text-align:center;margin-top:4px">${t('score')}${practice ? ' (' + t('dailyHistNote').split(',')[0] + ')' : ''}</div>
  <div class="stats"><div class="stat"><b>${g.correct}${g.total ? '/' + g.total : ''}</b><small>${t('correct').replace('!', '')}</small></div><div class="stat"><b>${g.maxStreak}</b><small>${t('streak')}</small></div><div class="stat"><b>+${(g.coinsGain + bonusCoins)}</b><small>${t('coins')}</small></div></div>
  ${xpUp ? `<div class="cream lvlup" style="text-align:center;font-weight:800">${t('levelUp')} ${L().ranksN[rankIdx()]}</div>` : ''}
  ${nA.map(a => `<div class="cream lvlup" style="text-align:center;font-weight:800;margin-top:10px">${t('ach_unlocked')}: ${L().ach_t[a]}</div>`).join('')}
  ${lines.length ? `<p class="muted" style="text-align:center;margin-top:10px">${lines.join(' · ')}</p>` : ''}
  <div style="display:flex;flex-direction:column;gap:12px;margin:18px 6px 8px"><button class="gbtn" data-start="${g.mode === 'daily' ? 'dailyp' : g.mode}" data-cat="${g.cat}">${t('again')}</button><button class="gbtn blue" id="shareb">${t('share')}</button><button class="gbtn navy" data-go="home">${t('toHome')}</button></div>`);
  const bs = $('#bs'), t0 = performance.now(); (function f(now) { const p = Math.min(1, (now - t0) / 900); bs.textContent = Math.round(g.score * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0);
  if (g.correct > 0) sfx.win(); sfx.coin();
  const grid = g.res.map(x => x ? '🟩' : '🟥').join('');
  window.__share = `${t('shareHead')} · ${t(g.mode === 'quick' ? 'play1' : g.mode)}\n${grid || ''} ${g.correct}${g.total ? '/' + g.total : ''} · ${g.score}\n${location.origin}${location.pathname}`;
}
/* ---------- duel ---------- */
function duelSetup() {
  view(`${topbar(true)}<h2 class="t" style="font-size:20px">${t('duel')}</h2><div class="darkcard"><div class="muted" style="margin-bottom:8px">${t('duelNames')}</div>
  <input class="txt" id="n1" maxlength="14" value="${esc(S.name || t('p1'))}" aria-label="${t('p1')}"><div style="height:10px"></div><input class="txt" id="n2" maxlength="14" placeholder="${t('p2')}" aria-label="${t('p2')}"></div>
  <button class="gbtn purple" style="margin:20px 20px 0" id="startduel">${t('startDuel')}</button>`, 'home');
}
function duelStep(done) {
  const g = G;
  if (!done) return;
  if (g.p === 0) {
    g.p = 1; g.i = 0; g.res = []; g.streak = 0;
    view(`<div class="center"><img src="mascot.png" width="110" alt=""><div class="round">${t('passDevice')}</div><div class="logo" style="font-size:34px"><span class="g">${esc(g.players[1])}</span></div><div class="muted">${esc(g.players[0])}: ${g.pScore[0]}</div><button class="gbtn purple" id="duelgo" style="padding:14px 50px">${t('ready')}</button></div>`);
    return;
  }
  const [a, b] = g.pScore; const w = a === b ? -1 : a > b ? 0 : 1;
  if (w >= 0 && w === 0 || w === 1) { addCoins(40); S.st.duelWins++; }
  addXp(Math.round((a + b) / 20));
  const nA = checkAch(); save();
  sfx.win();
  const tops = S.tops.duel; tops.push({v:Math.max(a, b), d:dayKey()}); tops.sort((x, y) => y.v - x.v); tops.splice(5); save();
  view(`<div class="center"><div class="qbanner" style="margin:0 0 6px;font-size:20px">${w < 0 ? t('tie') : esc(g.players[w]) + ' ' + t('wins')}</div>
  <div class="stats" style="width:100%;grid-template-columns:1fr 1fr"><div class="stat"><b>${a}</b><small>${esc(g.players[0])} · ${g.pCorrect[0]}/${g.total}</small></div><div class="stat"><b>${b}</b><small>${esc(g.players[1])} · ${g.pCorrect[1]}/${g.total}</small></div></div>
  ${nA.map(x => `<div class="cream lvlup" style="font-weight:800">${t('ach_unlocked')}: ${L().ach_t[x]}</div>`).join('')}
  <p class="muted">${w >= 0 ? '+40 ' + t('coins') : ''}</p>
  <button class="gbtn" data-start="duel">${t('again')}</button><button class="gbtn navy" data-go="home">${t('toHome')}</button></div>`);
  window.__share = `${t('shareHead')} · ${t('duel')}\n${g.players[0]} ${a} - ${b} ${g.players[1]}\n${location.origin}${location.pathname}`;
}
/* ---------- daily ---------- */
function dailyScreen() {
  const today = dayKey(), d = S.daily[today];
  const hist = []; for (let i = 1; i <= 7; i++) { const dt = dayKey(new Date(Date.now() - i * 864e5)); hist.push(dt); }
  view(`${topbar(true)}<h2 class="t" style="font-size:20px">${t('daily')}</h2>
  <div class="darkcard" style="text-align:center">${d ? `<div class="bigscore" style="font-size:44px">${d.score}</div><div class="muted">${d.correct}/7 · ${t('dailyDone')}</div>` : `<img src="mascot.png" width="90" alt="">`}
  <div class="muted" style="margin-top:8px">${t('nextIn')} <b id="cd" style="color:#FFD33D">${countdown()}</b></div></div>
  ${d ? `<button class="gbtn blue" style="margin:16px 14px 0" data-start="dailyp">${t('dailyPractice')}</button>` : `<button class="gbtn" style="margin:16px 20px 0;height:58px" data-start="daily">${t('play')}</button>`}
  <h2 class="t">${t('dailyHist')}</h2><div class="muted" style="margin:-4px 4px 8px">${t('dailyHistNote')}</div>
  <div class="list">${hist.map(h => `<button class="cream mrow" data-start="dailyh" data-date="${h}" style="width:100%"><b dir="ltr">${h}</b><span class="rew">${S.daily[h] ? S.daily[h].score + ' ✓' : S.dailyBest[h] ? S.dailyBest[h] : '▶'}</span></button>`).join('')}</div><div style="height:12px"></div>`, 'home');
  startCd();
}
/* ---------- other screens ---------- */
function ranksScreen() {
  const labels = {daily:t('daily'), endless:t('endless'), attack:t('attack'), quick:t('play1'), duel:t('duel')};
  view(`${topbar()}<h2 class="t" style="font-size:20px">${t('leaderboard')}</h2>
  ${Object.keys(labels).map(k => `<div class="cream"><div class="mrow"><b>${labels[k]}</b></div>${(S.tops[k] || []).length ? S.tops[k].map((x, i) => `<div class="mrow" style="font-size:14px;margin-top:5px"><span>${i + 1}.</span><b dir="ltr">${x.d}</b><span class="rew">${x.v}</span></div>`).join('') : `<div class="mnum">${t('noScores')}</div>`}</div>`).join('')}
  <p class="muted" style="margin:14px 4px;text-align:center">${t('lbNote')}</p>`, 'ranks');
}
function profileScreen() {
  const days = []; const today = dayKey();
  for (let i = 29; i >= 0; i--) days.push(dayKey(new Date(Date.parse(today) - i * 864e5)));
  const firstDow = new Date(Date.parse(days[0])).getUTCDay();
  const he = S.lang === 'he', dn = he ? ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'] : ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const cells = Array(firstDow).fill('<i class="hid"></i>').concat(days.map(d => `<i class="${S.played[d] ? 'pl' : S.frozen[d] ? 'pl miss' : 'miss'} ${d === today ? 'today' : ''}" title="${d}">${+d.slice(8)}</i>`));
  const acc = S.st.answered ? Math.round(S.st.correct / S.st.answered * 100) : 0, r = rankIdx(), nx = XPT[r + 1];
  view(`${topbar(true)}<h2 class="t" style="font-size:20px">${t('profile')}</h2>
  <div class="stats"><div class="stat"><b>${acc}%</b><small>${t('accuracy')}</small></div><div class="stat"><b>${S.streak}</b><small>${t('streak')}</small></div><div class="stat"><b>${S.coins.toLocaleString('en-US')}</b><small>${t('coins')}</small></div></div>
  <div class="darkcard" style="margin-top:0"><div class="mrow"><b style="font-size:18px">${S.streak} ${t('days')}</b><span class="pill">${S.freezes}/2 ${t('freezes')}</span></div><div class="muted">${t('longest')}: ${S.maxStreakDays}</div>
  <div class="muted" style="margin-top:8px">${t('last30')}</div><div class="cal" dir="${he ? 'rtl' : 'ltr'}">${dn.map(x => `<span>${x}</span>`).join('')}${cells.join('')}</div>
  <div class="muted" style="margin-top:8px;font-size:11px">■ ${t('legendP')} · ▢ ${t('legendM')}</div></div>
  <div class="darkcard"><div class="mrow"><b>${t('rank')}: ${L().ranksN[r]}</b><span class="num">${S.xp} ${t('level')}</span></div>${nx ? `<div class="bar" style="background:#232d62"><i style="width:${Math.min(100, (S.xp - XPT[r]) / (nx - XPT[r]) * 100)}%"></i></div>` : ''}
  <div class="row"><span>${t('games')}</span><b>${S.st.games}</b></div><div class="row"><span>${t('answers')}</span><b>${S.st.correct}/${S.st.answered}</b></div><div class="row"><span>${t('endless')} ${t('best')}</span><b>${S.st.bestEndless}</b></div><div class="row"><span>${t('attack')} ${t('best')}</span><b>${S.st.bestTime}</b></div></div><div style="height:12px"></div>`, 'profile');
}
function shopScreen(tab = 'card') {
  const tabs = {card:t('cards'), bg:t('bgs'), vs:t('vsb'), help:t('helpers')};
  let body = '';
  if (tab === 'help') {
    body = `<div class="shopgrid"><div class="shopitem"><div style="height:40px">${svg('bulb','width="34" height="34" fill="#F5B000"')}</div>${t('hintPack')}<div class="muted" style="color:#8A7B5E;font-size:12px">${t('hintsLeft')}: ${S.hints}</div><button class="gbtn" data-buy="help:hints" aria-label="${t('hintPack')}">100 <span class="coin"></span></button></div>
    <div class="shopitem"><div style="height:40px;font-size:30px;font-weight:900;color:#49A7E8">*</div>${t('freeze')}<div class="muted" style="color:#8A7B5E;font-size:12px">${S.freezes}/2</div><button class="gbtn" data-buy="help:freeze">250 <span class="coin"></span></button></div></div>`;
  } else {
    const names = {card:L().cardN, bg:L().bgN, vs:L().vsN};
    const prev = {
      card:{classic:'background:linear-gradient(180deg,#FFF8E9,#F4E9D5)', pastel:'background:linear-gradient(180deg,#fff0fb,#e3c8f8)', silver:'background:linear-gradient(180deg,#fff,#c4cddd)', neon:'background:#0b1b45;box-shadow:0 0 12px #49d8ff', gold:'background:linear-gradient(180deg,#fff0b0,#e8a812)', galaxy:'background:#1b0f45;box-shadow:0 0 12px #a58cff'},
      bg:{night:'background:linear-gradient(#0C153D,#2866AD)', aurora:'background:linear-gradient(#0f3b3d,#7b4bd1)', sunset:'background:linear-gradient(#4b1d52,#ff8a4d)', mint:'background:linear-gradient(#0d3a4a,#3fd4a0)'},
      vs:{purple:'background:#7651E8', gold:'background:#FFD33D', red:'background:#EF5959'}};
    body = `<div class="shopgrid">${Object.keys(SHOP[tab]).map(k => {
      const own = S.owned[tab].includes(k), used = S.use[tab] === k;
      return `<div class="shopitem ${used ? 'used' : ''}"><div class="sw-prev" style="${prev[tab][k]};${tab === 'vs' ? 'border-radius:50%;width:56px;height:56px' : ''}"></div>${names[tab][k]}
      ${used ? `<div style="color:#249A42;margin-top:8px">✓ ${t('inUse')}</div>` : own ? `<button class="gbtn blue" data-use="${tab}:${k}">${t('use')}</button>` : `<button class="gbtn" data-buy="${tab}:${k}">${SHOP[tab][k].toLocaleString('en-US')} <span class="coin"></span></button>`}</div>`;
    }).join('')}</div>`;
  }
  view(`${topbar()}<h2 class="t" style="font-size:20px">${t('shop')}</h2><div class="tabs" role="tablist">${Object.keys(tabs).map(k => `<button role="tab" aria-selected="${k === tab}" class="${k === tab ? 'on' : ''}" data-tab="${k}">${tabs[k]}</button>`).join('')}</div>${body}<div style="height:12px"></div>`, 'shop');
}
function buy(spec) {
  const [tab, k] = spec.split(':');
  let cost = 0;
  if (tab === 'help') { cost = k === 'hints' ? 100 : 250; if (k === 'freeze' && S.freezes >= 2) return toast(t('freezeMax')); }
  else cost = SHOP[tab][k];
  if (S.coins < cost) { sfx.bad(); return toast(t('noCoins')); }
  S.coins -= cost; S.spent += cost; S.st.shopBuys++;
  if (tab === 'help') { if (k === 'hints') { S.hints += 3; toast(t('hintBought')); } else { S.freezes++; toast(t('freezeBought')); } }
  else { S.owned[tab].push(k); S.use[tab] = k; setLang(); }
  sfx.coin(); checkAch(); save(); shopScreen(tab === 'help' ? 'help' : tab);
}
const ACH = [
  ['first', s => s.st.games, 1], ['c10', s => s.st.correct, 10], ['c100', s => s.st.correct, 100], ['s5', s => s.st.maxStreak, 5], ['s10', s => s.st.maxStreak, 10],
  ['perf', s => s.st.perfect, 1], ['d3', s => s.maxStreakDays, 3], ['e20', s => s.st.bestEndless, 20], ['duel', s => s.st.duelWins, 1], ['shopper', s => s.st.shopBuys, 1],
  ['rich', s => s.earned, 1000], ['ta', s => s.st.bestTime, 15]
];
function checkAch() {
  const got = [];
  ACH.forEach(([id, f, tg]) => { if (!S.ach[id] && f(S) >= tg) { S.ach[id] = dayKey(); addCoins(25); got.push(id); } });
  return got;
}
function achScreen() {
  view(`${topbar()}<h2 class="t" style="font-size:20px">${t('ach')}</h2><div class="list">${ACH.map(([id, f, tg]) => {
    const v = Math.min(f(S), tg), done = !!S.ach[id];
    return `<div class="cream ach ${done ? 'done' : ''}"><div class="ico">${done ? '✓' : '?'}</div><div class="tx"><b>${L().ach_t[id]}</b><small>${L().ach_d[id]}</small><div class="bar"><i style="width:${v / tg * 100}%"></i></div></div><span class="rew">${done ? '✓' : v + '/' + tg}</span></div>`;
  }).join('')}</div><div style="height:12px"></div>`, 'ach');
}
function settingsScreen() {
  const urls = [...new Set(DB.items.map(i => i.src))];
  view(`${topbar(true)}<h2 class="t" style="font-size:20px">${t('settings')}</h2><div class="darkcard" style="margin-top:0">
  <div class="row"><span>${t('lang')}</span><button class="gbtn blue sm" id="langb">${S.lang === 'he' ? 'English' : 'עברית'}</button></div>
  <div class="row"><span>${t('sound')}</span><button class="toggle ${S.sound ? 'on' : ''}" id="tsound" role="switch" aria-checked="${S.sound}" aria-label="${t('sound')}"></button></div>
  <div class="row"><span>${t('haptic')}</span><button class="toggle ${S.haptic ? 'on' : ''}" id="thap" role="switch" aria-checked="${S.haptic}" aria-label="${t('haptic')}"></button></div>
  <div class="row"><span>${t('name')}</span><span style="display:flex;gap:6px"><input class="txt" id="pname" maxlength="14" value="${esc(S.name)}" style="width:120px;padding:8px;font-size:14px" aria-label="${t('name')}"><button class="gbtn sm" id="savename">${t('save')}</button></span></div>
  ${deferredInstall ? `<div class="row"><span>${t('install')}</span><button class="gbtn sm" id="inst">+</button></div>` : ''}</div>
  <div class="darkcard"><b>${t('about')}</b>${L().aboutTxt.map(x => `<p class="muted" style="margin-top:8px;line-height:1.5">${x}</p>`).join('')}
  <p class="muted" style="margin-top:10px">${t('src')}:</p>${urls.map(u => `<a href="${u}" target="_blank" rel="noopener" dir="ltr" style="display:block;color:#7DC4FF;font-size:12px;margin-top:4px;word-break:break-all">${u}</a>`).join('')}
  <p class="muted" style="margin-top:10px">${DB.items.length} / ${DB.questions.length} · v${DB.version} · ${DB.verified_on}</p><p class="muted" style="margin-top:6px">${t('notBuilt')}</p></div>
  <button class="gbtn navy" style="margin:14px 20px 20px" id="resetb">${t('reset')}</button>`, 'home');
}
function modal(html) { const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="box cream" role="dialog" aria-modal="true">${html}</div>`; document.body.appendChild(m); return m; }
function error(msg) {
  view(`<div class="center"><img src="mascot.png" width="100" alt=""><div class="round" style="font-size:17px">${esc(msg)}</div><button class="gbtn" id="retry">${t('retry')}</button><button class="gbtn navy" data-go="home">${t('toHome')}</button></div>`);
}
/* ---------- events ---------- */
const ROUTES = {home, ranks:ranksScreen, shop:() => shopScreen(), ach:achScreen, profile:profileScreen, settings:settingsScreen};
function go(k) { clearInterval(atkT); clearInterval(cdTimer); if (G && G.mode === 'attack') G = null; (ROUTES[k] || home)(); }
function start(k, el) {
  sfx.click();
  if (k === 'quick') return startGame('quick', {cat:'mix'});
  if (k === 'daily') { if (S.daily[dayKey()]) return dailyScreen(); return startGame('daily'); }
  if (k === 'dailyp') return startGame('daily', {practice:true});
  if (k === 'dailyh') return startGame('daily', {practice:true, date:el.dataset.date});
  if (k === 'endless') return startGame('endless', {cat: (G && G.cat) || 'mix'});
  if (k === 'attack') return startGame('attack', {});
  if (k === 'cats') return categories();
  if (k === 'duel') return duelSetup();
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-go],[data-start],[data-pick],[data-cat],[data-claim],[data-tab],[data-buy],[data-use],button[id]'); if (!el) return;
  if (el.dataset.go) return go(el.dataset.go);
  if (el.dataset.start) {
    const k = el.dataset.start;
    if (k === 'daily' && S.daily[dayKey()] === undefined) return startGame('daily');
    if (k === 'daily') return dailyScreen();
    if (el.dataset.cat && (k === 'endless' || k === 'quick')) return startGame(k, {cat:el.dataset.cat});
    if (k === 'duel' && G && G.mode === 'duel') return startGame('duel', {players:G.players});
    return start(k, el);
  }
  if (el.dataset.pick) return answer(el.dataset.pick);
  if (el.dataset.cat) { sfx.click(); return catModes(el.dataset.cat); }
  if (el.dataset.claim) { const m = S.missions.list.find(x => x.id === el.dataset.claim); if (m && !m.claimed && m.prog >= m.tgt) { m.claimed = true; addCoins(m.rew); sfx.coin(); save(); checkAch(); home(); } return; }
  if (el.dataset.tab) return shopScreen(el.dataset.tab);
  if (el.dataset.buy) return buy(el.dataset.buy);
  if (el.dataset.use) { const [a, b] = el.dataset.use.split(':'); S.use[a] = b; save(); setLang(); sfx.click(); return shopScreen(a); }
  switch (el.id) {
    case 'nextb': sfx.click(); if (G.mode === 'endless' && !G.lastOk) return finish(); G.i++; return nextQ();
    case 'hintb': return useHint();
    case 'snd': S.sound = !S.sound; save(); toast(t('sound') + ': ' + (S.sound ? 'ON' : 'OFF')); return;
    case 'shareb': return share();
    case 'rep': { const q = curQ(); S.reports.push({q:q.id, at:new Date().toISOString()}); save(); el.disabled = true; return toast(t('reported')); }
    case 'startduel': { const a = $('#n1').value.trim() || t('p1'), b = $('#n2').value.trim() || t('p2'); return startGame('duel', {players:[a, b]}); }
    case 'duelgo': G.locked = false; return nextQ();
    case 'langb': S.lang = S.lang === 'he' ? 'en' : 'he'; save(); setLang(); return settingsScreen();
    case 'tsound': S.sound = !S.sound; save(); return settingsScreen();
    case 'thap': S.haptic = !S.haptic; save(); vib(30); return settingsScreen();
    case 'savename': S.name = $('#pname').value.trim().slice(0, 14); save(); toast('✓'); return settingsScreen();
    case 'inst': deferredInstall.prompt(); deferredInstall = null; return;
    case 'resetb': { const m = modal(`<p style="font-weight:800;margin-bottom:14px">${t('resetAsk')}</p><div style="display:flex;gap:10px"><button class="gbtn navy sm" style="flex:1" id="no">${t('no')}</button><button class="gbtn sm" style="flex:1" id="yes">${t('yes')}</button></div>`); return; }
    case 'no': document.querySelector('.modal')?.remove(); return;
    case 'yes': { const l = S.lang; localStorage.removeItem(KEY); load(); S.lang = l; save(); setLang(); document.querySelector('.modal')?.remove(); return home(); }
    case 'retry': return boot();
  }
});
function catModes(c) {
  const name = c === 'mix' ? t('mixed') : t(c);
  view(`${topbar(true)}<h2 class="t" style="font-size:20px">${name}</h2><div class="list" style="gap:16px;margin-top:10px">
  <button class="gbtn" data-start="quick" data-cat="${c}">${t('play1')} · 7</button><button class="gbtn blue" data-start="endless" data-cat="${c}">${t('endless')}</button></div>`, 'home');
}
async function share() {
  const txt = window.__share || ''; try { if (navigator.share) { await navigator.share({text:txt}); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(txt); toast(t('copied')); } catch (e) { toast(t('shareFail')); }
}
document.addEventListener('keydown', e => {
  if (!G || G.locked || !$('#cards')) return;
  const sides = G.flip ? ['b', 'a'] : ['a', 'b'];
  if (e.key === 'ArrowRight') answer(sides[S.lang === 'he' ? 0 : 1]); else if (e.key === 'ArrowLeft') answer(sides[S.lang === 'he' ? 1 : 0]);
});
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
window.addEventListener('online', () => toast(t('loaded')));
/* ---------- boot ---------- */
async function boot() {
  load(); setLang();
  try { await loadDB(); } catch (e) { return error(t('loadFail')); }
  updateStreak(); ensureMissions(); checkAch(); save(); home();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
boot();
