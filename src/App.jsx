import { useState, useEffect, useMemo, useRef, createContext, useContext, Component } from "react";
import { onAuthStateChanged, signInWithPopup, signInWithRedirect, getRedirectResult, signOut } from "firebase/auth";
import { doc, onSnapshot, setDoc, getDoc, collection, addDoc, query, orderBy, limit, getDocs, deleteDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, googleProvider } from "./firebase";
import * as XLSX from "xlsx";
import {
  Check, X, Download, RotateCcw, Zap, AlertTriangle, Sparkles,
  Award, ChevronLeft, ChevronRight, ListChecks, CalendarDays,
  BarChart3, ClipboardCheck, Sun, Moon, Trophy, AlertCircle, Camera, Eye,
  LogOut, Cloud, CloudOff, RefreshCw, User, Settings, Plus, Trash2, Edit3, Save,
  Crown, Shield, Lock, History, Undo2, Filter, FileText, Share2, Clock, Upload
} from "lucide-react";

// ============ DATA ============
const DAYS = ["週一", "週二", "週三", "週四", "週五", "週六"];

const DEFAULT_ROSTER = [
  { seq: 1,  cls: 904, num: 8,  name: "金采儀", grade: 9, sch: [1,1,1,1,0,0,1,1,0,0,0,1] },
  { seq: 2,  cls: 905, num: 23, name: "唐家寶", grade: 9, sch: [1,1,0,0,0,0,1,1,0,0,0,0] },
  { seq: 3,  cls: 906, num: 25, name: "呂誠",   grade: 9, sch: [1,1,0,0,1,1,0,0,0,0,0,0] },
  { seq: 4,  cls: 908, num: 33, name: "楊宥樂", grade: 9, sch: [0,0,0,0,1,1,0,0,1,1,0,1] },
  { seq: 5,  cls: 913, num: 26, name: "洪禮揚", grade: 9, sch: [1,1,0,0,0,0,1,1,0,0,0,1] },
  { seq: 6,  cls: 802, num: 11, name: "楊霈妮", grade: 8, sch: [1,1,0,0,1,1,0,0,1,1,0,0] },
  { seq: 7,  cls: 803, num: 23, name: "呂紹宇", grade: 8, sch: [1,1,0,0,1,1,0,0,1,1,0,0] },
  { seq: 8,  cls: 804, num: 16, name: "蔡萭潼", grade: 8, sch: [1,0,0,0,1,1,0,0,1,1,0,0] },
  { seq: 9,  cls: 810, num: 35, name: "鄭宇廷", grade: 8, sch: [1,1,0,0,1,1,0,0,0,0,0,0] },
  { seq: 10, cls: 812, num: 31, name: "楊立傳", grade: 8, sch: [1,1,0,0,1,1,0,0,0,0,0,0] },
  { seq: 11, cls: 812, num: 32, name: "楊立楷", grade: 8, sch: [1,1,0,0,1,1,0,0,0,0,0,0] },
  { seq: 12, cls: 813, num: 2,  name: "王曉霏", grade: 8, sch: [1,1,0,0,1,1,0,0,1,1,0,0] },
  { seq: 13, cls: 813, num: 21, name: "李晨睿", grade: 8, sch: [1,1,0,0,1,1,0,0,1,1,0,0] },
  { seq: 14, cls: 815, num: 26, name: "林泳廷", grade: 8, sch: [1,1,0,0,1,1,0,0,1,1,0,0] },
  { seq: 15, cls: 816, num: 1,  name: "蔡進樺", grade: 8, sch: [1,1,0,0,1,1,0,0,1,1,0,0] },
  { seq: 16, cls: 701, num: 24, name: "林子堯", grade: 7, sch: [1,1,1,1,1,1,1,1,0,0,1,0] },
  { seq: 17, cls: 702, num: 7,  name: "和怡霈", grade: 7, sch: [1,1,1,1,1,1,1,1,1,1,1,0] },
  { seq: 18, cls: 703, num: 12, name: "曾澄",   grade: 7, sch: [1,1,1,1,1,1,1,1,1,1,0,0] },
  { seq: 19, cls: 703, num: 22, name: "吳定宇", grade: 7, sch: [1,1,1,1,1,1,1,1,0,0,0,0] },
  { seq: 20, cls: 703, num: 33, name: "楊杰栩", grade: 7, sch: [1,1,1,1,1,1,1,1,1,1,0,0] },
  { seq: 21, cls: 703, num: 37, name: "蘇柏宇", grade: 7, sch: [1,1,0,0,1,1,0,0,1,1,0,0] },
  { seq: 22, cls: 706, num: 28, name: "陳羿愷", grade: 7, sch: [1,1,1,1,1,1,1,1,1,1,0,1] },
  { seq: 23, cls: 709, num: 4,  name: "朱秭儀", grade: 7, sch: [1,1,1,1,1,1,1,1,1,1,1,1] },
  { seq: 24, cls: 710, num: 3,  name: "周懿",   grade: 7, sch: [1,1,1,1,1,1,1,1,1,1,1,1] },
  { seq: 25, cls: 710, num: 5,  name: "柯柔瑄", grade: 7, sch: [1,1,0,0,1,1,1,1,0,0,1,0] },
  { seq: 26, cls: 710, num: 22, name: "何浩霆", grade: 7, sch: [1,1,1,1,1,1,1,1,1,1,0,0] },
  { seq: 27, cls: 710, num: 35, name: "鄭咏承", grade: 7, sch: [1,1,0,0,1,1,1,1,0,0,0,0] },
  { seq: 28, cls: 711, num: 10, name: "陳柏方", grade: 7, sch: [1,1,1,1,1,1,1,1,1,1,0,0] },
  { seq: 29, cls: 713, num: 12, name: "楊詠昕", grade: 7, sch: [1,1,1,1,1,1,1,1,1,1,0,0] },
  { seq: 30, cls: 714, num: 36, name: "謝東君", grade: 7, sch: [1,1,1,1,1,1,1,1,0,0,1,1] },
  { seq: 31, cls: 715, num: 2,  name: "何昕語", grade: 7, sch: [1,1,0,0,1,1,1,1,1,1,0,0] },
  { seq: 32, cls: 715, num: 14, name: "鄭郁馨", grade: 7, sch: [1,1,1,1,1,1,1,1,1,1,0,1] },
  { seq: 33, cls: 716, num: 23, name: "呂訢",   grade: 7, sch: [1,1,1,1,1,1,1,1,0,0,1,1] },
];

const GRADE_NAMES = { 9: "九年級", 8: "八年級", 7: "七年級" };

// ============ roster CONTEXT ============
const RosterContext = createContext({ roster: DEFAULT_ROSTER, setRoster: () => {} });
const useRoster = () => useContext(RosterContext);

// 找特定 seq 的 person（用於 audit log 紀錄人名）
const ROSTER_lookup = (roster, seq) => roster.find(p => p.seq === seq);

// 把成績選手名字依照點名 roster 的順序排序
// roster 內的名字 → 照 seq 排；roster 沒有的名字 → 排在後面（保持原順序）
const sortSwimmerNames = (names, roster) => {
  const orderMap = {};
  (roster || []).forEach((p, idx) => { orderMap[p.name] = idx; });
  return [...names].sort((a, b) => {
    const ia = orderMap[a];
    const ib = orderMap[b];
    if (ia !== undefined && ib !== undefined) return ia - ib;  // 都在 roster → 照順序
    if (ia !== undefined) return -1;  // a 在 roster，排前面
    if (ib !== undefined) return 1;   // b 在 roster，排前面
    return 0;  // 都不在 roster → 保持原順序
  });
};

// ============ DATE HELPERS ============
const pad = (n) => String(n).padStart(2, "0");
const toDateStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromDateStr = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
// 點名編輯期限：一般管理員（教練）可改「當天＋前兩天」，訓練日後第 2 天 23:59 鎖定；主管理員不受限
const EDIT_WINDOW_DAYS = 3;
const editDeadlineOf = (dateStr) => {
  const d = fromDateStr(dateStr);
  d.setDate(d.getDate() + EDIT_WINDOW_DAYS - 1);
  d.setHours(23, 59, 59, 999);
  return d;
};
const fmtDeadline = (d) => `${d.getMonth() + 1}/${d.getDate()} 23:59`;

// ============ 場地常數 ============
const VENUES = {
  longmen: { id: "longmen", label: "龍門", short: "龍", color: "#163B50", bg: "#E8EEF0", fee: 0 },
  yongyun: { id: "yongyun", label: "永運", short: "永", color: "#A85518", bg: "#FBE5D2", fee: 50 },
  other:   { id: "other",   label: "其他", short: "其", color: "#2F6F8F", bg: "#DCEBF3", fee: 0 },
  closed:  { id: "closed",  label: "停練", short: "停", color: "#6F6A5C", bg: "#E8E5DD", fee: 0 },
};
const VENUE_FEE = 50;
// ============ 場地名稱（依日期決定）============
// 內部代號 yongyun 不變（費用、統計、歷史資料都靠它），只有「顯示名稱」會依日期變：
//   單日設定（行事曆編輯，存在 attendance[日期].venueNames = { am, pm }）
//   > 日期區間規則（管理頁，存在 config.venueNames.ranges；區間較小的優先，一樣大則後面的優先）
//   > 預設名稱（config.venueNames.yongyun，預設「永運」）
// 另有「其他」場地（id: other，免費）：名稱完全自填，存在同一個 venueNames。
// 「其他（收費）」存檔時會轉成 yongyun + 自填名稱，費用與個練規則就與外練完全一致。
// 沒有單一名稱的地方（Excel 欄名、統計表頭）統一叫「外練」。
const DEFAULT_YONGYUN_LABEL = "永運";
const EXT_LABEL = "外練";
const EXT_SHORT = "外";
let VENUE_RULES = { def: DEFAULT_YONGYUN_LABEL, ranges: [] };
let VENUE_DAY_NAMES = {};   // { "YYYY-MM-DD": { am: "名稱", pm: "名稱" } }
const cleanVName = (s) => (typeof s === "string" ? s.trim() : "");
const applyVenueNames = (names, attendance) => {
  const def = cleanVName(names?.yongyun) || DEFAULT_YONGYUN_LABEL;
  const ranges = (Array.isArray(names?.ranges) ? names.ranges : [])
    .map(r => ({ start: r?.start || "", end: r?.end || r?.start || "", name: cleanVName(r?.name) }))
    .filter(r => r.start && r.end && r.name && r.start <= r.end);
  VENUE_RULES = { def, ranges };
  const days = {};
  if (attendance) {
    for (const k in attendance) {
      const d = attendance[k];
      if (!d) continue;
      const legacy = cleanVName(d.venueName);          // 舊版：一天一個名稱
      const am = cleanVName(d.venueNames?.am) || legacy;
      const pm = cleanVName(d.venueNames?.pm) || legacy;
      if (am || pm) days[k] = { am, pm };
    }
  }
  VENUE_DAY_NAMES = days;
  VENUES.yongyun.label = def;
  VENUES.yongyun.short = Array.from(def)[0] || "永";
};
// 只看區間規則（不含單日設定）
const yyRuleName = (ds) => {
  if (!ds) return "";
  let best = null, bestSpan = Infinity;
  for (const r of VENUE_RULES.ranges) {
    if (ds < r.start || ds > r.end) continue;
    const span = Date.parse(r.end) - Date.parse(r.start);
    if (span <= bestSpan) { best = r; bestSpan = span; }
  }
  return best ? best.name : "";
};
// 某天某時段（per: "am"/"pm"，省略＝早或午任一）的單日自填名稱
const dayVName = (ds, per) => {
  const d = ds && VENUE_DAY_NAMES[ds];
  if (!d) return "";
  return per ? d[per] : (d.am || d.pm);
};
const yyName = (ds, per) => dayVName(ds, per) || yyRuleName(ds) || VENUE_RULES.def;
// 某場地在某天（某時段）的顯示名稱
const vLabel = (id, ds, per) => {
  if (id === "yongyun") return yyName(ds, per);
  if (id === "other") {
    const n = dayVName(ds, per);
    if (n) return n;
    const r = yyRuleName(ds);   // 區間規則命名的免費外練場地（師大、松運）
    return (r && FREE_EXT_NAMES.includes(r)) ? r : VENUES.other.label;
  }
  return VENUES[id]?.label ?? "";
};
const vShort = (ds) => Array.from(yyName(ds))[0] || "永";
// 某月實際用到的外練場地名稱（去重，依日期順序）
const yyNamesInMonth = (attendance, Y, M) => {
  const out = [];
  const last = new Date(Y, M + 1, 0).getDate();
  for (let d = 1; d <= last; d++) {
    const ds = `${Y}-${pad(M + 1)}-${pad(d)}`;
    for (const per of ["am", "pm"]) {
      if (getVenue(attendance, ds, per) === "yongyun") {
        const n = yyName(ds, per);
        if (!out.includes(n)) out.push(n);
      }
    }
  }
  return out;
};
// 場地切換時可選的場地（不含 closed，停練不能手動點選，只能由行事曆/系統設定）
const SELECTABLE_VENUES = ["longmen", "yongyun"];

// Excel 行事曆預設值（從 龍門泳隊下學期隊費 v3 自動連動版 解析而來）
// 範圍：2025-09-01 ~ 2026-08-31（一整個學年）
// 結構：{ am: 'longmen'|'yongyun'|'closed', pm: ..., note?: '...' }
const VENUE_CALENDAR = {
  "2025-09-01": { am: "longmen", pm: "yongyun" },
  "2025-09-02": { am: "closed", pm: "yongyun", note: "歲修" },
  "2025-09-03": { am: "closed", pm: "yongyun", note: "歲修" },
  "2025-09-04": { am: "closed", pm: "closed", note: "總統盃" },
  "2025-09-05": { am: "closed", pm: "closed", note: "總統盃" },
  "2025-09-06": { am: "closed", pm: "closed", note: "總統盃" },
  "2025-09-07": { am: "closed", pm: "closed", note: "總統盃" },
  "2025-09-08": { am: "closed", pm: "closed", note: "總統盃" },
  "2025-09-09": { am: "closed", pm: "closed", note: "總統盃" },
  "2025-09-10": { am: "longmen", pm: "longmen" },
  "2025-09-11": { am: "longmen", pm: "longmen" },
  "2025-09-12": { am: "closed", pm: "longmen" },
  "2025-09-13": { am: "yongyun", pm: "yongyun" },
  "2025-09-14": { am: "closed", pm: "closed" },
  "2025-09-15": { am: "longmen", pm: "longmen" },
  "2025-09-16": { am: "longmen", pm: "longmen" },
  "2025-09-17": { am: "longmen", pm: "longmen" },
  "2025-09-18": { am: "longmen", pm: "longmen" },
  "2025-09-19": { am: "longmen", pm: "longmen" },
  "2025-09-20": { am: "yongyun", pm: "yongyun" },
  "2025-09-21": { am: "closed", pm: "closed" },
  "2025-09-22": { am: "longmen", pm: "longmen" },
  "2025-09-23": { am: "longmen", pm: "closed" },
  "2025-09-24": { am: "longmen", pm: "longmen" },
  "2025-09-25": { am: "longmen", pm: "longmen" },
  "2025-09-26": { am: "closed", pm: "closed", note: "北區B" },
  "2025-09-27": { am: "closed", pm: "closed", note: "北區B" },
  "2025-09-28": { am: "closed", pm: "closed", note: "北區B" },
  "2025-09-29": { am: "closed", pm: "closed" },
  "2025-09-30": { am: "longmen", pm: "longmen" },
  "2025-10-01": { am: "longmen", pm: "longmen" },
  "2025-10-02": { am: "longmen", pm: "longmen" },
  "2025-10-03": { am: "longmen", pm: "longmen" },
  "2025-10-04": { am: "yongyun", pm: "yongyun" },
  "2025-10-05": { am: "closed", pm: "closed" },
  "2025-10-06": { am: "closed", pm: "closed" },
  "2025-10-07": { am: "longmen", pm: "longmen" },
  "2025-10-08": { am: "longmen", pm: "longmen" },
  "2025-10-09": { am: "longmen", pm: "longmen" },
  "2025-10-10": { am: "yongyun", pm: "yongyun" },
  "2025-10-11": { am: "yongyun", pm: "yongyun" },
  "2025-10-12": { am: "closed", pm: "closed" },
  "2025-10-13": { am: "longmen", pm: "closed" },
  "2025-10-14": { am: "closed", pm: "closed", note: "月考I" },
  "2025-10-15": { am: "closed", pm: "longmen", note: "月考I" },
  "2025-10-16": { am: "longmen", pm: "longmen" },
  "2025-10-17": { am: "longmen", pm: "longmen" },
  "2025-10-18": { am: "yongyun", pm: "yongyun" },
  "2025-10-19": { am: "closed", pm: "closed" },
  "2025-10-20": { am: "longmen", pm: "longmen" },
  "2025-10-21": { am: "longmen", pm: "longmen" },
  "2025-10-22": { am: "longmen", pm: "longmen" },
  "2025-10-23": { am: "longmen", pm: "longmen" },
  "2025-10-24": { am: "yongyun", pm: "yongyun" },
  "2025-10-25": { am: "closed", pm: "closed", note: "幼獅盃" },
  "2025-10-26": { am: "closed", pm: "closed" },
  "2025-10-27": { am: "longmen", pm: "longmen" },
  "2025-10-28": { am: "longmen", pm: "longmen" },
  "2025-10-29": { am: "longmen", pm: "longmen" },
  "2025-10-30": { am: "longmen", pm: "longmen" },
  "2025-10-31": { am: "longmen", pm: "longmen" },
  "2025-11-01": { am: "yongyun", pm: "yongyun" },
  "2025-11-02": { am: "closed", pm: "closed", note: "中正盃" },
  "2025-11-03": { am: "longmen", pm: "longmen" },
  "2025-11-04": { am: "longmen", pm: "longmen" },
  "2025-11-05": { am: "longmen", pm: "longmen" },
  "2025-11-06": { am: "longmen", pm: "longmen" },
  "2025-11-07": { am: "longmen", pm: "closed" },
  "2025-11-08": { am: "yongyun", pm: "closed" },
  "2025-11-09": { am: "closed", pm: "closed" },
  "2025-11-10": { am: "longmen", pm: "longmen" },
  "2025-11-11": { am: "longmen", pm: "longmen" },
  "2025-11-12": { am: "longmen", pm: "longmen" },
  "2025-11-13": { am: "longmen", pm: "longmen" },
  "2025-11-14": { am: "longmen", pm: "longmen" },
  "2025-11-15": { am: "closed", pm: "closed", note: "校慶" },
  "2025-11-16": { am: "closed", pm: "closed" },
  "2025-11-17": { am: "longmen", pm: "closed" },
  "2025-11-18": { am: "longmen", pm: "longmen" },
  "2025-11-19": { am: "longmen", pm: "longmen" },
  "2025-11-20": { am: "longmen", pm: "longmen" },
  "2025-11-21": { am: "longmen", pm: "longmen" },
  "2025-11-22": { am: "yongyun", pm: "yongyun" },
  "2025-11-23": { am: "closed", pm: "closed" },
  "2025-11-24": { am: "longmen", pm: "longmen" },
  "2025-11-25": { am: "longmen", pm: "longmen" },
  "2025-11-26": { am: "longmen", pm: "longmen" },
  "2025-11-27": { am: "longmen", pm: "longmen" },
  "2025-11-28": { am: "longmen", pm: "longmen" },
  "2025-11-29": { am: "yongyun", pm: "yongyun" },
  "2025-11-30": { am: "closed", pm: "closed" },
  "2025-12-01": { am: "longmen", pm: "closed" },
  "2025-12-02": { am: "closed", pm: "closed", note: "月考II" },
  "2025-12-03": { am: "closed", pm: "longmen", note: "月考II" },
  "2025-12-04": { am: "longmen", pm: "longmen" },
  "2025-12-05": { am: "longmen", pm: "longmen" },
  "2025-12-06": { am: "yongyun", pm: "yongyun" },
  "2025-12-07": { am: "yongyun", pm: "closed" },
  "2025-12-08": { am: "longmen", pm: "longmen" },
  "2025-12-09": { am: "longmen", pm: "longmen" },
  "2025-12-10": { am: "longmen", pm: "longmen" },
  "2025-12-11": { am: "longmen", pm: "longmen" },
  "2025-12-12": { am: "longmen", pm: "longmen" },
  "2025-12-13": { am: "yongyun", pm: "yongyun" },
  "2025-12-14": { am: "yongyun", pm: "closed" },
  "2025-12-15": { am: "longmen", pm: "longmen" },
  "2025-12-16": { am: "longmen", pm: "longmen" },
  "2025-12-17": { am: "longmen", pm: "longmen" },
  "2025-12-18": { am: "longmen", pm: "longmen" },
  "2025-12-19": { am: "longmen", pm: "longmen" },
  "2025-12-20": { am: "yongyun", pm: "yongyun" },
  "2025-12-21": { am: "yongyun", pm: "closed" },
  "2025-12-22": { am: "longmen", pm: "longmen" },
  "2025-12-23": { am: "longmen", pm: "longmen" },
  "2025-12-24": { am: "longmen", pm: "longmen" },
  "2025-12-25": { am: "yongyun", pm: "yongyun" },
  "2025-12-26": { am: "longmen", pm: "longmen" },
  "2025-12-27": { am: "yongyun", pm: "yongyun" },
  "2025-12-28": { am: "yongyun", pm: "closed" },
  "2025-12-29": { am: "longmen", pm: "longmen" },
  "2025-12-30": { am: "longmen", pm: "longmen" },
  "2025-12-31": { am: "longmen", pm: "longmen" },
  "2026-01-01": { am: "yongyun", pm: "yongyun" },
  "2026-01-02": { am: "longmen", pm: "closed" },
  "2026-01-03": { am: "closed", pm: "closed", note: "市中運" },
  "2026-01-04": { am: "closed", pm: "closed", note: "市中運" },
  "2026-01-05": { am: "closed", pm: "closed", note: "市中運" },
  "2026-01-06": { am: "closed", pm: "closed" },
  "2026-01-07": { am: "longmen", pm: "longmen" },
  "2026-01-08": { am: "longmen", pm: "longmen" },
  "2026-01-09": { am: "longmen", pm: "longmen" },
  "2026-01-10": { am: "yongyun", pm: "yongyun" },
  "2026-01-11": { am: "closed", pm: "closed" },
  "2026-01-12": { am: "longmen", pm: "longmen" },
  "2026-01-13": { am: "longmen", pm: "longmen" },
  "2026-01-14": { am: "longmen", pm: "longmen" },
  "2026-01-15": { am: "longmen", pm: "closed" },
  "2026-01-16": { am: "closed", pm: "closed", note: "月考III" },
  "2026-01-17": { am: "closed", pm: "closed" },
  "2026-01-18": { am: "closed", pm: "closed" },
  "2026-01-19": { am: "closed", pm: "longmen", note: "月考III" },
  "2026-01-20": { am: "longmen", pm: "longmen" },
  "2026-01-21": { am: "longmen", pm: "longmen" },
  "2026-01-22": { am: "longmen", pm: "longmen" },
  "2026-01-23": { am: "longmen", pm: "longmen" },
  "2026-01-24": { am: "yongyun", pm: "yongyun" },
  "2026-01-25": { am: "closed", pm: "closed" },
  "2026-01-26": { am: "closed", pm: "closed", note: "北區B" },
  "2026-01-27": { am: "closed", pm: "closed", note: "北區B" },
  "2026-01-28": { am: "closed", pm: "closed", note: "北區B" },
  "2026-01-29": { am: "longmen", pm: "yongyun" },
  "2026-01-30": { am: "longmen", pm: "yongyun" },
  "2026-01-31": { am: "yongyun", pm: "yongyun" },
  "2026-02-01": { am: "closed", pm: "closed" },
  "2026-02-02": { am: "longmen", pm: "yongyun" },
  "2026-02-03": { am: "longmen", pm: "yongyun" },
  "2026-02-04": { am: "longmen", pm: "yongyun" },
  "2026-02-05": { am: "yongyun", pm: "yongyun" },
  "2026-02-06": { am: "yongyun", pm: "yongyun" },
  "2026-02-07": { am: "yongyun", pm: "yongyun" },
  "2026-02-08": { am: "closed", pm: "closed" },
  "2026-02-09": { am: "yongyun", pm: "yongyun" },
  "2026-02-10": { am: "yongyun", pm: "yongyun" },
  "2026-02-11": { am: "yongyun", pm: "yongyun" },
  "2026-02-12": { am: "yongyun", pm: "yongyun" },
  "2026-02-13": { am: "yongyun", pm: "yongyun" },
  "2026-02-14": { am: "yongyun", pm: "yongyun" },
  "2026-02-15": { am: "closed", pm: "closed" },
  "2026-02-16": { am: "closed", pm: "closed", note: "除夕" },
  "2026-02-17": { am: "closed", pm: "closed", note: "初一" },
  "2026-02-18": { am: "closed", pm: "closed", note: "初二" },
  "2026-02-19": { am: "closed", pm: "closed", note: "初三" },
  "2026-02-20": { am: "yongyun", pm: "closed" },
  "2026-02-21": { am: "yongyun", pm: "closed" },
  "2026-02-22": { am: "closed", pm: "closed" },
  "2026-02-23": { am: "longmen", pm: "longmen" },
  "2026-02-24": { am: "longmen", pm: "longmen" },
  "2026-02-25": { am: "longmen", pm: "longmen" },
  "2026-02-26": { am: "longmen", pm: "longmen" },
  "2026-02-27": { am: "yongyun", pm: "yongyun" },
  "2026-02-28": { am: "yongyun", pm: "yongyun" },
  "2026-03-01": { am: "closed", pm: "closed" },
  "2026-03-02": { am: "longmen", pm: "longmen" },
  "2026-03-03": { am: "longmen", pm: "longmen" },
  "2026-03-04": { am: "longmen", pm: "longmen" },
  "2026-03-05": { am: "longmen", pm: "longmen" },
  "2026-03-06": { am: "longmen", pm: "longmen" },
  "2026-03-07": { am: "yongyun", pm: "yongyun" },
  "2026-03-08": { am: "closed", pm: "closed" },
  "2026-03-09": { am: "longmen", pm: "closed" },
  "2026-03-10": { am: "longmen", pm: "longmen" },
  "2026-03-11": { am: "longmen", pm: "longmen" },
  "2026-03-12": { am: "closed", pm: "longmen" },
  "2026-03-13": { am: "closed", pm: "longmen" },
  "2026-03-14": { am: "yongyun", pm: "yongyun" },
  "2026-03-15": { am: "closed", pm: "closed" },
  "2026-03-16": { am: "longmen", pm: "longmen" },
  "2026-03-17": { am: "longmen", pm: "longmen" },
  "2026-03-18": { am: "longmen", pm: "longmen" },
  "2026-03-19": { am: "longmen", pm: "longmen" },
  "2026-03-20": { am: "longmen", pm: "closed" },
  "2026-03-21": { am: "yongyun", pm: "closed" },
  "2026-03-22": { am: "yongyun", pm: "closed" },
  "2026-03-23": { am: "longmen", pm: "longmen" },
  "2026-03-24": { am: "longmen", pm: "longmen" },
  "2026-03-25": { am: "longmen", pm: "longmen" },
  "2026-03-26": { am: "longmen", pm: "longmen" },
  "2026-03-27": { am: "longmen", pm: "longmen" },
  "2026-03-28": { am: "closed", pm: "closed" },
  "2026-03-29": { am: "closed", pm: "closed", note: "青年盃" },
  "2026-03-30": { am: "longmen", pm: "closed" },
  "2026-03-31": { am: "closed", pm: "closed", note: "月考I" },
  "2026-04-01": { am: "closed", pm: "longmen", note: "月考I" },
  "2026-04-02": { am: "longmen", pm: "longmen" },
  "2026-04-03": { am: "yongyun", pm: "yongyun" },
  "2026-04-04": { am: "yongyun", pm: "yongyun", note: "兒童節" },
  "2026-04-05": { am: "yongyun", pm: "closed", note: "清明節" },
  "2026-04-06": { am: "yongyun", pm: "yongyun" },
  "2026-04-07": { am: "longmen", pm: "longmen" },
  "2026-04-08": { am: "longmen", pm: "longmen" },
  "2026-04-09": { am: "longmen", pm: "longmen" },
  "2026-04-10": { am: "longmen", pm: "longmen" },
  "2026-04-11": { am: "yongyun", pm: "yongyun" },
  "2026-04-12": { am: "yongyun", pm: "closed" },
  "2026-04-13": { am: "longmen", pm: "longmen" },
  "2026-04-14": { am: "longmen", pm: "longmen" },
  "2026-04-15": { am: "longmen", pm: "longmen" },
  "2026-04-16": { am: "longmen", pm: "longmen" },
  "2026-04-17": { am: "closed", pm: "closed" },
  "2026-04-18": { am: "closed", pm: "closed", note: "全中運" },
  "2026-04-19": { am: "closed", pm: "closed", note: "全中運" },
  "2026-04-20": { am: "closed", pm: "closed", note: "全中運" },
  "2026-04-21": { am: "closed", pm: "closed", note: "全中運" },
  "2026-04-22": { am: "closed", pm: "closed", note: "全中運" },
  "2026-04-23": { am: "closed", pm: "longmen" },
  "2026-04-24": { am: "longmen", pm: "closed" },
  "2026-04-25": { am: "yongyun", pm: "yongyun" },
  "2026-04-26": { am: "closed", pm: "closed" },
  "2026-04-27": { am: "longmen", pm: "longmen" },
  "2026-04-28": { am: "longmen", pm: "longmen" },
  "2026-04-29": { am: "longmen", pm: "longmen" },
  "2026-04-30": { am: "longmen", pm: "longmen" },
  "2026-05-01": { am: "yongyun", pm: "yongyun", note: "勞動節" },
  "2026-05-02": { am: "yongyun", pm: "yongyun" },
  "2026-05-03": { am: "closed", pm: "closed" },
  "2026-05-04": { am: "longmen", pm: "longmen" },
  "2026-05-05": { am: "longmen", pm: "longmen" },
  "2026-05-06": { am: "longmen", pm: "longmen" },
  "2026-05-07": { am: "longmen", pm: "longmen" },
  "2026-05-08": { am: "longmen", pm: "longmen" },
  "2026-05-09": { am: "yongyun", pm: "yongyun" },
  "2026-05-10": { am: "closed", pm: "closed" },
  "2026-05-11": { am: "longmen", pm: "longmen" },
  "2026-05-12": { am: "longmen", pm: "closed" },
  "2026-05-13": { am: "closed", pm: "closed", note: "月考II" },
  "2026-05-14": { am: "closed", pm: "longmen", note: "月考II" },
  "2026-05-15": { am: "longmen", pm: "longmen" },
  "2026-05-16": { am: "yongyun", pm: "yongyun" },
  "2026-05-17": { am: "closed", pm: "closed" },
  "2026-05-18": { am: "longmen", pm: "longmen" },
  "2026-05-19": { am: "longmen", pm: "longmen" },
  "2026-05-20": { am: "longmen", pm: "longmen" },
  "2026-05-21": { am: "longmen", pm: "longmen" },
  "2026-05-22": { am: "longmen", pm: "longmen" },
  "2026-05-23": { am: "yongyun", pm: "yongyun" },
  "2026-05-24": { am: "closed", pm: "closed" },
  "2026-05-25": { am: "longmen", pm: "longmen" },
  "2026-05-26": { am: "longmen", pm: "longmen" },
  "2026-05-27": { am: "longmen", pm: "longmen" },
  "2026-05-28": { am: "longmen", pm: "longmen" },
  "2026-05-29": { am: "longmen", pm: "longmen" },
  "2026-05-30": { am: "yongyun", pm: "yongyun" },
  "2026-05-31": { am: "closed", pm: "closed" },
  "2026-06-01": { am: "longmen", pm: "longmen" },
  "2026-06-02": { am: "longmen", pm: "longmen" },
  "2026-06-03": { am: "longmen", pm: "longmen" },
  "2026-06-04": { am: "longmen", pm: "longmen" },
  "2026-06-05": { am: "longmen", pm: "longmen" },
  "2026-06-06": { am: "yongyun", pm: "yongyun" },
  "2026-06-07": { am: "closed", pm: "closed" },
  "2026-06-08": { am: "longmen", pm: "longmen" },
  "2026-06-09": { am: "longmen", pm: "longmen" },
  "2026-06-10": { am: "longmen", pm: "longmen" },
  "2026-06-11": { am: "longmen", pm: "longmen" },
  "2026-06-12": { am: "longmen", pm: "longmen" },
  "2026-06-13": { am: "yongyun", pm: "yongyun" },
  "2026-06-14": { am: "closed", pm: "closed" },
  "2026-06-15": { am: "longmen", pm: "longmen" },
  "2026-06-16": { am: "longmen", pm: "longmen" },
  "2026-06-17": { am: "longmen", pm: "longmen" },
  "2026-06-18": { am: "longmen", pm: "longmen" },
  "2026-06-19": { am: "yongyun", pm: "yongyun", note: "端午節" },
  "2026-06-20": { am: "yongyun", pm: "yongyun" },
  "2026-06-21": { am: "closed", pm: "closed" },
  "2026-06-22": { am: "longmen", pm: "longmen" },
  "2026-06-23": { am: "longmen", pm: "longmen" },
  "2026-06-24": { am: "longmen", pm: "longmen" },
  "2026-06-25": { am: "longmen", pm: "closed" },
  "2026-06-26": { am: "closed", pm: "closed", note: "月考III" },
  "2026-06-27": { am: "yongyun", pm: "yongyun" },
  "2026-06-28": { am: "closed", pm: "closed" },
  "2026-06-29": { am: "closed", pm: "longmen", note: "月考III" },
  "2026-06-30": { am: "longmen", pm: "longmen" },
  "2026-07-01": { am: "yongyun", pm: "yongyun" },
  "2026-07-02": { am: "yongyun", pm: "yongyun" },
  "2026-07-03": { am: "yongyun", pm: "yongyun" },
  "2026-07-04": { am: "yongyun", pm: "yongyun" },
  "2026-07-05": { am: "closed", pm: "closed" },
  "2026-07-06": { am: "yongyun", pm: "yongyun" },
  "2026-07-07": { am: "yongyun", pm: "yongyun" },
  "2026-07-08": { am: "yongyun", pm: "yongyun" },
  "2026-07-09": { am: "yongyun", pm: "yongyun" },
  "2026-07-10": { am: "yongyun", pm: "yongyun" },
  "2026-07-11": { am: "yongyun", pm: "yongyun" },
  "2026-07-12": { am: "closed", pm: "closed" },
  "2026-07-13": { am: "longmen", pm: "yongyun" },
  "2026-07-14": { am: "longmen", pm: "yongyun" },
  "2026-07-15": { am: "longmen", pm: "yongyun" },
  "2026-07-16": { am: "longmen", pm: "yongyun" },
  "2026-07-17": { am: "longmen", pm: "yongyun" },
  "2026-07-18": { am: "yongyun", pm: "yongyun" },
  "2026-07-19": { am: "closed", pm: "closed" },
  "2026-07-20": { am: "longmen", pm: "yongyun" },
  "2026-07-21": { am: "longmen", pm: "yongyun" },
  "2026-07-22": { am: "longmen", pm: "yongyun" },
  "2026-07-23": { am: "longmen", pm: "yongyun" },
  "2026-07-24": { am: "longmen", pm: "yongyun" },
  "2026-07-25": { am: "yongyun", pm: "yongyun" },
  "2026-07-26": { am: "closed", pm: "closed" },
  "2026-07-27": { am: "longmen", pm: "yongyun" },
  "2026-07-28": { am: "longmen", pm: "yongyun" },
  "2026-07-29": { am: "longmen", pm: "yongyun" },
  "2026-07-30": { am: "longmen", pm: "yongyun" },
  "2026-07-31": { am: "longmen", pm: "yongyun" },
  "2026-08-01": { am: "yongyun", pm: "yongyun" },
  "2026-08-02": { am: "closed", pm: "closed" },
  "2026-08-03": { am: "longmen", pm: "yongyun" },
  "2026-08-04": { am: "longmen", pm: "yongyun" },
  "2026-08-05": { am: "longmen", pm: "yongyun" },
  "2026-08-06": { am: "longmen", pm: "yongyun" },
  "2026-08-07": { am: "longmen", pm: "yongyun" },
  "2026-08-08": { am: "yongyun", pm: "yongyun" },
  "2026-08-09": { am: "closed", pm: "closed" },
  "2026-08-10": { am: "yongyun", pm: "yongyun" },
  "2026-08-11": { am: "yongyun", pm: "yongyun" },
  "2026-08-12": { am: "yongyun", pm: "yongyun" },
  "2026-08-13": { am: "yongyun", pm: "yongyun" },
  "2026-08-14": { am: "yongyun", pm: "yongyun" },
  "2026-08-15": { am: "yongyun", pm: "yongyun" },
  "2026-08-16": { am: "closed", pm: "closed" },
  "2026-08-17": { am: "yongyun", pm: "yongyun" },
  "2026-08-18": { am: "yongyun", pm: "yongyun" },
  "2026-08-19": { am: "yongyun", pm: "yongyun" },
  "2026-08-20": { am: "yongyun", pm: "yongyun" },
  "2026-08-21": { am: "yongyun", pm: "yongyun" },
  "2026-08-22": { am: "yongyun", pm: "yongyun" },
  "2026-08-23": { am: "closed", pm: "closed" },
  "2026-08-24": { am: "yongyun", pm: "yongyun" },
  "2026-08-25": { am: "yongyun", pm: "yongyun" },
  "2026-08-26": { am: "yongyun", pm: "yongyun" },
  "2026-08-27": { am: "yongyun", pm: "yongyun" },
  "2026-08-28": { am: "yongyun", pm: "yongyun" },
  "2026-08-29": { am: "yongyun", pm: "yongyun" },
  "2026-08-30": { am: "closed", pm: "closed" },
  "2026-08-31": { am: "yongyun", pm: "yongyun" },
  // ===== 2026 上學期 (2026/09 ~ 2027/02) =====
  "2026-09-01": { am: "longmen", pm: "longmen" },
  "2026-09-02": { am: "longmen", pm: "longmen" },
  "2026-09-03": { am: "longmen", pm: "longmen" },
  "2026-09-04": { am: "longmen", pm: "longmen" },
  "2026-09-05": { am: "longmen", pm: "closed" },
  "2026-09-06": { am: "closed", pm: "closed" },
  "2026-09-07": { am: "longmen", pm: "longmen" },
  "2026-09-08": { am: "longmen", pm: "longmen" },
  "2026-09-09": { am: "longmen", pm: "longmen" },
  "2026-09-10": { am: "longmen", pm: "longmen" },
  "2026-09-11": { am: "longmen", pm: "longmen" },
  "2026-09-12": { am: "longmen", pm: "closed" },
  "2026-09-13": { am: "closed", pm: "closed" },
  "2026-09-14": { am: "longmen", pm: "longmen" },
  "2026-09-15": { am: "longmen", pm: "longmen" },
  "2026-09-16": { am: "longmen", pm: "longmen" },
  "2026-09-17": { am: "longmen", pm: "longmen" },
  "2026-09-18": { am: "longmen", pm: "longmen" },
  "2026-09-19": { am: "longmen", pm: "closed" },
  "2026-09-20": { am: "closed", pm: "closed" },
  "2026-09-21": { am: "longmen", pm: "longmen" },
  "2026-09-22": { am: "longmen", pm: "longmen" },
  "2026-09-23": { am: "longmen", pm: "longmen" },
  "2026-09-24": { am: "longmen", pm: "longmen" },
  "2026-09-25": { am: "longmen", pm: "longmen" },
  "2026-09-26": { am: "longmen", pm: "closed" },
  "2026-09-27": { am: "closed", pm: "closed" },
  "2026-09-28": { am: "longmen", pm: "longmen" },
  "2026-09-29": { am: "longmen", pm: "longmen" },
  "2026-09-30": { am: "longmen", pm: "longmen" },
  "2026-10-01": { am: "longmen", pm: "longmen" },
  "2026-10-02": { am: "longmen", pm: "longmen" },
  "2026-10-03": { am: "longmen", pm: "closed" },
  "2026-10-04": { am: "closed", pm: "closed" },
  "2026-10-05": { am: "longmen", pm: "longmen" },
  "2026-10-06": { am: "longmen", pm: "longmen" },
  "2026-10-07": { am: "longmen", pm: "longmen" },
  "2026-10-08": { am: "longmen", pm: "longmen" },
  "2026-10-09": { am: "longmen", pm: "longmen" },
  "2026-10-10": { am: "longmen", pm: "closed" },
  "2026-10-11": { am: "closed", pm: "closed" },
  "2026-10-12": { am: "longmen", pm: "longmen" },
  "2026-10-13": { am: "longmen", pm: "longmen" },
  "2026-10-14": { am: "longmen", pm: "longmen" },
  "2026-10-15": { am: "longmen", pm: "longmen" },
  "2026-10-16": { am: "longmen", pm: "longmen" },
  "2026-10-17": { am: "longmen", pm: "closed" },
  "2026-10-18": { am: "closed", pm: "closed" },
  "2026-10-19": { am: "longmen", pm: "longmen" },
  "2026-10-20": { am: "longmen", pm: "longmen" },
  "2026-10-21": { am: "longmen", pm: "longmen" },
  "2026-10-22": { am: "longmen", pm: "longmen" },
  "2026-10-23": { am: "longmen", pm: "longmen" },
  "2026-10-24": { am: "longmen", pm: "closed" },
  "2026-10-25": { am: "closed", pm: "closed" },
  "2026-10-26": { am: "longmen", pm: "longmen" },
  "2026-10-27": { am: "longmen", pm: "longmen" },
  "2026-10-28": { am: "longmen", pm: "longmen" },
  "2026-10-29": { am: "longmen", pm: "longmen" },
  "2026-10-30": { am: "longmen", pm: "longmen" },
  "2026-10-31": { am: "longmen", pm: "closed" },
  "2026-11-01": { am: "closed", pm: "closed" },
  "2026-11-02": { am: "longmen", pm: "longmen" },
  "2026-11-03": { am: "longmen", pm: "longmen" },
  "2026-11-04": { am: "longmen", pm: "longmen" },
  "2026-11-05": { am: "longmen", pm: "longmen" },
  "2026-11-06": { am: "longmen", pm: "longmen" },
  "2026-11-07": { am: "longmen", pm: "closed" },
  "2026-11-08": { am: "closed", pm: "closed" },
  "2026-11-09": { am: "longmen", pm: "longmen" },
  "2026-11-10": { am: "longmen", pm: "longmen" },
  "2026-11-11": { am: "longmen", pm: "longmen" },
  "2026-11-12": { am: "longmen", pm: "longmen" },
  "2026-11-13": { am: "longmen", pm: "longmen" },
  "2026-11-14": { am: "longmen", pm: "closed" },
  "2026-11-15": { am: "closed", pm: "closed" },
  "2026-11-16": { am: "longmen", pm: "longmen" },
  "2026-11-17": { am: "longmen", pm: "longmen" },
  "2026-11-18": { am: "longmen", pm: "longmen" },
  "2026-11-19": { am: "longmen", pm: "longmen" },
  "2026-11-20": { am: "longmen", pm: "longmen" },
  "2026-11-21": { am: "longmen", pm: "closed" },
  "2026-11-22": { am: "closed", pm: "closed" },
  "2026-11-23": { am: "longmen", pm: "longmen" },
  "2026-11-24": { am: "longmen", pm: "longmen" },
  "2026-11-25": { am: "longmen", pm: "longmen" },
  "2026-11-26": { am: "longmen", pm: "longmen" },
  "2026-11-27": { am: "longmen", pm: "longmen" },
  "2026-11-28": { am: "longmen", pm: "closed" },
  "2026-11-29": { am: "closed", pm: "closed" },
  "2026-11-30": { am: "longmen", pm: "longmen" },
  "2026-12-01": { am: "longmen", pm: "longmen" },
  "2026-12-02": { am: "longmen", pm: "longmen" },
  "2026-12-03": { am: "longmen", pm: "longmen" },
  "2026-12-04": { am: "longmen", pm: "longmen" },
  "2026-12-05": { am: "longmen", pm: "closed" },
  "2026-12-06": { am: "closed", pm: "closed" },
  "2026-12-07": { am: "longmen", pm: "longmen" },
  "2026-12-08": { am: "longmen", pm: "longmen" },
  "2026-12-09": { am: "longmen", pm: "longmen" },
  "2026-12-10": { am: "longmen", pm: "longmen" },
  "2026-12-11": { am: "longmen", pm: "longmen" },
  "2026-12-12": { am: "longmen", pm: "closed" },
  "2026-12-13": { am: "closed", pm: "closed" },
  "2026-12-14": { am: "longmen", pm: "longmen" },
  "2026-12-15": { am: "longmen", pm: "longmen" },
  "2026-12-16": { am: "longmen", pm: "longmen" },
  "2026-12-17": { am: "longmen", pm: "longmen" },
  "2026-12-18": { am: "longmen", pm: "longmen" },
  "2026-12-19": { am: "longmen", pm: "closed" },
  "2026-12-20": { am: "closed", pm: "closed" },
  "2026-12-21": { am: "longmen", pm: "longmen" },
  "2026-12-22": { am: "longmen", pm: "longmen" },
  "2026-12-23": { am: "longmen", pm: "longmen" },
  "2026-12-24": { am: "longmen", pm: "longmen" },
  "2026-12-25": { am: "longmen", pm: "longmen" },
  "2026-12-26": { am: "longmen", pm: "closed" },
  "2026-12-27": { am: "closed", pm: "closed" },
  "2026-12-28": { am: "longmen", pm: "longmen" },
  "2026-12-29": { am: "longmen", pm: "longmen" },
  "2026-12-30": { am: "longmen", pm: "longmen" },
  "2026-12-31": { am: "longmen", pm: "longmen" },
  "2027-01-01": { am: "longmen", pm: "longmen" },
  "2027-01-02": { am: "longmen", pm: "closed" },
  "2027-01-03": { am: "closed", pm: "closed" },
  "2027-01-04": { am: "longmen", pm: "longmen" },
  "2027-01-05": { am: "longmen", pm: "longmen" },
  "2027-01-06": { am: "longmen", pm: "longmen" },
  "2027-01-07": { am: "longmen", pm: "longmen" },
  "2027-01-08": { am: "longmen", pm: "longmen" },
  "2027-01-09": { am: "longmen", pm: "closed" },
  "2027-01-10": { am: "closed", pm: "closed" },
  "2027-01-11": { am: "longmen", pm: "longmen" },
  "2027-01-12": { am: "longmen", pm: "longmen" },
  "2027-01-13": { am: "longmen", pm: "longmen" },
  "2027-01-14": { am: "longmen", pm: "longmen" },
  "2027-01-15": { am: "longmen", pm: "longmen" },
  "2027-01-16": { am: "longmen", pm: "closed" },
  "2027-01-17": { am: "closed", pm: "closed" },
  "2027-01-18": { am: "longmen", pm: "longmen" },
  "2027-01-19": { am: "longmen", pm: "longmen" },
  "2027-01-20": { am: "longmen", pm: "longmen" },
  "2027-01-21": { am: "longmen", pm: "longmen" },
  "2027-01-22": { am: "longmen", pm: "longmen" },
  "2027-01-23": { am: "longmen", pm: "closed" },
  "2027-01-24": { am: "closed", pm: "closed" },
  "2027-01-25": { am: "longmen", pm: "longmen" },
  "2027-01-26": { am: "longmen", pm: "longmen" },
  "2027-01-27": { am: "longmen", pm: "longmen" },
  "2027-01-28": { am: "longmen", pm: "longmen" },
  "2027-01-29": { am: "longmen", pm: "longmen" },
  "2027-01-30": { am: "longmen", pm: "closed" },
  "2027-01-31": { am: "closed", pm: "closed" },
  "2027-02-01": { am: "longmen", pm: "longmen" },
  "2027-02-02": { am: "longmen", pm: "longmen" },
  "2027-02-03": { am: "longmen", pm: "longmen" },
  "2027-02-04": { am: "longmen", pm: "longmen" },
  "2027-02-05": { am: "longmen", pm: "longmen" },
  "2027-02-06": { am: "longmen", pm: "closed" },
  "2027-02-07": { am: "closed", pm: "closed" },
  "2027-02-08": { am: "longmen", pm: "longmen" },
  "2027-02-09": { am: "longmen", pm: "longmen" },
  "2027-02-10": { am: "longmen", pm: "longmen" },
  "2027-02-11": { am: "longmen", pm: "longmen" },
  "2027-02-12": { am: "longmen", pm: "longmen" },
  "2027-02-13": { am: "longmen", pm: "closed" },
  "2027-02-14": { am: "closed", pm: "closed" },
  "2027-02-15": { am: "longmen", pm: "longmen" },
  "2027-02-16": { am: "longmen", pm: "longmen" },
  "2027-02-17": { am: "longmen", pm: "longmen" },
  "2027-02-18": { am: "longmen", pm: "longmen" },
  "2027-02-19": { am: "longmen", pm: "longmen" },
  "2027-02-20": { am: "longmen", pm: "closed" },
  "2027-02-21": { am: "closed", pm: "closed" },
  "2027-02-22": { am: "longmen", pm: "longmen" },
  "2027-02-23": { am: "longmen", pm: "longmen" },
  "2027-02-24": { am: "longmen", pm: "longmen" },
  "2027-02-25": { am: "longmen", pm: "longmen" },
  "2027-02-26": { am: "longmen", pm: "longmen" },
  "2027-02-27": { am: "longmen", pm: "closed" },
  "2027-02-28": { am: "closed", pm: "closed" },
  "2027-03-01": { am: "longmen", pm: "longmen" },
  "2027-03-02": { am: "longmen", pm: "longmen" },
  "2027-03-03": { am: "longmen", pm: "longmen" },
  "2027-03-04": { am: "longmen", pm: "longmen" },
  "2027-03-05": { am: "longmen", pm: "longmen" },
  "2027-03-06": { am: "longmen", pm: "closed" },
  "2027-03-07": { am: "closed", pm: "closed" },
  "2027-03-08": { am: "longmen", pm: "longmen" },
  "2027-03-09": { am: "longmen", pm: "longmen" },
  "2027-03-10": { am: "longmen", pm: "longmen" },
  "2027-03-11": { am: "longmen", pm: "longmen" },
  "2027-03-12": { am: "longmen", pm: "longmen" },
  "2027-03-13": { am: "longmen", pm: "closed" },
  "2027-03-14": { am: "closed", pm: "closed" },
  "2027-03-15": { am: "longmen", pm: "longmen" },
  "2027-03-16": { am: "longmen", pm: "longmen" },
  "2027-03-17": { am: "longmen", pm: "longmen" },
  "2027-03-18": { am: "longmen", pm: "longmen" },
  "2027-03-19": { am: "longmen", pm: "longmen" },
  "2027-03-20": { am: "longmen", pm: "closed" },
  "2027-03-21": { am: "closed", pm: "closed" },
  "2027-03-22": { am: "longmen", pm: "longmen" },
  "2027-03-23": { am: "longmen", pm: "longmen" },
  "2027-03-24": { am: "longmen", pm: "longmen" },
  "2027-03-25": { am: "longmen", pm: "longmen" },
  "2027-03-26": { am: "longmen", pm: "longmen" },
  "2027-03-27": { am: "longmen", pm: "closed" },
  "2027-03-28": { am: "closed", pm: "closed" },
  "2027-03-29": { am: "longmen", pm: "longmen" },
  "2027-03-30": { am: "longmen", pm: "longmen" },
  "2027-03-31": { am: "longmen", pm: "longmen" },
  "2027-04-01": { am: "longmen", pm: "longmen" },
  "2027-04-02": { am: "longmen", pm: "longmen" },
  "2027-04-03": { am: "longmen", pm: "closed" },
  "2027-04-04": { am: "closed", pm: "closed" },
  "2027-04-05": { am: "longmen", pm: "longmen" },
  "2027-04-06": { am: "longmen", pm: "longmen" },
  "2027-04-07": { am: "longmen", pm: "longmen" },
  "2027-04-08": { am: "longmen", pm: "longmen" },
  "2027-04-09": { am: "longmen", pm: "longmen" },
  "2027-04-10": { am: "longmen", pm: "closed" },
  "2027-04-11": { am: "closed", pm: "closed" },
  "2027-04-12": { am: "longmen", pm: "longmen" },
  "2027-04-13": { am: "longmen", pm: "longmen" },
  "2027-04-14": { am: "longmen", pm: "longmen" },
  "2027-04-15": { am: "longmen", pm: "longmen" },
  "2027-04-16": { am: "longmen", pm: "longmen" },
  "2027-04-17": { am: "longmen", pm: "closed" },
  "2027-04-18": { am: "closed", pm: "closed" },
  "2027-04-19": { am: "longmen", pm: "longmen" },
  "2027-04-20": { am: "longmen", pm: "longmen" },
  "2027-04-21": { am: "longmen", pm: "longmen" },
  "2027-04-22": { am: "longmen", pm: "longmen" },
  "2027-04-23": { am: "longmen", pm: "longmen" },
  "2027-04-24": { am: "longmen", pm: "closed" },
  "2027-04-25": { am: "closed", pm: "closed" },
  "2027-04-26": { am: "longmen", pm: "longmen" },
  "2027-04-27": { am: "longmen", pm: "longmen" },
  "2027-04-28": { am: "longmen", pm: "longmen" },
  "2027-04-29": { am: "longmen", pm: "longmen" },
  "2027-04-30": { am: "longmen", pm: "longmen" },
  "2027-05-01": { am: "longmen", pm: "closed" },
  "2027-05-02": { am: "closed", pm: "closed" },
  "2027-05-03": { am: "longmen", pm: "longmen" },
  "2027-05-04": { am: "longmen", pm: "longmen" },
  "2027-05-05": { am: "longmen", pm: "longmen" },
  "2027-05-06": { am: "longmen", pm: "longmen" },
  "2027-05-07": { am: "longmen", pm: "longmen" },
  "2027-05-08": { am: "longmen", pm: "closed" },
  "2027-05-09": { am: "closed", pm: "closed" },
  "2027-05-10": { am: "longmen", pm: "longmen" },
  "2027-05-11": { am: "longmen", pm: "longmen" },
  "2027-05-12": { am: "longmen", pm: "longmen" },
  "2027-05-13": { am: "longmen", pm: "longmen" },
  "2027-05-14": { am: "longmen", pm: "longmen" },
  "2027-05-15": { am: "longmen", pm: "closed" },
  "2027-05-16": { am: "closed", pm: "closed" },
  "2027-05-17": { am: "longmen", pm: "longmen" },
  "2027-05-18": { am: "longmen", pm: "longmen" },
  "2027-05-19": { am: "longmen", pm: "longmen" },
  "2027-05-20": { am: "longmen", pm: "longmen" },
  "2027-05-21": { am: "longmen", pm: "longmen" },
  "2027-05-22": { am: "longmen", pm: "closed" },
  "2027-05-23": { am: "closed", pm: "closed" },
  "2027-05-24": { am: "longmen", pm: "longmen" },
  "2027-05-25": { am: "longmen", pm: "longmen" },
  "2027-05-26": { am: "longmen", pm: "longmen" },
  "2027-05-27": { am: "longmen", pm: "longmen" },
  "2027-05-28": { am: "longmen", pm: "longmen" },
  "2027-05-29": { am: "longmen", pm: "closed" },
  "2027-05-30": { am: "closed", pm: "closed" },
  "2027-05-31": { am: "longmen", pm: "longmen" },
  "2027-06-01": { am: "longmen", pm: "longmen" },
  "2027-06-02": { am: "longmen", pm: "longmen" },
  "2027-06-03": { am: "longmen", pm: "longmen" },
  "2027-06-04": { am: "longmen", pm: "longmen" },
  "2027-06-05": { am: "longmen", pm: "closed" },
  "2027-06-06": { am: "closed", pm: "closed" },
  "2027-06-07": { am: "longmen", pm: "longmen" },
  "2027-06-08": { am: "longmen", pm: "longmen" },
  "2027-06-09": { am: "longmen", pm: "longmen" },
  "2027-06-10": { am: "longmen", pm: "longmen" },
  "2027-06-11": { am: "longmen", pm: "longmen" },
  "2027-06-12": { am: "longmen", pm: "closed" },
  "2027-06-13": { am: "closed", pm: "closed" },
  "2027-06-14": { am: "longmen", pm: "longmen" },
  "2027-06-15": { am: "longmen", pm: "longmen" },
  "2027-06-16": { am: "longmen", pm: "longmen" },
  "2027-06-17": { am: "longmen", pm: "longmen" },
  "2027-06-18": { am: "longmen", pm: "longmen" },
  "2027-06-19": { am: "longmen", pm: "closed" },
  "2027-06-20": { am: "closed", pm: "closed" },
  "2027-06-21": { am: "longmen", pm: "longmen" },
  "2027-06-22": { am: "longmen", pm: "longmen" },
  "2027-06-23": { am: "longmen", pm: "longmen" },
  "2027-06-24": { am: "longmen", pm: "longmen" },
  "2027-06-25": { am: "longmen", pm: "longmen" },
  "2027-06-26": { am: "longmen", pm: "closed" },
  "2027-06-27": { am: "closed", pm: "closed" },
  "2027-06-28": { am: "longmen", pm: "longmen" },
  "2027-06-29": { am: "longmen", pm: "longmen" },
  "2027-06-30": { am: "longmen", pm: "longmen" },
  "2027-07-01": { am: "longmen", pm: "longmen" },
  "2027-07-02": { am: "longmen", pm: "longmen" },
  "2027-07-03": { am: "longmen", pm: "closed" },
  "2027-07-04": { am: "closed", pm: "closed" },
  "2027-07-05": { am: "longmen", pm: "longmen" },
  "2027-07-06": { am: "longmen", pm: "longmen" },
  "2027-07-07": { am: "longmen", pm: "longmen" },
  "2027-07-08": { am: "longmen", pm: "longmen" },
  "2027-07-09": { am: "longmen", pm: "longmen" },
  "2027-07-10": { am: "longmen", pm: "closed" },
  "2027-07-11": { am: "closed", pm: "closed" },
  "2027-07-12": { am: "longmen", pm: "longmen" },
  "2027-07-13": { am: "longmen", pm: "longmen" },
  "2027-07-14": { am: "longmen", pm: "longmen" },
  "2027-07-15": { am: "longmen", pm: "longmen" },
  "2027-07-16": { am: "longmen", pm: "longmen" },
  "2027-07-17": { am: "longmen", pm: "closed" },
  "2027-07-18": { am: "closed", pm: "closed" },
  "2027-07-19": { am: "longmen", pm: "longmen" },
  "2027-07-20": { am: "longmen", pm: "longmen" },
  "2027-07-21": { am: "longmen", pm: "longmen" },
  "2027-07-22": { am: "longmen", pm: "longmen" },
  "2027-07-23": { am: "longmen", pm: "longmen" },
  "2027-07-24": { am: "longmen", pm: "closed" },
  "2027-07-25": { am: "closed", pm: "closed" },
  "2027-07-26": { am: "longmen", pm: "longmen" },
  "2027-07-27": { am: "longmen", pm: "longmen" },
  "2027-07-28": { am: "longmen", pm: "longmen" },
  "2027-07-29": { am: "longmen", pm: "longmen" },
  "2027-07-30": { am: "longmen", pm: "longmen" },
  "2027-07-31": { am: "longmen", pm: "closed" },
  "2027-08-01": { am: "closed", pm: "closed" },
  "2027-08-02": { am: "longmen", pm: "longmen" },
  "2027-08-03": { am: "longmen", pm: "longmen" },
  "2027-08-04": { am: "longmen", pm: "longmen" },
  "2027-08-05": { am: "longmen", pm: "longmen" },
  "2027-08-06": { am: "longmen", pm: "longmen" },
  "2027-08-07": { am: "longmen", pm: "closed" },
  "2027-08-08": { am: "closed", pm: "closed" },
  "2027-08-09": { am: "longmen", pm: "longmen" },
  "2027-08-10": { am: "longmen", pm: "longmen" },
  "2027-08-11": { am: "longmen", pm: "longmen" },
  "2027-08-12": { am: "longmen", pm: "longmen" },
  "2027-08-13": { am: "longmen", pm: "longmen" },
  "2027-08-14": { am: "longmen", pm: "closed" },
  "2027-08-15": { am: "closed", pm: "closed" },
  "2027-08-16": { am: "longmen", pm: "longmen" },
  "2027-08-17": { am: "longmen", pm: "longmen" },
  "2027-08-18": { am: "longmen", pm: "longmen" },
  "2027-08-19": { am: "longmen", pm: "longmen" },
  "2027-08-20": { am: "longmen", pm: "longmen" },
  "2027-08-21": { am: "longmen", pm: "closed" },
  "2027-08-22": { am: "closed", pm: "closed" },
  "2027-08-23": { am: "longmen", pm: "longmen" },
  "2027-08-24": { am: "longmen", pm: "longmen" },
  "2027-08-25": { am: "longmen", pm: "longmen" },
  "2027-08-26": { am: "longmen", pm: "longmen" },
  "2027-08-27": { am: "longmen", pm: "longmen" },
  "2027-08-28": { am: "longmen", pm: "closed" },
  "2027-08-29": { am: "closed", pm: "closed" },
  "2027-08-30": { am: "longmen", pm: "longmen" },
  "2027-08-31": { am: "longmen", pm: "longmen" },
};

// 取得行事曆預設場地（如果該日有 Excel 行事曆設定 → 用之；否則回 fallback）
const getCalendarVenue = (dateStr, period) => {
  const entry = VENUE_CALENDAR[dateStr];
  if (entry && entry[period]) return entry[period];
  // fallback：週日預設停練，週六預設永運，平日預設龍門
  const dow = fromDateStr(dateStr).getDay();
  if (dow === 0) return "closed";
  return dow === 6 ? "yongyun" : "longmen";
};
// 取得某天該日的整日備註（如果行事曆有設定）
const getCalendarNote = (dateStr) => {
  const entry = VENUE_CALENDAR[dateStr];
  return entry?.note || null;
};
// 預設場地（保留舊 API 但改為呼叫 calendar）
const getDefaultVenue = (dateStr) => getCalendarVenue(dateStr, "am");
// 取得某天某時段的場地（優先順序：手動設定 > 行事曆預設 > fallback）
// 外練場地中「不收費」的名稱：只有永運（預設外練名稱）才收 $50／人／次；師大、松運免費。
// 這類場地在系統內視同「其他（免費）」：不計外練費用、不算個練、不列入外練統計。
const FREE_EXT_NAMES = ["師大", "松運"];
const getVenueRaw = (attendance, dateStr, period) => {
  const venueObj = attendance?.[dateStr]?.venue;
  return (venueObj && venueObj[period]) ? venueObj[period] : getCalendarVenue(dateStr, period);
};
const getVenue = (attendance, dateStr, period) => {
  const v = getVenueRaw(attendance, dateStr, period);
  if (v === "yongyun" && FREE_EXT_NAMES.includes(yyName(dateStr, period))) return "other";
  return v;
};

// 取得某天某人的 sch 值（優先：當天快照 > 月鎖定快照 > 當前 roster.sch）
// 這個函式讓「修改 roster.sch」不會影響已鎖定月份的歷史統計
const slotPer = (idx) => (idx % 2 === 0 ? "am" : "pm");
// 原始表定（不含家長臨時異動）
const getSchBase = (attendance, dateStr, person, idx) => {
  const day = attendance?.[dateStr];
  // 0. 單日「全隊表定」：行事曆設定（除外名單以外的人，該場都是表定出席）；優先於快照與 roster.sch
  const ov = day?.schAll?.[slotPer(idx)];
  if (ov) {
    if (Array.isArray(ov.incl)) return ov.incl.includes(person.seq);   // 問卷名單：只有名單內的人表定出席
    return !(Array.isArray(ov.excl) && ov.excl.includes(person.seq));  // 除外名單：名單以外的人表定出席
  }
  // 1. 當天有 sch 快照（鎖定時寫入）
  if (day?.schSnapshot && day.schSnapshot[person.seq]) {
    return day.schSnapshot[person.seq][idx] === 1;
  }
  // 2. 月份有快照（按月鎖定的格式）
  const month = dateStr.slice(0, 7);
  const monthSnap = attendance?.[`__lock_${month}`];
  if (monthSnap?.schSnapshot && monthSnap.schSnapshot[person.seq]) {
    return monthSnap.schSnapshot[person.seq][idx] === 1;
  }
  // 3. fallback：當前 roster
  return person.sch?.[idx] === 1;
};
// 含家長臨時異動的「有效表定」：attendance[date].adj[am|pm][seq] = "leave"（臨時請假）| "add"（臨時出席）
const getSch = (attendance, dateStr, person, idx) => {
  const a = attendance?.[dateStr]?.adj?.[slotPer(idx)]?.[person.seq];
  if (a === "leave") return false;
  if (a === "add") return true;
  return getSchBase(attendance, dateStr, person, idx);
};
// 真正改變了表定的臨時異動："leave" | "add" | null
const getAdj = (attendance, dateStr, person, idx) => {
  const a = attendance?.[dateStr]?.adj?.[slotPer(idx)]?.[person.seq];
  if (a !== "leave" && a !== "add") return null;
  const base = getSchBase(attendance, dateStr, person, idx);
  if (a === "leave" && base) return "leave";
  if (a === "add" && !base) return "add";
  return null;
};
// 月份是否已鎖定
const isMonthLocked = (attendance, monthStr) => {
  return !!attendance?.[`__lock_${monthStr}`];
};

// 該日是否已有點名資料（早或午任一場有人被點）
const hasRollData = (attendance, dateStr) => {
  const a = attendance?.[dateStr];
  if (!a) return false;
  const has = (o) => !!o && Object.keys(o).length > 0;
  return has(a.am) || has(a.pm);
};

// attendance 可省略（只看行事曆預設）；有傳入時會一併參考「行事曆編輯」的手動設定
const getDateInfo = (dateStr, attendance) => {
  const date = fromDateStr(dateStr);
  const dow = date.getDay();
  // 週一 ~ 週六 = dow 1-6 → dayIdx 0-5
  // 週日 = dow 0 → 借用週六的時段索引（amIdx=10, pmIdx=11）
  const isSun = dow === 0;
  const dayIdx = isSun ? 5 : dow - 1;
  // 週日預設停練；只要早/午任一場地不是「停練」（行事曆預設或手動設定），
  // 或當天已經有點名資料，就視為訓練日、開放點名。
  let off = false;
  if (isSun) {
    off = getVenue(attendance, dateStr, "am") === "closed"
       && getVenue(attendance, dateStr, "pm") === "closed"
       && !hasRollData(attendance, dateStr);
  }
  return {
    off, dow,
    dayLabel: isSun ? "週日" : DAYS[dayIdx],
    amIdx: dayIdx * 2,
    pmIdx: dayIdx * 2 + 1,
    isSat: dow === 6,
    isSun,
  };
};

// Build month/training days dynamically based on Y/M
const buildMonthDays = (Y, M, attendance) => {
  const arr = [];
  const last = new Date(Y, M + 1, 0).getDate();
  for (let d = 1; d <= last; d++) {
    const ds = `${Y}-${pad(M + 1)}-${pad(d)}`;
    arr.push({ d, dateStr: ds, info: getDateInfo(ds, attendance) });
  }
  return arr;
};

// Display labels
const MONTH_NAMES_EN = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
const MONTH_NAMES_CN = ["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"];

// Get year/month from date string
const monthFromDate = (dateStr) => {
  const [Y, m] = dateStr.split("-").map(Number);
  return { Y, M: m - 1 };
};

// 歷史名單合併：看某年某月的統計時,把「該月還在隊上、之後才畢業/刪除」的人納入
// 判斷：deletedAt 在該月最後一天之後 = 該月整月在隊 → 納入
// （M 為 0-indexed）
const withGraduated = (roster, deletedPersons, Y, M) => {
  if (!deletedPersons || deletedPersons.length === 0) return roster;
  const monthEnd = new Date(Y, M + 1, 0, 23, 59, 59, 999).getTime();  // 該月最後一刻
  const currentSeqs = new Set(roster.map(p => p.seq));
  const stillActive = deletedPersons.filter(p =>
    (p.deletedAt || 0) > monthEnd && !currentSeqs.has(p.seq)
  );
  if (stillActive.length === 0) return roster;
  return [...roster, ...stillActive].sort((a, b) => a.seq - b.seq);
};

// Find first/last training day in a month
const firstTrainingDay = (Y, M) => {
  const days = buildMonthDays(Y, M).filter(x => !x.info.off);
  return days[0]?.dateStr;
};
const lastTrainingDay = (Y, M) => {
  const days = buildMonthDays(Y, M).filter(x => !x.info.off);
  return days[days.length - 1]?.dateStr;
};

// Find next/prev month
const shiftMonth = (Y, M, delta) => {
  const d = new Date(Y, M + delta, 1);
  return { Y: d.getFullYear(), M: d.getMonth() };
};

// ============ STYLES ============
const CSS = `
  .att-root {
    --bg: #F8F7F2; --bg-2: #EDF1EF; --panel: #FFFFFF; --panel-2: #F3F6F5;
    --ink: #163B50; --ink-2: #2B4A5C; --mute: #526471;
    --line: #DCE5E8; --line-strong: #A9BCC4;
    --green: #1E7B4F; --green-2: #2E9468; --green-bg: #E1F3E8;
    --red: #B83A3A; --red-2: #D64B4B; --red-bg: #FDE8E8;
    --amber: #A16207; --amber-bg: #FFF3D6;
    --blue: #3267B1; --blue-bg: #E7F0FF;
    --accent: #26BBA8; --accent-2: #163B50; --accent-bg: #E5F7F4; --accent-text: #0F766E;
    background-color: var(--bg);
    color: var(--ink);
    font-family: 'Noto Sans TC', system-ui, -apple-system, sans-serif;
    line-height: 1.5;
    min-height: 100vh;
    background-image:
      linear-gradient(to right, rgba(22,59,80,0.035) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(22,59,80,0.035) 1px, transparent 1px);
    background-size: 28px 28px;
  }
  .display { font-family: 'Anton', 'Noto Sans TC', sans-serif; letter-spacing: 0.01em; line-height: 0.9; }
  .display-cn { font-family: 'Noto Sans TC', sans-serif; font-weight: 900; letter-spacing: 0.04em; }
  .num { font-family: 'JetBrains Mono', ui-monospace, monospace; font-feature-settings: "tnum"; }
  .tk-x { letter-spacing: 0.32em; }
  .tk-l { letter-spacing: 0.16em; }
  .pulse-dot { display:inline-block; width:8px; height:8px; border-radius:50%;
    background: var(--red-2); box-shadow: 0 0 0 0 rgba(214,75,75,0.6);
    animation: pulse 1.8s infinite; }
  @keyframes pulse { 0% { box-shadow:0 0 0 0 rgba(214,75,75,0.55);} 70% {box-shadow:0 0 0 10px rgba(214,75,75,0);} 100% {box-shadow:0 0 0 0 rgba(214,75,75,0);} }
  .row-fade-in { animation: fadeIn 0.25s ease-out; }
  .tab-fade { animation: fadeIn 0.3s ease-out; }
  @keyframes fadeIn { from { opacity:0; transform: translateY(2px);} to {opacity:1; transform: none;} }
  .btn-tactile { transition: transform 0.1s ease, background 0.15s ease, color 0.15s ease, border-color 0.15s ease; }
  .btn-tactile:active { transform: scale(0.94); }
  .heat-cell { transition: transform 0.15s ease; }
  .heat-cell:hover { transform: scale(1.6); z-index: 10; position: relative; }
  .scrollx { overflow-x: auto; }
  .scrollx::-webkit-scrollbar { height: 6px; }
  .scrollx::-webkit-scrollbar-thumb { background: var(--line-strong); border-radius: 3px; }
`;

// ============ MAIN APP ============
export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    // 處理 iOS Safari redirect 登入回傳結果
    getRedirectResult(auth)
      .then((result) => {
        if (result?.user) {
          // 登入成功，onAuthStateChanged 會接管
          console.log("Redirect 登入成功:", result.user.email);
        }
      })
      .catch((err) => {
        console.error("Redirect 登入錯誤:", err);
      });

    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
  }, []);

  if (authLoading) {
    return (
      <div className="att-root w-full min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }
  if (!user) return (<><XmasLayer withCard={false} /><LoginScreen /></>);
  return (<><XmasLayer withCard={true} /><AttendanceApp user={user} /></>);
}

function AttendanceApp({ user }) {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+TC:wght@300;400;500;700;900&display=swap";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.innerHTML = CSS;
    document.head.appendChild(style);
    return () => {
      try { document.head.removeChild(link); } catch (e) {}
      try { document.head.removeChild(style); } catch (e) {}
    };
  }, []);

  const [tab, setTab] = useState("rollcall");
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    const ts = toDateStr(today);
    if (!getDateInfo(ts).off) return ts;
    // Today is Sunday, find next training day
    for (let i = 1; i <= 7; i++) {
      const next = new Date(today);
      next.setDate(today.getDate() + i);
      const ns = toDateStr(next);
      if (!getDateInfo(ns).off) return ns;
    }
    return ts;
  });

  // Derive current month from selectedDate (auto-rolls when month changes)
  const { Y, M } = monthFromDate(selectedDate);
  const [period, setPeriod] = useState("am");
  const [attendanceRaw, setAttendanceLocal] = useState({});
  const [attLoaded, setAttLoaded] = useState(false);
  const [rosterLoaded, setRosterLoaded] = useState(false);
  // 家長功能：綁定、家長登記、同步給家長的資料
  const [parentBindings, setParentBindingsLocal] = useState({});   // { seq: [email,...] }
  const [bindingsLoaded, setBindingsLoaded] = useState(false);
  const [parentReqs, setParentReqs] = useState([]);                 // [{ id: email, changes }]
  const [parentViews, setParentViews] = useState({});               // { email: view }
  const [viewsLoaded, setViewsLoaded] = useState(false);
  // 同時是員工又是家長的人：可在「點名管理」與「家長專區」之間切換（記住上次停留的那一邊）
  const [viewMode, setViewModeState] = useState(() => {
    try { return localStorage.getItem("longmen_view_mode") === "parent" ? "parent" : "staff"; } catch (e) { return "staff"; }
  });
  const setViewMode = (m) => {
    setViewModeState(m);
    try { localStorage.setItem("longmen_view_mode", m); } catch (e) {}
    try { window.scrollTo(0, 0); } catch (e) {}
  };
  const [parentSelf, setParentSelf] = useState(undefined);          // 非員工：自己的家長資料（undefined=載入中, null=沒有）
  const [todayTpe, setTodayTpe] = useState(tpeDateStr(0));
  const parentAdj = useMemo(() => buildAdjMap(parentReqs, parentBindings), [parentReqs, parentBindings]);
  // 疊上家長臨時異動後的出席資料（畫面與統計都用這份；寫回 Firestore 時仍用原始資料）
  const attendance = useMemo(() => mergeParentAdj(attendanceRaw, parentAdj), [attendanceRaw, parentAdj]);
  const [roster, setRosterLocal] = useState(DEFAULT_ROSTER);
  const [config, setConfigLocal] = useState({ admins: [] });
  // 場地顯示名稱（主管理員可自訂）— 每次 render 先套用，下面的畫面才會用到新名稱
  applyVenueNames(config.venueNames, attendance);
  // 週日是否開放點名，取決於行事曆編輯與點名資料；只在這個「簽章」變動時才重算當月日期表
  const sundaySig = (() => {
    const last = new Date(Y, M + 1, 0).getDate();
    let sig = "";
    for (let d = 1; d <= last; d++) {
      const ds = `${Y}-${pad(M + 1)}-${pad(d)}`;
      if (fromDateStr(ds).getDay() === 0) sig += getDateInfo(ds, attendance).off ? "0" : "1";
    }
    return sig;
  })();
  const MONTH_DAYS = useMemo(() => buildMonthDays(Y, M, attendance), [Y, M, sundaySig]);
  const TRAINING_DAYS = useMemo(() => MONTH_DAYS.filter(x => !x.info.off), [MONTH_DAYS]);
  const [configLoaded, setConfigLoaded] = useState(false);
  const [screenshotMode, setScreenshotMode] = useState(false);
  const [syncStatus, setSyncStatus] = useState("connecting"); // connecting / synced / saving / error
  const [lastSaveTime, setLastSaveTime] = useState(null);
  // 比賽成績資料
  const [swimStats, setSwimStatsLocal] = useState({ events: [], meets: [], swimmers: {}, _version: null });
  const [swimStatsLoaded, setSwimStatsLoaded] = useState(false);
  // 已刪除人員（畢業生等）— 供歷史月份統計使用,僅管理員訂閱
  const [deletedPersons, setDeletedPersons] = useState([]);

  // 員工（主管理員／管理員／已核准訪客）或初始化階段才訂閱全隊資料；家長只讀自己的 parent_view
  const _em = (user.email || "").toLowerCase();
  const _staff = !!_em && (
    (config.owner || "").toLowerCase() === _em ||
    (config.admins || []).some(e => (e || "").toLowerCase() === _em) ||
    (config.viewers || []).some(e => (e || "").toLowerCase() === _em)
  );
  const _noAdmins = !(config.owner || "") && (config.admins || []).length === 0;
  const staffReady = configLoaded && (_staff || _noAdmins);

  // === Firestore real-time sync: attendance ===
  useEffect(() => {
    if (!staffReady) return;
    const ref = doc(db, "teams", "longmen", "data", "attendance");
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          setAttendanceLocal(snap.data().value || {});
        }
        setAttLoaded(true);
        setSyncStatus("synced");
      },
      (err) => {
        console.error("Firestore listen error:", err);
        setSyncStatus("error");
      }
    );
    return unsub;
  }, [staffReady]);

  // === Firestore real-time sync: roster ===
  useEffect(() => {
    if (!staffReady) return;
    const ref = doc(db, "teams", "longmen", "data", "roster");
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists() && Array.isArray(snap.data().value)) {
          setRosterLocal(snap.data().value);
          setRosterLoaded(true);
        }
      },
      (err) => console.error("Roster listen error:", err)
    );
    return unsub;
  }, [staffReady]);

  // === Firestore real-time sync: config (admin list) ===
  useEffect(() => {
    const ref = doc(db, "teams", "longmen", "data", "config");
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          setConfigLocal(snap.data() || { admins: [] });
        } else {
          setConfigLocal({ admins: [] });
        }
        setConfigLoaded(true);
      },
      (err) => {
        console.error("Config listen error:", err);
        setConfigLoaded(true);
      }
    );
    return unsub;
  }, []);

  // === Firestore real-time sync: swim_stats (比賽成績) ===
  useEffect(() => {
    if (!staffReady) return;
    const ref = doc(db, "teams", "longmen", "data", "swim_stats");
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setSwimStatsLocal({
            events: data.events || [],
            meets: data.meets || [],
            swimmers: data.swimmers || {},
            _version: data._version || null,
          });
        }
        setSwimStatsLoaded(true);
      },
      (err) => {
        console.error("Swim stats listen error:", err);
        setSwimStatsLoaded(true);
      }
    );
    return unsub;
  }, [staffReady]);

  // setSwimStats wrapper：寫入 Firebase
  const setSwimStats = async (updater) => {
    const next = typeof updater === "function" ? updater(swimStats) : updater;
    setSwimStatsLocal(next);
    const ref = doc(db, "teams", "longmen", "data", "swim_stats");
    await setDoc(ref, {
      ...next,
      _version: new Date().toISOString(),
      updatedBy: user.email,
    });
    // 寫入失敗會 throw 出去,讓呼叫者（如 SwimStatsImporter）能 catch 並顯示錯誤
  };

  const userEmail = (user.email || "").toLowerCase();
  const ownerEmail = (config.owner || "").toLowerCase();
  const adminList = (config.admins || []).map(e => (e || "").toLowerCase());
  const viewerList = (config.viewers || []).map(e => (e || "").toLowerCase());
  const pendingList = (config.pending || []).map(p => (p?.email || "").toLowerCase());
  const isOwner = ownerEmail === userEmail;
  const isAdmin = isOwner || adminList.includes(userEmail);
  const isViewer = viewerList.includes(userEmail);
  const isApproved = isAdmin || isViewer;  // 管理員或已核准訪客
  const isPending = pendingList.includes(userEmail);
  const noAdminsYet = configLoaded && !ownerEmail && adminList.length === 0;

  // === Firestore sync: deleted_persons（畢業生等）— 供歷史月份統計,僅管理員可讀 ===
  useEffect(() => {
    if (!isAdmin) { setDeletedPersons([]); return; }
    const ref = doc(db, "teams", "longmen", "data", "deleted_persons");
    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists() && Array.isArray(snap.data().value)) {
        setDeletedPersons(snap.data().value);
      } else {
        setDeletedPersons([]);
      }
    }, () => setDeletedPersons([]));
    return unsub;
  }, [isAdmin]);

  // === 家長功能（員工端）：訂閱綁定、家長登記、已同步的家長資料 ===
  useEffect(() => {
    if (!isApproved) return;
    const u1 = onSnapshot(doc(db, "teams", "longmen", "data", "parent_bindings"), (snap) => {
      setParentBindingsLocal(snap.exists() ? (snap.data().value || {}) : {});
      setBindingsLoaded(true);
    }, () => setBindingsLoaded(true));
    const u2 = onSnapshot(collection(db, "teams", "longmen", "parent_requests"), (snap) => {
      setParentReqs(snap.docs.map(d => ({ id: d.id, changes: d.data().changes || {} })));
    }, () => {});
    const u3 = onSnapshot(collection(db, "teams", "longmen", "parent_view"), (snap) => {
      const m = {};
      snap.docs.forEach(d => { m[d.id] = d.data(); });
      setParentViews(m);
      setViewsLoaded(true);
    }, () => setViewsLoaded(true));
    return () => { u1(); u2(); u3(); };
  }, [isApproved]);

  // 家長綁定（主管理員在「管理」分頁編輯）
  const setParentBindings = (nextValue) => {
    setParentBindingsLocal(nextValue);
    return setDoc(doc(db, "teams", "longmen", "data", "parent_bindings"), {
      value: nextValue, updatedBy: user.email || user.uid, updatedAt: Date.now(),
    });
  };

  // 台北時間跨日時更新（家長截止時間以台北時間 24:00 為準）
  useEffect(() => {
    const t = setInterval(() => setTodayTpe(p => { const n = tpeDateStr(0); return n === p ? p : n; }), 30000);
    return () => clearInterval(t);
  }, []);

  // 管理員端：把「每位家長自己孩子的資料」同步成獨立文件（資料有變動才寫入）
  const parentSyncReady = isAdmin && attLoaded && rosterLoaded && bindingsLoaded && viewsLoaded && configLoaded;
  useEffect(() => {
    if (!parentSyncReady) return;
    const timer = setTimeout(async () => {
      try {
        const views = buildParentViews({ roster, attendance, bindings: parentBindings, config, today: todayTpe });
        Object.keys(parentViews).forEach(email => {
          if (!views[email] && (parentViews[email].children || []).length > 0) views[email] = emptyParentView(email);
        });
        for (const email of Object.keys(views)) {
          const v = views[email];
          if (parentViews[email]?.hash === v.hash) continue;
          await setDoc(doc(db, "teams", "longmen", "parent_view", email), {
            ...v, updatedAt: Date.now(), updatedBy: user.email || user.uid,
          });
        }
      } catch (e) {
        console.error("Parent view sync failed:", e);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [parentSyncReady, roster, attendance, parentBindings, config.semester, config.venueNames, todayTpe, parentViews]);

  // === 家長功能（家長端）：非員工時，讀取自己的家長資料 ===
  useEffect(() => {
    if (!configLoaded || isApproved || noAdminsYet || !userEmail) return;
    const unsub = onSnapshot(doc(db, "teams", "longmen", "parent_view", userEmail), (snap) => {
      setParentSelf(snap.exists() ? snap.data() : null);
    }, () => setParentSelf(null));
    return unsub;
  }, [configLoaded, isApproved, noAdminsYet, userEmail]);

  // === 24 小時寬限期：判斷某個日期是否還可以被一般管理員修改 ===
  // 規則：訓練日當天的 23:59 之後鎖定，需主管理員才能改
  const canEditDate = (dateStr) => {
    if (isOwner) return true;   // 主管理員不受限
    if (!isAdmin) return false; // 非管理員（訪客）不能修改
    // 一般管理員（教練）：當天＋前兩天可改，訓練日後第 2 天 23:59 鎖定
    return new Date() <= editDeadlineOf(dateStr);
  };
  const isToday = (dateStr) => {
    const today = new Date();
    return toDateStr(today) === dateStr;
  };

  // 包裝版 setAttendance：點名修改 + 時間限制 + 編輯紀錄
  // 用法不變：setAttendance(prev => ...) 或 setAttendance({...})
  // 但會自動：1) 記錄差異 2) 超時擋下
  const setAttendance = (updater, opts = {}) => {
    setAttendanceLocal((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      // 找出哪一天 / 哪個時段被改 → 用 opts.dateStr 提示
      const dateStr = opts.dateStr;
      if (dateStr && !canEditDate(dateStr)) {
        // 不允許 → 不寫入，跳警告（由 caller 處理）
        if (opts.onBlocked) opts.onBlocked(dateStr);
        return prev;
      }
      setSyncStatus("saving");
      const ref = doc(db, "teams", "longmen", "data", "attendance");
      setDoc(ref, {
        value: next,
        updatedBy: user.email || user.uid,
        updatedAt: Date.now(),
      })
        .then(() => {
          setSyncStatus("synced");
          setLastSaveTime(Date.now());
          // 寫紀錄
          if (opts.logPayload) {
            logAction("edit_attendance", opts.logPayload);
          }
        })
        .catch((err) => {
          console.error("Save failed:", err);
          setSyncStatus("error");
        });
      return next;
    });
  };

  const setRoster = (updater, opts = {}) => {
    setRosterLocal((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      setSyncStatus("saving");
      const ref = doc(db, "teams", "longmen", "data", "roster");
      setDoc(ref, {
        value: next,
        updatedBy: user.email || user.uid,
        updatedAt: Date.now(),
      })
        .then(() => {
          setSyncStatus("synced");
          setLastSaveTime(Date.now());
          if (opts.logAction) {
            logAction(opts.logAction, opts.logPayload || {});
          }
        })
        .catch((err) => {
          console.error("Roster save failed:", err);
          setSyncStatus("error");
        });
      return next;
    });
  };

  const setConfig = (updater) => {
    setConfigLocal((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      setSyncStatus("saving");
      const ref = doc(db, "teams", "longmen", "data", "config");
      setDoc(ref, {
        ...next,
        updatedBy: user.email || user.uid,
        updatedAt: Date.now(),
      })
        .then(() => {
          setSyncStatus("synced");
          setLastSaveTime(Date.now());
        })
        .catch((err) => {
          console.error("Config save failed:", err);
          setSyncStatus("error");
        });
      return next;
    });
  };

  // === 寫入編輯紀錄（audit log） ===
  // action: 動作類型（例如 "edit_attendance", "add_person", "delete_person"...）
  // payload: { target?, before?, after?, note? }
  const logAction = async (action, payload = {}) => {
    try {
      const colRef = collection(db, "teams", "longmen", "audit_log");
      await addDoc(colRef, {
        action,
        user: user.email || user.uid,
        userName: user.displayName || "",
        timestamp: Date.now(),
        ...payload,
      });
    } catch (err) {
      console.error("Failed to log action:", err);
      // 失敗也不影響主操作
    }
  };

  // 匯出 xlsx 三分頁：個人匯總 / 場次彙整 / 完整紀錄
  const exportAll = () => {
    const wb = XLSX.utils.book_new();
    // 匯出用名單：歷史月份自動納入該月仍在隊的已畢業成員
    const exportRoster = withGraduated(roster, deletedPersons, Y, M);

    // ========== Sheet 1: 個人匯總 ==========
    // 按序號排序（依名冊順序，方便家長/教練查找）
    const personData = [...exportRoster].sort((a, b) => a.seq - b.seq).map(p => {
      let scheduled = 0, present = 0, absent = 0, pending = 0, late = 0, bonus = 0;
      let yyAm = 0, yyPm = 0;
      let soloAm = 0, soloPm = 0;  // 個練計數
      let yyAmPaid = 0, yyPmPaid = 0;  // 實際應收場次（排除個練日）
      TRAINING_DAYS.forEach(day => {
        const dayData = attendance[day.dateStr] || {};
        const amVenue = getVenue(attendance, day.dateStr, "am");
        const pmVenue = getVenue(attendance, day.dateStr, "pm");
        // 此人當日是否個練（任一場勾就整天免費）
        const dayHasSolo = !!(dayData.am_solo?.[p.seq] || dayData.pm_solo?.[p.seq]);
        // AM
        const amSch = getSch(attendance, day.dateStr, p, day.info.amIdx);
        const amAc = dayData.am?.[p.seq];
        const amIsLate = !!dayData.am_late?.[p.seq];
        const amIsSolo = !!dayData.am_solo?.[p.seq];
        if (amSch) scheduled++;
        if (amSch && amAc === "present") {
          present++;
          if (amIsLate) late++;
          if (amVenue === "yongyun") {
            yyAm++;
            if (amIsSolo) soloAm++;
            if (!dayHasSolo) yyAmPaid++;
          }
        }
        if (amSch && amAc === "absent") absent++;
        if (amSch && !amAc) pending++;
        if (!amSch && amAc === "present") {
          bonus++;
          if (amIsLate) late++;
          if (amVenue === "yongyun") {
            yyAm++;
            if (amIsSolo) soloAm++;
            if (!dayHasSolo) yyAmPaid++;
          }
        }
        // PM
        const pmSch = getSch(attendance, day.dateStr, p, day.info.pmIdx);
        const pmAc = dayData.pm?.[p.seq];
        const pmIsLate = !!dayData.pm_late?.[p.seq];
        const pmIsSolo = !!dayData.pm_solo?.[p.seq];
        if (pmSch) scheduled++;
        if (pmSch && pmAc === "present") {
          present++;
          if (pmIsLate) late++;
          if (pmVenue === "yongyun") {
            yyPm++;
            if (pmIsSolo) soloPm++;
            if (!dayHasSolo) yyPmPaid++;
          }
        }
        if (pmSch && pmAc === "absent") absent++;
        if (pmSch && !pmAc) pending++;
        if (!pmSch && pmAc === "present") {
          bonus++;
          if (pmIsLate) late++;
          if (pmVenue === "yongyun") {
            yyPm++;
            if (pmIsSolo) soloPm++;
            if (!dayHasSolo) yyPmPaid++;
          }
        }
      });
      const rate = scheduled === 0 ? 0 : Math.round(present / scheduled * 100);
      const yyTotal = yyAm + yyPm;
      const yyPaid = yyAmPaid + yyPmPaid;
      const soloTotal = soloAm + soloPm;
      const yyFee = yyPaid * VENUE_FEE;
      return {
        "序號": p.seq,
        "班級": p.cls,
        "座號": p.num,
        "姓名": p.name,
        "年級": GRADE_NAMES[p.grade],
        "表定": scheduled,
        "實到": present,
        "缺席": absent,
        "待點名": pending,
        "臨時出席": bonus,
        "遲到": late,
        "出席率": `${rate}%`,
        [`${EXT_LABEL}早訓`]: yyAm,
        [`${EXT_LABEL}午訓`]: yyPm,
        [`${EXT_LABEL}總場`]: yyTotal,
        "個練場次": soloTotal,
        "應收場次": yyPaid,
        "應收費用": yyFee > 0 ? yyFee : "",
      };
    });
    const totalFee = personData.reduce((acc, r) => acc + (r["應收費用"] || 0), 0);
    const totalScheduled = personData.reduce((acc, r) => acc + r["表定"], 0);
    const totalPresent = personData.reduce((acc, r) => acc + r["實到"], 0);
    personData.push({
      "序號": "",
      "班級": "",
      "座號": "",
      "姓名": "─ 全隊合計 ─",
      "年級": "",
      "表定": totalScheduled,
      "實到": totalPresent,
      "缺席": personData.reduce((a, r) => a + r["缺席"], 0),
      "待點名": personData.reduce((a, r) => a + r["待點名"], 0),
      "臨時出席": personData.reduce((a, r) => a + r["臨時出席"], 0),
      "遲到": personData.reduce((a, r) => a + r["遲到"], 0),
      "出席率": totalScheduled === 0 ? "0%" : `${Math.round(totalPresent / totalScheduled * 100)}%`,
      [`${EXT_LABEL}早訓`]: personData.reduce((a, r) => a + r[`${EXT_LABEL}早訓`], 0),
      [`${EXT_LABEL}午訓`]: personData.reduce((a, r) => a + r[`${EXT_LABEL}午訓`], 0),
      [`${EXT_LABEL}總場`]: personData.reduce((a, r) => a + r[`${EXT_LABEL}總場`], 0),
      "個練場次": personData.reduce((a, r) => a + r["個練場次"], 0),
      "應收場次": personData.reduce((a, r) => a + r["應收場次"], 0),
      "應收費用": totalFee,
    });
    const ws1 = XLSX.utils.json_to_sheet(personData);
    ws1["!cols"] = [
      { wch: 6 }, { wch: 8 }, { wch: 6 }, { wch: 10 }, { wch: 8 },
      { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 8 }, { wch: 6 }, { wch: 6 },
      { wch: 8 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 10 },
    ];
    XLSX.utils.book_append_sheet(wb, ws1, "個人匯總");

    // ========== Sheet 2: 場次彙整 ==========
    // 在每場次內，隊員按序號排序
    const sortedRoster = [...exportRoster].sort((a, b) => a.seq - b.seq);
    const sessionData = [];
    TRAINING_DAYS.forEach(day => {
      const dayData = attendance[day.dateStr] || {};
      ["am", "pm"].forEach(per => {
        const idx = per === "am" ? day.info.amIdx : day.info.pmIdx;
        const slot = dayData[per] || {};
        const lateSlot = dayData[per === "am" ? "am_late" : "pm_late"] || {};
        const venue = getVenue(attendance, day.dateStr, per);
        let sch = 0, on = 0, no = 0, pn = 0, bn = 0, lt = 0, yyOn = 0, yyPaid = 0, soloCnt = 0;
        sortedRoster.forEach(p => {
          const isSch = getSch(attendance, day.dateStr, p, idx);
          const ac = slot[p.seq];
          const isLate = !!lateSlot[p.seq];
          // 整天個練判斷
          const dayHasSolo = !!(dayData.am_solo?.[p.seq] || dayData.pm_solo?.[p.seq]);
          const isSoloThis = !!(per === "am" ? dayData.am_solo?.[p.seq] : dayData.pm_solo?.[p.seq]);
          if (isSch) sch++;
          if (isSch && ac === "present") {
            on++;
            if (isLate) lt++;
            if (venue === "yongyun") {
              yyOn++;
              if (isSoloThis) soloCnt++;
              if (!dayHasSolo) yyPaid++;
            }
          }
          if (isSch && ac === "absent") no++;
          if (isSch && !ac) pn++;
          if (!isSch && ac === "present") {
            bn++;
            if (isLate) lt++;
            if (venue === "yongyun") {
              yyOn++;
              if (isSoloThis) soloCnt++;
              if (!dayHasSolo) yyPaid++;
            }
          }
        });
        const fee = venue === "yongyun" ? yyPaid * VENUE_FEE : 0;
        sessionData.push({
          "日期": day.dateStr,
          "星期": day.info.dayLabel,
          "時段": per === "am" ? "早訓" : "午訓",
          "場地": vLabel(venue, day.dateStr, per),
          "表定": sch,
          "實到": on,
          "缺席": no,
          "待點名": pn,
          "臨時出席": bn,
          "遲到": lt,
          "出席率": sch === 0 ? "—" : `${Math.round(on / sch * 100)}%`,
          "個練": venue === "yongyun" ? soloCnt : "",
          [`${EXT_LABEL}費`]: fee > 0 ? fee : "",
          "整日備註": dayData.notes || "",
        });
      });
    });
    const sessionTotalFee = sessionData.reduce((a, r) => a + (r[`${EXT_LABEL}費`] || 0), 0);
    sessionData.push({
      "日期": "",
      "星期": "",
      "時段": "",
      "場地": "─ 合計 ─",
      "表定": sessionData.reduce((a, r) => a + r["表定"], 0),
      "實到": sessionData.reduce((a, r) => a + r["實到"], 0),
      "缺席": sessionData.reduce((a, r) => a + r["缺席"], 0),
      "待點名": sessionData.reduce((a, r) => a + r["待點名"], 0),
      "臨時出席": sessionData.reduce((a, r) => a + r["臨時出席"], 0),
      "遲到": sessionData.reduce((a, r) => a + r["遲到"], 0),
      "出席率": "",
      "個練": sessionData.reduce((a, r) => a + (typeof r["個練"] === "number" ? r["個練"] : 0), 0),
      [`${EXT_LABEL}費`]: sessionTotalFee,
      "整日備註": "",
    });
    const ws2 = XLSX.utils.json_to_sheet(sessionData);
    ws2["!cols"] = [
      { wch: 12 }, { wch: 6 }, { wch: 6 }, { wch: 8 },
      { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 8 }, { wch: 6 }, { wch: 6 },
      { wch: 8 }, { wch: 6 }, { wch: 8 }, { wch: 30 },
    ];
    XLSX.utils.book_append_sheet(wb, ws2, "場次彙整");

    // ========== Sheet 3: 完整紀錄 ==========
    // 在每場次內，隊員按序號排序（sortedRoster 已在 Sheet 2 定義）
    const fullData = [];
    TRAINING_DAYS.forEach(day => {
      const dayData = attendance[day.dateStr] || {};
      ["am", "pm"].forEach(per => {
        const idx = per === "am" ? day.info.amIdx : day.info.pmIdx;
        const slot = dayData[per] || {};
        const lateSlot = dayData[per === "am" ? "am_late" : "pm_late"] || {};
        const noteSlot = dayData[per === "am" ? "am_notes" : "pm_notes"] || {};
        const soloSlot = dayData[per === "am" ? "am_solo" : "pm_solo"] || {};
        const venue = getVenue(attendance, day.dateStr, per);
        const isYy = venue === "yongyun";
        sortedRoster.forEach(p => {
          const sch = getSch(attendance, day.dateStr, p, idx);
          const ac = slot[p.seq];
          const isLate = !!lateSlot[p.seq];
          const isSolo = !!soloSlot[p.seq];
          // 整天個練判斷
          const dayHasSolo = !!(dayData.am_solo?.[p.seq] || dayData.pm_solo?.[p.seq]);
          const note = noteSlot[p.seq] || "";
          // 永運場次出席：個練日 → 免費；否則 $50
          const fee = isYy && ac === "present" ? (dayHasSolo ? "" : VENUE_FEE) : "";
          fullData.push({
            "日期": day.dateStr,
            "星期": day.info.dayLabel,
            "時段": per === "am" ? "早訓" : "午訓",
            "場地": vLabel(venue, day.dateStr, per),
            "序號": p.seq,
            "班級": p.cls,
            "座號": p.num,
            "姓名": p.name,
            "年級": GRADE_NAMES[p.grade],
            "表定": sch ? "出席" : "不出席",
            "實際": ac === "present" ? "出席" : ac === "absent" ? "未到" : "未點名",
            "遲到": isLate ? "是" : "",
            "個練": isYy && isSolo ? "是" : "",
            "備註": note,
            [`${EXT_LABEL}費`]: fee,
          });
        });
      });
      // 整日備註
      if (dayData.notes) {
        fullData.push({
          "日期": day.dateStr,
          "星期": day.info.dayLabel,
          "時段": "整日備註",
          "場地": "",
          "序號": "",
          "班級": "",
          "座號": "",
          "姓名": "",
          "年級": "",
          "表定": "",
          "實際": "",
          "遲到": "",
          "個練": "",
          "備註": dayData.notes,
          [`${EXT_LABEL}費`]: "",
        });
      }
    });
    const ws3 = XLSX.utils.json_to_sheet(fullData);
    ws3["!cols"] = [
      { wch: 12 }, { wch: 6 }, { wch: 8 }, { wch: 6 },
      { wch: 6 }, { wch: 8 }, { wch: 6 }, { wch: 10 }, { wch: 8 },
      { wch: 8 }, { wch: 8 }, { wch: 6 }, { wch: 6 }, { wch: 24 }, { wch: 8 },
    ];
    XLSX.utils.book_append_sheet(wb, ws3, "完整紀錄");

    // 寫檔
    XLSX.writeFile(wb, `龍門泳隊_${Y}年${M + 1}月報表.xlsx`);
  };

  // === 訪客審核機制 ===
  // 如果尚未核准 (非 owner、admin、viewer) 且 config 已載入 → 顯示等候畫面
  // 例外：noAdminsYet 時不擋（讓初始化能進行）
  if (configLoaded && !noAdminsYet && !isApproved) {
    if (parentSelf === undefined) {
      return (
        <div className="att-root w-full min-h-screen flex items-center justify-center">
          <LoadingSpinner />
        </div>
      );
    }
    if (parentSelf && (parentSelf.children || []).length > 0) {
      return <ParentApp user={user} view={parentSelf} isOwner={false} />;
    }
    return (
      <PendingApprovalScreen
        user={user}
        config={config}
        setConfig={setConfig}
        isPending={isPending}
        ownerEmail={ownerEmail}
      />
    );
  }

  // 員工同時被綁定為家長 → 可切到家長專區（畫面分流，不是權限分隔）
  const myParentView = isApproved && !noAdminsYet && userEmail ? parentViews[userEmail] : null;
  const canSwitchParent = !!(myParentView && (myParentView.children || []).length > 0);
  if (canSwitchParent && viewMode === "parent") {
    return <ParentApp user={user} view={myParentView} onSwitch={() => setViewMode("staff")} isOwner={isOwner} />;
  }

  // Screenshot mode: render clean view only
  if (screenshotMode) {
    return (
      <RosterContext.Provider value={{ roster, setRoster }}>
        <div className="att-root w-full">
          <ScreenshotView
            selectedDate={selectedDate}
            attendance={attendance}
            onExit={() => setScreenshotMode(false)}
            onPrevDay={() => {
              const idx = TRAINING_DAYS.findIndex(d => d.dateStr === selectedDate);
              if (idx === -1) return;
              const ni = (idx - 1 + TRAINING_DAYS.length) % TRAINING_DAYS.length;
              setSelectedDate(TRAINING_DAYS[ni].dateStr);
            }}
            onNextDay={() => {
              const idx = TRAINING_DAYS.findIndex(d => d.dateStr === selectedDate);
              if (idx === -1) return;
              const ni = (idx + 1) % TRAINING_DAYS.length;
              setSelectedDate(TRAINING_DAYS[ni].dateStr);
            }}
          />
        </div>
      </RosterContext.Provider>
    );
  }

  return (
    <RosterContext.Provider value={{ roster, setRoster }}>
    <div className="att-root w-full">
      <div className="max-w-6xl mx-auto px-4 py-6 sm:px-8 sm:py-10">
        <header className="mb-6">
          {/* Sync status + User bar */}
          <div className="flex items-center justify-between mb-4 px-3 py-2 rounded-lg border"
               style={{ borderColor: "var(--line)", background: "var(--panel)" }}>
            <SyncStatusBadge status={syncStatus} lastSaveTime={lastSaveTime} />
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--ink-2)" }}>
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="w-5 h-5 rounded-full" />
                ) : (
                  <User size={14} />
                )}
                <span className="hidden sm:inline">{user.displayName || user.email}</span>
              </div>
              {canSwitchParent && (
                <button onClick={() => setViewMode("parent")}
                        className="btn-tactile flex items-center gap-1 px-2 py-1 rounded text-xs border font-medium"
                        style={{ borderColor: "var(--accent-2)", background: "var(--accent-2)", color: "#fff" }}>
                  👪 家長專區
                </button>
              )}
              <button onClick={() => signOut(auth)}
                      className="btn-tactile flex items-center gap-1 px-2 py-1 rounded text-xs border"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                <LogOut size={12} />
                登出
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4">
            <div className="flex items-start gap-3 sm:gap-4">
              {/* Team badge */}
              <div className="shrink-0">
                <TeamBadge size={64} />
              </div>
              <div>
                <div className="text-[10px] sm:text-xs tk-x mb-2 flex items-center gap-2"
                     style={{ color: "var(--mute)" }}>
                  <span className="inline-block w-6 sm:w-8 h-px" style={{ background: "#1A3D4D" }} />
                  LONGMEN JUNIOR HIGH · SWIM TEAM
                </div>
                <h1 className="display text-4xl sm:text-7xl" style={{ color: "#1A3D4D" }}>
                  LONGMEN<span style={{ color: "#2DBFA8" }}>·</span>SWIM
                </h1>
                <div className="display-cn text-lg sm:text-2xl mt-2" style={{ color: "#1A3D4D" }}>
                  龍門國中泳隊
                </div>
                <div className="text-sm sm:text-base mt-1" style={{ color: "var(--ink-2)" }}>
                  訓練點名簿　·　{Y} / {MONTH_NAMES_EN[M]}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <button onClick={() => setScreenshotMode(true)}
                      className="btn-tactile w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 sm:py-2 text-sm rounded-lg border-2 font-medium"
                      style={{ borderColor: "var(--accent-2)", background: "var(--accent-2)", color: "#fff" }}>
                <Camera size={16} strokeWidth={2.5} />
                截圖模式（傳給老師）
              </button>
              {isAdmin && (
                <button onClick={exportAll}
                        className="btn-tactile w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 text-sm rounded-lg border-2 font-medium"
                        style={{ borderColor: "var(--accent-2)", background: "var(--accent-2)", color: "var(--bg)" }}
                        title="匯出 Excel 三分頁：個人匯總 / 場次彙整 / 完整紀錄">
                  <Download size={16} strokeWidth={2.5} />
                  匯出全月報表
                </button>
              )}
            </div>
          </div>
        </header>

        <TabBar tab={tab} setTab={setTab} isOwner={isOwner} isAdmin={isAdmin} />

        <div className="tab-fade">
        <ViewErrorBoundary key={tab}>
          {tab === "rollcall" && (
            <RollCallView
              selectedDate={selectedDate} setSelectedDate={setSelectedDate}
              period={period} setPeriod={setPeriod}
              attendance={attendance} setAttendance={setAttendance}
              Y={Y} M={M} MONTH_DAYS={MONTH_DAYS} TRAINING_DAYS={TRAINING_DAYS}
              isOwner={isOwner} isAdmin={isAdmin} canEditDate={canEditDate}
              user={user}
            />
          )}
          {tab === "daily" && (
            <DailyView
              selectedDate={selectedDate} setSelectedDate={setSelectedDate}
              attendance={attendance}
              setTab={setTab} setPeriod={setPeriod}
              screenshotMode={screenshotMode} setScreenshotMode={setScreenshotMode}
              Y={Y} M={M} MONTH_DAYS={MONTH_DAYS} TRAINING_DAYS={TRAINING_DAYS}
              isAdmin={isAdmin}
              deletedPersons={deletedPersons}
            />
          )}
          {tab === "monthly" && (
            <MonthlyView attendance={attendance} setSelectedDate={setSelectedDate} setTab={setTab}
                         Y={Y} M={M} TRAINING_DAYS={TRAINING_DAYS} isAdmin={isAdmin}
                         deletedPersons={deletedPersons}
                         config={config} setConfig={setConfig} isOwner={isOwner} logAction={logAction} />
          )}
          {tab === "manage" && (
            <ManagementView
              user={user}
              config={config}
              setConfig={setConfig}
              isOwner={isOwner}
              isAdmin={isAdmin}
              noAdminsYet={noAdminsYet}
              logAction={logAction}
              parentBindings={parentBindings}
              setParentBindings={setParentBindings}
              parentViews={parentViews}
            />
          )}
          {tab === "audit" && isOwner && (
            <AuditLogView user={user} logAction={logAction} />
          )}
          {tab === "stats" && (
            <SwimStatsView
              swimStats={swimStats}
              setSwimStats={setSwimStats}
              swimStatsLoaded={swimStatsLoaded}
              isAdmin={isAdmin}
              isOwner={isOwner}
              logAction={logAction}
              user={user}
            />
          )}
          {tab === "calendar_editor" && (
            <CalendarEditorView
              attendance={attendance}
              setAttendance={setAttendance}
              logAction={logAction}
              isOwner={isOwner}
              isAdmin={isAdmin}
            />
          )}
          {tab === "settings" && isOwner && (
            <SettingsView
              user={user}
              attendance={attendance}
              setAttendance={setAttendance}
              roster={roster}
              setRoster={setRoster}
              logAction={logAction}
            />
          )}
        </ViewErrorBoundary>
        </div>

        <footer className="mt-10 pt-6 border-t flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] sm:text-xs tk-l"
                style={{ borderColor: "var(--line)", color: "var(--mute)" }}>
          <span className="num">{roster.length} ATHLETES</span>
          <span>·</span>
          <span className="num">{TRAINING_DAYS.length} TRAINING DAYS</span>
          <span>·</span>
          <span className="num">{TRAINING_DAYS.length * 2} SESSIONS</span>
        </footer>
      </div>
    </div>
    </RosterContext.Provider>
  );
}

// ============ 分頁錯誤防護：任一分頁畫面出錯時顯示錯誤訊息，而不是整頁白掉 ============
class ViewErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error("View crashed:", error, info); }
  render() {
    if (this.state.error) {
      const msg = String(this.state.error?.message || this.state.error);
      return (
        <div className="rounded-2xl border-2 p-4 text-sm"
             style={{ borderColor: "var(--red)", background: "var(--red-bg)", color: "var(--ink)" }}>
          <div className="font-bold mb-1" style={{ color: "var(--red)" }}>⚠ 這個分頁顯示時發生錯誤</div>
          <div className="text-xs mb-2" style={{ color: "var(--ink-2)" }}>請截圖下面這段訊息回報，切換其他分頁可繼續使用。</div>
          <pre className="text-[11px] p-2 rounded overflow-x-auto"
               style={{ background: "var(--panel)", whiteSpace: "pre-wrap", wordBreak: "break-all" }}>{msg}</pre>
          <button onClick={() => this.setState({ error: null })}
                  className="btn-tactile mt-2 px-3 py-1.5 rounded-md text-xs border-2 font-medium"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)", background: "var(--panel)" }}>
            重試
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============ TAB BAR ============
function TabBar({ tab, setTab, isOwner, isAdmin }) {
  const tabs = [
    { k: "rollcall", l: "點名", icon: ClipboardCheck },
    { k: "daily", l: "總覽", icon: ListChecks },
    { k: "monthly", l: "統計", icon: BarChart3 },
    { k: "stats", l: "成績", icon: Trophy },
    { k: "calendar_editor", l: "行事曆", icon: CalendarDays },
    { k: "manage", l: "管理", icon: Settings },
    ...(isOwner ? [{ k: "audit", l: "紀錄", icon: History }] : []),
    ...(isOwner ? [{ k: "settings", l: "設定", icon: Settings }] : []),
  ];
  return (
    <div className="flex gap-1 mb-4 p-1 rounded-2xl border-2 overflow-x-auto"
         style={{ borderColor: "var(--ink)", background: "var(--panel)" }}>
      {tabs.map(t => {
        const active = tab === t.k;
        const Ic = t.icon;
        return (
          <button key={t.k} onClick={() => setTab(t.k)}
                  className="btn-tactile flex-1 flex items-center justify-center gap-1 px-1.5 sm:px-3 py-2 rounded-xl text-[12px] sm:text-base font-medium whitespace-nowrap min-w-0"
                  style={{
                    background: active ? "var(--ink)" : "transparent",
                    color: active ? "var(--bg)" : "var(--ink-2)",
                    flexShrink: 0,
                    minWidth: "fit-content",
                  }}>
            <Ic size={14} strokeWidth={2.5} className="flex-shrink-0" />
            <span>{t.l}</span>
          </button>
        );
      })}
    </div>
  );
}

// ============ MINI CALENDAR ============
// ============ DATE PICKER (三層：年/月/日) ============
function DatePicker({ selectedDate, onPick, attendance }) {
  const { Y: selY, M: selM } = monthFromDate(selectedDate);
  // viewY/viewM = 月曆當前顯示的月份（可獨立於 selectedDate）
  const [viewY, setViewY] = useState(selY);
  const [viewM, setViewM] = useState(selM);
  // mode: "calendar" | "year" | "month"
  const [mode, setMode] = useState("calendar");

  // 當 selectedDate 改變時同步 view（除非使用者正在切月份）
  const lastSelRef = useRef(selectedDate);
  useEffect(() => {
    if (selectedDate !== lastSelRef.current) {
      const { Y, M } = monthFromDate(selectedDate);
      setViewY(Y);
      setViewM(M);
      lastSelRef.current = selectedDate;
    }
  }, [selectedDate]);

  const goPrevMonth = () => {
    const { Y: nY, M: nM } = shiftMonth(viewY, viewM, -1);
    setViewY(nY); setViewM(nM);
  };
  const goNextMonth = () => {
    const { Y: nY, M: nM } = shiftMonth(viewY, viewM, 1);
    setViewY(nY); setViewM(nM);
  };
  const handlePick = (ds) => {
    lastSelRef.current = ds;
    onPick(ds);
  };

  // ===== 月份檢視 =====
  if (mode === "month") {
    return (
      <div>
        {/* 年份切換 */}
        <div className="flex items-center justify-between mb-3 px-2">
          <button onClick={() => setViewY(y => y - 1)}
                  className="btn-tactile w-9 h-9 rounded-md border flex items-center justify-center"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            <ChevronLeft size={16} strokeWidth={2.5} />
          </button>
          <button onClick={() => setMode("year")}
                  className="btn-tactile px-4 py-1.5 rounded-md font-bold text-lg"
                  style={{ background: "var(--panel-2)", color: "var(--ink)" }}>
            {viewY} 年 ▾
          </button>
          <button onClick={() => setViewY(y => y + 1)}
                  className="btn-tactile w-9 h-9 rounded-md border flex items-center justify-center"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>

        {/* 12 個月格子 */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {Array.from({ length: 12 }, (_, m) => {
            const isCurrent = viewY === selY && m === selM;
            const isToday = (() => {
              const t = new Date();
              return t.getFullYear() === viewY && t.getMonth() === m;
            })();
            return (
              <button key={m}
                      onClick={() => { setViewM(m); setMode("calendar"); }}
                      className="btn-tactile py-3 rounded-lg border-2 font-medium"
                      style={{
                        background: isCurrent ? "var(--ink)" : "var(--panel-2)",
                        color: isCurrent ? "var(--bg)" : "var(--ink)",
                        borderColor: isToday && !isCurrent ? "var(--accent)" : "transparent",
                      }}>
                {m + 1} 月
              </button>
            );
          })}
        </div>

        <button onClick={() => setMode("calendar")}
                className="btn-tactile w-full mt-3 py-2 rounded-md text-xs"
                style={{ color: "var(--mute)" }}>
          ← 回月曆
        </button>
      </div>
    );
  }

  // ===== 年份檢視 =====
  if (mode === "year") {
    const startY = Math.floor(viewY / 12) * 12;
    return (
      <div>
        <div className="flex items-center justify-between mb-3 px-2">
          <button onClick={() => setViewY(y => y - 12)}
                  className="btn-tactile w-9 h-9 rounded-md border flex items-center justify-center"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            <ChevronLeft size={16} strokeWidth={2.5} />
          </button>
          <span className="font-bold text-lg" style={{ color: "var(--ink)" }}>
            {startY} - {startY + 11}
          </span>
          <button onClick={() => setViewY(y => y + 12)}
                  className="btn-tactile w-9 h-9 rounded-md border flex items-center justify-center"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {Array.from({ length: 12 }, (_, i) => {
            const y = startY + i;
            const isCurrent = y === selY;
            const isThisYear = y === new Date().getFullYear();
            return (
              <button key={y}
                      onClick={() => { setViewY(y); setMode("month"); }}
                      className="btn-tactile py-3 rounded-lg border-2 font-medium"
                      style={{
                        background: isCurrent ? "var(--ink)" : "var(--panel-2)",
                        color: isCurrent ? "var(--bg)" : "var(--ink)",
                        borderColor: isThisYear && !isCurrent ? "var(--accent)" : "transparent",
                      }}>
                {y}
              </button>
            );
          })}
        </div>

        <button onClick={() => setMode("month")}
                className="btn-tactile w-full mt-3 py-2 rounded-md text-xs"
                style={{ color: "var(--mute)" }}>
          ← 回月份選擇
        </button>
      </div>
    );
  }

  // ===== 月曆檢視（預設） =====
  const Y = viewY, M = viewM;
  const firstDay = new Date(Y, M, 1).getDay();
  const lastDate = new Date(Y, M + 1, 0).getDate();
  const cells = [];
  const lead = (firstDay + 6) % 7;
  for (let i = 0; i < lead; i++) cells.push({ blank: true });
  for (let d = 1; d <= lastDate; d++) cells.push({ d });
  while (cells.length % 7 !== 0) cells.push({ blank: true });

  const dayHasData = (d) => {
    const ds = `${Y}-${pad(M + 1)}-${pad(d)}`;
    const a = attendance[ds];
    if (!a) return false;
    return Object.keys(a.am || {}).length > 0 || Object.keys(a.pm || {}).length > 0;
  };
  const today = new Date();
  const todayStr = (today.getFullYear() === Y && today.getMonth() === M) ? toDateStr(today) : null;

  return (
    <div>
      {/* 月份標頭：點可進「月份選擇」 */}
      <div className="flex items-center justify-between mb-2">
        <button onClick={goPrevMonth}
                className="btn-tactile w-8 h-8 rounded-md border flex items-center justify-center"
                style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}
                title="上個月">
          <ChevronLeft size={14} strokeWidth={2.5} />
        </button>
        <button onClick={() => setMode("month")}
                className="btn-tactile px-3 py-1.5 rounded-md hover:opacity-80"
                style={{ background: "var(--panel-2)", color: "var(--ink)" }}
                title="點此選月份／年份">
          <span className="display-cn text-base font-bold">
            {Y} 年 {MONTH_NAMES_CN[M]} ▾
          </span>
        </button>
        <button onClick={goNextMonth}
                className="btn-tactile w-8 h-8 rounded-md border flex items-center justify-center"
                style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}
                title="下個月">
          <ChevronRight size={14} strokeWidth={2.5} />
        </button>
      </div>

      {/* 星期標頭 */}
      <div className="grid grid-cols-7 gap-1 mb-1.5 text-[10px] sm:text-xs"
           style={{ color: "var(--mute)" }}>
        {["一","二","三","四","五","六","日"].map((d, i) => (
          <div key={d} className="text-center font-medium tk-l py-1"
               style={{ color: i === 6 ? "var(--mute)" : "var(--ink-2)" }}>
            {d}
          </div>
        ))}
      </div>

      {/* 日期格子 */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((c, i) => {
          if (c.blank) return <div key={i} />;
          const ds = `${Y}-${pad(M + 1)}-${pad(c.d)}`;
          const info = getDateInfo(ds, attendance);
          const isOff = info.off;
          const isSelected = ds === selectedDate;
          const isToday = ds === todayStr;
          const hasData = dayHasData(c.d);
          const amV = !isOff ? getVenue(attendance, ds, "am") : null;
          const pmV = !isOff ? getVenue(attendance, ds, "pm") : null;
          const isYongyun = amV === "yongyun" || pmV === "yongyun";
          const isAllClosed = !isOff && amV === "closed" && pmV === "closed";
          return (
            <button key={i}
                    onClick={() => !isOff && handlePick(ds)}
                    disabled={isOff}
                    className="btn-tactile relative aspect-square rounded-lg flex flex-col items-center justify-center text-sm sm:text-base"
                    style={{
                      background: isSelected ? "var(--ink)"
                        : isOff ? "transparent"
                        : isAllClosed ? VENUES.closed.bg
                        : isYongyun ? VENUES.yongyun.bg
                        : "var(--panel-2)",
                      color: isSelected ? "var(--bg)"
                        : isOff ? "var(--mute)"
                        : isAllClosed ? VENUES.closed.color
                        : isYongyun ? VENUES.yongyun.color
                        : "var(--ink)",
                      border: isToday && !isSelected ? "2px solid var(--accent)" : "2px solid transparent",
                      cursor: isOff ? "not-allowed" : "pointer",
                      fontWeight: isSelected ? 700 : 400,
                      opacity: isAllClosed && !isSelected ? 0.6 : 1,
                    }}>
              <span className="num">{c.d}</span>
              {isYongyun && !isAllClosed && !isSelected && (
                <span className="absolute top-0.5 right-0.5 text-[8px] font-bold leading-none"
                      style={{ color: VENUES.yongyun.color }}>
                  {vShort(ds)}
                </span>
              )}
              {isAllClosed && !isSelected && (
                <span className="absolute top-0.5 right-0.5 text-[8px] font-bold leading-none"
                      style={{ color: VENUES.closed.color }}>
                  停
                </span>
              )}
              {hasData && !isSelected && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full"
                      style={{ background: isAllClosed ? VENUES.closed.color : isYongyun ? VENUES.yongyun.color : "var(--green-2)" }} />
              )}
            </button>
          );
        })}
      </div>

      {/* 圖例 */}
      <div className="mt-2 flex items-center gap-3 text-[10px] flex-wrap" style={{ color: "var(--mute)" }}>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm" style={{ background: "var(--ink)" }} />
          已選
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm border-2" style={{ borderColor: "var(--accent)" }} />
          今日
        </span>
        <span className="flex items-center gap-1">
          <span className="w-1 h-1 rounded-full" style={{ background: "var(--green-2)" }} />
          有點名
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm flex items-center justify-center text-[7px] font-bold"
                style={{ background: VENUES.yongyun.bg, color: VENUES.yongyun.color }}>
            {EXT_SHORT}
          </span>
          {EXT_LABEL}場地
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm flex items-center justify-center text-[7px] font-bold"
                style={{ background: VENUES.closed.bg, color: VENUES.closed.color }}>
            停
          </span>
          停練
        </span>
      </div>
    </div>
  );
}

// ============ MINI CALENDAR (舊版，保留給其他可能還在用的地方) ============
function MiniCalendar({ selectedDate, onPick, attendance }) {
  // viewY/viewM 是月曆當前顯示的月份
  const [viewY, setViewY] = useState(() => monthFromDate(selectedDate).Y);
  const [viewM, setViewM] = useState(() => monthFromDate(selectedDate).M);
  // 追蹤上次點選的日期，用來區分「使用者點月曆」vs「外部改 selectedDate」
  const lastPickedRef = useRef(selectedDate);

  // 當 selectedDate 「外部」改變時（不是透過點此月曆）→ 同步月曆 view
  useEffect(() => {
    if (selectedDate === lastPickedRef.current) return; // 是內部點選引起的，不同步
    const { Y: nY, M: nM } = monthFromDate(selectedDate);
    setViewY(nY);
    setViewM(nM);
    lastPickedRef.current = selectedDate;
  }, [selectedDate]);

  // 包裝 onPick，記錄已選的日期
  const handlePick = (ds) => {
    lastPickedRef.current = ds;
    onPick(ds);
  };

  const Y = viewY, M = viewM;
  const goPrev = () => {
    const { Y: nY, M: nM } = shiftMonth(Y, M, -1);
    setViewY(nY); setViewM(nM);
  };
  const goNext = () => {
    const { Y: nY, M: nM } = shiftMonth(Y, M, 1);
    setViewY(nY); setViewM(nM);
  };
  const goToday = () => {
    const today = new Date();
    setViewY(today.getFullYear());
    setViewM(today.getMonth());
  };

  const firstDay = new Date(Y, M, 1).getDay();
  const lastDate = new Date(Y, M + 1, 0).getDate();
  const cells = [];
  const lead = (firstDay + 6) % 7;
  for (let i = 0; i < lead; i++) cells.push({ blank: true });
  for (let d = 1; d <= lastDate; d++) cells.push({ d });
  while (cells.length % 7 !== 0) cells.push({ blank: true });

  const dayHasData = (d) => {
    const ds = `${Y}-${pad(M + 1)}-${pad(d)}`;
    const a = attendance[ds];
    if (!a) return false;
    return Object.keys(a.am || {}).length > 0 || Object.keys(a.pm || {}).length > 0;
  };

  const today = new Date();
  const todayStr = (today.getFullYear() === Y && today.getMonth() === M) ? toDateStr(today) : null;

  return (
    <div>
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-2">
        <button onClick={goPrev}
                className="btn-tactile w-7 h-7 rounded-md border flex items-center justify-center"
                style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}
                title="上個月">
          <ChevronLeft size={14} strokeWidth={2.5} />
        </button>
        <button onClick={goToday}
                className="btn-tactile flex items-baseline gap-1.5 px-2 py-1 rounded-md hover:bg-[var(--panel-2)]"
                title="回到本月">
          <span className="display-cn text-base font-bold" style={{ color: "var(--ink)" }}>
            {Y} 年 {MONTH_NAMES_CN[M]}
          </span>
        </button>
        <button onClick={goNext}
                className="btn-tactile w-7 h-7 rounded-md border flex items-center justify-center"
                style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}
                title="下個月">
          <ChevronRight size={14} strokeWidth={2.5} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-1.5 text-[10px] sm:text-xs"
           style={{ color: "var(--mute)" }}>
        {["一","二","三","四","五","六","日"].map((d, i) => (
          <div key={d} className="text-center font-medium tk-l py-1"
               style={{ color: i === 6 ? "var(--mute)" : "var(--ink-2)" }}>
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((c, i) => {
          if (c.blank) return <div key={i} />;
          const ds = `${Y}-${pad(M + 1)}-${pad(c.d)}`;
          const info = getDateInfo(ds, attendance);
          const isOff = info.off;
          const isSelected = ds === selectedDate;
          const isToday = ds === todayStr;
          const hasData = dayHasData(c.d);
          const amV = !isOff ? getVenue(attendance, ds, "am") : null;
          const pmV = !isOff ? getVenue(attendance, ds, "pm") : null;
          const isYongyun = amV === "yongyun" || pmV === "yongyun";
          // 整天停練（兩場都 closed）= 灰色
          const isAllClosed = !isOff && amV === "closed" && pmV === "closed";
          return (
            <button key={i}
                    onClick={() => !isOff && handlePick(ds)}
                    disabled={isOff}
                    className="btn-tactile relative aspect-square rounded-lg flex flex-col items-center justify-center text-sm sm:text-base"
                    style={{
                      background: isSelected ? "var(--ink)"
                        : isOff ? "transparent"
                        : isAllClosed ? VENUES.closed.bg
                        : isYongyun ? VENUES.yongyun.bg
                        : "var(--panel-2)",
                      color: isSelected ? "var(--bg)"
                        : isOff ? "var(--mute)"
                        : isAllClosed ? VENUES.closed.color
                        : isYongyun ? VENUES.yongyun.color
                        : "var(--ink)",
                      border: isToday && !isSelected ? "2px solid var(--accent)" : "2px solid transparent",
                      cursor: isOff ? "not-allowed" : "pointer",
                      fontWeight: isSelected ? 700 : 400,
                      opacity: isAllClosed && !isSelected ? 0.6 : 1,
                    }}>
              <span className="num">{c.d}</span>
              {isYongyun && !isAllClosed && !isSelected && (
                <span className="absolute top-0.5 right-0.5 text-[8px] font-bold leading-none"
                      style={{ color: VENUES.yongyun.color }}>
                  {vShort(ds)}
                </span>
              )}
              {isAllClosed && !isSelected && (
                <span className="absolute top-0.5 right-0.5 text-[8px] font-bold leading-none"
                      style={{ color: VENUES.closed.color }}>
                  停
                </span>
              )}
              {hasData && !isSelected && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full"
                      style={{ background: isAllClosed ? VENUES.closed.color : isYongyun ? VENUES.yongyun.color : "var(--green-2)" }} />
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-2 flex items-center gap-3 text-[10px] flex-wrap" style={{ color: "var(--mute)" }}>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm" style={{ background: "var(--ink)" }} />
          已選
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm border-2" style={{ borderColor: "var(--accent)" }} />
          今日
        </span>
        <span className="flex items-center gap-1">
          <span className="w-1 h-1 rounded-full" style={{ background: "var(--green-2)" }} />
          有點名
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm flex items-center justify-center text-[7px] font-bold"
                style={{ background: VENUES.yongyun.bg, color: VENUES.yongyun.color }}>
            {EXT_SHORT}
          </span>
          {EXT_LABEL}場地
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-sm flex items-center justify-center text-[7px] font-bold"
                style={{ background: VENUES.closed.bg, color: VENUES.closed.color }}>
            停
          </span>
          停練
        </span>
      </div>
    </div>
  );
}

// ============ ROLL CALL VIEW ============
function RollCallView({ selectedDate, setSelectedDate, period, setPeriod, attendance, setAttendance,
                        Y, M, MONTH_DAYS, TRAINING_DAYS,
                        isOwner, isAdmin, canEditDate, user }) {
  const { roster } = useRoster();
  const [filter, setFilter] = useState("all");
  const [resetConfirm, setResetConfirm] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const navDate = (delta) => {
    const idx = TRAINING_DAYS.findIndex(d => d.dateStr === selectedDate);
    if (idx === -1) return;
    const ni = (idx + delta + TRAINING_DAYS.length) % TRAINING_DAYS.length;
    setSelectedDate(TRAINING_DAYS[ni].dateStr);
  };
  const dateInfo = getDateInfo(selectedDate, attendance);
  const sessionIdx = period === "am" ? dateInfo.amIdx : dateInfo.pmIdx;
  const periodLabel = period === "am" ? "早訓" : "午訓";
  const fullLabel = `${dateInfo.dayLabel}${periodLabel}`;
  const sessionAtt = attendance[selectedDate]?.[period] || {};
  const lateKey = period === "am" ? "am_late" : "pm_late";
  const notesKey = period === "am" ? "am_notes" : "pm_notes";
  const soloKey = period === "am" ? "am_solo" : "pm_solo";
  const sessionLate = attendance[selectedDate]?.[lateKey] || {};
  const sessionNotes = attendance[selectedDate]?.[notesKey] || {};
  const sessionSolo = attendance[selectedDate]?.[soloKey] || {};
  // 個練判斷：當日任一場勾個練 → 整天免費
  const dayAnyAmSolo = attendance[selectedDate]?.am_solo || {};
  const dayAnyPmSolo = attendance[selectedDate]?.pm_solo || {};
  const dayNote = attendance[selectedDate]?.notes || "";

  const rows = useMemo(() => roster.map(p => {
    const scheduled = getSch(attendance, selectedDate, p, sessionIdx);
    const adj = getAdj(attendance, selectedDate, p, sessionIdx);   // 家長臨時異動："leave" | "add" | null
    const actual = sessionAtt[p.seq] || null;
    const late = !!sessionLate[p.seq];
    const solo = !!sessionSolo[p.seq];
    // 此人當日是否個練（任一場勾就算）
    const dayHasSolo = !!(dayAnyAmSolo[p.seq] || dayAnyPmSolo[p.seq]);
    const note = sessionNotes[p.seq] || "";
    let status = "pending_excused";
    if (scheduled && actual === "present") status = "on_time";
    else if (scheduled && actual === "absent") status = "no_show";
    else if (!scheduled && actual === "present") status = "bonus";
    else if (!scheduled && actual === "absent") status = "confirmed_excused";
    else if (scheduled && !actual) status = "pending";
    return { ...p, scheduled, adj, actual, status, late, solo, dayHasSolo, note };
  }), [sessionIdx, sessionAtt, sessionLate, sessionNotes, sessionSolo, dayAnyAmSolo, dayAnyPmSolo, roster, attendance, selectedDate]);

  const stats = useMemo(() => ({
    scheduledTotal: rows.filter(r => r.scheduled).length,
    excusedTotal: rows.filter(r => !r.scheduled).length,
    onTime: rows.filter(r => r.status === "on_time").length,
    noShow: rows.filter(r => r.status === "no_show").length,
    pending: rows.filter(r => r.status === "pending").length,
    bonus: rows.filter(r => r.status === "bonus").length,
    adjLeave: rows.filter(r => r.adj === "leave").length,
    adjAdd: rows.filter(r => r.adj === "add").length,
    totalRoster: rows.length,
  }), [rows]);
  // 實際到場 = 表定到 + 臨時出席到
  const actualPresent = stats.onTime + stats.bonus;
  // 表定出席率 = 表定到 / 表定總數
  // 看「該來的有沒有來」，最高 100%
  const scheduledRate = stats.scheduledTotal === 0
    ? null
    : Math.round(stats.onTime / stats.scheduledTotal * 100);
  // 實際出席率 = (表定到 + 臨時出席到) / 全隊人數
  // 看「整隊到場率」
  const actualRate = rows.length === 0
    ? null
    : Math.round(actualPresent / rows.length * 100);

  // 是否被鎖定（一般教練 / 管理員：訓練日後第 2 天 23:59 之後不能再改）
  const locked = !canEditDate(selectedDate);
  const editDeadlineText = fmtDeadline(editDeadlineOf(selectedDate));
  const showGraceHint = !locked && isAdmin && !isOwner && selectedDate < toDateStr(new Date());
  const [lockedAlert, setLockedAlert] = useState(false);
  const triggerLockedAlert = () => {
    setLockedAlert(true);
    setTimeout(() => setLockedAlert(false), 4000);
  };

  const mark = (seq, st) => {
    if (locked) { triggerLockedAlert(); return; }
    const person = ROSTER_lookup(roster, seq);
    const before = sessionAtt[seq] || null;
    setAttendance(prev => {
      const day = { ...(prev[selectedDate] || {}) };
      const slot = { ...(day[period] || {}) };
      let after;
      if (slot[seq] === st) { delete slot[seq]; after = null; }
      else { slot[seq] = st; after = st; }
      day[period] = slot;
      // 切換到非 present 時順便清掉 late 與 solo 標記
      const lateKey = period === "am" ? "am_late" : "pm_late";
      const lateSlot = { ...(day[lateKey] || {}) };
      if (after !== "present" && lateSlot[seq]) {
        delete lateSlot[seq];
        day[lateKey] = lateSlot;
      }
      const soloKeyLocal = period === "am" ? "am_solo" : "pm_solo";
      const soloSlot = { ...(day[soloKeyLocal] || {}) };
      if (after !== "present" && soloSlot[seq]) {
        delete soloSlot[seq];
        day[soloKeyLocal] = soloSlot;
      }
      return { ...prev, [selectedDate]: day };
    }, {
      dateStr: selectedDate,
      logPayload: {
        target: `attendance/${selectedDate}/${period}/${seq}`,
        targetLabel: `${selectedDate} ${period === "am" ? "早訓" : "午訓"} - ${person?.name || `#${seq}`}`,
        before: { value: before },
        after: { value: st === before ? null : st },
      },
    });
  };

  // 切換「遲到未下水」標記（僅當該人 status === "present" 時生效）
  const markLate = (seq) => {
    if (locked) { triggerLockedAlert(); return; }
    const person = ROSTER_lookup(roster, seq);
    const lateKey = period === "am" ? "am_late" : "pm_late";
    const beforeLate = !!(attendance[selectedDate]?.[lateKey]?.[seq]);
    setAttendance(prev => {
      const day = { ...(prev[selectedDate] || {}) };
      const lateSlot = { ...(day[lateKey] || {}) };
      if (lateSlot[seq]) { delete lateSlot[seq]; }
      else { lateSlot[seq] = true; }
      day[lateKey] = lateSlot;
      return { ...prev, [selectedDate]: day };
    }, {
      dateStr: selectedDate,
      logPayload: {
        target: `attendance/${selectedDate}/${period}/${seq}/late`,
        targetLabel: `${selectedDate} ${period === "am" ? "早訓" : "午訓"} - ${person?.name || `#${seq}`} - 遲到標記`,
        before: { late: beforeLate },
        after: { late: !beforeLate },
      },
    });
  };

  // 切換「個練」標記（永運場次 + 出席時生效）
  // 注意：當日任一場勾個練 → 整天永運免費（在費用計算時處理）
  const markSolo = (seq) => {
    if (locked) { triggerLockedAlert(); return; }
    const person = ROSTER_lookup(roster, seq);
    const soloKey = period === "am" ? "am_solo" : "pm_solo";
    const beforeSolo = !!(attendance[selectedDate]?.[soloKey]?.[seq]);
    setAttendance(prev => {
      const day = { ...(prev[selectedDate] || {}) };
      const soloSlot = { ...(day[soloKey] || {}) };
      if (soloSlot[seq]) { delete soloSlot[seq]; }
      else { soloSlot[seq] = true; }
      day[soloKey] = soloSlot;
      return { ...prev, [selectedDate]: day };
    }, {
      dateStr: selectedDate,
      logPayload: {
        target: `attendance/${selectedDate}/${period}/${seq}/solo`,
        targetLabel: `${selectedDate} ${period === "am" ? "早訓" : "午訓"} - ${person?.name || `#${seq}`} - 個練標記`,
        before: { solo: beforeSolo },
        after: { solo: !beforeSolo },
      },
    });
  };

  // 設定 / 清空個人備註
  const setPersonNote = (seq, text) => {
    if (locked) { triggerLockedAlert(); return; }
    const person = ROSTER_lookup(roster, seq);
    const notesKey = period === "am" ? "am_notes" : "pm_notes";
    const beforeNote = attendance[selectedDate]?.[notesKey]?.[seq] || "";
    const trimmed = (text || "").trim();
    if (beforeNote === trimmed) return; // 沒變不做
    setAttendance(prev => {
      const day = { ...(prev[selectedDate] || {}) };
      const notesSlot = { ...(day[notesKey] || {}) };
      if (trimmed === "") { delete notesSlot[seq]; }
      else { notesSlot[seq] = trimmed; }
      day[notesKey] = notesSlot;
      return { ...prev, [selectedDate]: day };
    }, {
      dateStr: selectedDate,
      logPayload: {
        target: `attendance/${selectedDate}/${period}/${seq}/note`,
        targetLabel: `${selectedDate} ${period === "am" ? "早訓" : "午訓"} - ${person?.name || `#${seq}`} - 個人備註`,
        before: { note: beforeNote },
        after: { note: trimmed },
      },
    });
  };

  // 整日備註（不分早午訓）
  const setDayNote = (text) => {
    if (locked) { triggerLockedAlert(); return; }
    const beforeNote = attendance[selectedDate]?.notes || "";
    const trimmed = (text || "").trim();
    if (beforeNote === trimmed) return;
    setAttendance(prev => {
      const day = { ...(prev[selectedDate] || {}) };
      if (trimmed === "") { delete day.notes; }
      else { day.notes = trimmed; }
      return { ...prev, [selectedDate]: day };
    }, {
      dateStr: selectedDate,
      logPayload: {
        target: `attendance/${selectedDate}/notes`,
        targetLabel: `${selectedDate} - 整日備註`,
        before: { note: beforeNote },
        after: { note: trimmed },
      },
    });
  };

  // 切換場地（早訓 / 午訓 各自）
  const setVenue = (newVenueId) => {
    if (locked) { triggerLockedAlert(); return; }
    if (!VENUES[newVenueId]) return;
    const beforeVenue = getVenue(attendance, selectedDate, period);
    if (beforeVenue === newVenueId) return;
    setAttendance(prev => {
      const day = { ...(prev[selectedDate] || {}) };
      const venueObj = { ...(day.venue || {}) };
      venueObj[period] = newVenueId;
      day.venue = venueObj;
      return { ...prev, [selectedDate]: day };
    }, {
      dateStr: selectedDate,
      logPayload: {
        target: `attendance/${selectedDate}/venue/${period}`,
        targetLabel: `${selectedDate} ${period === "am" ? "早訓" : "午訓"} - 場地切換`,
        before: { venue: beforeVenue },
        after: { venue: newVenueId },
      },
    });
  };
  const currentVenue = getVenue(attendance, selectedDate, period);
  const markAllPresent = () => {
    if (locked) { triggerLockedAlert(); return; }
    const beforeSlot = { ...(attendance[selectedDate]?.[period] || {}) };
    const changes = [];
    setAttendance(prev => {
      const day = { ...(prev[selectedDate] || {}) };
      const slot = { ...(day[period] || {}) };
      rows.forEach(r => {
        if (r.scheduled && !r.actual) {
          slot[r.seq] = "present";
          changes.push(r.name);
        }
      });
      day[period] = slot;
      return { ...prev, [selectedDate]: day };
    }, {
      dateStr: selectedDate,
      logPayload: {
        target: `attendance/${selectedDate}/${period}`,
        targetLabel: `${selectedDate} ${period === "am" ? "早訓" : "午訓"} - 一鍵全到`,
        note: `批次標記 ${changes.length} 人為出席：${changes.join("、")}`,
      },
    });
  };
  const handleReset = () => {
    if (locked) { triggerLockedAlert(); return; }
    if (!resetConfirm) {
      setResetConfirm(true);
      setTimeout(() => setResetConfirm(false), 3000);
      return;
    }
    setResetConfirm(false);
    const beforeSlot = { ...(attendance[selectedDate]?.[period] || {}) };
    setAttendance(prev => {
      const day = { ...(prev[selectedDate] || {}) };
      day[period] = {};
      return { ...prev, [selectedDate]: day };
    }, {
      dateStr: selectedDate,
      logPayload: {
        target: `attendance/${selectedDate}/${period}`,
        targetLabel: `${selectedDate} ${period === "am" ? "早訓" : "午訓"} - 重設`,
        note: `清除整場點名（共 ${Object.keys(beforeSlot).length} 筆紀錄）`,
        before: { value: beforeSlot },
      },
    });
  };
  const exportSession = () => {
    const csvSafe = (s) => `"${(s || "").replace(/"/g, '""')}"`;
    const venueLabel = vLabel(currentVenue, selectedDate, period);
    const fee = VENUES[currentVenue].fee;
    const lines = [
      [`場地：${venueLabel}${fee > 0 ? ` (每人 $${fee})` : ""}`].join(","),
      ["序號", "班級", "座號", "姓名", "年級", "表定", "實際", "遲到", "備註"].join(","),
      ...rows.map(r => [
        r.seq, r.cls, r.num, r.name, GRADE_NAMES[r.grade],
        r.scheduled ? "出席" : "不出席",
        r.actual === "present" ? "出席" : r.actual === "absent" ? "未到" : "未點名",
        r.late ? "是" : "",
        csvSafe(r.note),
      ].join(","))
    ];
    if (dayNote) lines.push(`整日備註,${csvSafe(dayNote)}`);
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `點名_${selectedDate}_${fullLabel}_${venueLabel}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = rows.filter(r => {
    if (filter === "all") return true;
    if (filter === "pending") return r.status === "pending";
    if (filter === "on_time") return r.status === "on_time";
    if (filter === "no_show") return r.status === "no_show";
    if (filter === "scheduled") return r.scheduled;
    if (filter === "excused") return !r.scheduled;
    if (filter === "bonus") return r.status === "bonus";
    return true;
  });
  const grouped = [9, 8, 7]
    .map(g => ({ grade: g, label: GRADE_NAMES[g], members: filtered.filter(r => r.grade === g) }))
    .filter(g => g.members.length > 0);

  return (
    <div className="space-y-4">
      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--ink)" }}>
        <div className="flex items-center justify-between mb-3">
          <div className="text-[10px] sm:text-xs tk-x" style={{ color: "var(--mute)" }}>
            DATE · 日期
          </div>
          <button onClick={() => {
                    const today = toDateStr(new Date());
                    setSelectedDate(today);
                    setShowCalendar(false);
                  }}
                  className="btn-tactile flex items-center gap-1 text-[10px] sm:text-xs px-2.5 py-1 rounded-md border"
                  style={{
                    borderColor: "var(--accent)",
                    background: "var(--accent-bg)",
                    color: "var(--accent-text)",
                  }}
                  title="跳到今天">
            <RotateCcw size={11} strokeWidth={2.5} />
            回今天
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navDate(-1)}
                  className="btn-tactile w-10 h-10 sm:w-11 sm:h-11 rounded-lg border-2 flex items-center justify-center shrink-0"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}
                  title="上一個訓練日">
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
          <button onClick={() => setShowCalendar(s => !s)}
                  className="btn-tactile flex-1 text-center px-2 py-2 rounded-lg border-2"
                  style={{
                    background: showCalendar ? "var(--ink)" : "var(--panel-2)",
                    borderColor: showCalendar ? "var(--ink)" : "var(--line)",
                  }}
                  title="點此切換月份/年份">
            <div className="display-cn text-xl sm:text-3xl leading-tight"
                 style={{ color: showCalendar ? "var(--bg)" : "var(--ink)" }}>
              {selectedDate.split("-").join(" / ")}
            </div>
            <div className="num text-sm sm:text-base font-medium"
                 style={{ color: showCalendar ? "rgba(255,252,246,0.85)" : "var(--ink-2)" }}>
              {dateInfo.dayLabel}
            </div>
          </button>
          <button onClick={() => navDate(1)}
                  className="btn-tactile w-10 h-10 sm:w-11 sm:h-11 rounded-lg border-2 flex items-center justify-center shrink-0"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}
                  title="下一個訓練日">
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>
        </div>
        <div className="text-center text-[11px] mt-1.5" style={{ color: "var(--mute)" }}>
          {showCalendar ? "點下方月曆選日期" : "點上方日期可切換月份／年份"}
        </div>
        {showCalendar && (
          <div className="mt-3 pt-3 border-t" style={{ borderColor: "var(--line)" }}>
            <DatePicker selectedDate={selectedDate}
                        onPick={(ds) => { setSelectedDate(ds); setShowCalendar(false); }}
                        attendance={attendance} />
          </div>
        )}
      </section>

      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--line-strong)" }}>
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div className="text-[10px] sm:text-xs tk-x" style={{ color: "var(--mute)" }}>
            SESSION · 訓練時段
          </div>
          <div className="display-cn text-base sm:text-lg" style={{ color: "var(--ink)" }}>
            {fullLabel}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {[
            { k: "am", l: "早訓", Ic: Sun },
            { k: "pm", l: "午訓", Ic: Moon },
          ].map(p => {
            const active = period === p.k;
            const Ic = p.Ic;
            return (
              <button key={p.k} onClick={() => setPeriod(p.k)}
                      className="btn-tactile flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-medium"
                      style={{
                        borderColor: active ? "var(--red)" : "var(--line)",
                        background: active ? "var(--red)" : "transparent",
                        color: active ? "#fff" : "var(--ink-2)",
                      }}>
                <Ic size={16} strokeWidth={2.5} />
                {p.l}
              </button>
            );
          })}
        </div>

        {/* 場地切換（極簡單行） — 停練日不顯示按鈕 */}
        {currentVenue === "closed" ? (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
               style={{ background: VENUES.closed.bg, color: VENUES.closed.color }}>
            <span style={{ fontSize: 14 }}>🚫</span>
            <span className="text-[12px] font-medium">本場停練（行事曆設定）</span>
            <span className="ml-auto text-[10px]" style={{ opacity: 0.7 }}>
              如需點名請至「⚙️ 設定」改場地
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg flex-wrap"
               style={{ background: "var(--panel-2)" }}>
            <span className="text-[11px]" style={{ color: "var(--mute)" }}>場地</span>
            {SELECTABLE_VENUES.map(vid => {
              const v = VENUES[vid];
              const active = currentVenue === v.id;
              return (
                <button key={v.id} onClick={() => setVenue(v.id)} disabled={locked}
                        className="btn-tactile px-3 py-1 rounded-md text-[13px] font-medium"
                        style={{
                          background: active ? v.color : "transparent",
                          color: active ? "#fff" : "var(--ink-2)",
                          border: active ? `1px solid ${v.color}` : "0.5px solid var(--line-strong)",
                          opacity: locked ? 0.6 : 1,
                        }}>
                  {vLabel(v.id, selectedDate, period)}
                </button>
              );
            })}
            {currentVenue === "other" && (
              <span className="ml-auto text-[11px] font-bold"
                    style={{ color: VENUES.other.color }}>
                📍{vLabel("other", selectedDate, period)}（{FREE_EXT_NAMES.includes(vLabel("other", selectedDate, period)) ? "免費" : "自訂場地・免費"}）
              </span>
            )}
            {currentVenue === "yongyun" && (
              <span className="ml-auto text-[11px] font-bold"
                    style={{ color: VENUES.yongyun.color }}>
                {vLabel("yongyun", selectedDate, period)} +${VENUE_FEE}/人/次
              </span>
            )}
          </div>
        )}
      </section>

      {/* 鎖定提示：超過 24 小時且非主管理員（訪客不顯示，避免干擾家長） */}
      {locked && isAdmin && (
        <div className={"rounded-xl p-3 sm:p-4 border-2 flex items-start gap-3 " + (lockedAlert ? "animate-pulse" : "")}
             style={{
               background: "var(--amber-bg)",
               borderColor: "var(--amber)",
             }}>
          <Lock size={18} strokeWidth={2.5} style={{ color: "#5C4810", marginTop: 2, flexShrink: 0 }} />
          <div className="flex-1 text-xs sm:text-sm" style={{ color: "#5C4810" }}>
            <div className="font-bold mb-0.5">此日期已超過編輯期限</div>
            <div>修改期限為 {editDeadlineText}（可改當天＋前兩天）。如需修改，請聯絡主管理員。</div>
          </div>
        </div>
      )}
      {showGraceHint && (
        <div className="rounded-xl px-3 py-2 border flex items-center gap-2 text-xs sm:text-sm"
             style={{ background: "var(--accent-bg)", borderColor: "var(--accent)", color: "var(--accent-2)" }}>
          <Clock size={14} strokeWidth={2.5} style={{ flexShrink: 0 }} />
          <span>補登中：這天的資料可修改到 <b className="num">{editDeadlineText}</b>，所有修改都會留紀錄。</span>
        </div>
      )}

      <section className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        <StatCard tag="SCHEDULED" label="表定出席" value={stats.scheduledTotal} sub={`／ 實到 ${stats.onTime}`} color="var(--ink)" />
        <StatCard tag="PRESENT" label="實際出席" value={actualPresent}
                  sub={stats.bonus > 0 ? `${stats.onTime}+補${stats.bonus}` : "人"}
                  color="var(--green)" bg="var(--green-bg)" />
        <StatCard tag="ABSENT" label="缺席" value={stats.noShow} sub="人" color="var(--red)" bg="var(--red-bg)" alert={stats.noShow > 0} />
        {/* RATE 卡片：自訂顯示兩個率 */}
        <div className="relative rounded-xl border-2 p-3 sm:p-4 flex flex-col"
             style={{ background: "var(--panel)", borderColor: "var(--ink)" }}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] tk-l" style={{ color: "var(--mute)", letterSpacing: "0.1em" }}>RATE</span>
          </div>
          <div className="text-xs sm:text-sm font-medium mb-2" style={{ color: "var(--ink-2)" }}>
            出席率
          </div>
          {scheduledRate === null && actualRate === null ? (
            <div className="flex-1 flex items-center justify-center">
              <span className="text-2xl" style={{ color: "var(--mute)" }}>—</span>
            </div>
          ) : (
            <div className="flex-1 flex flex-col gap-1.5 justify-center">
              {/* 表定出席率 */}
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] sm:text-xs" style={{ color: "var(--mute)" }}>表定</span>
                <span>
                  <span className="num text-base sm:text-lg font-bold"
                        style={{ color: scheduledRate !== null && scheduledRate >= 90 ? "var(--green)" : "var(--ink)" }}>
                    {scheduledRate === null ? "—" : scheduledRate}
                  </span>
                  {scheduledRate !== null && (
                    <span className="text-[10px] ml-0.5" style={{ color: "var(--mute)" }}>%</span>
                  )}
                </span>
              </div>
              {/* 實際出席率 */}
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] sm:text-xs" style={{ color: "var(--mute)" }}>實際</span>
                <span>
                  <span className="num text-base sm:text-lg font-bold"
                        style={{ color: actualRate !== null && actualRate >= 90 ? "var(--green)" : "var(--ink)" }}>
                    {actualRate === null ? "—" : actualRate}
                  </span>
                  {actualRate !== null && (
                    <span className="text-[10px] ml-0.5" style={{ color: "var(--mute)" }}>%</span>
                  )}
                </span>
              </div>
              {stats.bonus > 0 && (
                <div className="text-[9px] sm:text-[10px] text-right" style={{ color: "var(--blue)" }}>
                  含臨時出席 +{stats.bonus}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 點名進度橫條 */}
      {(() => {
        const pointed = stats.scheduledTotal - stats.pending;
        const allDone = stats.pending === 0;
        return (
          <div className="rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 border-2 flex items-center gap-2 sm:gap-3 flex-wrap"
               style={{
                 background: allDone ? "var(--green-bg)" : "var(--amber-bg)",
                 borderColor: allDone ? "var(--green)" : "var(--amber)",
               }}>
            <span style={{ color: allDone ? "var(--green)" : "#5C4810", fontWeight: 700, fontSize: 14 }}>
              {allDone ? "✅" : "⏳"}
            </span>
            <span className="text-xs sm:text-sm font-bold" style={{ color: allDone ? "var(--green)" : "#5C4810" }}>
              點名進度
            </span>
            <span className="num text-base sm:text-lg font-bold" style={{ color: allDone ? "var(--green)" : "#5C4810" }}>
              {pointed} / {stats.scheduledTotal}
            </span>
            <span className="flex-1 text-xs sm:text-sm" style={{ color: allDone ? "var(--green)" : "#5C4810" }}>
              {allDone ? (
                <>全部表定隊員已點名完畢</>
              ) : (
                <>尚有 <span className="num font-bold">{stats.pending}</span> 位表定隊員未點名</>
              )}
            </span>
            {/* 進度條 */}
            <div style={{
              width: "min(120px, 30%)", height: 6, borderRadius: 3,
              background: "rgba(0,0,0,0.08)", overflow: "hidden",
            }}>
              <div style={{
                height: "100%",
                width: `${stats.scheduledTotal === 0 ? 0 : Math.round(pointed / stats.scheduledTotal * 100)}%`,
                background: allDone ? "var(--green)" : "var(--amber)",
                transition: "width 0.3s",
              }} />
            </div>
          </div>
        );
      })()}

      {/* 整日備註 - 只給管理員 */}
      {isAdmin && (
        <DayNoteSection dayNote={dayNote} setDayNote={setDayNote} locked={locked} />
      )}

      {stats.bonus > 0 && (
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm border"
               style={{ background: "var(--blue-bg)", borderColor: "var(--blue)", color: "var(--blue)" }}>
            <Sparkles size={14} strokeWidth={2.5} />
            <span className="font-medium"><span className="num">{stats.bonus}</span> 位未登記出席（臨時出席）</span>
          </div>
        </div>
      )}

      {(stats.adjLeave > 0 || stats.adjAdd > 0) && (
        <div className="flex flex-wrap gap-2">
          {stats.adjLeave > 0 && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm border"
                 style={{ background: "var(--amber-bg)", borderColor: "var(--amber)", color: "#5C4810" }}>
              <span className="font-medium">👪 家長臨時請假 <span className="num">{stats.adjLeave}</span> 位（不列入待點名）</span>
            </div>
          )}
          {stats.adjAdd > 0 && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm border"
                 style={{ background: "var(--blue-bg)", borderColor: "var(--blue)", color: "var(--blue)" }}>
              <span className="font-medium">👪 前日登記出席（補訓出席） <span className="num">{stats.adjAdd}</span> 位（已列入待點名）</span>
            </div>
          )}
        </div>
      )}

      <section className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { k: "all", l: `全部 ${rows.length}` },
            { k: "pending", l: `待點名 ${stats.pending}`, danger: stats.pending > 0 },
            { k: "on_time", l: `已到 ${stats.onTime}` },
            { k: "no_show", l: `缺席 ${stats.noShow}` },
            { k: "scheduled", l: `表定出席 ${stats.scheduledTotal}` },
            { k: "excused", l: `表定請假 ${stats.excusedTotal}` },
            ...(stats.bonus > 0 ? [{ k: "bonus", l: `臨時出席 ${stats.bonus}` }] : []),
          ].map(f => {
            const active = filter === f.k;
            return (
              <button key={f.k} onClick={() => setFilter(f.k)}
                      className="btn-tactile text-xs sm:text-sm px-3 py-1.5 rounded-full border"
                      style={{
                        borderColor: active ? "var(--ink)" : "var(--line)",
                        background: active ? "var(--ink)" : "transparent",
                        color: active ? "var(--bg)" : "var(--ink-2)",
                      }}>
                {f.l}{f.danger && !active && <span className="pulse-dot ml-1.5 align-middle" />}
              </button>
            );
          })}
        </div>
        {isAdmin && (
          <div className="flex gap-2 flex-wrap">
            <button onClick={exportSession}
                    className="btn-tactile flex items-center gap-1 text-xs sm:text-sm px-3 py-1.5 rounded-full border"
                    style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
              <Download size={13} strokeWidth={2.5} />
              匯出本場
            </button>
            <button onClick={handleReset}
                    className="btn-tactile flex items-center gap-1 text-xs sm:text-sm px-3 py-1.5 rounded-full border-2"
                    style={{
                      borderColor: resetConfirm ? "var(--red)" : "var(--line-strong)",
                      background: resetConfirm ? "var(--red)" : "transparent",
                      color: resetConfirm ? "#fff" : "var(--ink-2)",
                    }}>
              <RotateCcw size={13} strokeWidth={2.5} />
              {resetConfirm ? "確定重設？" : "重設本場"}
            </button>
            <button onClick={markAllPresent} disabled={stats.pending === 0}
                    className="btn-tactile flex items-center gap-1.5 text-xs sm:text-sm px-3 py-1.5 rounded-full border-2 font-medium"
                    style={{
                      borderColor: stats.pending === 0 ? "var(--line)" : "var(--green)",
                      background: stats.pending === 0 ? "transparent" : "var(--green)",
                      color: stats.pending === 0 ? "var(--mute)" : "#fff",
                      cursor: stats.pending === 0 ? "not-allowed" : "pointer",
                    }}>
              <Zap size={13} strokeWidth={2.5} />
              一鍵全到
            </button>
          </div>
        )}
      </section>

      {currentVenue === "closed" ? (
        <section className="rounded-2xl p-8 border-2 text-center"
                 style={{ background: VENUES.closed.bg, borderColor: VENUES.closed.color }}>
          <div style={{ fontSize: 36 }}>🚫</div>
          <div className="display-cn text-xl sm:text-2xl mt-2 font-bold"
               style={{ color: VENUES.closed.color }}>
            今日停練
          </div>
          {getCalendarNote(selectedDate) && (
            <div className="mt-1 text-sm" style={{ color: VENUES.closed.color }}>
              {getCalendarNote(selectedDate)}
            </div>
          )}
          <div className="mt-3 text-xs" style={{ color: VENUES.closed.color, opacity: 0.7 }}>
            行事曆排定本場停練，無需點名
          </div>
          <div className="mt-3 text-[11px]" style={{ color: VENUES.closed.color, opacity: 0.6 }}>
            如需臨時開訓，可至「⚙️ 設定」改場地後再來點名
          </div>
        </section>
      ) : (
      <section className="space-y-5">
        {grouped.length === 0 ? (
          <div className="text-center py-12 rounded-xl border-2 border-dashed"
               style={{ borderColor: "var(--line)", color: "var(--mute)" }}>
            此篩選條件下沒有隊員
          </div>
        ) : grouped.map(g => (
          <div key={g.grade}>
            <div className="flex items-center gap-2 mb-2 px-1">
              <div className="w-1.5 h-7" style={{ background: "var(--ink)" }} />
              <h2 className="display-cn text-lg sm:text-xl" style={{ color: "var(--ink)" }}>{g.label}</h2>
              <div className="num text-xs" style={{ color: "var(--mute)" }}>{g.members.length}</div>
              <div className="flex-1 border-b border-dashed" style={{ borderColor: "var(--line-strong)" }} />
            </div>
            <div className="space-y-2">
              {g.members.map(m => <CallRow key={m.seq} m={m} mark={mark} markLate={markLate} markSolo={markSolo} setPersonNote={setPersonNote} isYongyun={currentVenue === "yongyun"} isAdmin={isAdmin} />)}
            </div>
          </div>
        ))}
      </section>
      )}

      {stats.noShow > 0 && (
        <section className="p-4 sm:p-5 rounded-2xl border-2"
                 style={{ borderColor: "var(--red)", background: "var(--red-bg)" }}>
          <div className="text-[10px] tk-x mb-2" style={{ color: "var(--red)" }}>
            ABSENT LIST · 缺席名單
          </div>
          <div className="flex flex-wrap gap-2">
            {rows.filter(r => r.status === "no_show").map(r => (
              <span key={r.seq} className="px-2.5 py-1 rounded-md text-sm flex items-center gap-1.5"
                    style={{ background: "var(--red)", color: "#fff" }}>
                <span className="num text-xs opacity-70">{pad(r.seq)}</span>
                {r.name}
                <span className="num text-xs opacity-70">{r.cls}-{r.num}</span>
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function CallRow({ m, mark, markLate, markSolo, setPersonNote, isYongyun, isAdmin }) {
  const isPresent = m.actual === "present";
  const isAbsent = m.actual === "absent";
  const [showNote, setShowNote] = useState(!!m.note);
  const [noteText, setNoteText] = useState(m.note || "");

  // 同步外部 note 變動
  useEffect(() => { setNoteText(m.note || ""); setShowNote(!!m.note || showNote); }, [m.note]);

  let bg = "var(--panel)", bd = "var(--line)", dim = 1;
  if (m.status === "on_time") { bg = "var(--green-bg)"; bd = "var(--green)"; }
  else if (m.status === "no_show") { bg = "var(--red-bg)"; bd = "var(--red)"; }
  else if (m.status === "pending") { bd = "var(--ink)"; }
  else if (m.status === "pending_excused") { bg = "transparent"; dim = 0.55; }
  else if (m.status === "bonus") { bg = "var(--blue-bg)"; bd = "var(--blue)"; }
  else if (m.status === "confirmed_excused") { bg = "var(--panel-2)"; bd = "var(--line-strong)"; dim = 0.7; }

  // 遲到時用橘色框框
  if (m.late && isPresent) { bd = "#E07B30"; bg = "rgba(224, 123, 48, 0.08)"; }

  // 個練優先級高於遲到（紫色）— 出席+永運+當日有勾任一場才生效
  if (isYongyun && m.dayHasSolo && isPresent) {
    bd = "#7C4DBC";
    bg = "rgba(124, 77, 188, 0.08)";
  }

  let actualLabel = null;
  if (m.status === "on_time") {
    if (m.solo) actualLabel = { t: "✓ 出席（個練）", b: "#7C4DBC", f: "#fff" };
    else if (m.late) actualLabel = { t: "✓ 出席（遲到）", b: "#E07B30", f: "#fff" };
    else actualLabel = { t: "✓ 實際出席", b: "var(--green)", f: "#fff" };
  }
  else if (m.status === "no_show") actualLabel = { t: "✗ 未到", b: "var(--red)", f: "#fff" };
  else if (m.status === "bonus") {
    if (m.solo) actualLabel = { t: "+ 臨時出席（個練）", b: "#7C4DBC", f: "#fff" };
    else if (m.late) actualLabel = { t: "+ 臨時出席（遲到）", b: "#E07B30", f: "#fff" };
    else actualLabel = { t: "+ 未登記出席（臨時出席）", b: "var(--blue)", f: "#fff" };
  }
  else if (m.status === "confirmed_excused") actualLabel = { t: "已確認請假", b: "var(--ink-2)", f: "#fff" };

  const handleNoteBlur = () => {
    if (noteText !== (m.note || "")) {
      setPersonNote(m.seq, noteText);
    }
  };
  const clearNote = () => {
    setNoteText("");
    setPersonNote(m.seq, "");
    setShowNote(false);
  };

  return (
    <div className="row-fade-in flex flex-col gap-1.5 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border-2"
         style={{ background: bg, borderColor: bd, opacity: dim, transition: "all 0.2s" }}>
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="num text-[11px] sm:text-xs tabular-nums shrink-0"
             style={{ color: "var(--mute)", minWidth: "22px" }}>{pad(m.seq)}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-base sm:text-lg font-medium truncate" style={{ color: "var(--ink)" }}>{m.name}</span>
            <span className="num text-[10px] sm:text-xs" style={{ color: "var(--mute)" }}>{m.cls}-{pad(m.num)}</span>
            {/* 個練 chip：當日有任一場勾個練 + 永運場 → 顯示 */}
            {isYongyun && m.dayHasSolo && (
              <span className="text-[10px] sm:text-xs px-1.5 py-0.5 rounded font-bold"
                    style={{ background: "#7C4DBC", color: "#fff" }}
                    title={`當日已勾選個練，整天${EXT_LABEL}免費`}>
                ⭐ 個練（免費）
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 mt-1 flex-wrap">
            <span className="text-[10px] sm:text-xs px-1.5 py-0.5 rounded font-medium"
                  style={{
                    background: m.adj === "add" ? "var(--blue)" : m.adj === "leave" ? "var(--amber-bg)" : m.scheduled ? "var(--green)" : "transparent",
                    color: m.adj === "add" ? "#fff" : m.adj === "leave" ? "#5C4810" : m.scheduled ? "#fff" : "var(--mute)",
                    border: `1px ${m.adj === "leave" ? "dashed" : "solid"} ${m.adj === "add" ? "var(--blue)" : m.adj === "leave" ? "var(--amber)" : m.scheduled ? "var(--green)" : "var(--line-strong)"}`,
                  }}>
              {m.adj === "add" ? "＋ 前日登記出席（補訓出席）" : m.adj === "leave" ? "○ 臨時請假" : m.scheduled ? "● 表定出席" : "○ 表定不出席"}
            </span>
            {actualLabel && (
              <span className="text-[10px] sm:text-xs px-1.5 py-0.5 rounded font-medium"
                    style={{ background: actualLabel.b, color: actualLabel.f }}>
                {actualLabel.t}
              </span>
            )}
            {m.status === "pending" && (
              <span className="text-[10px] sm:text-xs px-1.5 py-0.5 rounded font-medium flex items-center gap-1"
                    style={{ color: "var(--amber)" }}>
                <span className="pulse-dot" style={{ background: "var(--amber)" }} />
                待點名
              </span>
            )}
            {m.note && !showNote && (
              <button onClick={() => setShowNote(true)}
                      className="text-[10px] sm:text-xs px-1.5 py-0.5 rounded font-medium"
                      style={{ background: "var(--amber-bg)", color: "#5C4810", border: "1px dashed var(--amber)" }}
                      title="有備註，點擊查看">
                📝 有備註
              </button>
            )}
          </div>
        </div>
        {isAdmin && (
          <div className="flex gap-1 sm:gap-1.5 shrink-0">
            <button onClick={() => mark(m.seq, "present")}
                    className="btn-tactile w-9 h-9 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center"
                    style={{
                      background: isPresent ? "var(--green)" : "transparent",
                      color: isPresent ? "#fff" : "var(--green)",
                      border: `2px solid var(--green)`,
                    }} title="出席">
              <Check size={18} strokeWidth={3.5} />
            </button>
            <button onClick={() => mark(m.seq, "absent")}
                    className="btn-tactile w-9 h-9 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center"
                    style={{
                      background: isAbsent ? "var(--red)" : "transparent",
                      color: isAbsent ? "#fff" : "var(--red)",
                      border: `2px solid var(--red)`,
                    }} title="未到">
              <X size={18} strokeWidth={3.5} />
            </button>
          </div>
        )}
      </div>

      {/* 出席時的次要標記列：遲到 + 個練（永運場才有個練）— 訪客不顯示 */}
      {isPresent && isAdmin && (
        <div className="flex items-center gap-3 ml-7 flex-wrap">
          <button onClick={() => markLate(m.seq)}
                  className="btn-tactile flex items-center gap-1.5 px-2 py-1 rounded text-[11px] sm:text-xs font-medium"
                  style={{
                    background: m.late ? "#E07B30" : "transparent",
                    color: m.late ? "#fff" : "#E07B30",
                    border: `1.5px solid #E07B30`,
                  }}>
            <span style={{ fontSize: 11 }}>{m.late ? "✓" : "○"}</span>
            遲到未下水
          </button>
          {/* 個練 — 只有永運場才顯示 */}
          {isYongyun && (
            <button onClick={() => markSolo(m.seq)}
                    className="btn-tactile flex items-center gap-1.5 px-2 py-1 rounded text-[11px] sm:text-xs font-medium"
                    style={{
                      background: m.solo ? "#7C4DBC" : "transparent",
                      color: m.solo ? "#fff" : "#7C4DBC",
                      border: `1.5px solid #7C4DBC`,
                    }}
                    title={`勾選後當日${EXT_LABEL}免費`}>
              <span style={{ fontSize: 11 }}>{m.solo ? "✓" : "○"}</span>
              個練 ⭐
            </button>
          )}
          {!showNote && (
            <button onClick={() => setShowNote(true)}
                    className="btn-tactile text-[11px] sm:text-xs px-2 py-1 rounded"
                    style={{ color: "var(--mute)", border: "1px dashed var(--line-strong)" }}>
              + 加備註
            </button>
          )}
        </div>
      )}

      {/* 對「未到 / 未點名」也允許加備註 — 訪客不顯示 */}
      {!isPresent && !showNote && m.status !== "pending_excused" && isAdmin && (
        <div className="ml-7">
          <button onClick={() => setShowNote(true)}
                  className="btn-tactile text-[11px] sm:text-xs px-2 py-1 rounded"
                  style={{ color: "var(--mute)", border: "1px dashed var(--line-strong)" }}>
            + 加備註
          </button>
        </div>
      )}

      {/* 備註輸入框 */}
      {showNote && (
        <div className="flex items-center gap-1.5 ml-7">
          <span className="text-[11px] shrink-0" style={{ color: "var(--mute)" }}>📝</span>
          <input type="text" value={noteText}
                 onChange={e => setNoteText(e.target.value)}
                 onBlur={handleNoteBlur}
                 onKeyDown={e => { if (e.key === "Enter") e.target.blur(); }}
                 placeholder="例：腳痛 / 家庭因素 / 比賽請假..."
                 className="flex-1 px-2 py-1 rounded text-[12px] sm:text-sm"
                 style={{ border: "1px solid var(--line-strong)", background: "var(--panel)", color: "var(--ink)" }} />
          <button onClick={clearNote}
                  className="btn-tactile w-6 h-6 rounded flex items-center justify-center shrink-0"
                  style={{ color: "var(--mute)", border: "1px solid var(--line-strong)" }}
                  title="清空備註">
            <X size={12} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
}

// ============ 整日備註區塊 ============
function DayNoteSection({ dayNote, setDayNote, locked }) {
  const [text, setText] = useState(dayNote);
  const [expanded, setExpanded] = useState(!!dayNote);
  useEffect(() => { setText(dayNote); setExpanded(!!dayNote || expanded); }, [dayNote]);

  const onBlur = () => { if (text !== dayNote) setDayNote(text); };
  const clear = () => { setText(""); setDayNote(""); setExpanded(false); };

  if (!expanded) {
    return (
      <button onClick={() => setExpanded(true)} disabled={locked}
              className="btn-tactile flex items-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm border"
              style={{
                background: "var(--panel)", borderColor: "var(--line-strong)",
                color: locked ? "var(--mute)" : "var(--ink-2)",
                cursor: locked ? "not-allowed" : "pointer", opacity: locked ? 0.5 : 1,
              }}>
        <span style={{ fontSize: 14 }}>📝</span>
        <span>新增整日備註</span>
        <span className="text-[10px]" style={{ color: "var(--mute)" }}>（如：今日清晨大雨等）</span>
      </button>
    );
  }

  return (
    <section className="rounded-xl p-3 sm:p-4 border-2"
             style={{ background: "var(--amber-bg)", borderColor: "var(--amber)" }}>
      <div className="flex items-start gap-2">
        <span style={{ fontSize: 16, marginTop: 2 }}>📝</span>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1.5 gap-2">
            <span className="text-[11px] tk-l font-medium" style={{ color: "#5C4810" }}>
              整日備註
            </span>
            <button onClick={clear} disabled={locked}
                    className="btn-tactile w-6 h-6 rounded flex items-center justify-center"
                    style={{ color: "#5C4810", border: "1px solid #5C4810", opacity: locked ? 0.4 : 1 }}
                    title="清空">
              <X size={12} strokeWidth={2.5} />
            </button>
          </div>
          <textarea value={text} onChange={e => setText(e.target.value)}
                    onBlur={onBlur} disabled={locked}
                    placeholder="例如：今日清晨大雨，多人請假；下午練習改為室內陸操..."
                    className="w-full px-2 py-1.5 rounded text-sm resize-none"
                    style={{
                      border: "1px solid #5C4810", background: "var(--panel)", color: "var(--ink)",
                      minHeight: 60,
                    }} />
        </div>
      </div>
    </section>
  );
}

// ============ DAILY VIEW ============
function DailyView({ selectedDate, setSelectedDate, attendance, setTab, setPeriod, screenshotMode, setScreenshotMode,
                    Y, M, MONTH_DAYS, TRAINING_DAYS, isAdmin, deletedPersons }) {
  const { roster: currentRoster } = useRoster();
  // 歷史月份自動納入「該月還在隊、之後才畢業」的成員（僅管理員拿得到 deletedPersons）
  const roster = useMemo(
    () => withGraduated(currentRoster, deletedPersons, Y, M),
    [currentRoster, deletedPersons, Y, M]
  );
  const [showCalendar, setShowCalendar] = useState(false);
  const [groupBy, setGroupBy] = useState("grade");
  const navDate = (delta) => {
    const idx = TRAINING_DAYS.findIndex(d => d.dateStr === selectedDate);
    if (idx === -1) return;
    const ni = (idx + delta + TRAINING_DAYS.length) % TRAINING_DAYS.length;
    setSelectedDate(TRAINING_DAYS[ni].dateStr);
  };
  const dateInfo = getDateInfo(selectedDate, attendance);
  const amAtt = attendance[selectedDate]?.am || {};
  const pmAtt = attendance[selectedDate]?.pm || {};

  const computeStatus = (sch, actual) => {
    if (sch && actual === "present") return "on_time";
    if (sch && actual === "absent") return "no_show";
    if (!sch && actual === "present") return "bonus";
    if (!sch && actual === "absent") return "confirmed_excused";
    if (sch && !actual) return "pending";
    return "pending_excused";
  };

  const amLate = attendance[selectedDate]?.am_late || {};
  const pmLate = attendance[selectedDate]?.pm_late || {};
  const amNotes = attendance[selectedDate]?.am_notes || {};
  const pmNotes = attendance[selectedDate]?.pm_notes || {};
  const dayNote = attendance[selectedDate]?.notes || "";

  const rows = roster.map(p => {
    const amSch = getSch(attendance, selectedDate, p, dateInfo.amIdx);
    const pmSch = getSch(attendance, selectedDate, p, dateInfo.pmIdx);
    const amStatus = computeStatus(amSch, amAtt[p.seq]);
    const pmStatus = computeStatus(pmSch, pmAtt[p.seq]);
    return {
      ...p, amSch, pmSch, amStatus, pmStatus,
      amActual: amAtt[p.seq], pmActual: pmAtt[p.seq],
      amLate: !!amLate[p.seq], pmLate: !!pmLate[p.seq],
      amNote: amNotes[p.seq] || "", pmNote: pmNotes[p.seq] || "",
    };
  });

  const cnt = (sel) => rows.filter(sel).length;
  const amStats = {
    sch: cnt(r => r.amSch),
    on: cnt(r => r.amStatus === "on_time"),
    no: cnt(r => r.amStatus === "no_show"),
    pn: cnt(r => r.amStatus === "pending"),
    bn: cnt(r => r.amStatus === "bonus"),
  };
  const pmStats = {
    sch: cnt(r => r.pmSch),
    on: cnt(r => r.pmStatus === "on_time"),
    no: cnt(r => r.pmStatus === "no_show"),
    pn: cnt(r => r.pmStatus === "pending"),
    bn: cnt(r => r.pmStatus === "bonus"),
  };

  const exportDay = () => {
    const csvSafe = (s) => `"${(s || "").replace(/"/g, '""')}"`;
    const amV = getVenue(attendance, selectedDate, "am");
    const pmV = getVenue(attendance, selectedDate, "pm");
    const lines = [
      [`場地：早訓 ${vLabel(amV, selectedDate, "am")}${VENUES[amV].fee > 0 ? `($${VENUES[amV].fee})` : ""} · 午訓 ${vLabel(pmV, selectedDate, "pm")}${VENUES[pmV].fee > 0 ? `($${VENUES[pmV].fee})` : ""}`].join(","),
      ["序號","班級","座號","姓名","年級","早訓表定","早訓實際","早訓遲到","早訓備註","午訓表定","午訓實際","午訓遲到","午訓備註","應收費用"].join(",")
    ];
    rows.forEach(r => {
      let dayFee = 0;
      if (amV === "yongyun" && (r.amActual === "present")) dayFee += VENUE_FEE;
      if (pmV === "yongyun" && (r.pmActual === "present")) dayFee += VENUE_FEE;
      lines.push([
        r.seq, r.cls, r.num, r.name, GRADE_NAMES[r.grade],
        r.amSch ? "出席" : "不出席",
        r.amActual === "present" ? "出席" : r.amActual === "absent" ? "未到" : "未點名",
        r.amLate ? "是" : "",
        csvSafe(r.amNote),
        r.pmSch ? "出席" : "不出席",
        r.pmActual === "present" ? "出席" : r.pmActual === "absent" ? "未到" : "未點名",
        r.pmLate ? "是" : "",
        csvSafe(r.pmNote),
        dayFee > 0 ? `$${dayFee}` : "",
      ].join(","));
    });
    if (dayNote) {
      lines.push("");
      lines.push(`整日備註,${csvSafe(dayNote)}`);
    }
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `每日總覽_${selectedDate}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const goCallSession = (per) => { setPeriod(per); setTab("rollcall"); };

  let groupedSections = [];
  if (groupBy === "grade") {
    groupedSections = [9, 8, 7].map(g => ({
      label: GRADE_NAMES[g],
      color: "var(--ink)",
      members: rows.filter(r => r.grade === g),
    })).filter(g => g.members.length > 0);
  } else {
    const buckets = {
      no_show:  { label: "缺席",     color: "var(--red)",   members: [] },
      pending:  { label: "待點名",   color: "var(--amber)", members: [] },
      bonus:    { label: "未登記出席（臨時出席）", color: "var(--blue)",  members: [] },
      on_time:  { label: "已出席",   color: "var(--green)", members: [] },
      excused:  { label: "已請假",   color: "var(--mute)",  members: [] },
    };
    rows.forEach(m => {
      if (m.amStatus === "no_show" || m.pmStatus === "no_show") buckets.no_show.members.push(m);
      else if (m.amStatus === "pending" || m.pmStatus === "pending") buckets.pending.members.push(m);
      else if (m.amStatus === "bonus" || m.pmStatus === "bonus") buckets.bonus.members.push(m);
      else if (m.amStatus === "on_time" || m.pmStatus === "on_time") buckets.on_time.members.push(m);
      else buckets.excused.members.push(m);
    });
    groupedSections = Object.values(buckets).filter(b => b.members.length > 0);
  }

  return (
    <div className="space-y-4">
      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--ink)" }}>
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div className="text-[10px] sm:text-xs tk-x" style={{ color: "var(--mute)" }}>
            DAILY · 每日總覽
          </div>
          <div className="flex gap-2">
            <button onClick={() => {
                      const today = toDateStr(new Date());
                      setSelectedDate(today);
                      setShowCalendar(false);
                    }}
                    className="btn-tactile flex items-center gap-1 text-[10px] sm:text-xs px-2.5 py-1 rounded-md border"
                    style={{
                      borderColor: "var(--accent)",
                      background: "var(--accent-bg)",
                      color: "var(--accent-text)",
                    }}
                    title="跳到今天">
              <RotateCcw size={11} strokeWidth={2.5} />
              回今天
            </button>
            {isAdmin && (
              <button onClick={exportDay}
                      className="btn-tactile flex items-center gap-1 text-[10px] sm:text-xs px-2.5 py-1 rounded-md border"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                <Download size={12} strokeWidth={2.5} />
                匯出當日
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navDate(-1)}
                  className="btn-tactile w-10 h-10 sm:w-11 sm:h-11 rounded-lg border-2 flex items-center justify-center shrink-0"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
          <button onClick={() => setShowCalendar(s => !s)}
                  className="btn-tactile flex-1 text-center px-2 py-2 rounded-lg border-2"
                  style={{
                    background: showCalendar ? "var(--ink)" : "var(--panel-2)",
                    borderColor: showCalendar ? "var(--ink)" : "var(--line)",
                  }}
                  title="點此切換月份/年份">
            <div className="display-cn text-xl sm:text-3xl leading-tight"
                 style={{ color: showCalendar ? "var(--bg)" : "var(--ink)" }}>
              {selectedDate.split("-").join(" / ")}
            </div>
            <div className="num text-sm sm:text-base font-medium"
                 style={{ color: showCalendar ? "rgba(255,252,246,0.85)" : "var(--ink-2)" }}>
              {dateInfo.dayLabel}
            </div>
          </button>
          <button onClick={() => navDate(1)}
                  className="btn-tactile w-10 h-10 sm:w-11 sm:h-11 rounded-lg border-2 flex items-center justify-center shrink-0"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>
        </div>
        <div className="text-center text-[11px] mt-1.5" style={{ color: "var(--mute)" }}>
          {showCalendar ? "點下方月曆選日期" : "點上方日期可切換月份／年份"}
        </div>
        {showCalendar && (
          <div className="mt-3 pt-3 border-t" style={{ borderColor: "var(--line)" }}>
            <DatePicker selectedDate={selectedDate}
                        onPick={(ds) => { setSelectedDate(ds); setShowCalendar(false); }}
                        attendance={attendance} />
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <DaySessionSummary label="早訓" Ic={Sun} stats={amStats} dateStr={selectedDate} per="am"
                           venue={getVenue(attendance, selectedDate, "am")}
                           onClick={() => goCallSession("am")} />
        <DaySessionSummary label="午訓" Ic={Moon} stats={pmStats} dateStr={selectedDate} per="pm"
                           venue={getVenue(attendance, selectedDate, "pm")}
                           onClick={() => goCallSession("pm")} />
      </section>

      {/* 整日備註展示（如果有） */}
      {dayNote && (
        <section className="rounded-xl p-3 sm:p-4 border-2"
                 style={{ background: "var(--amber-bg)", borderColor: "var(--amber)" }}>
          <div className="flex items-start gap-2">
            <span style={{ fontSize: 14, marginTop: 2 }}>📝</span>
            <div className="flex-1">
              <div className="text-[10px] tk-l mb-1" style={{ color: "#5C4810" }}>
                當日整體備註
              </div>
              <div className="text-sm" style={{ color: "#5C4810", whiteSpace: "pre-wrap" }}>
                {dayNote}
              </div>
            </div>
          </div>
        </section>
      )}

      <button onClick={() => setScreenshotMode(true)}
              className="btn-tactile w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 font-medium"
              style={{ borderColor: "var(--accent-2)", background: "var(--accent-2)", color: "#fff" }}>
        <Camera size={18} strokeWidth={2.5} />
        進入截圖模式　·　傳給老師
      </button>

      <section className="flex items-center justify-between gap-2 flex-wrap">
        <div className="text-[10px] sm:text-xs tk-l" style={{ color: "var(--mute)" }}>
          全員一覽 · {roster.length} 人
        </div>
        <div className="flex gap-1">
          {[
            { k: "grade", l: "依年級" },
            { k: "status", l: "依出席狀況" },
          ].map(g => {
            const active = groupBy === g.k;
            return (
              <button key={g.k} onClick={() => setGroupBy(g.k)}
                      className="btn-tactile text-xs px-3 py-1.5 rounded-full border"
                      style={{
                        borderColor: active ? "var(--ink)" : "var(--line)",
                        background: active ? "var(--ink)" : "transparent",
                        color: active ? "var(--bg)" : "var(--ink-2)",
                      }}>
                {g.l}
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl overflow-hidden border-2"
               style={{ borderColor: "var(--ink)" }}>
        <DailyTableHeader />
        {groupedSections.map((section, si) => (
          <div key={si}>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-1.5"
                 style={{
                   background: "var(--panel-2)",
                   borderBottom: "1px solid var(--line)",
                   borderTop: si === 0 ? "none" : "2px solid var(--ink)",
                 }}>
              <div className="w-1 h-4" style={{ background: section.color }} />
              <span className="display-cn text-sm" style={{ color: section.color }}>
                {section.label}
              </span>
              <span className="num text-[10px]" style={{ color: "var(--mute)" }}>
                {section.members.length}
              </span>
            </div>
            {section.members.map(m => <DailyRow key={m.seq} m={m} />)}
          </div>
        ))}
      </section>
    </div>
  );
}

function DailyTableHeader() {
  return (
    <div className="grid items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5"
         style={{
           gridTemplateColumns: "32px 1fr minmax(85px,1fr) minmax(85px,1fr) 30px",
           background: "var(--ink)",
           color: "var(--bg)",
         }}>
      <span className="text-[10px] tk-l">序號</span>
      <span className="text-[10px] tk-l">姓名 / 班-號</span>
      <span className="text-[10px] tk-l text-center flex items-center justify-center gap-1">
        <Sun size={11} strokeWidth={2.5} />早訓
      </span>
      <span className="text-[10px] tk-l text-center flex items-center justify-center gap-1">
        <Moon size={11} strokeWidth={2.5} />午訓
      </span>
      <span className="text-[10px] tk-l text-center" title="備註">📝</span>
    </div>
  );
}

function DaySessionSummary({ label, Ic, stats, onClick, venue, dateStr, per }) {
  const rate = stats.sch === 0 ? 0 : Math.round(stats.on / stats.sch * 100);
  const venueObj = venue ? VENUES[venue] : null;
  const isClosed = venue === "closed";
  return (
    <button onClick={onClick}
            className="btn-tactile rounded-2xl p-4 sm:p-5 border-2 text-left"
            style={{
              background: isClosed ? VENUES.closed.bg : "var(--panel)",
              borderColor: isClosed ? VENUES.closed.color : "var(--line-strong)",
              opacity: isClosed ? 0.85 : 1,
            }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Ic size={18} strokeWidth={2.5} style={{ color: isClosed ? VENUES.closed.color : "var(--ink-2)" }} />
          <span className="display-cn text-lg" style={{ color: isClosed ? VENUES.closed.color : "var(--ink)" }}>{label}</span>
          {venueObj && (
            <span className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                  style={{ background: venueObj.bg, color: venueObj.color }}>
              {isClosed ? "🚫" : "📍"}{vLabel(venue, dateStr, per)}
              {venueObj.fee > 0 && <span className="ml-1">${venueObj.fee}</span>}
            </span>
          )}
        </div>
        <span className="text-[10px] tk-l" style={{ color: isClosed ? VENUES.closed.color : "var(--mute)", opacity: 0.8 }}>
          {isClosed ? "本場停練" : "點此前往點名 →"}
        </span>
      </div>
      {isClosed ? (
        <div className="text-sm" style={{ color: VENUES.closed.color, opacity: 0.7 }}>
          行事曆排定，無需點名
        </div>
      ) : (
        <>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="num text-3xl sm:text-4xl font-bold" style={{ color: "var(--green)" }}>{stats.on}</span>
            <span className="num text-sm" style={{ color: "var(--mute)" }}>／ {stats.sch}</span>
            <span className="text-xs ml-1" style={{ color: "var(--mute)" }}>實到 / 表定</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden mb-2" style={{ background: "rgba(0,0,0,0.06)" }}>
            <div className="h-full" style={{ width: `${rate}%`, background: "var(--green)", transition: "width 0.3s" }} />
          </div>
          <div className="flex flex-wrap gap-1.5 text-[10px] sm:text-xs">
            <span className="num">出席率 {rate}%</span>
            <span style={{ color: "var(--mute)" }}>·</span>
            <span style={{ color: "var(--red)" }}>缺席 {stats.no}</span>
            <span style={{ color: "var(--mute)" }}>·</span>
            <span style={{ color: "var(--amber)" }}>待點 {stats.pn}</span>
            {stats.bn > 0 && (<>
              <span style={{ color: "var(--mute)" }}>·</span>
              <span style={{ color: "var(--blue)" }}>臨時出席 {stats.bn}</span>
            </>)}
          </div>
        </>
      )}
    </button>
  );
}

function DailyRow({ m }) {
  const [showNote, setShowNote] = useState(false);

  const renderCell = (status, late) => {
    let txt = "—", bg = "var(--panel-2)", fg = "var(--mute)";
    if (status === "on_time") { txt = late ? "✓ 出席🕐" : "✓ 出席"; bg = late ? "#E07B30" : "var(--green)"; fg = "#fff"; }
    else if (status === "no_show") { txt = "✗ 未到"; bg = "var(--red)"; fg = "#fff"; }
    else if (status === "pending") { txt = "● 待點"; bg = "var(--amber-bg)"; fg = "#5C4810"; }
    else if (status === "bonus") { txt = late ? "+ 臨時出席🕐" : "+ 臨時出席"; bg = late ? "#E07B30" : "var(--blue)"; fg = "#fff"; }
    else if (status === "confirmed_excused") { txt = "○ 請假"; bg = "var(--panel-2)"; fg = "var(--ink-2)"; }
    else if (status === "pending_excused") { txt = "○ 請假"; bg = "transparent"; fg = "var(--mute)"; }
    return (
      <div className="px-2 py-1.5 rounded-md text-center text-xs sm:text-sm font-medium whitespace-nowrap"
           style={{ background: bg, color: fg }}>
        {txt}
      </div>
    );
  };

  const allExcused = !m.amSch && !m.pmSch;
  // 但如果這天有任何臨時出席（bonus），不要淡色
  const hasAnyPresent = m.amStatus === "on_time" || m.amStatus === "bonus" ||
                        m.pmStatus === "on_time" || m.pmStatus === "bonus";
  const dim = (allExcused && !hasAnyPresent) ? 0.55 : 1;
  const hasNote = !!(m.amNote || m.pmNote);

  return (
    <div style={{ borderBottom: "1px solid var(--line)" }}>
      <div className="grid items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2"
           style={{
             gridTemplateColumns: "32px 1fr minmax(85px,1fr) minmax(85px,1fr) 30px",
             opacity: dim,
             background: "var(--panel)",
           }}>
        <span className="num text-[11px] sm:text-xs tabular-nums" style={{ color: "var(--mute)" }}>
          {pad(m.seq)}
        </span>
        <div className="min-w-0">
          <div className="text-sm sm:text-base font-medium truncate" style={{ color: "var(--ink)" }}>
            {m.name}
          </div>
          <div className="num text-[10px]" style={{ color: "var(--mute)" }}>
            {m.cls}-{pad(m.num)}
          </div>
        </div>
        {renderCell(m.amStatus, m.amLate)}
        {renderCell(m.pmStatus, m.pmLate)}
        {hasNote ? (
          <button onClick={() => setShowNote(s => !s)}
                  className="btn-tactile w-7 h-7 rounded flex items-center justify-center"
                  style={{ background: showNote ? "var(--amber)" : "var(--amber-bg)", color: "#5C4810", border: "1px solid var(--amber)" }}
                  title="點擊查看備註">
            📝
          </button>
        ) : <span />}
      </div>
      {showNote && hasNote && (
        <div className="px-3 sm:px-4 py-2 text-[11px] sm:text-xs"
             style={{ background: "var(--amber-bg)", borderTop: "1px solid var(--amber)" }}>
          {m.amNote && (
            <div className="flex gap-2" style={{ color: "#5C4810" }}>
              <span className="font-medium shrink-0">早訓備註：</span>
              <span>{m.amNote}</span>
            </div>
          )}
          {m.pmNote && (
            <div className="flex gap-2 mt-0.5" style={{ color: "#5C4810" }}>
              <span className="font-medium shrink-0">午訓備註：</span>
              <span>{m.pmNote}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============ MONTHLY VIEW ============
function MonthlyView({ attendance, setSelectedDate, setTab, Y, M, TRAINING_DAYS, isAdmin, deletedPersons, config, setConfig, isOwner, logAction }) {
  const { roster: currentRoster } = useRoster();
  // 歷史月份自動納入「該月還在隊、之後才畢業」的成員（僅管理員拿得到 deletedPersons）
  const roster = useMemo(
    () => withGraduated(currentRoster, deletedPersons, Y, M),
    [currentRoster, deletedPersons, Y, M]
  );
  const graduatedCount = roster.length - currentRoster.length;
  const vacs = useMemo(() => getVacations(config), [config?.vacations]);
  const vacSig = JSON.stringify(vacs);
  const personStats = useMemo(() => roster.map(p => {
    let scheduled = 0, present = 0, absent = 0, bonus = 0, pending = 0, late = 0;
    let yyAm = 0, yyPm = 0; // 永運場次出席（早/午）
    let soloAm = 0, soloPm = 0; // 個練場次（早/午）
    let yyAmPaid = 0, yyPmPaid = 0; // 應收場次（排除整天個練日）
    const matrix = TRAINING_DAYS.map(day => {
      const dayData = attendance[day.dateStr] || {};
      const amVenue = getVenue(attendance, day.dateStr, "am");
      const pmVenue = getVenue(attendance, day.dateStr, "pm");
      const dayHasSolo = !!(dayData.am_solo?.[p.seq] || dayData.pm_solo?.[p.seq]);
      const am = (() => {
        const sch = getSch(attendance, day.dateStr, p, day.info.amIdx);
        const ac = dayData.am?.[p.seq];
        const isLate = !!dayData.am_late?.[p.seq];
        const isSolo = !!dayData.am_solo?.[p.seq];
        if (sch) scheduled++;
        if (sch && ac === "present") {
          present++; if (isLate) late++;
          if (amVenue === "yongyun") {
            yyAm++;
            if (isSolo) soloAm++;
            if (!dayHasSolo) yyAmPaid++;
          }
          return "on_time";
        }
        if (sch && ac === "absent") { absent++; return "no_show"; }
        if (sch && !ac) { pending++; return "pending"; }
        if (!sch && ac === "present") {
          bonus++; if (isLate) late++;
          if (amVenue === "yongyun") {
            yyAm++;
            if (isSolo) soloAm++;
            if (!dayHasSolo) yyAmPaid++;
          }
          return "bonus";
        }
        if (!sch && ac === "absent") return "confirmed_excused";
        return "off";
      })();
      const pm = (() => {
        const sch = getSch(attendance, day.dateStr, p, day.info.pmIdx);
        const ac = dayData.pm?.[p.seq];
        const isLate = !!dayData.pm_late?.[p.seq];
        const isSolo = !!dayData.pm_solo?.[p.seq];
        if (sch) scheduled++;
        if (sch && ac === "present") {
          present++; if (isLate) late++;
          if (pmVenue === "yongyun") {
            yyPm++;
            if (isSolo) soloPm++;
            if (!dayHasSolo) yyPmPaid++;
          }
          return "on_time";
        }
        if (sch && ac === "absent") { absent++; return "no_show"; }
        if (sch && !ac) { pending++; return "pending"; }
        if (!sch && ac === "present") {
          bonus++; if (isLate) late++;
          if (pmVenue === "yongyun") {
            yyPm++;
            if (isSolo) soloPm++;
            if (!dayHasSolo) yyPmPaid++;
          }
          return "bonus";
        }
        if (!sch && ac === "absent") return "confirmed_excused";
        return "off";
      })();
      return { day, am, pm };
    });
    // 出席率：寒暑假的日子不計入（表定／實到次數與外練費用仍照實計算）
    let rSch = 0, rPres = 0, rAbs = 0;
    matrix.forEach(({ day, am, pm }) => {
      if (inVacation(day.dateStr, vacs)) return;
      [am, pm].forEach(c => {
        if (c === "on_time" || c === "no_show" || c === "pending") rSch++;
        if (c === "on_time") rPres++;
        if (c === "no_show") rAbs++;
      });
    });
    const rate = rSch === 0 ? 0 : rPres / rSch;
    const yyTotal = yyAm + yyPm;
    const yyPaid = yyAmPaid + yyPmPaid;
    const soloTotal = soloAm + soloPm;
    const yyFee = yyPaid * VENUE_FEE;
    return {
      ...p, scheduled, present, absent, bonus, pending, late, rate, rSch, rPres, rAbs, matrix,
      yyAm, yyPm, yyTotal, yyFee,
      soloAm, soloPm, soloTotal,
      yyAmPaid, yyPmPaid, yyPaid,
    };
  }), [attendance, roster, TRAINING_DAYS, vacSig]);

  // 永運場次統計（共幾次永運訓練、總費用）
  const yyStats = useMemo(() => {
    let yyAmSessions = 0, yyPmSessions = 0;
    TRAINING_DAYS.forEach(day => {
      if (getVenue(attendance, day.dateStr, "am") === "yongyun") yyAmSessions++;
      if (getVenue(attendance, day.dateStr, "pm") === "yongyun") yyPmSessions++;
    });
    const totalFee = personStats.reduce((acc, s) => acc + s.yyFee, 0);
    const totalAttendees = personStats.reduce((acc, s) => acc + s.yyPaid, 0);
    const paidPeople = personStats.filter(s => s.yyPaid > 0).length;
    const soloAttendees = personStats.reduce((acc, s) => acc + s.soloTotal, 0);
    const soloPeople = personStats.filter(s => s.soloTotal > 0).length;
    return { yyAmSessions, yyPmSessions, totalFee, totalAttendees, paidPeople, soloAttendees, soloPeople };
  }, [personStats, attendance, TRAINING_DAYS]);

  const team = personStats.reduce((acc, s) => ({
    scheduled: acc.scheduled + s.scheduled,
    present: acc.present + s.present,
    absent: acc.absent + s.absent,
    bonus: acc.bonus + s.bonus,
    pending: acc.pending + s.pending,
    rSch: acc.rSch + s.rSch,
    rPres: acc.rPres + s.rPres,
  }), { scheduled: 0, present: 0, absent: 0, bonus: 0, pending: 0, rSch: 0, rPres: 0 });
  const teamRate = team.rSch === 0 ? 0 : Math.round(team.rPres / team.rSch * 100);
  const vacDaysInMonth = TRAINING_DAYS.filter(d => inVacation(d.dateStr, vacs)).length;

  const sortedByRate = [...personStats]
    .filter(s => s.rSch > 0 && (s.rPres + s.rAbs) > 0)
    .sort((a, b) => b.rate - a.rate || b.rPres - a.rPres);
  const topRate = sortedByRate.slice(0, 5);
  const mostAbsent = [...personStats].filter(s => s.absent > 0).sort((a, b) => b.absent - a.absent).slice(0, 5);

  const [sortBy, setSortBy] = useState("seq");
  const [showPersons, setShowPersons] = useState(false);
  const sortedRoster = useMemo(() => {
    const arr = [...personStats];
    if (sortBy === "rate") arr.sort((a, b) => b.rate - a.rate);
    else if (sortBy === "absent") arr.sort((a, b) => b.absent - a.absent);
    else if (sortBy === "present") arr.sort((a, b) => b.present - a.present);
    else arr.sort((a, b) => a.seq - b.seq);
    return arr;
  }, [personStats, sortBy]);

  return (
    <div className="space-y-4">
      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--ink)", borderColor: "var(--ink)", color: "var(--bg)" }}>
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div className="flex-1">
            <div className="text-[10px] sm:text-xs tk-x" style={{ color: "rgba(255,252,246,0.6)" }}>
              MONTHLY OVERVIEW
            </div>
            <div className="flex items-center gap-2 mt-1">
              <button onClick={() => {
                const { Y: nY, M: nM } = shiftMonth(Y, M, -1);
                setSelectedDate(`${nY}-${pad(nM + 1)}-01`);
              }}
                      className="btn-tactile w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center"
                      style={{
                        background: "rgba(255,252,246,0.12)",
                        color: "rgba(255,252,246,0.85)",
                      }}
                      title="上個月">
                <ChevronLeft size={18} strokeWidth={2.5} />
              </button>
              <div className="display text-3xl sm:text-5xl">
                {MONTH_NAMES_EN[M]} <span style={{ color: "var(--accent)" }}>{Y}</span>
              </div>
              <button onClick={() => {
                const { Y: nY, M: nM } = shiftMonth(Y, M, 1);
                setSelectedDate(`${nY}-${pad(nM + 1)}-01`);
              }}
                      className="btn-tactile w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center"
                      style={{
                        background: "rgba(255,252,246,0.12)",
                        color: "rgba(255,252,246,0.85)",
                      }}
                      title="下個月">
                <ChevronRight size={18} strokeWidth={2.5} />
              </button>
              <button onClick={() => {
                const today = new Date();
                setSelectedDate(toDateStr(today));
              }}
                      className="btn-tactile px-2 sm:px-3 h-8 sm:h-10 rounded-lg flex items-center gap-1 text-[10px] sm:text-xs"
                      style={{
                        background: "rgba(255,252,246,0.08)",
                        color: "rgba(255,252,246,0.7)",
                      }}
                      title="回到本月">
                <RotateCcw size={12} strokeWidth={2.5} />
                <span className="hidden sm:inline">本月</span>
              </button>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] tk-x" style={{ color: "rgba(255,252,246,0.6)" }}>TEAM RATE</div>
            <div className="num text-5xl sm:text-7xl font-bold" style={{ color: "var(--green-2)" }}>
              {team.rSch === 0 ? "—" : teamRate}{team.rSch === 0 ? null : <span className="text-2xl sm:text-3xl opacity-70">%</span>}
            </div>
            {vacDaysInMonth > 0 && (
              <div className="text-[10px] mt-0.5" style={{ color: "rgba(255,252,246,0.6)" }}>寒暑假 {vacDaysInMonth} 天不計入</div>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-3 pt-3 border-t"
             style={{ borderColor: "rgba(255,252,246,0.15)" }}>
          <MiniStat label="訓練日" v={TRAINING_DAYS.length} sub="天" />
          <MiniStat label="總時段" v={TRAINING_DAYS.length * 2} sub="場" />
          <MiniStat label="表定總人次" v={team.scheduled} sub="次" />
          <MiniStat label="實到總人次" v={team.present} sub="次" color="var(--green-2)" />
          <MiniStat label="缺席總人次" v={team.absent} sub="次" color="var(--red-2)" alert={team.absent > 0} />
        </div>
        {graduatedCount > 0 && (
          <div className="mt-2 text-[11px] px-2 py-1 rounded"
               style={{ background: "rgba(255,252,246,0.1)", color: "rgba(255,252,246,0.8)" }}>
            🎓 本月統計含 {graduatedCount} 位已畢業成員（當時仍在隊）
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <RankPanel title="出席率排行" Ic={Trophy} color="var(--green)" bg="var(--green-bg)"
                   list={topRate}
                   renderValue={(s) => `${Math.round(s.rate * 100)}%`}
                   renderSub={(s) => `${s.rPres}／${s.rSch}`}
                   emptyText="尚無資料" />
        <RankPanel title="缺席提醒" Ic={AlertCircle} color="var(--red)" bg="var(--red-bg)"
                   list={mostAbsent}
                   renderValue={(s) => `${s.absent} 次`}
                   renderSub={(s) => `共 ${s.scheduled} 場表定`}
                   emptyText="本月尚無缺席紀錄" />
      </section>

      {/* 永運費用統計 */}
      <YongyunFeeSection
        Y={Y} M={M}
        yyStats={yyStats}
        personStats={personStats}
        TRAINING_DAYS={TRAINING_DAYS}
        attendance={attendance}
        isAdmin={isAdmin}
      />

      {/* 學期出席次數：每人出席 / 可練習總次數，對照每週最低 3 次 */}
      <SemesterPracticeSection currentRoster={currentRoster} deletedPersons={deletedPersons}
                               attendance={attendance} config={config} setConfig={setConfig}
                               isOwner={isOwner} logAction={logAction} />

      {/* 日期區間統計（每天表定/實到人數） */}
      <RangeStatsSection currentRoster={currentRoster} deletedPersons={deletedPersons}
                         attendance={attendance} Y={Y} M={M} />

      {/* 場次統計：星期×早午訓 平均、週/月趨勢、未點名提醒（僅管理員） */}
      {isAdmin && (
        <SessionStatsSection currentRoster={currentRoster} deletedPersons={deletedPersons}
                             attendance={attendance} Y={Y} M={M}
                             setSelectedDate={setSelectedDate} setTab={setTab} />
      )}
      {/* 個人出席明細（預設收起，放在最下面） */}
      <section className="rounded-2xl border-2 overflow-hidden" style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <button onClick={() => setShowPersons(!showPersons)} className="w-full flex items-center justify-between px-4 py-3 text-left">
          <div className="flex items-center gap-2">
            <span className="display-cn text-base" style={{ color: "var(--ink)" }}>👥 個人出席明細</span>
            <span className="text-[10px]" style={{ color: "var(--mute)" }}>{personStats.length} 人・點開查看</span>
          </div>
          <span style={{ color: "var(--mute)" }}>{showPersons ? "▲" : "▼"}</span>
        </button>
        {showPersons && (
          <div className="px-3 pb-3 sm:px-4 sm:pb-4 space-y-3">
      <section className="rounded-xl p-3 sm:p-4 border"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <div className="flex items-center gap-3 flex-wrap text-[11px] sm:text-xs">
          <span className="tk-l" style={{ color: "var(--mute)" }}>圖例</span>
          <Legend color="var(--green)" label="出席" />
          <Legend color="var(--red)" label="缺席" />
          <Legend color="var(--amber)" label="待點名" />
          <Legend color="var(--blue)" label="臨時出席" />
          <Legend color="var(--line-strong)" label="已請假" />
          <Legend color="var(--line)" label="無訓練" />
        </div>
      </section>

      <section className="flex items-center gap-1.5 flex-wrap">
        <span className="text-xs tk-l mr-1" style={{ color: "var(--mute)" }}>排序</span>
        {[
          { k: "seq", l: "依序號" },
          { k: "rate", l: "出席率" },
          { k: "present", l: "出席次" },
          { k: "absent", l: "缺席次" },
        ].map(s => {
          const active = sortBy === s.k;
          return (
            <button key={s.k} onClick={() => setSortBy(s.k)}
                    className="btn-tactile text-xs px-3 py-1.5 rounded-full border"
                    style={{
                      borderColor: active ? "var(--ink)" : "var(--line)",
                      background: active ? "var(--ink)" : "transparent",
                      color: active ? "var(--bg)" : "var(--ink-2)",
                    }}>
              {s.l}
            </button>
          );
        })}
      </section>

      <section className="space-y-2">
        {sortedRoster.map(s => (
          <PersonMonthRow key={s.seq} s={s}
                          onCellClick={(dateStr) => {
                            setSelectedDate(dateStr);
                            setTab("daily");
                          }} />
        ))}
      </section>

          </div>
        )}
      </section>
    </div>
  );
}

// === 學期出席次數 ===
// 可練習總次數：學期區間內，每個「非停練」的早訓／午訓各算 1 次（含週六、週日；場地不限龍門／外練／其他）。
//   週日只有行事曆開放（或已有點名）才算；已有人被點出席的場次，即使事後被設成停練也算進去。
// 出席次數：該生在這些場次中被點「出席」的次數（遲到、臨時出席都算出席）。
// 最低次數：學期總週數（無條件進位）× 每週 3 次；出席次數低於最低次數 → 紅字。
const MIN_PER_WEEK = 3;
const DEFAULT_SEMESTER = { start: "2026-08-31", end: "2027-01-20" };
const semPct = (n, d) => (d > 0 ? `${Math.round(n / d * 1000) / 10}%` : "—");

function SemesterPracticeSection({ currentRoster, deletedPersons, attendance, config, setConfig, isOwner, logAction }) {
  const saved = (config?.semester?.start && config?.semester?.end) ? config.semester : DEFAULT_SEMESTER;
  const vacs = useMemo(() => getVacations(config), [config?.vacations]);
  const vacSig = JSON.stringify(vacs);
  const [expanded, setExpanded] = useState(true);
  const [startDate, setStartDate] = useState(saved.start);
  const [endDate, setEndDate] = useState(saved.end);
  const [onlyBelow, setOnlyBelow] = useState(false);
  const [sortLow, setSortLow] = useState(false);
  const [savedFlag, setSavedFlag] = useState(false);
  useEffect(() => { setStartDate(saved.start); setEndDate(saved.end); }, [saved.start, saved.end]);

  const spanDays = (startDate && endDate) ? Math.round((fromDateStr(endDate) - fromDateStr(startDate)) / 86400000) + 1 : 0;
  const valid = spanDays >= 1 && spanDays <= 400;

  const calc = useMemo(() => {
    if (!valid) return null;
    const s = fromDateStr(startDate), e = fromDateStr(endDate);
    // 1) 所有可練習場次
    const slots = [];
    const cur = new Date(s);
    while (cur <= e) {
      const ds = toDateStr(cur);
      if (!getDateInfo(ds, attendance).off && !inVacation(ds, vacs)) {
        ["am", "pm"].forEach(per => {
          const slot = attendance[ds]?.[per] || {};
          const anyPresent = Object.values(slot).some(v => v === "present");
          if (getVenue(attendance, ds, per) !== "closed" || anyPresent) slots.push({ ds, per, slot });
        });
      }
      cur.setDate(cur.getDate() + 1);
    }
    const amCount = slots.filter(x => x.per === "am").length;
    // 2) 區間內曾在隊的人（含當時仍在隊的畢業生）
    const bySeq = new Map();
    let y = s.getFullYear(), m = s.getMonth();
    while (y < e.getFullYear() || (y === e.getFullYear() && m <= e.getMonth())) {
      withGraduated(currentRoster, deletedPersons, y, m).forEach(p => { if (!bySeq.has(p.seq)) bySeq.set(p.seq, p); });
      m++; if (m > 11) { m = 0; y++; }
    }
    const people = [...bySeq.values()].sort((a, b) => a.seq - b.seq);
    // 3) 週數與最低次數
    const weeks = Math.ceil(spanDays / 7);
    const min = weeks * MIN_PER_WEEK;
    const total = slots.length;
    // 至今：學期內、今天以前的所有可練習場次（今天已有點名的場次也算）。至今出席率低於「最低次數 ÷ 總次數」的比例 → 紅字
    const todayT = tpeDateStr(0);
    const done = slots.filter(x => x.ds < todayT || (x.ds === todayT && Object.keys(x.slot).length > 0));
    const toTotal = done.length;
    const minRatio = total > 0 ? min / total : 0;
    const all = people.map(p => {
      const att = slots.reduce((n, x) => n + (x.slot[p.seq] === "present" ? 1 : 0), 0);
      const toAtt = done.reduce((n, x) => n + (x.slot[p.seq] === "present" ? 1 : 0), 0);
      const toLow = toTotal > 0 && toAtt / toTotal < minRatio;
      return { p, att, toAtt, toLow, below: att < min };
    });
    // 4) 至今進度（僅供參考，不影響紅字）
    const today = toDateStr(new Date());
    let elapsedWeeks = null;
    if (today >= startDate && today <= endDate) {
      elapsedWeeks = Math.ceil((Math.round((fromDateStr(today) - s) / 86400000) + 1) / 7);
    }
    return { total, amCount, pmCount: total - amCount, weeks, min, all, elapsedWeeks, toTotal, minRatio, toLowCount: all.filter(r => r.toLow).length };
  }, [valid, startDate, endDate, attendance, currentRoster, deletedPersons, spanDays, vacSig]);

  const rows = useMemo(() => {
    if (!calc) return [];
    let list = onlyBelow ? calc.all.filter(r => r.below) : [...calc.all];
    if (sortLow) list = [...list].sort((a, b) => a.att - b.att || a.p.seq - b.p.seq);
    return list;
  }, [calc, onlyBelow, sortLow]);

  const belowCount = calc ? calc.all.filter(r => r.below).length : 0;
  const dirty = startDate !== saved.start || endDate !== saved.end;
  const saveSemester = () => {
    if (!isOwner || !valid || !dirty) return;
    const before = { start: saved.start, end: saved.end };
    const after = { start: startDate, end: endDate };
    setConfig(prev => ({ ...prev, semester: after }));
    logAction("set_semester", {
      target: "config/semester", targetLabel: `學期區間：${before.start}～${before.end} → ${after.start}～${after.end}`,
      before, after,
    });
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 2500);
  };

  const exportSem = () => {
    if (!calc) return;
    const data = calc.all.map(r => ({
      "序號": r.p.seq, "班級": r.p.cls, "座號": r.p.num, "姓名": r.p.name, "年級": GRADE_NAMES[r.p.grade],
      "至今出席": r.toAtt, "至今可練習": calc.toTotal, "至今出席率": semPct(r.toAtt, calc.toTotal), "至今偏低": r.toLow ? "是" : "",
      "出席次數": r.att, "可練習總次數": calc.total, "出席率": semPct(r.att, calc.total),
      "最低次數": calc.min, "未達最低": r.below ? "是" : "", "差距": r.below ? calc.min - r.att : 0,
    }));
    const ws = XLSX.utils.json_to_sheet(data, { origin: "A4" });
    XLSX.utils.sheet_add_aoa(ws, [
      [`學期出席次數　${startDate} ～ ${endDate}`],
      [`可練習總次數 ${calc.total}（早訓 ${calc.amCount} + 午訓 ${calc.pmCount}）　共 ${calc.weeks} 週 × ${MIN_PER_WEEK} 次 ＝ 最低 ${calc.min} 次　未達最低 ${belowCount} 人　至今可練習 ${calc.toTotal} 次，至今偏低 ${calc.toLowCount} 人`],
    ], { origin: "A1" });
    ws["!cols"] = [{ wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 10 }, { wch: 8 }, { wch: 9 }, { wch: 11 }, { wch: 11 }, { wch: 9 }, { wch: 10 }, { wch: 12 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 6 }];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "學期出席次數");
    XLSX.writeFile(wb, `學期出席次數_${startDate}_${endDate}.xlsx`);
  };

  return (
    <section className="rounded-2xl border-2 overflow-hidden"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <button onClick={() => setExpanded(!expanded)}
              className="w-full flex items-center justify-between px-4 py-3 text-left">
        <div className="flex items-center gap-2">
          <Trophy size={16} strokeWidth={2.5} style={{ color: "var(--accent-2)" }} />
          <span className="display-cn text-base" style={{ color: "var(--ink)" }}>🏊 學期出席次數</span>
          <span className="text-[10px]" style={{ color: "var(--mute)" }}>出席 / 可練習總次數</span>
        </div>
        <span style={{ color: "var(--mute)" }}>{expanded ? "▲" : "▼"}</span>
      </button>

      {expanded && (
        <div className="px-3 pb-3 sm:px-4 sm:pb-4">
          <div className="flex items-center gap-2 flex-wrap mb-3">
            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                   className="num px-2 py-1.5 rounded-md border-2 text-sm"
                   style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
            <span style={{ color: "var(--mute)" }}>～</span>
            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)}
                   className="num px-2 py-1.5 rounded-md border-2 text-sm"
                   style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
            {isOwner && dirty && valid && (
              <button onClick={saveSemester}
                      className="btn-tactile px-3 py-1.5 rounded-md text-xs font-medium"
                      style={{ background: "var(--green)", color: "#fff" }}>
                儲存為本學期
              </button>
            )}
            {savedFlag && <span className="text-xs" style={{ color: "var(--green)" }}>✓ 已儲存</span>}
            <button onClick={exportSem} disabled={!calc}
                    className="btn-tactile ml-auto px-3 py-1.5 rounded-md text-xs font-medium"
                    style={{ background: calc ? "var(--ink)" : "var(--line)", color: calc ? "var(--bg)" : "var(--mute)" }}>
              ⬇ 匯出
            </button>
          </div>

          <VacationEditor vacs={vacs} isOwner={isOwner} setConfig={setConfig} logAction={logAction} />

          {!calc ? (
            <div className="text-center py-4 text-sm" style={{ color: "var(--red)" }}>
              {spanDays < 1 ? "結束日期不能早於開始日期" : "區間過長（最多 400 天）"}
            </div>
          ) : (
            <>
              <div className="rounded-xl p-3 mb-3 text-sm" style={{ background: "var(--panel-2)", color: "var(--ink-2)" }}>
                <div>
                  可練習 <b className="num" style={{ color: "var(--ink)" }}>{calc.total}</b> 次
                  <span className="text-[11px]" style={{ color: "var(--mute)" }}>（早訓 {calc.amCount} ＋ 午訓 {calc.pmCount}，含週六日，場地不限）</span>
                </div>
                <div>
                  共 <b className="num">{calc.weeks}</b> 週 × {MIN_PER_WEEK} ＝ 最低 <b className="num" style={{ color: "var(--red)" }}>{calc.min}</b> 次
                  ・未達最低 <b className="num" style={{ color: belowCount > 0 ? "var(--red)" : "var(--green)" }}>{belowCount}</b> / {calc.all.length} 人
                </div>
                <div>
                  至今可練習 <b className="num" style={{ color: "var(--ink)" }}>{calc.toTotal}</b> 次
                  ・至今出席率低於 <b className="num" style={{ color: "var(--red)" }}>{semPct(calc.min, calc.total)}</b>（最低 {calc.min} ÷ {calc.total}）以紅字顯示
                  ・偏低 <b className="num" style={{ color: calc.toLowCount > 0 ? "var(--red)" : "var(--green)" }}>{calc.toLowCount}</b> 人
                </div>
                {calc.elapsedWeeks !== null && (
                  <div className="text-[11px] mt-0.5" style={{ color: "var(--mute)" }}>
                    學期進行到第 {calc.elapsedWeeks} 週，累計約應達 {Math.min(calc.elapsedWeeks * MIN_PER_WEEK, calc.min)} 次（僅供參考，紅字以整學期最低次數判斷）
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 mb-2 text-xs" style={{ color: "var(--ink-2)" }}>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={onlyBelow} onChange={e => setOnlyBelow(e.target.checked)} />
                  只看未達最低
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={sortLow} onChange={e => setSortLow(e.target.checked)} />
                  出席少 → 多
                </label>
              </div>

              <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--line)" }}>
                <table className="w-full text-xs" style={{ borderCollapse: "collapse", minWidth: 560 }}>
                  <thead>
                    <tr style={{ background: "var(--ink)", color: "var(--bg)" }}>
                      <th style={{ padding: "6px 8px", textAlign: "left" }}>姓名</th>
                      <th style={{ padding: "6px 4px" }}>至今 出席/總</th>
                      <th style={{ padding: "6px 4px" }}>至今出席率</th>
                      <th style={{ padding: "6px 4px" }}>整學期 出席/總</th>
                      <th style={{ padding: "6px 4px" }}>整學期出席率</th>
                      <th style={{ padding: "6px 8px", textAlign: "right" }}>距最低</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(r => {
                      const c = r.below ? "var(--red)" : "var(--ink)";
                      return (
                        <tr key={r.p.seq} style={{ borderTop: "1px solid var(--line)", background: r.below ? "var(--red-bg)" : "transparent" }}>
                          <td style={{ padding: "6px 8px", color: c, fontWeight: r.below ? 700 : 500 }}>
                            {r.p.name}
                            <span className="num text-[10px] ml-1" style={{ color: "var(--mute)" }}>{r.p.cls}{r.p.num != null ? `-${r.p.num}` : ""}</span>
                          </td>
                          <td className="num" style={{ padding: "6px 4px", textAlign: "center", color: r.toLow ? "var(--red)" : "var(--ink)", fontWeight: 700 }}>
                            {r.toAtt}/{calc.toTotal}
                          </td>
                          <td className="num" style={{ padding: "6px 4px", textAlign: "center", color: r.toLow ? "var(--red)" : "var(--ink)", fontWeight: r.toLow ? 700 : 400 }}>
                            {semPct(r.toAtt, calc.toTotal)}
                          </td>
                          <td className="num" style={{ padding: "6px 4px", textAlign: "center", color: c, fontWeight: 700 }}>
                            {r.att}/{calc.total}
                          </td>
                          <td className="num" style={{ padding: "6px 4px", textAlign: "center", color: c, fontWeight: r.below ? 700 : 400 }}>
                            {semPct(r.att, calc.total)}
                          </td>
                          <td className="num" style={{ padding: "6px 8px", textAlign: "right", color: r.below ? "var(--red)" : "var(--green)", fontWeight: 700 }}>
                            {r.below ? `差 ${calc.min - r.att}` : `+${r.att - calc.min}`}
                          </td>
                        </tr>
                      );
                    })}
                    {rows.length === 0 && (
                      <tr><td colSpan={6} className="text-center py-4" style={{ color: "var(--mute)" }}>
                        {onlyBelow ? "目前沒有人低於最低次數" : "沒有隊員資料"}
                      </td></tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="text-[10px] mt-1.5" style={{ color: "var(--mute)" }}>
                出席含遲到、臨時出席。可練習次數＝區間內每個非停練的早訓／午訓各算一次（週日需行事曆開放），寒暑假不計入。
                {isOwner ? "學期起迄日改好後，按「儲存為本學期」，之後預設就是這個區間。" : ""}
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}

// ============ 寒暑假（不計入出席率）============
// 預設為大致日期（暑假 7/1～8/30、寒假 1/21～2/21），主管理員可在「學期出席次數」裡自行修改
const DEFAULT_VACATIONS = [
  { start: "2026-07-01", end: "2026-08-30", name: "暑假" },
  { start: "2027-01-21", end: "2027-02-21", name: "寒假" },
  { start: "2027-07-01", end: "2027-08-30", name: "暑假" },
];
const getVacations = (config) => (Array.isArray(config?.vacations) ? config.vacations : DEFAULT_VACATIONS);
const inVacation = (ds, vacs) => (vacs || []).some(v => v && v.start && v.end && ds >= v.start && ds <= v.end);

function VacationEditor({ vacs, isOwner, setConfig, logAction }) {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState(vacs);
  const [flag, setFlag] = useState(false);
  const sig = JSON.stringify(vacs);
  useEffect(() => { setRows(vacs); }, [sig]);
  const complete = (r) => r.start && r.end && r.start <= r.end;
  const allOk = rows.every(complete);
  const dirty = JSON.stringify(rows) !== sig;
  const upd = (i, patch) => setRows(rows.map((r, k) => (k === i ? { ...r, ...patch } : r)));
  const save = () => {
    if (!isOwner || !allOk || !dirty) return;
    const after = rows.map(r => ({ start: r.start, end: r.end, name: (r.name || "").trim() || "寒暑假" }));
    setConfig(prev => ({ ...prev, vacations: after }));
    logAction("set_vacations", { target: "config/vacations", targetLabel: `寒暑假（不計入出席率）共 ${after.length} 段`, before: vacs, after });
    setFlag(true); setTimeout(() => setFlag(false), 2500);
  };
  return (
    <div className="mb-3 rounded-lg border" style={{ borderColor: "var(--line)" }}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-3 py-2 text-left text-xs"
              style={{ color: "var(--ink-2)" }}>
        <span>🏖 寒暑假（不計入出席率）：{vacs.length === 0 ? "未設定" : vacs.map(v => `${v.name || "寒暑假"} ${v.start.slice(5)}～${v.end.slice(5)}`).join("、")}</span>
        <span style={{ color: "var(--mute)" }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div className="px-3 pb-3 space-y-2">
          {rows.map((r, i) => (
            <div key={i} className="flex items-center gap-1.5 flex-wrap">
              <input type="text" value={r.name || ""} placeholder="名稱" disabled={!isOwner}
                     onChange={e => upd(i, { name: e.target.value })}
                     className="w-16 px-2 py-1 rounded-md border text-xs" style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
              <input type="date" value={r.start || ""} disabled={!isOwner} onChange={e => upd(i, { start: e.target.value })}
                     className="num px-2 py-1 rounded-md border text-xs" style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
              <span style={{ color: "var(--mute)" }}>～</span>
              <input type="date" value={r.end || ""} disabled={!isOwner} onChange={e => upd(i, { end: e.target.value })}
                     className="num px-2 py-1 rounded-md border text-xs" style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
              {isOwner && <button onClick={() => setRows(rows.filter((_, k) => k !== i))} className="font-bold px-1" style={{ color: "var(--red)" }} title="刪除">×</button>}
            </div>
          ))}
          {isOwner ? (
            <div className="flex items-center gap-2">
              <button onClick={() => setRows([...rows, { name: "寒假", start: "", end: "" }])}
                      className="btn-tactile px-2.5 py-1 rounded-md text-xs border" style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>＋ 新增一段</button>
              <button onClick={save} disabled={!allOk || !dirty}
                      className="btn-tactile px-3 py-1 rounded-md text-xs font-medium"
                      style={{ background: allOk && dirty ? "var(--green)" : "var(--line)", color: allOk && dirty ? "#fff" : "var(--mute)" }}>儲存</button>
              {flag && <span className="text-xs" style={{ color: "var(--green)" }}>✓ 已儲存</span>}
            </div>
          ) : (
            <div className="text-[10px]" style={{ color: "var(--mute)" }}>只有主管理員可以修改。</div>
          )}
          <div className="text-[10px]" style={{ color: "var(--mute)" }}>
            這些日期的出席不列入出席率（月統計的出席率與排行、學期出席次數、家長端的出席率）。外練費用與出席紀錄本身不受影響。
          </div>
        </div>
      )}
    </div>
  );
}

// ============ 家長功能：資料處理 ============
const PARENT_AHEAD_DAYS = 7;       // 家長可調整：明天起連續 7 天（含明天）
const PARENT_PAST_DAYS = 35;       // 家長端看得到的歷史天數
const PARENT_FUTURE_DAYS = 14;     // 同步到家長端的未來天數（>= 7，留緩衝）
// 台北時間的日期字串（家長截止時間一律以台北時間 24:00 為準，不受手機時區影響）
const tpeDateStr = (offsetDays = 0) =>
  new Date(Date.now() + 8 * 3600 * 1000 + offsetDays * 86400000).toISOString().slice(0, 10);
const addDaysStr = (ds, n) => { const d = fromDateStr(ds); d.setDate(d.getDate() + n); return toDateStr(d); };
const parentWindow = () => Array.from({ length: PARENT_AHEAD_DAYS }, (_, i) => tpeDateStr(i + 1));
const hashStr = (str) => { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + "_" + str.length; };

// 家長登記 → { 日期: { am: {seq: "leave"|"add"}, pm: {...} } }；只認已綁定該隊員的家長信箱
const buildAdjMap = (reqDocs, bindings) => {
  const out = {};
  (reqDocs || []).forEach(rd => {
    const email = String(rd.id || "").toLowerCase();
    const ch = rd.changes || {};
    Object.keys(ch).forEach(ds => {
      const bySeq = ch[ds] || {};
      Object.keys(bySeq).forEach(sk => {
        const bound = (bindings?.[sk] || []).map(e => String(e).toLowerCase());
        if (!bound.includes(email)) return;
        ["am", "pm"].forEach(per => {
          const v = bySeq[sk]?.[per];
          if (v === "leave" || v === "add") {
            out[ds] = out[ds] || { am: {}, pm: {} };
            out[ds][per][sk] = v;
          }
        });
      });
    });
  });
  return out;
};
// 把臨時異動疊到 attendance 上（只在記憶體中，不會寫回 Firestore 的出席資料）
const mergeParentAdj = (att, adjMap) => {
  const dates = Object.keys(adjMap || {});
  if (dates.length === 0) return att;
  const out = { ...att };
  dates.forEach(ds => { out[ds] = { ...(att[ds] || {}), adj: adjMap[ds] }; });
  return out;
};
// 學期內所有可練習場次（與「學期出席次數」同一套規則）
const semesterSlots = (attendance, startDate, endDate, vacs) => {
  const slots = [];
  const cur = fromDateStr(startDate), e = fromDateStr(endDate);
  while (cur <= e) {
    const ds = toDateStr(cur);
    if (!getDateInfo(ds, attendance).off && !inVacation(ds, vacs)) {
      ["am", "pm"].forEach(per => {
        const slot = attendance[ds]?.[per] || {};
        const anyPresent = Object.values(slot).some(v => v === "present");
        if (getVenue(attendance, ds, per) !== "closed" || anyPresent) slots.push({ ds, per, slot });
      });
    }
    cur.setDate(cur.getDate() + 1);
  }
  return slots;
};
const slotCode = (att, ds, per, seq) => {
  const day = att?.[ds];
  const v = day?.[per]?.[seq];
  if (v === "present") return day?.[`${per}_late`]?.[seq] ? "l" : "p";
  if (v === "absent") return "x";
  return "";
};
const emptyParentView = (email) => ({ email, seqs: [], children: [], sem: {}, today: "", hash: "empty" });
// 為每位已綁定的家長產生「只含自己孩子」的資料（家長端只讀這份，讀不到全隊資料）
const buildParentViews = ({ roster, attendance, bindings, config, today }) => {
  const sem = (config?.semester?.start && config?.semester?.end) ? config.semester : DEFAULT_SEMESTER;
  const spanDays = Math.round((fromDateStr(sem.end) - fromDateStr(sem.start)) / 86400000) + 1;
  const okSem = spanDays >= 1 && spanDays <= 400;
  const slots = okSem ? semesterSlots(attendance, sem.start, sem.end, getVacations(config)) : [];
  const weeks = okSem ? Math.ceil(spanDays / 7) : 0;
  const min = weeks * MIN_PER_WEEK;
  // 「至今可練習總次數」＝學期內、今天以前所有可練習場次（今天已有點名資料的場次也算）
  const doneSlots = slots.filter(x => x.ds < today || (x.ds === today && Object.keys(x.slot).length > 0));
  // 每日紀錄：從學期第一天到今天，再加未來 14 天（供家長調整）
  const histFrom = (okSem && sem.start <= today) ? sem.start : addDaysStr(today, -PARENT_PAST_DAYS);
  const dayList = [];
  for (let ds = histFrom; ds <= addDaysStr(today, PARENT_FUTURE_DAYS); ds = addDaysStr(ds, 1)) dayList.push(ds);
  const bySeq = new Map(roster.map(p => [String(p.seq), p]));
  const byEmail = {};
  Object.keys(bindings || {}).forEach(sk => {
    (bindings[sk] || []).forEach(e => {
      const em = String(e || "").trim().toLowerCase();
      if (!em) return;
      (byEmail[em] = byEmail[em] || []).push(Number(sk));
    });
  });
  const out = {};
  Object.keys(byEmail).sort().forEach(email => {
    const children = [];
    byEmail[email].sort((a, b) => a - b).forEach(seq => {
      const p = bySeq.get(String(seq));
      if (!p) return;
      const att = slots.reduce((n, x) => n + (x.slot[seq] === "present" ? 1 : 0), 0);
      const toAtt = doneSlots.reduce((n, x) => n + (x.slot[seq] === "present" ? 1 : 0), 0);
      const days = {};
      dayList.forEach(ds => {
        const info = getDateInfo(ds, attendance);
        if (info.off) { days[ds] = { o: 1 }; return; }
        const d = {};
        ["am", "pm"].forEach(per => {
          const idx = per === "am" ? info.amIdx : info.pmIdx;
          const venue = getVenue(attendance, ds, per);
          const closed = venue === "closed";
          d[per] = {
            c: closed ? 1 : 0,
            s: getSchBase(attendance, ds, p, idx) ? 1 : 0,
            a: slotCode(attendance, ds, per, seq),
            j: getAdj(attendance, ds, p, idx) || "",
          };
          if (ds > today && !closed) d[per].v = vLabel(venue, ds, per);   // 場地名稱只需要未來的日子
        });
        days[ds] = d;
      });
      children.push({ seq, name: p.name, grade: p.grade, stats: { att, total: slots.length, min, weeks, toAtt, toTotal: doneSlots.length }, days });
    });
    const body = { ver: 2, children, sem: { start: sem.start, end: sem.end }, today };
    out[email] = { email, seqs: children.map(c => c.seq), ...body, hash: hashStr(JSON.stringify(body)) };
  });
  return out;
};

// === 日期區間統計：每天的登記（表定）與實際出席人數 ===
function RangeStatsSection({ currentRoster, deletedPersons, attendance, Y, M }) {
  const [expanded, setExpanded] = useState(false);
  const monthFirst = `${Y}-${pad(M + 1)}-01`;
  const monthLast = `${Y}-${pad(M + 1)}-${pad(new Date(Y, M + 1, 0).getDate())}`;
  const [startDate, setStartDate] = useState(monthFirst);
  const [endDate, setEndDate] = useState(monthLast);

  // 月份切換時,同步預設區間
  useEffect(() => { setStartDate(monthFirst); setEndDate(monthLast); }, [monthFirst, monthLast]);

  const rows = useMemo(() => {
    if (!startDate || !endDate || startDate > endDate) return [];
    // 防呆:最多 185 天
    const s = fromDateStr(startDate), e = fromDateStr(endDate);
    if ((e - s) / 86400000 > 185) return [];
    const rosterCache = {};  // "Y-M" → 有效名單（含當月仍在隊的畢業生）
    const out = [];
    const cur = new Date(s);
    while (cur <= e) {
      const ds = toDateStr(cur);
      const info = getDateInfo(ds, attendance);
      if (!info.off) {
        const { Y: dy, M: dm } = monthFromDate(ds);
        const ck = dy + "-" + dm;
        if (!rosterCache[ck]) rosterCache[ck] = withGraduated(currentRoster, deletedPersons, dy, dm);
        const dayRoster = rosterCache[ck];
        const dayData = attendance[ds] || {};
        const row = { dateStr: ds, dayLabel: info.dayLabel };
        ["am", "pm"].forEach(per => {
          const idx = per === "am" ? info.amIdx : info.pmIdx;
          const slot = dayData[per] || {};
          let sch = 0, present = 0;
          dayRoster.forEach(p => {
            if (getSch(attendance, ds, p, idx)) sch++;
            if (slot[p.seq] === "present") present++;
          });
          row[per + "Sch"] = sch;
          row[per + "Present"] = present;
          row[per + "Venue"] = VENUES[getVenue(attendance, ds, per)]?.label || "";
        });
        out.push(row);
      }
      cur.setDate(cur.getDate() + 1);
    }
    return out;
  }, [startDate, endDate, currentRoster, deletedPersons, attendance]);

  const totals = useMemo(() => rows.reduce((a, r) => ({
    amSch: a.amSch + r.amSch, amPresent: a.amPresent + r.amPresent,
    pmSch: a.pmSch + r.pmSch, pmPresent: a.pmPresent + r.pmPresent,
  }), { amSch: 0, amPresent: 0, pmSch: 0, pmPresent: 0 }), [rows]);

  const exportRange = () => {
    const data = rows.map(r => ({
      "日期": r.dateStr, "星期": r.dayLabel,
      "早訓場地": r.amVenue, "早訓登記": r.amSch, "早訓實到": r.amPresent,
      "午訓場地": r.pmVenue, "午訓登記": r.pmSch, "午訓實到": r.pmPresent,
      "全日登記": r.amSch + r.pmSch, "全日實到": r.amPresent + r.pmPresent,
    }));
    data.push({
      "日期": "合計", "星期": "",
      "早訓場地": "", "早訓登記": totals.amSch, "早訓實到": totals.amPresent,
      "午訓場地": "", "午訓登記": totals.pmSch, "午訓實到": totals.pmPresent,
      "全日登記": totals.amSch + totals.pmSch, "全日實到": totals.amPresent + totals.pmPresent,
    });
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(data);
    ws["!cols"] = [{ wch: 12 }, { wch: 6 }, { wch: 8 }, { wch: 9 }, { wch: 9 }, { wch: 8 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 9 }];
    XLSX.utils.book_append_sheet(wb, ws, "區間出席統計");
    XLSX.writeFile(wb, `出席統計_${startDate}_${endDate}.xlsx`);
  };

  return (
    <section className="rounded-2xl border-2 overflow-hidden"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <button onClick={() => setExpanded(!expanded)}
              className="w-full flex items-center justify-between px-4 py-3 text-left">
        <div className="flex items-center gap-2">
          <CalendarDays size={16} strokeWidth={2.5} style={{ color: "var(--accent-2)" }} />
          <span className="display-cn text-base" style={{ color: "var(--ink)" }}>
            📆 日期區間統計
          </span>
          <span className="text-[10px]" style={{ color: "var(--mute)" }}>
            每天登記 vs 實到人數
          </span>
        </div>
        <span style={{ color: "var(--mute)" }}>{expanded ? "▲" : "▼"}</span>
      </button>

      {expanded && (
        <div className="px-3 pb-3 sm:px-4 sm:pb-4">
          {/* 日期選擇 */}
          <div className="flex items-center gap-2 flex-wrap mb-3">
            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                   className="num px-2 py-1.5 rounded-md border-2 text-sm"
                   style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
            <span style={{ color: "var(--mute)" }}>～</span>
            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)}
                   className="num px-2 py-1.5 rounded-md border-2 text-sm"
                   style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
            <button onClick={exportRange} disabled={rows.length === 0}
                    className="btn-tactile ml-auto px-3 py-1.5 rounded-md text-xs font-medium"
                    style={{
                      background: rows.length > 0 ? "var(--ink)" : "var(--line)",
                      color: rows.length > 0 ? "var(--bg)" : "var(--mute)",
                    }}>
              ⬇ 匯出此區間
            </button>
          </div>

          {startDate > endDate ? (
            <div className="text-center py-4 text-sm" style={{ color: "var(--red)" }}>
              結束日期不能早於開始日期
            </div>
          ) : rows.length === 0 ? (
            <div className="text-center py-4 text-sm" style={{ color: "var(--mute)" }}>
              此區間沒有訓練日（或區間超過 185 天）
            </div>
          ) : (
            <>
              {/* 合計卡 */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                <MiniStat label="早訓登記" v={totals.amSch} sub="人次" />
                <MiniStat label="早訓實到" v={totals.amPresent} sub="人次" color="var(--green)" />
                <MiniStat label="午訓登記" v={totals.pmSch} sub="人次" />
                <MiniStat label="午訓實到" v={totals.pmPresent} sub="人次" color="var(--green)" />
              </div>

              {/* 每日表格 */}
              <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--line)" }}>
                <table className="w-full text-xs" style={{ borderCollapse: "collapse", minWidth: 420 }}>
                  <thead>
                    <tr style={{ background: "var(--ink)", color: "var(--bg)" }}>
                      <th style={{ padding: "6px 8px", textAlign: "left" }}>日期</th>
                      <th style={{ padding: "6px 4px" }}>星期</th>
                      <th style={{ padding: "6px 4px" }}>早訓<br/>登記</th>
                      <th style={{ padding: "6px 4px" }}>早訓<br/>實到</th>
                      <th style={{ padding: "6px 4px" }}>午訓<br/>登記</th>
                      <th style={{ padding: "6px 4px" }}>午訓<br/>實到</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(r => (
                      <tr key={r.dateStr} style={{ borderTop: "1px solid var(--line)" }}>
                        <td className="num" style={{ padding: "5px 8px", color: "var(--ink)" }}>{r.dateStr.slice(5)}</td>
                        <td style={{ padding: "5px 4px", textAlign: "center", color: "var(--ink-2)" }}>{r.dayLabel}</td>
                        <td className="num" style={{ padding: "5px 4px", textAlign: "center" }}>{r.amSch}</td>
                        <td className="num" style={{ padding: "5px 4px", textAlign: "center", color: "var(--green)", fontWeight: 700 }}>{r.amPresent}</td>
                        <td className="num" style={{ padding: "5px 4px", textAlign: "center" }}>{r.pmSch}</td>
                        <td className="num" style={{ padding: "5px 4px", textAlign: "center", color: "var(--green)", fontWeight: 700 }}>{r.pmPresent}</td>
                      </tr>
                    ))}
                    <tr style={{ borderTop: "2px solid var(--ink)", background: "var(--panel-2)", fontWeight: 700 }}>
                      <td style={{ padding: "6px 8px" }} colSpan={2}>合計</td>
                      <td className="num" style={{ padding: "6px 4px", textAlign: "center" }}>{totals.amSch}</td>
                      <td className="num" style={{ padding: "6px 4px", textAlign: "center", color: "var(--green)" }}>{totals.amPresent}</td>
                      <td className="num" style={{ padding: "6px 4px", textAlign: "center" }}>{totals.pmSch}</td>
                      <td className="num" style={{ padding: "6px 4px", textAlign: "center", color: "var(--green)" }}>{totals.pmPresent}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="text-[10px] mt-1.5" style={{ color: "var(--mute)" }}>
                登記＝表定出席（含家長異動調整後的表定）；實到＝實際點名為出席（含臨時出席）。跨月區間會自動計入當時仍在隊的畢業生。
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}

// === 場次統計：星期 × 場次（早/午）彙總、週/月趨勢、未點名提醒（僅管理員） ===
// 規則：
//  - 只算「表定訓練場次」：當天非停練、該時段場地非 closed、且（有人表定 或 已有人點名）
//  - 只計「已點名」場次（該場至少有一人被標出席/未到）；未點名且日期已過 → 列入「未點名提醒」
//  - 跨月區間自動計入當時仍在隊的畢業生（同日期區間統計）
const PERIOD_LABEL = { am: "早訓", pm: "午訓" };
const DOW_ORDER = [1, 2, 3, 4, 5, 6, 0];          // 週一 … 週六、週日
const dowSortKey = (dow) => (dow === 0 ? 7 : dow);
// 該日期所在週的週一（週一 ~ 週日為一週）
const weekMondayOf = (ds) => {
  const d = fromDateStr(ds);
  const dow = d.getDay();
  d.setDate(d.getDate() + (dow === 0 ? -6 : 1 - dow));
  return toDateStr(d);
};
// 平均值一律無條件進位（整數）
const fmt1 = (v) => (Number.isFinite(v) ? String(Math.ceil(v - 1e-9)) : "—");
const fmtPct = (num, den) => (den > 0 ? Math.round((num / den) * 100) + "%" : "—");
// 出席率顏色：≥80% 綠、60~79% 琥珀、<60% 紅
const rateColor = (num, den) => {
  if (!(den > 0)) return "var(--mute)";
  const r = num / den;
  return r >= 0.8 ? "var(--green)" : r >= 0.6 ? "var(--amber)" : "var(--red)";
};
// 星期×場次 表格的單一格：大字＝平均實到，小字＝表定 · 出席率
function AvgCell({ g, bold }) {
  const base = { padding: "6px 6px", textAlign: "center", verticalAlign: "middle" };
  if (!g) return <td style={{ ...base, color: "var(--line-strong)" }}>—</td>;
  if (g.n === 0) {
    return (
      <td style={base}>
        <div className="text-[11px]" style={{ color: g.missing > 0 ? "var(--amber)" : "var(--mute)" }}>
          {g.missing > 0 ? `未點名 ${g.missing} 場` : "尚無場次"}
        </div>
      </td>
    );
  }
  return (
    <td style={base}>
      <div className="num font-bold" style={{ fontSize: bold ? 22 : 20, lineHeight: 1.1, color: "var(--green)" }}>
        {fmt1(g.present / g.n)}
      </div>
      <div className="num text-[10px]" style={{ color: "var(--mute)" }}>
        表定 {fmt1(g.sch / g.n)} · <span style={{ color: rateColor(g.present, g.sch), fontWeight: 600 }}>{fmtPct(g.present, g.sch)}</span>
      </div>
    </td>
  );
}

function SessionStatCard({ label, v, sub, color, alert }) {
  return (
    <div className="rounded-lg border px-2.5 py-2"
         style={{ background: "var(--panel-2)", borderColor: alert ? "var(--amber)" : "var(--line)" }}>
      <div className="text-[10px] tk-l" style={{ color: "var(--mute)" }}>{label}</div>
      <div className="flex items-baseline gap-1">
        <span className="num text-xl sm:text-2xl font-bold" style={{ color: color || "var(--ink)" }}>{v}</span>
        {sub && <span className="num text-[10px]" style={{ color: "var(--mute)" }}>{sub}</span>}
      </div>
    </div>
  );
}

// 趨勢圖（inline SVG，不依賴額外套件）：實線＝每場平均實到、虛線＝每場平均表定
function SessionTrendChart({ data, unitLabel }) {
  if (!data || data.length === 0) return null;
  const W = Math.max(340, data.length * 56 + 70), H = 200;
  const padL = 36, padR = 18, padT = 26, padB = 40;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const maxV = Math.max(1, ...data.map(d => Math.max(d.avgSch, d.avgPresent)));
  const yMax = Math.max(5, Math.ceil(maxV / 5) * 5);
  const xOf = (i) => (data.length === 1 ? padL + innerW / 2 : padL + (innerW * i) / (data.length - 1));
  const yOf = (v) => padT + innerH - (v / yMax) * innerH;
  const pathOf = (key) => data.map((d, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(d[key]).toFixed(1)}`).join(" ");
  const ticks = [0, 0.25, 0.5, 0.75, 1].map(f => Math.round(yMax * f));
  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} style={{ display: "block", width: "100%", minWidth: W, height: "auto" }}>
        {/* 格線 + Y 軸 */}
        {ticks.map(t => (
          <g key={t}>
            <line x1={padL} x2={W - padR} y1={yOf(t)} y2={yOf(t)} stroke="var(--line)" strokeWidth="1" />
            <text x={padL - 6} y={yOf(t) + 3.5} fontSize="10" textAnchor="end" fill="var(--mute)"
                  fontFamily="JetBrains Mono, ui-monospace, monospace">{t}</text>
          </g>
        ))}
        {/* 圖例 */}
        <g fontSize="10" fill="var(--ink-2)">
          <line x1={W - padR - 150} x2={W - padR - 128} y1={12} y2={12} stroke="var(--green-2)" strokeWidth="2.5" />
          <text x={W - padR - 124} y={15.5}>平均實到</text>
          <line x1={W - padR - 70} x2={W - padR - 48} y1={12} y2={12} stroke="var(--mute)" strokeWidth="2" strokeDasharray="5 4" />
          <text x={W - padR - 44} y={15.5}>平均表定</text>
        </g>
        {/* 折線 */}
        <path d={pathOf("avgSch")} fill="none" stroke="var(--mute)" strokeWidth="2" strokeDasharray="5 4" />
        <path d={pathOf("avgPresent")} fill="none" stroke="var(--green-2)" strokeWidth="2.5" strokeLinejoin="round" />
        {/* 點 + 數值 + X 軸標籤 */}
        {data.map((d, i) => (
          <g key={d.key}>
            <circle cx={xOf(i)} cy={yOf(d.avgSch)} r="3" fill="var(--panel)" stroke="var(--mute)" strokeWidth="1.5" />
            <circle cx={xOf(i)} cy={yOf(d.avgPresent)} r="4" fill="var(--green-2)" />
            <text x={xOf(i)} y={yOf(d.avgPresent) - 8} fontSize="10" textAnchor="middle" fontWeight="700"
                  fill="var(--green)" fontFamily="JetBrains Mono, ui-monospace, monospace">{fmt1(d.avgPresent)}</text>
            <text x={xOf(i)} y={H - padB + 14} fontSize="10" textAnchor="middle" fill="var(--ink-2)"
                  fontFamily="JetBrains Mono, ui-monospace, monospace">{d.label}</text>
            <text x={xOf(i)} y={H - padB + 26} fontSize="9" textAnchor="middle" fill="var(--mute)">{d.n} 場</text>
          </g>
        ))}
        <text x={padL} y={H - 4} fontSize="9" fill="var(--mute)">X 軸：{unitLabel}（下方為已點名場次數）；Y 軸：每場平均人數</text>
      </svg>
    </div>
  );
}

function SessionStatsSection({ currentRoster, deletedPersons, attendance, Y, M, setSelectedDate, setTab }) {
  const [expanded, setExpanded] = useState(false);
  const todayStr = toDateStr(new Date());
  const monthFirst = `${Y}-${pad(M + 1)}-01`;
  const monthLast = `${Y}-${pad(M + 1)}-${pad(new Date(Y, M + 1, 0).getDate())}`;
  const [startDate, setStartDate] = useState(monthFirst);
  const [endDate, setEndDate] = useState(monthLast);
  const [quick, setQuick] = useState("month");
  const [perFilter, setPerFilter] = useState("all");   // all | am | pm
  const [dowFilter, setDowFilter] = useState([]);      // [] = 全部；否則為 getDay() 值陣列
  const [trendUnit, setTrendUnit] = useState("week");  // week | month
  const [showDetail, setShowDetail] = useState(false);
  const [showMissing, setShowMissing] = useState(false);

  // 月份切換時,同步預設區間為該月
  useEffect(() => { setStartDate(monthFirst); setEndDate(monthLast); setQuick("month"); }, [monthFirst, monthLast]);

  const prev = shiftMonth(Y, M, -1);
  const quickPicks = [
    { k: "week", l: "本週" },
    { k: "month", l: `${M + 1}月` },
    { k: "lastMonth", l: `${prev.M + 1}月` },
    { k: "3m", l: "近 3 個月" },
    { k: "semester", l: "本學期" },
  ];
  const applyQuick = (k) => {
    const t = new Date();
    let s, e;
    if (k === "week") {
      s = fromDateStr(weekMondayOf(todayStr));
      e = new Date(s); e.setDate(s.getDate() + 6);
    } else if (k === "month") {
      s = new Date(Y, M, 1); e = new Date(Y, M + 1, 0);
    } else if (k === "lastMonth") {
      s = new Date(prev.Y, prev.M, 1); e = new Date(prev.Y, prev.M + 1, 0);
    } else if (k === "3m") {
      s = new Date(t.getFullYear(), t.getMonth() - 2, 1); e = t;
    } else if (k === "semester") {
      const m = t.getMonth();
      if (m >= 7) { s = new Date(t.getFullYear(), 7, 1); e = new Date(t.getFullYear() + 1, 0, 31); }
      else if (m === 0) { s = new Date(t.getFullYear() - 1, 7, 1); e = new Date(t.getFullYear(), 0, 31); }
      else { s = new Date(t.getFullYear(), 1, 1); e = new Date(t.getFullYear(), 6, 31); }
    }
    setStartDate(toDateStr(s)); setEndDate(toDateStr(e)); setQuick(k);
  };
  const setStart = (v) => { setStartDate(v); setQuick(null); };
  const setEnd = (v) => { setEndDate(v); setQuick(null); };

  // 所有表定場次（早/午各一筆）
  const sessions = useMemo(() => {
    if (!startDate || !endDate || startDate > endDate) return [];
    const s = fromDateStr(startDate), e = fromDateStr(endDate);
    if ((e - s) / 86400000 > 400) return [];   // 防呆:最多 400 天（約一學年）
    const rosterCache = {};
    const out = [];
    const cur = new Date(s);
    while (cur <= e) {
      const ds = toDateStr(cur);
      const info = getDateInfo(ds, attendance);
      if (!info.off) {
        const { Y: dy, M: dm } = monthFromDate(ds);
        const ck = dy + "-" + dm;
        if (!rosterCache[ck]) rosterCache[ck] = withGraduated(currentRoster, deletedPersons, dy, dm);
        const dayRoster = rosterCache[ck];
        const dayData = attendance[ds] || {};
        ["am", "pm"].forEach(per => {
          const venueId = getVenue(attendance, ds, per);
          if (venueId === "closed") return;          // 停練不算表定場次
          const idx = per === "am" ? info.amIdx : info.pmIdx;
          const slot = dayData[per] || {};
          let sch = 0, present = 0, absent = 0;
          dayRoster.forEach(p => {
            if (getSch(attendance, ds, p, idx)) sch++;
            const v = slot[p.seq];
            if (v === "present") present++;
            else if (v === "absent") absent++;
          });
          const taken = present + absent > 0;
          if (sch === 0 && !taken) return;           // 沒人表定也沒人點 → 不算場次
          out.push({
            key: ds + "-" + per, dateStr: ds, per, dow: info.dow, dayLabel: info.dayLabel,
            venue: VENUES[venueId]?.label || "", sch, present, absent, taken,
            isPast: ds < todayStr, isToday: ds === todayStr,
          });
        });
      }
      cur.setDate(cur.getDate() + 1);
    }
    return out;
  }, [startDate, endDate, currentRoster, deletedPersons, attendance, todayStr]);

  // 套用篩選（場次 / 星期）
  const filtered = useMemo(() => sessions.filter(x =>
    (perFilter === "all" || x.per === perFilter) &&
    (dowFilter.length === 0 || dowFilter.includes(x.dow))
  ), [sessions, perFilter, dowFilter]);
  const counted = useMemo(() => filtered.filter(x => x.taken), [filtered]);
  const missing = useMemo(() => filtered.filter(x => !x.taken && x.isPast), [filtered]);
  const upcoming = useMemo(() => filtered.filter(x => !x.taken && !x.isPast), [filtered]);

  const totals = useMemo(() => counted.reduce((a, x) => ({
    n: a.n + 1, present: a.present + x.present, sch: a.sch + x.sch,
  }), { n: 0, present: 0, sch: 0 }), [counted]);

  // 星期 × 場次 彙總
  const groups = useMemo(() => {
    const map = {};
    filtered.forEach(x => {
      const k = `${x.dow}-${x.per}`;
      if (!map[k]) map[k] = { key: k, dow: x.dow, dayLabel: x.dayLabel, per: x.per, n: 0, present: 0, sch: 0, missing: 0, upcoming: 0 };
      const g = map[k];
      if (x.taken) { g.n++; g.present += x.present; g.sch += x.sch; }
      else if (x.isPast) g.missing++;
      else g.upcoming++;
    });
    return Object.values(map).sort((a, b) =>
      (dowSortKey(a.dow) - dowSortKey(b.dow)) || (a.per === b.per ? 0 : a.per === "am" ? -1 : 1));
  }, [filtered]);

  // 樞紐：一列一個星期，欄為早訓/午訓
  const pivot = useMemo(() => {
    const map = {};
    groups.forEach(g => {
      if (!map[g.dow]) map[g.dow] = { dow: g.dow, dayLabel: g.dayLabel };
      map[g.dow][g.per] = g;
    });
    return Object.values(map).sort((a, b) => dowSortKey(a.dow) - dowSortKey(b.dow));
  }, [groups]);
  const perCols = perFilter === "all" ? ["am", "pm"] : [perFilter];
  const perTotals = useMemo(() => {
    const t = { am: { n: 0, present: 0, sch: 0, missing: 0 }, pm: { n: 0, present: 0, sch: 0, missing: 0 } };
    groups.forEach(g => { t[g.per].n += g.n; t[g.per].present += g.present; t[g.per].sch += g.sch; t[g.per].missing += g.missing; });
    return t;
  }, [groups]);

  // 趨勢（週 / 月）
  const trend = useMemo(() => {
    const map = {};
    counted.forEach(x => {
      const k = trendUnit === "week" ? weekMondayOf(x.dateStr) : x.dateStr.slice(0, 7);
      if (!map[k]) map[k] = { key: k, n: 0, present: 0, sch: 0 };
      map[k].n++; map[k].present += x.present; map[k].sch += x.sch;
    });
    return Object.values(map).sort((a, b) => a.key.localeCompare(b.key)).map(b => ({
      ...b,
      avgPresent: b.present / b.n,
      avgSch: b.sch / b.n,
      label: trendUnit === "week" ? `${+b.key.slice(5, 7)}/${+b.key.slice(8, 10)}` : `${+b.key.slice(0, 4)}/${+b.key.slice(5, 7)}`,
    }));
  }, [counted, trendUnit]);

  // 區間內出現過的星期（給篩選 chip 用）
  const dowsInRange = useMemo(() => {
    const set = new Set(sessions.map(x => x.dow));
    return DOW_ORDER.filter(d => set.has(d));
  }, [sessions]);
  const toggleDow = (d) => setDowFilter(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]);

  const goToDay = (ds) => { setSelectedDate(ds); setTab("daily"); };

  const exportSessions = () => {
    const wb = XLSX.utils.book_new();
    // Sheet 1: 星期×場次彙總
    const sum = groups.map(g => ({
      "星期": g.dayLabel, "場次": PERIOD_LABEL[g.per],
      "已點名場次": g.n, "實到總數": g.present, "表定總數": g.sch,
      "每場平均實到": g.n > 0 ? Math.ceil(g.present / g.n - 1e-9) : "",
      "每場平均表定": g.n > 0 ? Math.ceil(g.sch / g.n - 1e-9) : "",
      "出席率": fmtPct(g.present, g.sch),
      "未點名場次": g.missing, "未來場次": g.upcoming,
    }));
    sum.push({
      "星期": "合計", "場次": perFilter === "all" ? "全部" : PERIOD_LABEL[perFilter],
      "已點名場次": totals.n, "實到總數": totals.present, "表定總數": totals.sch,
      "每場平均實到": totals.n > 0 ? Math.ceil(totals.present / totals.n - 1e-9) : "",
      "每場平均表定": totals.n > 0 ? Math.ceil(totals.sch / totals.n - 1e-9) : "",
      "出席率": fmtPct(totals.present, totals.sch),
      "未點名場次": missing.length, "未來場次": upcoming.length,
    });
    const ws1 = XLSX.utils.json_to_sheet(sum);
    ws1["!cols"] = [{ wch: 6 }, { wch: 6 }, { wch: 11 }, { wch: 9 }, { wch: 9 }, { wch: 12 }, { wch: 12 }, { wch: 8 }, { wch: 11 }, { wch: 9 }];
    XLSX.utils.book_append_sheet(wb, ws1, "星期×場次彙總");
    // Sheet 2: 趨勢
    const tr = trend.map(b => ({
      [trendUnit === "week" ? "週（週一起）" : "月份"]: trendUnit === "week" ? b.key : b.key,
      "已點名場次": b.n, "實到總數": b.present, "表定總數": b.sch,
      "每場平均實到": Math.ceil(b.avgPresent - 1e-9),
      "每場平均表定": Math.ceil(b.avgSch - 1e-9),
      "出席率": fmtPct(b.present, b.sch),
    }));
    const ws2 = XLSX.utils.json_to_sheet(tr);
    ws2["!cols"] = [{ wch: 12 }, { wch: 11 }, { wch: 9 }, { wch: 9 }, { wch: 12 }, { wch: 12 }, { wch: 8 }];
    XLSX.utils.book_append_sheet(wb, ws2, trendUnit === "week" ? "週趨勢" : "月趨勢");
    // Sheet 3: 場次明細
    const det = filtered.map(x => ({
      "日期": x.dateStr, "星期": x.dayLabel, "場次": PERIOD_LABEL[x.per], "場地": x.venue,
      "表定": x.sch, "實到": x.present, "未到": x.absent,
      "出席率": x.taken ? fmtPct(x.present, x.sch) : "",
      "狀態": x.taken ? "已點名" : x.isPast ? "未點名" : x.isToday ? "今天" : "未來",
    }));
    const ws3 = XLSX.utils.json_to_sheet(det);
    ws3["!cols"] = [{ wch: 12 }, { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 8 }, { wch: 8 }];
    XLSX.utils.book_append_sheet(wb, ws3, "場次明細");
    // Sheet 4: 未點名場次
    if (missing.length > 0) {
      const ws4 = XLSX.utils.json_to_sheet(missing.map(x => ({
        "日期": x.dateStr, "星期": x.dayLabel, "場次": PERIOD_LABEL[x.per], "場地": x.venue, "表定人數": x.sch,
      })));
      ws4["!cols"] = [{ wch: 12 }, { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 9 }];
      XLSX.utils.book_append_sheet(wb, ws4, "未點名場次");
    }
    XLSX.writeFile(wb, `場次統計_${startDate}_${endDate}.xlsx`);
  };

  const chip = (active, onClick, label, key) => (
    <button key={key} onClick={onClick}
            className="btn-tactile text-xs px-2.5 py-1 rounded-full border"
            style={{
              borderColor: active ? "var(--ink)" : "var(--line)",
              background: active ? "var(--ink)" : "transparent",
              color: active ? "var(--bg)" : "var(--ink-2)",
            }}>
      {label}
    </button>
  );

  const th = { padding: "6px 6px", whiteSpace: "nowrap" };
  const td = { padding: "5px 6px", textAlign: "center" };

  return (
    <section className="rounded-2xl border-2 overflow-hidden"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <button onClick={() => setExpanded(!expanded)}
              className="w-full flex items-center justify-between px-4 py-3 text-left">
        <div className="flex items-center gap-2">
          <BarChart3 size={16} strokeWidth={2.5} style={{ color: "var(--accent-2)" }} />
          <span className="display-cn text-base" style={{ color: "var(--ink)" }}>
            📊 場次統計
          </span>
          <span className="text-[10px]" style={{ color: "var(--mute)" }}>
            星期×早午訓 平均與趨勢（管理員）
          </span>
        </div>
        <span style={{ color: "var(--mute)" }}>{expanded ? "▲" : "▼"}</span>
      </button>

      {expanded && (
        <div className="px-3 pb-3 sm:px-4 sm:pb-4 space-y-3">
          {/* 區間：快選 + 自訂 */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs tk-l mr-1" style={{ color: "var(--mute)" }}>區間</span>
            {quickPicks.map(q => chip(quick === q.k, () => applyQuick(q.k), q.l, q.k))}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <input type="date" value={startDate} onChange={e => setStart(e.target.value)}
                   className="num px-2 py-1.5 rounded-md border-2 text-sm"
                   style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
            <span style={{ color: "var(--mute)" }}>～</span>
            <input type="date" value={endDate} onChange={e => setEnd(e.target.value)}
                   className="num px-2 py-1.5 rounded-md border-2 text-sm"
                   style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
            <button onClick={exportSessions} disabled={filtered.length === 0}
                    className="btn-tactile ml-auto px-3 py-1.5 rounded-md text-xs font-medium"
                    style={{
                      background: filtered.length > 0 ? "var(--ink)" : "var(--line)",
                      color: filtered.length > 0 ? "var(--bg)" : "var(--mute)",
                    }}>
              ⬇ 匯出場次統計
            </button>
          </div>

          {/* 篩選：場次 / 星期 */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs tk-l mr-1" style={{ color: "var(--mute)" }}>場次</span>
            {chip(perFilter === "all", () => setPerFilter("all"), "全部", "all")}
            {chip(perFilter === "am", () => setPerFilter("am"), "早訓", "am")}
            {chip(perFilter === "pm", () => setPerFilter("pm"), "午訓", "pm")}
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs tk-l mr-1" style={{ color: "var(--mute)" }}>星期</span>
            {chip(dowFilter.length === 0, () => setDowFilter([]), "全部", "dow-all")}
            {dowsInRange.map(d => chip(dowFilter.includes(d), () => toggleDow(d),
              d === 0 ? "週日" : DAYS[d - 1], "dow-" + d))}
          </div>

          {startDate > endDate ? (
            <div className="text-center py-4 text-sm" style={{ color: "var(--red)" }}>
              結束日期不能早於開始日期
            </div>
          ) : sessions.length === 0 ? (
            <div className="text-center py-4 text-sm" style={{ color: "var(--mute)" }}>
              此區間沒有表定場次（或區間超過 400 天）
            </div>
          ) : (
            <>
              {/* 合計卡 */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <SessionStatCard label="每場平均實到" v={totals.n > 0 ? fmt1(totals.present / totals.n) : "—"}
                                 sub={totals.n > 0 ? `人 · 共 ${totals.n} 場` : ""} color="var(--green)" />
                <SessionStatCard label="每場平均表定" v={totals.n > 0 ? fmt1(totals.sch / totals.n) : "—"} sub="人" />
                <SessionStatCard label="出席率" v={fmtPct(totals.present, totals.sch)} sub="實到÷表定" color={rateColor(totals.present, totals.sch)} />
                <SessionStatCard label="未點名場次" v={missing.length} sub="場（未計入）"
                                 color={missing.length > 0 ? "var(--amber)" : "var(--mute)"} alert={missing.length > 0} />
              </div>

              {/* 未點名提醒（可收合） */}
              {missing.length > 0 && (
                <div className="rounded-lg overflow-hidden"
                     style={{ background: "var(--amber-bg)", border: "1px solid var(--amber)", color: "#5C4810" }}>
                  <button onClick={() => setShowMissing(!showMissing)}
                          className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-left">
                    <span>⚠ {missing.length} 場已過期但尚未點名</span>
                    <span style={{ fontWeight: 400 }}>{showMissing ? "收合 ▲" : "展開補點 ▼"}</span>
                  </button>
                  {showMissing && (
                    <div className="flex flex-wrap gap-1.5 px-3 pb-2.5">
                      {missing.map(x => (
                        <button key={x.key} onClick={() => goToDay(x.dateStr)}
                                className="btn-tactile num px-2 py-0.5 rounded border text-[11px]"
                                style={{ background: "var(--panel)", borderColor: "var(--amber)", color: "#5C4810" }}>
                          {+x.dateStr.slice(5, 7)}/{+x.dateStr.slice(8, 10)} {x.dayLabel} {PERIOD_LABEL[x.per]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 星期 × 場次 平均實到 */}
              <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--line)" }}>
                <table className="w-full" style={{ borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "var(--panel-2)", borderBottom: "2px solid var(--line-strong)" }}>
                      <th className="text-xs tk-l" style={{ padding: "8px 10px", textAlign: "left", color: "var(--mute)", fontWeight: 600 }}>星期</th>
                      {perCols.map(per => (
                        <th key={per} className="text-xs" style={{ padding: "8px 6px", color: "var(--ink)", fontWeight: 700 }}>
                          {per === "am" ? "☀ 早訓" : "☾ 午訓"}
                          <div className="text-[9px] font-normal" style={{ color: "var(--mute)" }}>平均實到 · 表定 · 出席率</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pivot.map((row, i) => (
                      <tr key={row.dow} style={{ borderTop: "1px solid var(--line)", background: i % 2 ? "var(--panel-2)" : "transparent" }}>
                        <td className="display-cn text-sm" style={{ padding: "8px 10px", color: "var(--ink)" }}>{row.dayLabel}</td>
                        {perCols.map(per => <AvgCell key={per} g={row[per]} />)}
                      </tr>
                    ))}
                    <tr style={{ borderTop: "2px solid var(--ink)", background: "var(--panel-2)" }}>
                      <td className="display-cn text-sm" style={{ padding: "8px 10px", color: "var(--ink)" }}>合計</td>
                      {perCols.map(per => <AvgCell key={per} g={perTotals[per]} bold />)}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 趨勢圖 */}
              <div className="rounded-lg border p-2 sm:p-3" style={{ borderColor: "var(--line)", background: "var(--panel-2)" }}>
                <div className="flex items-center gap-1.5 flex-wrap mb-1">
                  <span className="text-xs tk-l mr-1" style={{ color: "var(--mute)" }}>趨勢</span>
                  {chip(trendUnit === "week", () => setTrendUnit("week"), "每週", "tw")}
                  {chip(trendUnit === "month", () => setTrendUnit("month"), "每月", "tm")}
                  <span className="text-[10px] ml-auto" style={{ color: "var(--mute)" }}>
                    依上方場次／星期篩選，只含已點名場次
                  </span>
                </div>
                {trend.length === 0 ? (
                  <div className="text-center py-3 text-xs" style={{ color: "var(--mute)" }}>此篩選下尚無已點名場次</div>
                ) : (
                  <SessionTrendChart data={trend} unitLabel={trendUnit === "week" ? "週（標示該週週一）" : "月"} />
                )}
              </div>

              {/* 場次明細 */}
              <button onClick={() => setShowDetail(!showDetail)}
                      className="btn-tactile text-xs px-3 py-1.5 rounded-md border"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)", background: "var(--bg)" }}>
                {showDetail ? "▲ 收合場次明細" : `▼ 展開場次明細（${filtered.length} 場）`}
              </button>
              {showDetail && (
                <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--line)" }}>
                  <table className="w-full text-xs" style={{ borderCollapse: "collapse", minWidth: 440 }}>
                    <thead>
                      <tr style={{ background: "var(--ink)", color: "var(--bg)" }}>
                        <th style={{ ...th, textAlign: "left" }}>日期</th>
                        <th style={th}>星期</th>
                        <th style={th}>場次</th>
                        <th style={th}>場地</th>
                        <th style={th}>表定</th>
                        <th style={th}>實到</th>
                        <th style={th}>出席率</th>
                        <th style={th}>狀態</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map(x => (
                        <tr key={x.key} onClick={() => goToDay(x.dateStr)} style={{ borderTop: "1px solid var(--line)", cursor: "pointer" }}
                            title="點擊前往該日點名">
                          <td className="num" style={{ ...td, textAlign: "left", color: "var(--ink)" }}>{x.dateStr.slice(5)}</td>
                          <td style={{ ...td, color: "var(--ink-2)" }}>{x.dayLabel}</td>
                          <td style={{ ...td, color: "var(--ink-2)" }}>{PERIOD_LABEL[x.per]}</td>
                          <td style={{ ...td, color: "var(--ink-2)" }}>{x.venue}</td>
                          <td className="num" style={td}>{x.sch}</td>
                          <td className="num" style={{ ...td, color: x.taken ? "var(--green)" : "var(--mute)", fontWeight: x.taken ? 700 : 400 }}>{x.taken ? x.present : "—"}</td>
                          <td className="num" style={td}>{x.taken ? fmtPct(x.present, x.sch) : "—"}</td>
                          <td style={{ ...td, fontWeight: 600,
                                       color: x.taken ? "var(--green)" : x.isPast ? "var(--amber)" : "var(--mute)" }}>
                            {x.taken ? "已點名" : x.isPast ? "未點名" : x.isToday ? "今天" : "未來"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="text-[10px]" style={{ color: "var(--mute)" }}>
                表定場次＝當天非停練且該時段場地非「停練」；只計已點名的場次（至少一人被標出席/未到），未點名且已過期的場次另列提醒、不計入平均。
                出席率＝實到 ÷ 表定。跨月區間會自動計入當時仍在隊的畢業生。
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}

function YongyunFeeSection({ Y, M, yyStats, personStats, TRAINING_DAYS, attendance, isAdmin }) {
  const [expanded, setExpanded] = useState(false);
  const [expandedPerson, setExpandedPerson] = useState(null);  // 點人名展開該人的場次明細
  // 應收名單：有應收費用的人（排除整月都個練的人）
  // 應收清單：所有隊員都列出（依名冊順序），沒永運費的顯示 0
  const paidList = useMemo(() =>
    [...personStats].sort((a, b) => a.seq - b.seq),
    [personStats]);
  // 個練名單：有個練場次的人（這個保持只列有的）
  const soloList = useMemo(() =>
    [...personStats].filter(s => s.soloTotal > 0).sort((a, b) => a.seq - b.seq),
    [personStats]);

  const exportFee = () => {
    const wb = XLSX.utils.book_new();

    // ========== Sheet 1: 應收費用清單（每場次明細） ==========
    // 收集本月所有永運場次的日期 + 早午（依時間順序）
    const yySessions = [];
    TRAINING_DAYS.forEach(day => {
      ["am", "pm"].forEach(per => {
        const venue = getVenue(attendance, day.dateStr, per);
        if (venue === "yongyun") {
          // 解析 dateStr 為 4/3 格式
          const [yyyy, mm, dd] = day.dateStr.split("-");
          const label = `${parseInt(mm)}/${parseInt(dd)}${per === "am" ? "早" : "午"}`;
          yySessions.push({
            dateStr: day.dateStr,
            per,
            label,
            idx: per === "am" ? day.info.amIdx : day.info.pmIdx,
          });
        }
      });
    });

    // 為每個人 × 每個場次計算狀態
    const list = paidList.map(s => {
      const row = {
        "序號": s.seq,
        "班級": s.cls,
        "座號": s.num,
        "姓名": s.name,
        "年級": GRADE_NAMES[s.grade],
      };
      yySessions.forEach(sess => {
        const dayData = attendance[sess.dateStr] || {};
        const slot = dayData[sess.per] || {};
        const ac = slot[s.seq];
        const dayHasSolo = !!(dayData.am_solo?.[s.seq] || dayData.pm_solo?.[s.seq]);
        // 計算費用顯示
        if (ac === "present") {
          row[sess.label] = dayHasSolo ? "個練" : `$${VENUE_FEE}`;
        } else {
          row[sess.label] = "─";
        }
      });
      row["應收場次"] = s.yyPaid;
      row["應收費用"] = `$${s.yyFee}`;
      return row;
    });

    // 加合計行
    const totalRow = {
      "序號": "",
      "班級": "",
      "座號": "",
      "姓名": "─ 合計 ─",
      "年級": "",
    };
    yySessions.forEach(sess => {
      // 計算這場次有多少人應收
      let cnt = 0;
      paidList.forEach(s => {
        const dayData = attendance[sess.dateStr] || {};
        const slot = dayData[sess.per] || {};
        const ac = slot[s.seq];
        const dayHasSolo = !!(dayData.am_solo?.[s.seq] || dayData.pm_solo?.[s.seq]);
        if (ac === "present" && !dayHasSolo) cnt++;
      });
      totalRow[sess.label] = `${cnt}人 $${cnt * VENUE_FEE}`;
    });
    totalRow["應收場次"] = paidList.reduce((a, s) => a + s.yyPaid, 0);
    totalRow["應收費用"] = `$${paidList.reduce((a, s) => a + s.yyFee, 0)}`;
    list.push(totalRow);

    const ws = XLSX.utils.json_to_sheet(list, { origin: "A6" });
    const headerColCount = 5 + yySessions.length + 2; // 5 基本 + N 場次 + 2 合計
    XLSX.utils.sheet_add_aoa(ws, [
      [`${Y} 年 ${M + 1} 月 ${EXT_LABEL}費用統計（應收）`],
      [`場地：${(yyNamesInMonth(attendance, Y, M).join("、")) || "（本月無外練場次）"}`],
      [`本月${EXT_LABEL}場次：早訓 ${yyStats.yyAmSessions} 場 + 午訓 ${yyStats.yyPmSessions} 場 = 共 ${yyStats.yyAmSessions + yyStats.yyPmSessions} 場`],
      [`每場次費用：$${VENUE_FEE} / 人 / 次　·　個練免費（當日任一場勾個練 → 整天免費）`],
      [`應收人數：${yyStats.paidPeople} 人 · 應收人次：${yyStats.totalAttendees} · 應收費用：$${yyStats.totalFee}`],
      [],
    ], { origin: "A1" });
    ws["!cols"] = [
      { wch: 6 }, { wch: 8 }, { wch: 6 }, { wch: 12 }, { wch: 8 },
      ...yySessions.map(() => ({ wch: 8 })), // 每場次欄位寬度
      { wch: 10 }, { wch: 12 },
    ];
    ws["!merges"] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: headerColCount - 1 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: headerColCount - 1 } },
      { s: { r: 2, c: 0 }, e: { r: 2, c: headerColCount - 1 } },
      { s: { r: 3, c: 0 }, e: { r: 3, c: headerColCount - 1 } },
    ];
    XLSX.utils.book_append_sheet(wb, ws, "應收費用");

    // ========== Sheet 2: 個練名單（不計費） ==========
    if (soloList.length > 0) {
      const list2 = soloList.map(s => ({
        "序號": s.seq,
        "班級": s.cls,
        "座號": s.num,
        "姓名": s.name,
        "年級": GRADE_NAMES[s.grade],
        [`${EXT_LABEL}早訓`]: s.yyAm,
        [`${EXT_LABEL}午訓`]: s.yyPm,
        [`${EXT_LABEL}總場`]: s.yyTotal,
        "個練早訓": s.soloAm,
        "個練午訓": s.soloPm,
        "個練總場": s.soloTotal,
        "應收費用": "$0（個練自費）",
      }));
      list2.push({
        "序號": "",
        "班級": "",
        "座號": "",
        "姓名": "─ 合計 ─",
        "年級": "",
        [`${EXT_LABEL}早訓`]: list2.reduce((a, r) => a + r[`${EXT_LABEL}早訓`], 0),
        [`${EXT_LABEL}午訓`]: list2.reduce((a, r) => a + r[`${EXT_LABEL}午訓`], 0),
        [`${EXT_LABEL}總場`]: list2.reduce((a, r) => a + r[`${EXT_LABEL}總場`], 0),
        "個練早訓": list2.reduce((a, r) => a + r["個練早訓"], 0),
        "個練午訓": list2.reduce((a, r) => a + r["個練午訓"], 0),
        "個練總場": list2.reduce((a, r) => a + r["個練總場"], 0),
        "應收費用": "",
      });
      const ws2 = XLSX.utils.json_to_sheet(list2, { origin: "A5" });
      XLSX.utils.sheet_add_aoa(ws2, [
        [`${Y} 年 ${M + 1} 月 個練名單（自費，不計入${EXT_LABEL}費）`],
        [`個練人數：${yyStats.soloPeople} 人 · 個練人次：${yyStats.soloAttendees}`],
        [`規則：當日任一場勾「個練」→ 整天${EXT_LABEL}免費`],
        [],
      ], { origin: "A1" });
      ws2["!cols"] = [
        { wch: 6 }, { wch: 8 }, { wch: 6 }, { wch: 12 }, { wch: 8 },
        { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 16 },
      ];
      ws2["!merges"] = [
        { s: { r: 0, c: 0 }, e: { r: 0, c: 11 } },
        { s: { r: 1, c: 0 }, e: { r: 1, c: 11 } },
        { s: { r: 2, c: 0 }, e: { r: 2, c: 11 } },
      ];
      XLSX.utils.book_append_sheet(wb, ws2, "個練名單");
    }

    XLSX.writeFile(wb, `${EXT_LABEL}費用_${Y}年${M + 1}月.xlsx`);
  };

  if (yyStats.yyAmSessions === 0 && yyStats.yyPmSessions === 0) {
    return (
      <section className="rounded-xl p-3 sm:p-4 border"
               style={{ background: VENUES.yongyun.bg, borderColor: VENUES.yongyun.color, opacity: 0.85 }}>
        <div className="flex items-center gap-2 text-sm" style={{ color: VENUES.yongyun.color }}>
          <span>📍</span>
          <span className="font-medium">{Y} 年 {M + 1} 月本月尚無{EXT_LABEL}場次</span>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border-2 overflow-hidden"
             style={{ background: VENUES.yongyun.bg, borderColor: VENUES.yongyun.color }}>
      <div className="p-3 sm:p-4 flex items-center justify-between flex-wrap gap-2">
        <div>
          <div className="text-[10px] tk-l mb-1" style={{ color: VENUES.yongyun.color, opacity: 0.7 }}>
            YONGYUN FEE · {EXT_LABEL}費用統計{yyNamesInMonth(attendance, Y, M).length > 0 ? `（${yyNamesInMonth(attendance, Y, M).join("、")}）` : ""}
          </div>
          <div className="display-cn text-lg sm:text-xl font-bold flex items-center gap-2"
               style={{ color: VENUES.yongyun.color }}>
            <span>💰</span>
            <span>{Y} 年 {M + 1} 月</span>
            <span className="num text-2xl sm:text-3xl">${yyStats.totalFee}</span>
          </div>
          <div className="text-[11px] sm:text-xs mt-0.5" style={{ color: VENUES.yongyun.color, opacity: 0.8 }}>
            應收 {yyStats.paidPeople} 人 · {yyStats.totalAttendees} 人次 ·
            早訓 {yyStats.yyAmSessions} 場 + 午訓 {yyStats.yyPmSessions} 場
            {yyStats.soloPeople > 0 && (
              <span style={{ marginLeft: 6, color: "#7C4DBC", fontWeight: 700 }}>
                · ⭐ 另 {yyStats.soloPeople} 人個練（自費）
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setExpanded(e => !e)}
                  className="btn-tactile flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium border-2"
                  style={{ borderColor: VENUES.yongyun.color, color: VENUES.yongyun.color, background: "rgba(255,255,255,0.5)" }}>
            <span>{expanded ? "▾" : "▸"}</span>
            {expanded ? "收起明細" : "展開明細"}
          </button>
          {isAdmin && (
            <button onClick={exportFee}
                    className="btn-tactile flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium"
                    style={{ background: VENUES.yongyun.color, color: "#fff" }}>
              <Download size={12} strokeWidth={2.5} />
              匯出 Excel
            </button>
          )}
        </div>
      </div>

      {expanded && (
        <div style={{ background: "rgba(255,255,255,0.6)", borderTop: `1px solid ${VENUES.yongyun.color}` }}>
          {/* 應收費用清單 */}
          {paidList.length === 0 ? (
            <div className="p-4 text-center text-sm" style={{ color: VENUES.yongyun.color }}>
              尚無應收費用紀錄
            </div>
          ) : (
            <>
              <div className="px-3 sm:px-4 py-2 text-[10px] tk-l flex items-center gap-2 flex-wrap"
                   style={{ background: "rgba(168, 85, 24, 0.1)", color: VENUES.yongyun.color, fontWeight: 700 }}>
                <span>■ 應收費用清單</span>
                <span style={{ fontWeight: 500, fontSize: "10px", letterSpacing: "0.02em", opacity: 0.85 }}>
                  （詳細場次請下載 Excel）
                </span>
              </div>
              <div className="grid items-center gap-2 px-3 sm:px-4 py-2 text-[10px] tk-l"
                   style={{ background: VENUES.yongyun.color, color: "#fff",
                            gridTemplateColumns: "32px 1fr 50px 50px 60px 70px" }}>
                <span>序號</span>
                <span>姓名</span>
                <span className="text-center">早</span>
                <span className="text-center">午</span>
                <span className="text-center">應收場</span>
                <span className="text-right">費用</span>
              </div>
              {paidList.map(s => {
                const noFee = s.yyPaid === 0;
                const isExpanded = expandedPerson === s.seq;
                return (
                  <div key={s.seq}>
                    <div onClick={() => !noFee && setExpandedPerson(isExpanded ? null : s.seq)}
                         className="grid items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm"
                         style={{
                           gridTemplateColumns: "32px 1fr 50px 50px 60px 70px",
                           borderBottom: "1px solid rgba(168, 85, 24, 0.15)",
                           opacity: noFee ? 0.45 : 1,
                           cursor: noFee ? "default" : "pointer",
                           background: isExpanded ? "rgba(168, 85, 24, 0.08)" : "transparent",
                           transition: "background 0.15s",
                         }}>
                      <span className="num text-[11px]" style={{ color: VENUES.yongyun.color, opacity: 0.7 }}>
                        {pad(s.seq)}
                      </span>
                      <div className="min-w-0 flex items-center gap-1">
                        {!noFee && (
                          <span style={{ color: VENUES.yongyun.color, fontSize: 10, opacity: 0.7 }}>
                            {isExpanded ? "▾" : "▸"}
                          </span>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="font-medium truncate" style={{ color: "var(--ink)" }}>{s.name}</div>
                          <div className="num text-[10px]" style={{ color: VENUES.yongyun.color, opacity: 0.7 }}>
                            {s.cls}-{pad(s.num)}
                          </div>
                        </div>
                      </div>
                      <span className="num text-center" style={{ color: "var(--ink-2)" }}>{s.yyAmPaid}</span>
                      <span className="num text-center" style={{ color: "var(--ink-2)" }}>{s.yyPmPaid}</span>
                      <span className="num text-center font-bold" style={{ color: VENUES.yongyun.color }}>
                        {s.yyPaid}
                      </span>
                      <span className="num text-right font-bold" style={{ color: VENUES.yongyun.color }}>
                        ${s.yyFee}
                      </span>
                    </div>
                    {/* 展開的場次明細 */}
                    {isExpanded && !noFee && (
                      <div className="px-3 sm:px-4 py-3"
                           style={{
                             background: "rgba(168, 85, 24, 0.05)",
                             borderBottom: `1px solid ${VENUES.yongyun.color}`,
                           }}>
                        <div className="text-[10px] tk-l mb-2" style={{ color: VENUES.yongyun.color, fontWeight: 700 }}>
                          {s.name} · {s.yyPaid} 場應收 · ${s.yyFee}
                        </div>
                        <div className="space-y-1">
                          {(() => {
                            // 收集這個人所有的永運出席場次
                            const sessions = [];
                            TRAINING_DAYS.forEach(day => {
                              const dayData = attendance[day.dateStr] || {};
                              const dayHasSolo = !!(dayData.am_solo?.[s.seq] || dayData.pm_solo?.[s.seq]);
                              ["am", "pm"].forEach(per => {
                                const venue = getVenue(attendance, day.dateStr, per);
                                if (venue !== "yongyun") return;
                                const ac = dayData[per]?.[s.seq];
                                if (ac !== "present") return;
                                const isSolo = !!(per === "am" ? dayData.am_solo?.[s.seq] : dayData.pm_solo?.[s.seq]);
                                const [yyyy, mm, dd] = day.dateStr.split("-");
                                const dt = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd));
                                const dowName = ["日", "一", "二", "三", "四", "五", "六"][dt.getDay()];
                                sessions.push({
                                  dateStr: day.dateStr,
                                  label: `${parseInt(mm)}/${parseInt(dd)}（${dowName}）`,
                                  per,
                                  perLabel: per === "am" ? "早" : "午",
                                  fee: dayHasSolo ? 0 : VENUE_FEE,
                                  isSolo: dayHasSolo,
                                });
                              });
                            });
                            if (sessions.length === 0) {
                              return (
                                <div className="text-[11px] italic" style={{ color: VENUES.yongyun.color, opacity: 0.6 }}>
                                  無應收場次
                                </div>
                              );
                            }
                            return sessions.map((sess, i) => (
                              <div key={i} className="flex items-center gap-2 text-[11px] sm:text-xs px-2 py-1 rounded"
                                   style={{ background: "rgba(255,255,255,0.6)" }}>
                                <span className="num" style={{ color: "var(--ink-2)", minWidth: 70 }}>
                                  {sess.label}
                                </span>
                                <span className="font-medium" style={{
                                  color: sess.per === "am" ? "#E07B30" : "#7C4DBC",
                                  minWidth: 24,
                                }}>
                                  {sess.perLabel}
                                </span>
                                <span className="flex-1" />
                                {sess.isSolo ? (
                                  <span className="num text-[10px] px-1.5 py-0.5 rounded font-medium"
                                        style={{ background: "var(--purple-bg, #EFE4F8)", color: "#7C4DBC" }}>
                                    個練免費
                                  </span>
                                ) : (
                                  <span className="num font-bold" style={{ color: VENUES.yongyun.color }}>
                                    ${sess.fee}
                                  </span>
                                )}
                              </div>
                            ));
                          })()}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold flex justify-between"
                   style={{ background: VENUES.yongyun.color, color: "#fff" }}>
                <span>應收合計</span>
                <span>{yyStats.paidPeople} 人 · {yyStats.totalAttendees} 人次 · ${yyStats.totalFee}</span>
              </div>
            </>
          )}

          {/* 個練名單區塊（紫色，獨立） */}
          {soloList.length > 0 && (
            <>
              <div className="px-3 sm:px-4 py-2 mt-2 text-[10px] tk-l flex items-center gap-2"
                   style={{ background: "rgba(124, 77, 188, 0.12)", color: "#7C4DBC", fontWeight: 700 }}>
                <span>⭐</span>
                <span>個練名單（自費，不計入{EXT_LABEL}費）</span>
              </div>
              <div className="grid items-center gap-2 px-3 sm:px-4 py-2 text-[10px] tk-l"
                   style={{ background: "#7C4DBC", color: "#fff",
                            gridTemplateColumns: "32px 1fr 50px 50px 60px 70px" }}>
                <span>序號</span>
                <span>姓名</span>
                <span className="text-center">{EXT_SHORT}早</span>
                <span className="text-center">{EXT_SHORT}午</span>
                <span className="text-center">個練數</span>
                <span className="text-right">費用</span>
              </div>
              {soloList.map(s => (
                <div key={s.seq} className="grid items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm"
                     style={{
                       gridTemplateColumns: "32px 1fr 50px 50px 60px 70px",
                       borderBottom: "1px solid rgba(124, 77, 188, 0.15)",
                       background: "rgba(124, 77, 188, 0.04)",
                     }}>
                  <span className="num text-[11px]" style={{ color: "#7C4DBC", opacity: 0.7 }}>
                    {pad(s.seq)}
                  </span>
                  <div className="min-w-0">
                    <div className="font-medium truncate" style={{ color: "var(--ink)" }}>{s.name}</div>
                    <div className="num text-[10px]" style={{ color: "#7C4DBC", opacity: 0.7 }}>
                      {s.cls}-{pad(s.num)}
                    </div>
                  </div>
                  <span className="num text-center" style={{ color: "var(--ink-2)" }}>{s.yyAm}</span>
                  <span className="num text-center" style={{ color: "var(--ink-2)" }}>{s.yyPm}</span>
                  <span className="num text-center font-bold" style={{ color: "#7C4DBC" }}>
                    {s.soloTotal}
                  </span>
                  <span className="num text-right font-medium" style={{ color: "#7C4DBC" }}>$0</span>
                </div>
              ))}
              <div className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold flex justify-between"
                   style={{ background: "#7C4DBC", color: "#fff" }}>
                <span>個練合計</span>
                <span>{yyStats.soloPeople} 人 · {yyStats.soloAttendees} 人次（自費）</span>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}

function MiniStat({ label, v, sub, color, alert }) {
  return (
    <div className="relative">
      {alert && <span className="pulse-dot absolute -top-1 -right-1" />}
      <div className="text-[9px] sm:text-[10px] tk-x" style={{ color: "rgba(255,252,246,0.55)" }}>{label}</div>
      <div className="flex items-baseline gap-1">
        <span className="num text-2xl sm:text-3xl font-bold"
              style={{ color: color || "var(--bg)" }}>{v}</span>
        <span className="num text-xs" style={{ color: "rgba(255,252,246,0.55)" }}>{sub}</span>
      </div>
    </div>
  );
}

function RankPanel({ title, Ic, color, bg, list, renderValue, renderSub, emptyText }) {
  return (
    <div className="rounded-2xl p-4 sm:p-5 border-2"
         style={{ background: bg, borderColor: color }}>
      <div className="flex items-center gap-2 mb-3">
        <Ic size={16} strokeWidth={2.5} style={{ color: color }} />
        <span className="display-cn text-base sm:text-lg" style={{ color: color }}>{title}</span>
      </div>
      {list.length === 0 ? (
        <div className="text-xs py-4 text-center" style={{ color: "var(--mute)" }}>
          {emptyText || "尚無紀錄"}
        </div>
      ) : (
        <div className="space-y-1.5">
          {list.map((s, i) => (
            <div key={s.seq} className="flex items-center gap-2">
              <span className="num text-xs font-bold w-5 text-center"
                    style={{ color: i < 3 ? color : "var(--mute)" }}>{i + 1}</span>
              <span className="font-medium text-sm flex-1 truncate" style={{ color: "var(--ink)" }}>
                {s.name}
              </span>
              <span className="num text-xs" style={{ color: "var(--mute)" }}>{renderSub(s)}</span>
              <span className="num text-sm font-bold tabular-nums" style={{ color: color, minWidth: 50, textAlign: "right" }}>
                {renderValue(s)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <span className="flex items-center gap-1">
      <span className="inline-block w-3 h-3 rounded-sm" style={{ background: color }} />
      <span style={{ color: "var(--ink-2)" }}>{label}</span>
    </span>
  );
}

function PersonMonthRow({ s, onCellClick }) {
  const ratePct = Math.round(s.rate * 100);
  const cellColor = (st) => {
    if (st === "on_time") return "var(--green)";
    if (st === "no_show") return "var(--red)";
    if (st === "pending") return "var(--amber)";
    if (st === "bonus") return "var(--blue)";
    if (st === "confirmed_excused") return "var(--line-strong)";
    return "var(--line)";
  };

  return (
    <div className="rounded-xl p-3 sm:p-4 border"
         style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <div className="flex items-baseline gap-2 mb-2 flex-wrap">
        <span className="num text-[11px]" style={{ color: "var(--mute)" }}>{pad(s.seq)}</span>
        <span className="text-base sm:text-lg font-medium" style={{ color: "var(--ink)" }}>{s.name}</span>
        <span className="num text-[10px] sm:text-xs" style={{ color: "var(--mute)" }}>
          {s.cls}-{pad(s.num)} · {GRADE_NAMES[s.grade]}
        </span>
        <div className="flex-1" />
        <div className="flex items-baseline gap-1">
          <span className="num text-xl sm:text-2xl font-bold"
                style={{ color: ratePct >= 80 ? "var(--green)" : ratePct >= 60 ? "var(--amber)" : "var(--red)" }}>
            {ratePct}
          </span>
          <span className="num text-xs" style={{ color: "var(--mute)" }}>%</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] sm:text-xs mb-2">
        <span><span style={{ color: "var(--mute)" }}>表定</span> <span className="num font-medium">{s.scheduled}</span></span>
        <span><span style={{ color: "var(--green)" }}>實到</span> <span className="num font-medium" style={{ color: "var(--green)" }}>{s.present}</span></span>
        {s.absent > 0 && <span><span style={{ color: "var(--red)" }}>缺席</span> <span className="num font-medium" style={{ color: "var(--red)" }}>{s.absent}</span></span>}
        {s.pending > 0 && <span><span style={{ color: "var(--amber)" }}>待點</span> <span className="num font-medium" style={{ color: "var(--amber)" }}>{s.pending}</span></span>}
        {s.bonus > 0 && <span><span style={{ color: "var(--blue)" }}>臨時出席</span> <span className="num font-medium" style={{ color: "var(--blue)" }}>{s.bonus}</span></span>}
        {s.late > 0 && <span><span style={{ color: "#E07B30" }}>遲到</span> <span className="num font-medium" style={{ color: "#E07B30" }}>{s.late}</span></span>}
      </div>

      <div className="h-1.5 rounded-full overflow-hidden mb-2" style={{ background: "rgba(0,0,0,0.06)" }}>
        <div className="h-full"
             style={{
               width: `${ratePct}%`,
               background: ratePct >= 80 ? "var(--green)" : ratePct >= 60 ? "var(--amber)" : "var(--red)",
               transition: "width 0.3s",
             }} />
      </div>

      <div className="scrollx -mx-1 px-1">
        <div className="flex gap-1" style={{ minWidth: "fit-content" }}>
          {s.matrix.map(({ day, am, pm }) => (
            <div key={day.dateStr} className="flex flex-col items-center gap-0.5">
              <button onClick={() => onCellClick(day.dateStr)}
                      className="heat-cell w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm"
                      style={{ background: cellColor(am) }}
                      title={`${day.dateStr} 早訓 - ${labelOf(am)}`} />
              <button onClick={() => onCellClick(day.dateStr)}
                      className="heat-cell w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm"
                      style={{ background: cellColor(pm) }}
                      title={`${day.dateStr} 午訓 - ${labelOf(pm)}`} />
              {(day.d === 1 || day.d % 5 === 0) ? (
                <span className="num text-[9px] mt-0.5" style={{ color: "var(--mute)" }}>{day.d}</span>
              ) : (
                <span className="text-[9px] mt-0.5">·</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function labelOf(st) {
  return ({
    on_time: "出席", no_show: "缺席", pending: "待點名",
    bonus: "臨時出席", confirmed_excused: "請假", off: "—",
  })[st] || "—";
}

// ============ STATS CARD ============
function StatCard({ tag, label, value, sub, color, bg, alert, ring }) {
  return (
    <div className="relative rounded-xl border-2 p-3 sm:p-4"
         style={{ borderColor: color, background: bg || "var(--panel)" }}>
      <div className="flex items-center justify-between mb-1">
        <div className="text-[9px] sm:text-[10px] tk-x num" style={{ color, opacity: 0.7 }}>{tag}</div>
        {alert && <span className="pulse-dot" />}
      </div>
      <div className="display-cn text-[10px] sm:text-xs" style={{ color, opacity: 0.8 }}>{label}</div>
      <div className="flex items-baseline gap-1 mt-1">
        <div className="num text-3xl sm:text-5xl font-bold" style={{ color, lineHeight: 1 }}>{value}</div>
        <div className="num text-xs sm:text-sm" style={{ color, opacity: 0.6 }}>{sub}</div>
      </div>
      {typeof ring === "number" && (
        <div className="absolute right-3 bottom-3 h-1 w-12 rounded-full overflow-hidden"
             style={{ background: "rgba(0,0,0,0.08)" }}>
          <div className="h-full"
               style={{ width: `${Math.max(0, Math.min(100, ring))}%`, background: color, transition: "width 0.3s ease" }} />
        </div>
      )}
    </div>
  );
}

// ============ SCREENSHOT VIEW ============
function ScreenshotView({ selectedDate, attendance, onExit, onPrevDay, onNextDay }) {
  const { roster } = useRoster();
  const cardRef = useRef(null);  // ref 標記要截圖的卡片
  const [sharing, setSharing] = useState(false);
  const [shareHint, setShareHint] = useState("");
  const [shareSuccess, setShareSuccess] = useState(false);  // 分享成功 → 顯示打開 LINE 按鈕
  const dateInfo = getDateInfo(selectedDate, attendance);
  const amAtt = attendance[selectedDate]?.am || {};
  const pmAtt = attendance[selectedDate]?.pm || {};
  const amLate = attendance[selectedDate]?.am_late || {};
  const pmLate = attendance[selectedDate]?.pm_late || {};
  const amSolo = attendance[selectedDate]?.am_solo || {};
  const pmSolo = attendance[selectedDate]?.pm_solo || {};
  const amNotes = attendance[selectedDate]?.am_notes || {};
  const pmNotes = attendance[selectedDate]?.pm_notes || {};
  const dayNote = attendance[selectedDate]?.notes || "";
  const amVenue = getVenue(attendance, selectedDate, "am");
  const pmVenue = getVenue(attendance, selectedDate, "pm");
  const hasYongyun = amVenue === "yongyun" || pmVenue === "yongyun";

  const computeStatus = (sch, actual) => {
    if (sch && actual === "present") return "on_time";
    if (sch && actual === "absent") return "no_show";
    if (!sch && actual === "present") return "bonus";
    if (!sch && actual === "absent") return "confirmed_excused";
    if (sch && !actual) return "pending";
    return "pending_excused";
  };
  const rows = roster.map(p => {
    const amSch = getSch(attendance, selectedDate, p, dateInfo.amIdx);
    const pmSch = getSch(attendance, selectedDate, p, dateInfo.pmIdx);
    const dayHasSolo = !!(amSolo[p.seq] || pmSolo[p.seq]);
    return {
      ...p, amSch, pmSch,
      amStatus: computeStatus(amSch, amAtt[p.seq]),
      pmStatus: computeStatus(pmSch, pmAtt[p.seq]),
      amLate: !!amLate[p.seq],
      pmLate: !!pmLate[p.seq],
      amSolo: !!amSolo[p.seq],
      pmSolo: !!pmSolo[p.seq],
      dayHasSolo,
      amNote: amNotes[p.seq] || "",
      pmNote: pmNotes[p.seq] || "",
    };
  });
  const cnt = (sel) => rows.filter(sel).length;
  const amS = {
    sch: cnt(r => r.amSch), on: cnt(r => r.amStatus === "on_time"),
    no: cnt(r => r.amStatus === "no_show"), pn: cnt(r => r.amStatus === "pending"),
    bn: cnt(r => r.amStatus === "bonus"),
    late: cnt(r => r.amLate && (r.amStatus === "on_time" || r.amStatus === "bonus")),
  };
  const pmS = {
    sch: cnt(r => r.pmSch), on: cnt(r => r.pmStatus === "on_time"),
    no: cnt(r => r.pmStatus === "no_show"), pn: cnt(r => r.pmStatus === "pending"),
    bn: cnt(r => r.pmStatus === "bonus"),
    late: cnt(r => r.pmLate && (r.pmStatus === "on_time" || r.pmStatus === "bonus")),
  };
  const absentees = rows.filter(r => r.amStatus === "no_show" || r.pmStatus === "no_show");
  const pendingees = rows.filter(r => r.amStatus === "pending" || r.pmStatus === "pending");
  const latees = rows.filter(r =>
    (r.amLate && (r.amStatus === "on_time" || r.amStatus === "bonus")) ||
    (r.pmLate && (r.pmStatus === "on_time" || r.pmStatus === "bonus"))
  );
  // 個練名單：當日有勾任一場個練 + 當天有出席永運
  const soloees = rows.filter(r => r.dayHasSolo && hasYongyun &&
    (r.amStatus === "on_time" || r.amStatus === "bonus" ||
     r.pmStatus === "on_time" || r.pmStatus === "bonus")
  );
  const notedRows = rows.filter(r => r.amNote || r.pmNote);

  // 早/午分開的待點名
  const amPendingees = rows.filter(r => r.amStatus === "pending");
  const pmPendingees = rows.filter(r => r.pmStatus === "pending");
  // 場次是否「已開始點名」：只要有任何人被標 present/absent 就算
  const amStarted = rows.some(r =>
    r.amStatus === "on_time" || r.amStatus === "no_show" ||
    r.amStatus === "bonus" || r.amStatus === "confirmed_excused"
  );
  const pmStarted = rows.some(r =>
    r.pmStatus === "on_time" || r.pmStatus === "no_show" ||
    r.pmStatus === "bonus" || r.pmStatus === "confirmed_excused"
  );

  // Tiny status chip - 4 distinct outcomes (+ late variant)
  // sessionStarted: 該場次是否已有人被點名（沒開始時 pending 顯示 — 而非 ?）
  // 用 inline SVG 完全取代文字符號 — html2canvas 對 SVG path 處理穩定,不會跑位
  const Tiny = ({ status, late, sessionStarted = true }) => {
    const map = {
      on_time:           { shape: "check",  bg: "#1E7B4F", fg: "#fff", bd: "transparent" },
      no_show:           { shape: "x",      bg: "#B83A3A", fg: "#fff", bd: "#7A1F0F" },
      pending:           { shape: "q",      bg: "#F6C53C", fg: "#3D2F00", bd: "transparent" },
      bonus:             { shape: "plus",   bg: "#3267B1", fg: "#fff", bd: "transparent" },
      confirmed_excused: { shape: "dash",   bg: "#EDF1EF", fg: "#526471", bd: "transparent" },
      pending_excused:   { shape: "dash",   bg: "#EDF1EF", fg: "#A9BCC4", bd: "transparent" },
    };
    let s = map[status] || map.pending_excused;
    if (!sessionStarted && status === "pending") {
      s = { shape: "dot", bg: "#EDF1EF", fg: "#A9BCC4", bd: "transparent" };
    }
    if (late && (status === "on_time" || status === "bonus")) {
      s = { shape: "clock", bg: "#E07B30", fg: "#fff", bd: "#A85518" };
    }
    // SVG 圖示（24x24 viewBox,顯示為 16x16）
    const renderShape = () => {
      const stroke = s.fg;
      const sw = 3;  // 粗筆畫,即使縮小也清楚
      switch (s.shape) {
        case "check":
          return <path d="M5 12 L10 17 L19 7" stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
        case "x":
          return <><path d="M7 7 L17 17" stroke={stroke} strokeWidth={sw} strokeLinecap="round" /><path d="M17 7 L7 17" stroke={stroke} strokeWidth={sw} strokeLinecap="round" /></>;
        case "plus":
          return <><path d="M12 6 L12 18" stroke={stroke} strokeWidth={sw} strokeLinecap="round" /><path d="M6 12 L18 12" stroke={stroke} strokeWidth={sw} strokeLinecap="round" /></>;
        case "dash":
          return <path d="M6 12 L18 12" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />;
        case "dot":
          return <circle cx="12" cy="12" r="2" fill={stroke} />;
        case "q":
          // 問號用簡單兩段組成（避免字型問題）
          return <><path d="M9 9 Q9 6 12 6 Q15 6 15 9 Q15 11 12 12 L12 14" stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="17.5" r="1.3" fill={stroke} /></>;
        case "clock":
          return <><circle cx="12" cy="12" r="6.5" stroke={stroke} strokeWidth={sw - 0.5} fill="none" /><path d="M12 8.5 L12 12 L14.5 13.5" stroke={stroke} strokeWidth={sw - 0.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;
        default:
          return null;
      }
    };
    return (
      <span style={{
        display: "inline-block",
        width: 16, height: 16,
        background: s.bg,
        borderRadius: 3,
        border: `1px solid ${s.bd}`,
        boxSizing: "border-box",
        verticalAlign: "middle",
        lineHeight: 0,
      }}>
        <svg viewBox="0 0 24 24" width="14" height="14" xmlns="http://www.w3.org/2000/svg"
             style={{ display: "block", margin: "0 auto" }}>
          {renderShape()}
        </svg>
      </span>
    );
  };

  // Grade color bar
  const gradeBar = (g) => g === 9 ? "#D64B4B" : g === 8 ? "#A16207" : "#1E7B4F";

  // Split into 2 columns: 1-17 / 18-33
  const half = Math.ceil(rows.length / 2);
  const col1 = rows.slice(0, half);
  const col2 = rows.slice(half);

  const Row = ({ m }) => {
    const allExcused = !m.amSch && !m.pmSch;
    const hasNoShow = m.amStatus === "no_show" || m.pmStatus === "no_show";
    const hasBonus = m.amStatus === "bonus" || m.pmStatus === "bonus";
    const hasLate = (m.amLate && (m.amStatus === "on_time" || m.amStatus === "bonus")) ||
                    (m.pmLate && (m.pmStatus === "on_time" || m.pmStatus === "bonus"));
    // 臨時出席的人不應該淡色
    const hasAnyPresent = m.amStatus === "on_time" || m.amStatus === "bonus" ||
                          m.pmStatus === "on_time" || m.pmStatus === "bonus";
    const dim = (allExcused && !hasAnyPresent) ? 0.5 : 1;
    const hasNote = !!(m.amNote || m.pmNote);
    let rowBg = "transparent";
    if (hasNoShow) rowBg = "#FBEEEA";
    else if (hasLate) rowBg = "#FBF1E8";
    else if (hasBonus) rowBg = "#EEF1F8";
    return (
      <div style={{
        display: "grid",
        gridTemplateColumns: "3px 18px 1fr 16px 16px",
        alignItems: "center", gap: 4,
        padding: "5px 6px",
        borderBottom: "1px solid #EDF1EF",
        opacity: dim,
        background: rowBg,
        // 遲到時用左邊橘條
        boxShadow: hasLate && !hasNoShow ? "inset 3px 0 0 #E07B30" : "none",
      }}>
        <span style={{ background: gradeBar(m.grade), height: 10, borderRadius: 1 }} />
        <span className="num" style={{ fontSize: 9, color: "#526471" }}>{pad(m.seq)}</span>
        <span style={{
          fontSize: 12, fontWeight: hasNoShow ? 700 : 500,
          color: hasNoShow ? "#7A1F0F" : "#163B50",
          whiteSpace: "nowrap",
          minWidth: 0,
          lineHeight: 1.6,
          paddingBottom: 2,
          display: "inline-block",
        }}>
          {m.name}
          {hasNote && (
            <span style={{ marginLeft: 3, fontSize: 9 }} title="有備註">📝</span>
          )}
        </span>
        <Tiny status={m.amStatus} late={m.amLate} sessionStarted={amStarted} />
        <Tiny status={m.pmStatus} late={m.pmLate} sessionStarted={pmStarted} />
      </div>
    );
  };

  return (
    <div className="relative">
      {/* Floating controls (won't be in screenshot if cropped) */}
      <div className="sticky top-2 z-50 flex justify-end px-3 py-2"
           style={{ pointerEvents: "none" }}>
        <div className="flex gap-2 flex-wrap" style={{ pointerEvents: "auto" }}>
          <button onClick={onPrevDay}
                  className="btn-tactile w-8 h-8 rounded-full border-2 flex items-center justify-center shadow-md"
                  style={{ background: "#fff", borderColor: "#163B50", color: "#163B50" }}>
            <ChevronLeft size={14} strokeWidth={2.5} />
          </button>
          <button onClick={onNextDay}
                  className="btn-tactile w-8 h-8 rounded-full border-2 flex items-center justify-center shadow-md"
                  style={{ background: "#fff", borderColor: "#163B50", color: "#163B50" }}>
            <ChevronRight size={14} strokeWidth={2.5} />
          </button>
          <button onClick={async () => {
            if (sharing) return;
            setSharing(true);
            setShareHint("");
            try {
              // 動態載入 html2canvas (CDN)
              if (typeof window.html2canvas === "undefined") {
                await new Promise((resolve, reject) => {
                  const s = document.createElement("script");
                  s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
                  s.onload = resolve;
                  s.onerror = reject;
                  document.head.appendChild(s);
                });
              }
              // 截圖卡片
              if (!cardRef.current) {
                throw new Error("找不到截圖元件");
              }
              // 等字型載入完（避免文字跑版）
              if (document.fonts && document.fonts.ready) {
                try { await document.fonts.ready; } catch {}
              }
              // 強制取得卡片實際寬度，固定 viewport 寬度避免 flex/grid 跑掉
              const cardW = cardRef.current.offsetWidth;
              const canvas = await window.html2canvas(cardRef.current, {
                backgroundColor: "#FFFFFF",
                scale: 2,  // 高解析度
                useCORS: true,
                logging: false,
                width: cardW,
                windowWidth: cardW,
                // 避免 transform 干擾
                foreignObjectRendering: false,
              });
              // 轉成 Blob
              const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
              if (!blob) throw new Error("產生圖片失敗");

              const [yyyy, mm, dd] = selectedDate.split("-");
              const filename = `龍門泳隊_${yyyy}${mm}${dd}.png`;
              const file = new File([blob], filename, { type: "image/png" });

              // 嘗試 Web Share API（手機可選 LINE）
              if (navigator.canShare && navigator.canShare({ files: [file] })) {
                try {
                  await navigator.share({
                    files: [file],
                    title: `龍門泳隊 ${yyyy}/${mm}/${dd}`,
                  });
                  setShareHint("✓ 分享完成");
                  setShareSuccess(true);
                  setTimeout(() => { setShareHint(""); setShareSuccess(false); }, 8000);
                  return;
                } catch (e) {
                  // 使用者取消 → 不顯示錯誤
                  if (e.name === "AbortError") {
                    setShareHint("");
                    return;
                  }
                  // 其他錯誤 → 改下載
                  console.warn("Web Share 失敗,改下載", e);
                }
              }
              // 備援：下載圖片
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = filename;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              setTimeout(() => URL.revokeObjectURL(url), 1000);
              setShareHint("✓ 圖片已下載");
              setShareSuccess(true);
              setTimeout(() => { setShareHint(""); setShareSuccess(false); }, 8000);
            } catch (e) {
              console.error("分享失敗", e);
              setShareHint("⚠ 失敗,請重試");
              setTimeout(() => setShareHint(""), 3000);
            } finally {
              setSharing(false);
            }
          }}
                  disabled={sharing}
                  className="btn-tactile flex items-center gap-1 px-3 h-8 rounded-full border-2 text-xs font-medium shadow-md"
                  style={{
                    background: "#1E7B4F", borderColor: "#1E7B4F", color: "#fff",
                    opacity: sharing ? 0.6 : 1,
                  }}>
            {sharing ? (
              <>
                <span className="animate-pulse">…</span>
                <span>處理中</span>
              </>
            ) : (
              <>
                <Share2 size={12} strokeWidth={2.5} />
                <span>分享圖片</span>
              </>
            )}
          </button>
          <button onClick={onExit}
                  className="btn-tactile flex items-center gap-1 px-3 h-8 rounded-full border-2 text-xs font-medium shadow-md"
                  style={{ background: "#163B50", borderColor: "#163B50", color: "#F8F7F2" }}>
            <X size={12} strokeWidth={2.5} />
            結束
          </button>
        </div>
      </div>

      {shareHint && (
        <div className="fixed top-14 left-1/2 z-50 shadow-lg rounded-xl"
             style={{
               transform: "translateX(-50%)",
               background: shareHint.startsWith("✓") ? "#1E7B4F" : "#B83A3A",
               color: "#fff",
               minWidth: 260,
               maxWidth: "calc(100% - 32px)",
               padding: shareSuccess ? "10px 14px" : "8px 16px",
             }}>
          <div className="flex items-center justify-center gap-2 text-sm font-medium">
            {shareHint}
          </div>
          {shareSuccess && (
            <>
              <div className="text-[11px] mt-1 mb-2 opacity-90 text-center">
                訊息已傳送。要繼續傳給其他人嗎？
              </div>
              <div className="flex gap-2">
                <a href="line://" onClick={() => { setShareHint(""); setShareSuccess(false); }}
                   className="btn-tactile flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-bold"
                   style={{ background: "#fff", color: "#06C755" }}>
                  <span style={{ fontSize: 13 }}>💬</span>
                  打開 LINE
                </a>
                <button onClick={() => { setShareHint(""); setShareSuccess(false); }}
                        className="btn-tactile px-3 py-2 rounded-lg text-xs font-medium"
                        style={{ background: "rgba(255,255,255,0.2)", color: "#fff" }}>
                  關閉
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Compact card */}
      <div className="px-2 pb-4" style={{ marginTop: -32 }}>
        <div ref={cardRef} className="mx-auto rounded-xl border-2 overflow-hidden"
             style={{
               background: "#FFFFFF", borderColor: "#163B50",
               maxWidth: 400,
               boxShadow: "0 4px 20px rgba(22,59,80,0.08)",
             }}>
          {/* Compact header */}
          <div style={{ background: "#163B50", color: "#FFFFFF", padding: "8px 12px" }}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <TeamBadge size={28} />
                <div>
                  <div className="display-cn" style={{ fontSize: 16, fontWeight: 900, lineHeight: 1.4 }}>
                    {selectedDate.split("-").slice(1).join("/")}
                    <span style={{ color: "#26BBA8", marginLeft: 6, fontSize: 13, fontWeight: 700 }}>
                      {dateInfo.dayLabel}
                    </span>
                  </div>
                  <div style={{ fontSize: 9, letterSpacing: "0.16em", color: "rgba(255,252,246,0.6)", marginTop: 1 }}>
                    龍門國中泳隊
                  </div>
                </div>
              </div>
              <span style={{ fontSize: 9, letterSpacing: "0.1em", color: "rgba(255,252,246,0.5)" }}>
                {selectedDate.split("-").slice(0, 2).join(" / ")}
              </span>
            </div>
          </div>

          {/* Compact stats - one line */}
          <div style={{
            background: "#F3F6F5", padding: "8px 12px",
            borderBottom: "1px solid #DCE5E8",
            fontSize: 11, display: "flex", justifyContent: "space-around",
            flexWrap: "wrap", gap: 8, lineHeight: 1.6,
          }}>
            <div className="flex items-center gap-1 flex-wrap">
              <Sun size={12} strokeWidth={2.5} style={{ color: "#2B4A5C" }} />
              <span style={{ color: "#2B4A5C" }}>早</span>
              {amStarted ? (
                <>
                  <span className="num" style={{ color: "#1E7B4F", fontWeight: 700 }}>{amS.on}</span>
                  <span className="num" style={{ color: "#526471" }}>／{amS.sch}</span>
                  {amS.bn > 0 && (
                    <span className="num" style={{ color: "#3267B1", fontWeight: 700 }}>+補{amS.bn}</span>
                  )}
                  {amS.no > 0 && (
                    <span className="num" style={{ color: "#B83A3A", fontWeight: 700 }}>缺{amS.no}</span>
                  )}
                  {amS.late > 0 && (
                    <span className="num" style={{ color: "#E07B30", fontWeight: 700 }}>遲{amS.late}</span>
                  )}
                  {amS.pn > 0 && (
                    <span className="num" style={{ color: "#A16207", fontWeight: 700 }}>待{amS.pn}</span>
                  )}
                  <span style={{ color: "#1E7B4F", fontSize: 10, fontWeight: 600, marginLeft: 2 }}>
                    ＝實到{amS.on + amS.bn}
                  </span>
                </>
              ) : (
                <>
                  <span className="num" style={{ color: "#526471" }}>表定{amS.sch}</span>
                  <span style={{ color: "#526471", fontWeight: 600, marginLeft: 4 }}>· 尚未點名</span>
                </>
              )}
              <span style={{
                fontSize: 9, fontWeight: 700, padding: "0 3px", borderRadius: 2,
                background: VENUES[amVenue].bg, color: VENUES[amVenue].color, marginLeft: 2,
              }}>📍{vLabel(amVenue, selectedDate, "am")}</span>
            </div>
            <div className="flex items-center gap-1 flex-wrap">
              <Moon size={12} strokeWidth={2.5} style={{ color: "#2B4A5C" }} />
              <span style={{ color: "#2B4A5C" }}>午</span>
              {pmStarted ? (
                <>
                  <span className="num" style={{ color: "#1E7B4F", fontWeight: 700 }}>{pmS.on}</span>
                  <span className="num" style={{ color: "#526471" }}>／{pmS.sch}</span>
                  {pmS.bn > 0 && (
                    <span className="num" style={{ color: "#3267B1", fontWeight: 700 }}>+補{pmS.bn}</span>
                  )}
                  {pmS.no > 0 && (
                    <span className="num" style={{ color: "#B83A3A", fontWeight: 700 }}>缺{pmS.no}</span>
                  )}
                  {pmS.late > 0 && (
                    <span className="num" style={{ color: "#E07B30", fontWeight: 700 }}>遲{pmS.late}</span>
                  )}
                  {pmS.pn > 0 && (
                    <span className="num" style={{ color: "#A16207", fontWeight: 700 }}>待{pmS.pn}</span>
                  )}
                  <span style={{ color: "#1E7B4F", fontSize: 10, fontWeight: 600, marginLeft: 2 }}>
                    ＝實到{pmS.on + pmS.bn}
                  </span>
                </>
              ) : (
                <>
                  <span className="num" style={{ color: "#526471" }}>表定{pmS.sch}</span>
                  <span style={{ color: "#526471", fontWeight: 600, marginLeft: 4 }}>· 尚未點名</span>
                </>
              )}
              <span style={{
                fontSize: 9, fontWeight: 700, padding: "0 3px", borderRadius: 2,
                background: VENUES[pmVenue].bg, color: VENUES[pmVenue].color, marginLeft: 2,
              }}>📍{vLabel(pmVenue, selectedDate, "pm")}</span>
            </div>
          </div>

          {/* 永運費用提示橫條（有任一場永運時顯示） */}
          {hasYongyun && (() => {
            // 計算今日應收人次（扣除整天個練的人）
            const amPaid = amVenue === "yongyun" ? rows.filter(r =>
              !r.dayHasSolo && (r.amStatus === "on_time" || r.amStatus === "bonus")
            ).length : 0;
            const pmPaid = pmVenue === "yongyun" ? rows.filter(r =>
              !r.dayHasSolo && (r.pmStatus === "on_time" || r.pmStatus === "bonus")
            ).length : 0;
            const totalPaid = amPaid + pmPaid;
            const totalFee = totalPaid * VENUE_FEE;
            return (
              <div style={{
                background: VENUES.yongyun.bg, padding: "4px 12px",
                borderBottom: "1px solid #DCE5E8",
                fontSize: 10, color: VENUES.yongyun.color, fontWeight: 700,
                display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap",
              }}>
                <span>💰</span>
                <span>本日{Array.from(new Set([amVenue === "yongyun" && vLabel("yongyun", selectedDate, "am"), pmVenue === "yongyun" && vLabel("yongyun", selectedDate, "pm")].filter(Boolean))).join("／")}：</span>
                {amVenue === "yongyun" && <span>早 {amPaid} 人</span>}
                {amVenue === "yongyun" && pmVenue === "yongyun" && <span style={{ color: "#526471" }}>·</span>}
                {pmVenue === "yongyun" && <span>午 {pmPaid} 人</span>}
                {soloees.length > 0 && (
                  <span style={{ color: "#7C4DBC", marginLeft: 4 }}>
                    （扣除 {soloees.length} 名個練）
                  </span>
                )}
                <span style={{ marginLeft: "auto" }}>
                  應收 ${totalFee}
                </span>
              </div>
            );
          })()}

          {/* 整日備註橫條（如有） */}
          {dayNote && (
            <div style={{
              background: "#FFF7DC", padding: "5px 12px",
              borderBottom: "1px solid #DCE5E8",
              fontSize: 10, color: "#5C4810", lineHeight: 1.4,
              display: "flex", gap: 4, alignItems: "flex-start",
            }}>
              <span style={{ fontSize: 10, marginTop: 1 }}>📝</span>
              <span style={{ letterSpacing: "0.05em", fontWeight: 700, marginRight: 2, flexShrink: 0 }}>今日：</span>
              <span style={{ fontWeight: 500, whiteSpace: "pre-wrap", flex: 1 }}>{dayNote}</span>
            </div>
          )}

          {/* Absent line if any */}
          {absentees.length > 0 && (
            <div style={{
              background: "#FDE8E8", padding: "5px 12px",
              borderBottom: "1px solid #DCE5E8",
              fontSize: 10, color: "#B83A3A", fontWeight: 600,
              lineHeight: 1.4,
            }}>
              <span style={{ letterSpacing: "0.1em", marginRight: 4 }}>缺席：</span>
              {absentees.map((r, i) => (
                <span key={r.seq}>
                  {i > 0 && "、"}
                  {r.name}
                  {r.amStatus === "no_show" && r.pmStatus === "no_show" && "(整日)"}
                  {r.amStatus === "no_show" && r.pmStatus !== "no_show" && "(早)"}
                  {r.amStatus !== "no_show" && r.pmStatus === "no_show" && "(午)"}
                </span>
              ))}
            </div>
          )}

          {/* 遲到清單橫條（如有） */}
          {latees.length > 0 && (
            <div style={{
              background: "#FBE5D2", padding: "5px 12px",
              borderBottom: "1px solid #DCE5E8",
              fontSize: 10, color: "#A85518", fontWeight: 600,
              lineHeight: 1.4,
            }}>
              <span style={{ letterSpacing: "0.1em", marginRight: 4 }}>🕐 遲到未下水：</span>
              {latees.map((r, i) => {
                const both = r.amLate && r.pmLate &&
                             (r.amStatus === "on_time" || r.amStatus === "bonus") &&
                             (r.pmStatus === "on_time" || r.pmStatus === "bonus");
                const onlyAm = r.amLate && (r.amStatus === "on_time" || r.amStatus === "bonus");
                const onlyPm = r.pmLate && (r.pmStatus === "on_time" || r.pmStatus === "bonus");
                return (
                  <span key={r.seq}>
                    {i > 0 && "、"}
                    {r.name}
                    {both && "(整日)"}
                    {!both && onlyAm && "(早)"}
                    {!both && onlyPm && "(午)"}
                  </span>
                );
              })}
            </div>
          )}

          {/* 個練清單橫條（紫色，當日有勾個練時顯示） */}
          {soloees.length > 0 && (
            <div style={{
              background: "rgba(124, 77, 188, 0.15)", padding: "5px 12px",
              borderBottom: "1px solid #DCE5E8",
              fontSize: 10, color: "#7C4DBC", fontWeight: 600,
              lineHeight: 1.4,
            }}>
              <span style={{ letterSpacing: "0.1em", marginRight: 4 }}>⭐ 個練（自費，不計入{EXT_LABEL}費）：</span>
              {soloees.map((r, i) => (
                <span key={r.seq}>
                  {i > 0 && "、"}
                  {r.name}
                </span>
              ))}
            </div>
          )}

          {/* 點名進度（早 + 午分別顯示） */}
          {(() => {
            const amPointed = amS.sch - amS.pn;
            const pmPointed = pmS.sch - pmS.pn;
            const amDone = amStarted && amS.pn === 0;
            const pmDone = pmStarted && pmS.pn === 0;
            // 兩場都未開始時不顯示這條
            if (!amStarted && !pmStarted) return null;
            return (
              <div style={{
                background: "#F3F6F5", padding: "6px 12px",
                borderBottom: "1px solid #DCE5E8",
                fontSize: 10, fontWeight: 700,
                display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap",
              }}>
                <span style={{ color: "#2B4A5C", letterSpacing: "0.05em" }}>📋 點名進度</span>
                {/* 早訓進度 */}
                {amStarted && (
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ color: amDone ? "#1E7B4F" : "#5C4810" }}>
                      {amDone ? "✓" : "⏳"} 早
                    </span>
                    <span className="num" style={{ color: amDone ? "#1E7B4F" : "#5C4810" }}>
                      {amPointed}/{amS.sch}
                    </span>
                    {amDone && <span style={{ color: "#1E7B4F", fontWeight: 600 }}>已完成</span>}
                  </span>
                )}
                {/* 午訓進度 */}
                {pmStarted && (
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ color: pmDone ? "#1E7B4F" : "#5C4810" }}>
                      {pmDone ? "✓" : "⏳"} 午
                    </span>
                    <span className="num" style={{ color: pmDone ? "#1E7B4F" : "#5C4810" }}>
                      {pmPointed}/{pmS.sch}
                    </span>
                    {pmDone && <span style={{ color: "#1E7B4F", fontWeight: 600 }}>已完成</span>}
                  </span>
                )}
                {/* 整體完成 */}
                {amDone && (pmDone || !pmStarted) && pmStarted === false && (
                  <span style={{ color: "#1E7B4F", fontWeight: 700, marginLeft: "auto" }}>
                    早訓已完成
                  </span>
                )}
                {amDone && pmDone && (
                  <span style={{ color: "#1E7B4F", fontWeight: 700, marginLeft: "auto" }}>
                    ✅ 兩場皆完成
                  </span>
                )}
              </div>
            );
          })()}

          {/* Pending warning - 早訓未點名（只有早訓「有人開始點」才警告剩下的） */}
          {amStarted && amPendingees.length > 0 && (
            <div style={{
              background: "#F6C53C", padding: "5px 12px",
              borderBottom: "2px solid #D9A82C",
              fontSize: 10, color: "#3D2F00", fontWeight: 700,
              lineHeight: 1.4,
              display: "flex", alignItems: "center", gap: 6,
            }}>
              <span style={{ fontSize: 12 }}>⚠</span>
              <span style={{ letterSpacing: "0.05em" }}>
                早訓尚有 <span className="num" style={{ fontSize: 12 }}>{amPendingees.length}</span> 位未點名：
              </span>
              <span style={{ fontWeight: 600, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {amPendingees.map(r => r.name).join("、")}
              </span>
            </div>
          )}

          {/* Pending warning - 午訓未點名（只有午訓「有人開始點」才警告剩下的） */}
          {pmStarted && pmPendingees.length > 0 && (
            <div style={{
              background: "#F6C53C", padding: "5px 12px",
              borderBottom: "2px solid #D9A82C",
              fontSize: 10, color: "#3D2F00", fontWeight: 700,
              lineHeight: 1.4,
              display: "flex", alignItems: "center", gap: 6,
            }}>
              <span style={{ fontSize: 12 }}>⚠</span>
              <span style={{ letterSpacing: "0.05em" }}>
                午訓尚有 <span className="num" style={{ fontSize: 12 }}>{pmPendingees.length}</span> 位未點名：
              </span>
              <span style={{ fontWeight: 600, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {pmPendingees.map(r => r.name).join("、")}
              </span>
            </div>
          )}

          {/* state legend - VERY VISIBLE */}
          <div style={{
            background: "#FFFFFF", padding: "7px 10px",
            borderBottom: "1px solid #DCE5E8",
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "4px 10px", fontSize: 10,
          }}>
            <div className="flex items-center gap-1.5">
              <Tiny status="on_time" />
              <span style={{ color: "#1E7B4F", fontWeight: 700 }}>有排+到</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Tiny status="no_show" />
              <span style={{ color: "#B83A3A", fontWeight: 700 }}>有排+缺</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Tiny status="bonus" />
              <span style={{ color: "#3267B1", fontWeight: 700 }}>沒排+到（臨時出席）</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Tiny status="confirmed_excused" />
              <span style={{ color: "#5A5142", fontWeight: 700 }}>沒排+沒到（請假）</span>
            </div>
            {latees.length > 0 && (
              <div className="flex items-center gap-1.5">
                <Tiny status="on_time" late={true} />
                <span style={{ color: "#A85518", fontWeight: 700 }}>遲到未下水</span>
              </div>
            )}
            {notedRows.length > 0 && (
              <div className="flex items-center gap-1.5">
                <span style={{ fontSize: 10 }}>📝</span>
                <span style={{ color: "#5C4810", fontWeight: 700 }}>姓名旁=有備註</span>
              </div>
            )}
          </div>

          {/* Mini column header */}
          <div style={{
            background: "#163B50", color: "#F8F7F2",
            display: "grid", gridTemplateColumns: "1fr 1fr",
            fontSize: 9, letterSpacing: "0.1em", lineHeight: 1.5,
          }}>
            {[0, 1].map(i => (
              <div key={i} style={{
                padding: "4px 6px", display: "grid",
                gridTemplateColumns: "3px 18px 1fr 16px 16px", gap: 4,
                alignItems: "center",
                borderLeft: i === 1 ? "1px solid rgba(242,237,226,0.2)" : "none",
              }}>
                <span />
                <span>#</span>
                <span>姓名</span>
                <span style={{ textAlign: "center" }}>早</span>
                <span style={{ textAlign: "center" }}>午</span>
              </div>
            ))}
          </div>

          {/* Two columns of names */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            <div>
              {col1.map(m => <Row key={m.seq} m={m} />)}
            </div>
            <div style={{ borderLeft: "1px solid #DCE5E8" }}>
              {col2.map(m => <Row key={m.seq} m={m} />)}
            </div>
          </div>

          {/* 個人備註摘要（如有） */}
          {notedRows.length > 0 && (
            <div style={{
              background: "#FFFBEF", padding: "6px 10px",
              borderTop: "1px solid #EDF1EF",
              fontSize: 10, color: "#5C4810", lineHeight: 1.5,
            }}>
              <div style={{ letterSpacing: "0.1em", fontWeight: 700, marginBottom: 3, fontSize: 9 }}>
                📝 個人備註
              </div>
              {notedRows.map(r => (
                <div key={r.seq} style={{ display: "flex", gap: 4, marginBottom: 1 }}>
                  <span style={{ fontWeight: 700, flexShrink: 0 }}>{r.name}：</span>
                  <span style={{ flex: 1 }}>
                    {r.amNote && <span><span style={{ color: "#526471" }}>(早) </span>{r.amNote}</span>}
                    {r.amNote && r.pmNote && <span style={{ margin: "0 4px", color: "#526471" }}>·</span>}
                    {r.pmNote && <span><span style={{ color: "#526471" }}>(午) </span>{r.pmNote}</span>}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Compact footer - only grade legend + pending hint */}
          <div style={{
            background: "#F3F6F5", padding: "5px 10px",
            borderTop: "2px solid #163B50",
            fontSize: 9, color: "#2B4A5C",
            display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center",
          }}>
            <span className="flex items-center gap-1">
              <Tiny status="pending" />
              <span style={{ color: "#5C4810", fontWeight: 600 }}>= 待點名</span>
            </span>
            <span style={{ color: "#526471", letterSpacing: "0.05em" }}>
              <span style={{ display: "inline-block", width: 6, height: 6, background: "#D64B4B", marginRight: 2, verticalAlign: "middle", borderRadius: 1 }} />9
              <span style={{ display: "inline-block", width: 6, height: 6, background: "#A16207", marginLeft: 4, marginRight: 2, verticalAlign: "middle", borderRadius: 1 }} />8
              <span style={{ display: "inline-block", width: 6, height: 6, background: "#1E7B4F", marginLeft: 4, marginRight: 2, verticalAlign: "middle", borderRadius: 1 }} />7年級
            </span>
          </div>
        </div>

        {/* Hint */}
        <div className="text-center mt-3" style={{ fontSize: 10, color: "#526471" }}>
          <Camera size={10} className="inline mr-1" style={{ verticalAlign: "-1px" }} />
          截圖此卡片，傳給老師或群組
        </div>
      </div>
    </div>
  );
}

// ============ 聖誕小彩蛋（只在 12 月出現；純視覺層，不影響任何功能） ============
const isXmasSeason = () => tpeDateStr().slice(5, 7) === "12";
const xmasLS = {
  get: (k) => { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { window.localStorage.setItem(k, v); } catch (e) {} },
};

// Jingle Bells（公有領域）副歌，用瀏覽器內建音源合成，不需任何音檔
let _xmasAudio = null;
let _xmasEl = null, _xmasTimers = [];
const stopJingle = () => {
  _xmasTimers.forEach((t) => { clearTimeout(t); clearInterval(t); }); _xmasTimers = [];
  if (_xmasEl) { try { _xmasEl.pause(); _xmasEl.src = ""; } catch (e) {} _xmasEl = null; }
  if (_xmasAudio) { try { _xmasAudio.close(); } catch (e) {} _xmasAudio = null; }
};
// 優先播放 src/Christmas-Sleigh.mp3（最多 30 秒，結尾淡出）；檔案不存在或無法播放時，改用內建合成的 Jingle Bells
const XMAS_MP3 = new URL("./Christmas-Sleigh.mp3", import.meta.url).href;
const XMAS_MAX_SEC = 30;
// 雪橇飛行動畫：src/santa-sleigh.svg（以圖片載入，只有觸發彩蛋時才讀取；檔案不存在或載入失敗就直接略過）
const XMAS_SLEIGH = new URL("./santa-sleigh.svg", import.meta.url).href;
const playJingle = () => {
  stopJingle();
  let fell = false;
  const fallback = () => { if (fell) return; fell = true; if (_xmasEl) { try { _xmasEl.pause(); } catch (e) {} _xmasEl = null; } playSynth(); };
  try {
    const a = new Audio(XMAS_MP3);
    _xmasEl = a; a.volume = 0.7; a.preload = "auto";
    a.addEventListener("error", fallback);
    const p = a.play();
    if (p && p.catch) p.catch(fallback);
    _xmasTimers.push(setTimeout(() => {
      const iv = setInterval(() => {
        if (!_xmasEl || _xmasEl !== a) { clearInterval(iv); return; }
        a.volume = Math.max(0, a.volume - 0.07);
        if (a.volume <= 0.02) { clearInterval(iv); stopJingle(); }
      }, 200);
      _xmasTimers.push(iv);
    }, (XMAS_MAX_SEC - 3) * 1000));
  } catch (e) { fallback(); }
};
const playSynth = () => {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return 0;
    const ctx = new AC();
    _xmasAudio = ctx;
    if (ctx.resume) ctx.resume();
    const F = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0 };
    const seq = [
      ["E4",1],["E4",1],["E4",2], ["E4",1],["E4",1],["E4",2],
      ["E4",1],["G4",1],["C4",1.5],["D4",0.5], ["E4",4],
      ["F4",1],["F4",1],["F4",1.5],["F4",0.5], ["F4",1],["E4",1],["E4",1],["E4",0.5],["E4",0.5],
      ["G4",1],["G4",1],["F4",1],["D4",1], ["C4",4],
    ];
    const beat = 0.34;
    const master = ctx.createGain(); master.gain.value = 0.16; master.connect(ctx.destination);
    let t = ctx.currentTime + 0.05;
    seq.forEach(([n, b]) => {
      const dur = b * beat;
      [[1, 1], [2, 0.25]].forEach(([mul, vol]) => {
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.type = mul === 1 ? "triangle" : "sine"; o.frequency.value = F[n] * mul;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.95);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + dur);
      });
      t += dur;
    });
    const total = t - ctx.currentTime;
    setTimeout(() => { if (_xmasAudio === ctx) stopJingle(); }, total * 1000 + 300);
    return total;
  } catch (e) { return 0; }
};

function XmasHat({ size }) {
  const w = size * 0.62;
  return (
    <svg viewBox="0 0 100 72" width={w} height={w * 0.72} aria-hidden="true"
         style={{ position: "absolute", left: size * 0.2, top: -size * 0.33, pointerEvents: "none",
                  transform: "rotate(12deg)", transformOrigin: "50% 100%", overflow: "visible" }}>
      <path d="M 8 62 C 14 30, 36 8, 68 8 C 82 16, 88 38, 92 62 Z" fill="#D64B4B" stroke="#A83232" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="70" cy="8" r="9" fill="#FFFFFF" stroke="#D9DEE2" strokeWidth="1.5" />
      <rect x="2" y="56" width="96" height="14" rx="7" fill="#FFFFFF" stroke="#D9DEE2" strokeWidth="1.5" />
    </svg>
  );
}

function XmasLayer({ withCard }) {
  if (!isXmasSeason()) return null;
  return <XmasInner withCard={withCard} />;
}

function XmasInner({ withCard }) {
  const [snowOff, setSnowOff] = useState(() => xmasLS.get("longmen_snow_off") === "1");
  const [toast, setToast] = useState(false);
  const [card, setCard] = useState(null);
  const [fly, setFly] = useState(null); // 雪橇飛行 {k, trips}
  const cvRef = useRef(null);
  const burstRef = useRef(0);
  const toastTimer = useRef(null);
  const reduced = useMemo(() => {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
  }, []);

  // 雪花
  useEffect(() => {
    if (snowOff || reduced) return;
    const cv = cvRef.current; if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    let W = 0, H = 0, raf = 0, last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const colors = ["rgba(38,187,168,0.60)", "rgba(80,150,200,0.55)", "rgba(22,59,80,0.28)"];
    const mk = (temp) => ({
      x: Math.random() * W, y: temp ? -Math.random() * H * 0.7 : Math.random() * H,
      r: 1.6 + Math.random() * 3.2, vy: (temp ? 70 : 28) + Math.random() * 38,
      ph: Math.random() * 6.28, col: colors[(Math.random() * colors.length) | 0],
      glyph: Math.random() < 0.45, temp,
    });
    const base = W < 520 ? 20 : 30;
    let flakes = Array.from({ length: base }, () => mk(false));
    let burstSeen = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (burstRef.current && burstRef.current !== burstSeen) {
        burstSeen = burstRef.current;
        for (let i = 0; i < 90; i++) flakes.push(mk(true));
      }
      ctx.clearRect(0, 0, W, H);
      flakes = flakes.filter((f) => {
        f.y += f.vy * dt; f.ph += dt * 1.4; f.x += Math.sin(f.ph) * 0.35;
        if (f.y > H + 12) { if (f.temp) return false; f.y = -10; f.x = Math.random() * W; }
        ctx.fillStyle = f.col;
        if (f.glyph && f.r > 2.4) { ctx.font = `${Math.round(f.r * 4.2)}px sans-serif`; ctx.fillText("❄", f.x, f.y); }
        else { ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 0.8, 0, 6.283); ctx.fill(); }
        return true;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [snowOff, reduced]);

  // 連點 Logo 5 下的彩蛋
  useEffect(() => {
    const onEgg = () => {
      burstRef.current = Date.now();
      if (!reduced) setFly({ k: Date.now(), trips: 2 });
      setToast(true);
      playJingle();
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(false), 7000);
    };
    window.addEventListener("longmen-xmas-egg", onEgg);
    return () => { window.removeEventListener("longmen-xmas-egg", onEgg); clearTimeout(toastTimer.current); stopJingle(); };
  }, []);

  // 祝福小卡：12/24～12/31，每人每天只跳一次
  useEffect(() => {
    if (!withCard) return;
    const ds = tpeDateStr(); const md = ds.slice(5);
    if (md < "12-24" || md > "12-31") return;
    const key = "longmen_xmas_card_" + ds;
    if (xmasLS.get(key)) return;
    const t = setTimeout(() => { setCard(md <= "12-25" ? "xmas" : "year"); xmasLS.set(key, "1"); }, 1200);
    // 12/24～12/25 小卡跳出後，雪橇自動飛一趟（無聲；已關閉雪花或偏好減少動態效果者不飛）
    let t2 = null;
    if (md <= "12-25" && !reduced) {
      t2 = setTimeout(() => { if (xmasLS.get("longmen_snow_off") !== "1") setFly({ k: Date.now(), trips: 1 }); }, 1900);
    }
    return () => { clearTimeout(t); if (t2) clearTimeout(t2); };
  }, [withCard, reduced]);

  const toggleSnow = () => { const v = !snowOff; if (v) { stopJingle(); setToast(false); setFly(null); } setSnowOff(v); xmasLS.set("longmen_snow_off", v ? "1" : "0"); };
  const ink = "#163B50";
  return (
    <>
      {!snowOff && !reduced && (
        <canvas ref={cvRef} aria-hidden="true"
                style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 35 }} />
      )}
      <button onClick={toggleSnow} aria-label={snowOff ? "開啟雪花" : "關閉雪花"} title={snowOff ? "開啟雪花" : "關閉雪花"}
              style={{ position: "fixed", left: 10, bottom: 10, width: 34, height: 34, borderRadius: 999, zIndex: 45,
                       background: "rgba(255,255,255,0.92)", border: `1.5px solid ${ink}`, color: snowOff ? "#8A9AA4" : "#0F766E",
                       fontSize: 16, lineHeight: 1, opacity: 0.8, cursor: "pointer" }}>
        {snowOff ? "✕" : "❄"}
      </button>
      {toast && (
        <div role="status" onClick={() => { stopJingle(); setToast(false); setFly(null); }}
             style={{ position: "fixed", top: 12, left: "50%", transform: "translateX(-50%)", zIndex: 70,
                      background: ink, color: "#fff", padding: "10px 18px", borderRadius: 14, cursor: "pointer",
                      boxShadow: "0 6px 24px rgba(22,59,80,0.35)", fontSize: 15, fontWeight: 700, whiteSpace: "nowrap" }}>
          🎅 龍門泳隊 聖誕快樂！
          <div style={{ fontSize: 11, fontWeight: 400, opacity: 0.75, textAlign: "center", marginTop: 2 }}>點一下可停止音樂</div>
        </div>
      )}
      {fly && (
        <div aria-hidden="true" style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 90 }}>
          <style>{`@keyframes longmenSleighFly{0%{transform:translate(calc(-52vw - 100%),-45%) rotate(-2deg)}50%{transform:translate(-50%,-52%) rotate(.7deg)}100%{transform:translate(52vw,-51%) rotate(-2deg)}}
.longmen-sleigh{position:absolute;left:50%;top:30%;width:min(55vw,184vh,730px);height:auto;will-change:transform;animation:longmenSleighFly 12s linear both;user-select:none}
@media(max-width:550px){.longmen-sleigh{width:min(76vw,184vh)}}`}</style>
          <img key={fly.k} className="longmen-sleigh" src={XMAS_SLEIGH} alt="" draggable={false}
               style={{ animationIterationCount: fly.trips }}
               onError={() => setFly(null)} onAnimationEnd={() => setFly(null)} />
        </div>
      )}
      {card && (
        <div onClick={() => setCard(null)}
             style={{ position: "fixed", inset: 0, zIndex: 80, background: "rgba(22,59,80,0.55)",
                      display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={(e) => e.stopPropagation()}
               style={{ background: "#FFFFFF", border: `2px solid ${ink}`, borderRadius: 18, maxWidth: 340, width: "100%",
                        padding: "24px 22px 20px", textAlign: "center", color: ink, boxShadow: "0 12px 40px rgba(22,59,80,0.35)" }}>
            <div style={{ fontSize: 44, lineHeight: 1.1 }}>{card === "xmas" ? "🎄" : "🎆"}</div>
            <div style={{ fontSize: 22, fontWeight: 900, marginTop: 8, letterSpacing: "0.04em" }}>
              {card === "xmas" ? "聖誕快樂！" : "新年快樂！"}
            </div>
            <div style={{ fontSize: 14, lineHeight: 1.8, marginTop: 10, color: "#2B4A5C" }}>
              {card === "xmas"
                ? "謝謝每一位隊員、家長和教練，這一年一起在水裡努力，辛苦了。祝大家平安、健康、游得開心。"
                : "謝謝大家這一年的努力與陪伴，新的一年繼續一起游。祝大家新年快樂、平安順利。"}
            </div>
            <div style={{ fontSize: 12, marginTop: 10, color: "#526471", letterSpacing: "0.12em" }}>— 龍門泳隊 —</div>
            <button onClick={() => setCard(null)}
                    style={{ marginTop: 16, padding: "9px 26px", borderRadius: 12, background: ink, color: "#fff",
                             fontWeight: 700, fontSize: 14, cursor: "pointer", border: "none" }}>
              收到 🎁
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// ============ TEAM BADGE (LONGMEN SWIMMING) ============
function TeamBadge({ size = 64 }) {
  const xmas = isXmasSeason() && size >= 40;
  const tapRef = useRef({ n: 0, t: 0 });
  const onTap = () => {
    const now = Date.now(); const r = tapRef.current;
    r.n = now - r.t > 1500 ? 1 : r.n + 1; r.t = now;
    if (r.n >= 5) { r.n = 0; window.dispatchEvent(new CustomEvent("longmen-xmas-egg")); }
  };
  const svg = (
    <svg viewBox="0 0 100 100" width={size} height={size} xmlns="http://www.w3.org/2000/svg"
         style={{ display: "block" }}>
      {/* Outer dark ring */}
      <circle cx="50" cy="50" r="46" fill="#FFFCF6" stroke="#1A3D4D" strokeWidth="3" />
      {/* Inner subtle ring */}
      <circle cx="50" cy="50" r="42" fill="none" stroke="#2DBFA8" strokeWidth="0.8" opacity="0.5" />
      {/* "Long men" curved text top */}
      <defs>
        <path id="lm-curve-top" d="M 22 52 A 30 30 0 0 1 78 52" fill="none" />
      </defs>
      <text fill="#2DBFA8" fontFamily="Georgia, serif" fontSize="9" fontWeight="700" fontStyle="italic">
        <textPath href="#lm-curve-top" startOffset="50%" textAnchor="middle">
          Long men
        </textPath>
      </text>
      {/* 龍門 in center */}
      <text x="50" y="58" textAnchor="middle"
            fontFamily="'Noto Sans TC', sans-serif" fontSize="18" fontWeight="900"
            fill="#1A3D4D" letterSpacing="1">
        龍門
      </text>
      {/* Wave under */}
      <path d="M 22 70 Q 30 66, 38 70 T 54 70 T 70 70 T 78 70"
            stroke="#2DBFA8" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Banner */}
      <path d="M 8 80 L 92 80 L 88 92 L 12 92 Z" fill="#2DBFA8" />
      <text x="50" y="89" textAnchor="middle"
            fontFamily="'Anton', sans-serif" fontSize="9" fontWeight="700"
            fill="#FFFCF6" letterSpacing="1.5">
        SWIMMING
      </text>
    </svg>
  );
  if (!xmas) return svg;
  return (
    <span onClick={onTap} style={{ position: "relative", display: "inline-block", lineHeight: 0, cursor: "pointer", WebkitTapHighlightColor: "transparent" }}>
      {svg}
      <XmasHat size={size} />
    </span>
  );
}

// ============ LOGIN / AUTH UI ============
function LoginScreen() {
  const [error, setError] = useState(null);
  const [signing, setSigning] = useState(false);

  // Inject CSS for the login screen too
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+TC:wght@300;400;500;700;900&display=swap";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.innerHTML = CSS;
    document.head.appendChild(style);
    return () => {
      try { document.head.removeChild(link); } catch (e) {}
      try { document.head.removeChild(style); } catch (e) {}
    };
  }, []);

  const handleSignIn = async () => {
    setSigning(true);
    setError(null);
    try {
      // 偵測 iOS Safari / in-app browser → 用 redirect（popup 在 iOS 不穩）
      const ua = navigator.userAgent || "";
      const isIOS = /iPad|iPhone|iPod/.test(ua);
      const isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(ua);
      const isInAppBrowser = /FB_IAB|FBAN|Instagram|Line/i.test(ua);
      const useRedirect = isIOS || (isIOS && isSafari) || isInAppBrowser;

      if (useRedirect) {
        // 整頁跳轉模式（iOS / LINE / FB / IG）
        await signInWithRedirect(auth, googleProvider);
        // 不會 return,頁面會跳走
      } else {
        // 彈窗模式（桌面、Android Chrome 等）
        await signInWithPopup(auth, googleProvider);
      }
    } catch (err) {
      console.error("登入錯誤:", err);
      if (err.code === "auth/popup-closed-by-user" || err.code === "auth/cancelled-popup-request") {
        setError(null);
      } else if (err.code === "auth/popup-blocked") {
        // Popup 被擋,嘗試 redirect
        try {
          await signInWithRedirect(auth, googleProvider);
        } catch (e2) {
          setError("登入失敗，請改用 Chrome 瀏覽器");
        }
      } else {
        setError(err.message || "登入失敗，請改用 Chrome 瀏覽器");
      }
    } finally {
      setSigning(false);
    }
  };

  return (
    <div className="att-root w-full min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-sm w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <TeamBadge size={140} />
          </div>
          <div className="text-[10px] tk-x mb-2 flex items-center justify-center gap-2"
               style={{ color: "var(--mute)" }}>
            <span className="inline-block w-6 h-px" style={{ background: "#1A3D4D" }} />
            LONGMEN JUNIOR HIGH · SWIM TEAM
            <span className="inline-block w-6 h-px" style={{ background: "#1A3D4D" }} />
          </div>
          <h1 className="display text-5xl" style={{ color: "#1A3D4D" }}>
            LONGMEN<span style={{ color: "#2DBFA8" }}>·</span>SWIM
          </h1>
          <div className="display-cn text-xl mt-2" style={{ color: "#1A3D4D" }}>
            龍門國中泳隊
          </div>
          <div className="text-sm mt-1" style={{ color: "var(--ink-2)" }}>
            訓練點名簿
          </div>
        </div>

        <div className="rounded-2xl p-5 border-2"
             style={{ borderColor: "var(--accent-2)", background: "var(--panel)" }}>
          <button onClick={handleSignIn} disabled={signing}
                  className="btn-tactile w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border-2 font-medium"
                  style={{
                    borderColor: "var(--accent-2)",
                    background: signing ? "var(--line-strong)" : "var(--accent-2)",
                    color: "#fff",
                    cursor: signing ? "wait" : "pointer",
                  }}>
            {signing ? (
              <RefreshCw size={18} strokeWidth={2.5} className="animate-spin" />
            ) : (
              <GoogleIcon />
            )}
            {signing ? "登入中…" : "使用 Google 帳號登入"}
          </button>

          {error && (
            <div className="mt-3 px-3 py-2 rounded-md text-xs"
                 style={{ background: "var(--red-bg)", color: "var(--red)", border: "1px solid var(--red)" }}>
              <div className="font-bold mb-1">{error}</div>
              <div className="text-[10px] opacity-80">
                如果你用 iPhone Safari 出現問題：<br/>
                1. 請從 LINE/IG 等 App 內開的連結 → 改用 Safari/Chrome 開啟<br/>
                2. 或改用 Chrome 瀏覽器試試
              </div>
            </div>
          )}

          <p className="text-[11px] text-center mt-4 leading-relaxed"
             style={{ color: "var(--mute)" }}>
            僅限龍門國中泳隊教練 / 家長使用<br />
            登入後即可雲端同步點名紀錄
          </p>

          <div className="mt-3 px-3 py-2 rounded text-[10px]"
               style={{ background: "var(--panel-2)", color: "var(--mute)" }}>
            📱 <span className="font-medium">iPhone 用戶提示：</span>登入時系統會跳到 Google 登入頁面，登入完成後會自動回到本系統。請不要關閉視窗。
          </div>
        </div>

        <div className="text-center mt-6 text-[10px] tk-l" style={{ color: "var(--mute)" }}>
          BUILT FOR DAILY ROLL-CALL · 2026
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
      <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  );
}

function PendingApprovalScreen({ user, config, setConfig, isPending, ownerEmail }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState(user.displayName || "");
  const [reason, setReason] = useState("");

  // Inject CSS
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+TC:wght@300;400;500;700;900&display=swap";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.innerHTML = CSS;
    document.head.appendChild(style);
    return () => {
      try { document.head.removeChild(link); } catch (e) {}
      try { document.head.removeChild(style); } catch (e) {}
    };
  }, []);

  const submitRequest = async () => {
    if (!name.trim()) return;
    setSubmitting(true);
    try {
      const newPending = [
        ...(config.pending || []).filter(p => (p.email || "").toLowerCase() !== user.email.toLowerCase()),
        {
          email: user.email.toLowerCase(),
          name: name.trim(),
          reason: reason.trim(),
          requestedAt: Date.now(),
          displayName: user.displayName || "",
          photoURL: user.photoURL || "",
        },
      ];
      setConfig({ ...config, pending: newPending });
      setSubmitted(true);
    } catch (e) {
      console.error("Submit request failed:", e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="att-root w-full min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <TeamBadge size={120} />
          </div>
          <div className="display-cn text-2xl sm:text-3xl mb-2" style={{ color: "var(--ink)" }}>
            龍門國中泳隊
          </div>
          <div className="text-xs tk-x" style={{ color: "var(--mute)" }}>
            LONGMEN JUNIOR HIGH · SWIM TEAM
          </div>
        </div>

        {/* 已登入但未授權 */}
        <div className="rounded-2xl p-5 sm:p-6 border-2 mb-4"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
          {/* 使用者卡 */}
          <div className="flex items-center gap-3 mb-4 px-3 py-2 rounded-lg"
               style={{ background: "var(--panel-2)" }}>
            {user.photoURL ? (
              <img src={user.photoURL} alt="" className="w-10 h-10 rounded-full" />
            ) : (
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                   style={{ background: "var(--line)" }}>
                <User size={18} strokeWidth={2} style={{ color: "var(--mute)" }} />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate" style={{ color: "var(--ink)" }}>
                {user.displayName || "登入帳號"}
              </div>
              <div className="text-xs num truncate" style={{ color: "var(--mute)" }}>
                {user.email}
              </div>
            </div>
          </div>

          {submitted || isPending ? (
            // 已申請 / 等候中
            <div>
              <div className="rounded-lg p-4 mb-3 border-2"
                   style={{ background: "var(--green-bg)", borderColor: "var(--green)" }}>
                <div className="flex items-start gap-2">
                  <Check size={16} strokeWidth={2.5} style={{ color: "var(--green)", marginTop: 2 }} />
                  <div className="text-xs sm:text-sm" style={{ color: "var(--green)" }}>
                    <div className="font-bold mb-1 text-sm sm:text-base">✓ 已收到申請，審核中</div>
                    <div>管理員核准後，重新整理頁面即可進入系統。</div>
                    <div className="mt-1 opacity-80">如需加快審核，請主動聯絡教練。</div>
                  </div>
                </div>
              </div>
              {ownerEmail && (
                <div className="text-[11px] mb-3 text-center" style={{ color: "var(--mute)" }}>
                  主管理員：<span className="num">{ownerEmail}</span>
                </div>
              )}
            </div>
          ) : (
            // 第一次：填表單
            <div>
              <div className="rounded-lg p-3 mb-4"
                   style={{ background: "var(--accent-bg)", border: "1px solid var(--accent)" }}>
                <div className="text-xs leading-relaxed" style={{ color: "var(--accent-2)" }}>
                  🔒 此系統僅限授權人員存取。請填寫資料以申請存取權限。
                </div>
                <div className="text-[11px] leading-relaxed mt-1.5" style={{ color: "var(--accent-2)" }}>
                  👪 若您是隊員家長，不需要申請，請直接聯絡教練，把這個 Google 信箱（{user.email}）綁定給您的孩子，之後重新登入即可。
                </div>
              </div>

              <div className="mb-3">
                <div className="text-[11px] tk-l mb-1" style={{ color: "var(--mute)" }}>
                  姓名 <span style={{ color: "var(--red)" }}>*</span>
                </div>
                <input type="text" value={name} onChange={e => setName(e.target.value)}
                       placeholder="王小明（家長）/ 李教練"
                       className="w-full px-3 py-2 rounded-md border-2 text-sm"
                       style={{ borderColor: "var(--line)", background: "var(--bg)" }} />
              </div>

              <div className="mb-4">
                <div className="text-[11px] tk-l mb-1" style={{ color: "var(--mute)" }}>
                  與泳隊關係（選填）
                </div>
                <input type="text" value={reason} onChange={e => setReason(e.target.value)}
                       placeholder="例：小鳳梨的家長"
                       className="w-full px-3 py-2 rounded-md border-2 text-sm"
                       style={{ borderColor: "var(--line)", background: "var(--bg)" }} />
              </div>

              <button onClick={submitRequest}
                      disabled={!name.trim() || submitting}
                      className="btn-tactile w-full px-4 py-3 rounded-lg font-medium"
                      style={{
                        background: name.trim() && !submitting ? "var(--accent-2)" : "var(--line)",
                        color: name.trim() && !submitting ? "#fff" : "var(--mute)",
                      }}>
                {submitting ? "送出中..." : "📨 送出申請"}
              </button>
            </div>
          )}

          <button onClick={() => signOut(auth)}
                  className="btn-tactile w-full mt-3 px-4 py-2 rounded-lg text-sm border-2"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)", background: "var(--panel)" }}>
            登出此帳號
          </button>
        </div>

        <div className="text-center text-[10px] tk-l" style={{ color: "var(--mute)" }}>
          BUILT FOR DAILY ROLL-CALL · 2026
        </div>
      </div>
    </div>
  );
}

// ============ 家長綁定（主管理員）============
function ParentBindingSection({ roster, bindings, setBindings, parentViews, logAction }) {
  const [open, setOpen] = useState(false);
  const [drafts, setDrafts] = useState({});
  const [bulk, setBulk] = useState("");
  const [msg, setMsg] = useState("");
  const people = useMemo(() => [...roster].sort((a, b) =>
    (b.grade - a.grade) || ((a.cls || 0) - (b.cls || 0)) || ((a.num || 0) - (b.num || 0)) || (a.seq - b.seq)), [roster]);
  const isEmail = (x) => /^[^\s@,;，]+@[^\s@,;，]+\.[^\s@,;，]+$/.test(x);
  const norm = (x) => String(x || "").trim().toLowerCase();
  const bound = (seq) => bindings[seq] || [];
  const totalBound = Object.values(bindings).reduce((n, a) => n + (a || []).length, 0);

  const save = async (next, label) => {
    const clean = {};
    Object.keys(next).forEach(k => {
      const arr = Array.from(new Set((next[k] || []).map(norm).filter(Boolean)));
      if (arr.length) clean[k] = arr;
    });
    try {
      await setBindings(clean);
      logAction("set_parent_bindings", { target: "data/parent_bindings", targetLabel: label });
      setMsg("✓ 已儲存"); setTimeout(() => setMsg(""), 2500);
      return true;
    } catch (e) {
      console.error(e); setMsg("儲存失敗，請稍後再試"); return false;
    }
  };
  const addEmail = async (p) => {
    const em = norm(drafts[p.seq]);
    if (!isEmail(em)) { setMsg("信箱格式不正確"); return; }
    if (bound(p.seq).includes(em)) { setDrafts(d => ({ ...d, [p.seq]: "" })); return; }
    const ok = await save({ ...bindings, [p.seq]: [...bound(p.seq), em] }, `綁定家長信箱 - ${p.name}`);
    if (ok) setDrafts(d => ({ ...d, [p.seq]: "" }));
  };
  const removeEmail = (p, em) => {
    save({ ...bindings, [p.seq]: bound(p.seq).filter(e => e !== em) }, `移除家長信箱 - ${p.name}`);
  };

  // 批次：每行「姓名, 信箱」或「座號, 信箱」（同名請改用座號；一位家長多個孩子就寫多行）
  const bulkPlan = useMemo(() => {
    const lines = bulk.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const ok = [], bad = [];
    lines.forEach(line => {
      const m = line.match(/[^\s,;，\t]+@[^\s,;，\t]+/);
      const email = m ? norm(m[0]) : "";
      const key = line.replace(m ? m[0] : "", "").replace(/[,;，\t]/g, " ").trim();
      if (!email || !isEmail(email) || !key) { bad.push({ line, why: "格式不符" }); return; }
      let hit = null;
      if (/^\d+$/.test(key)) hit = roster.filter(p => String(p.seq) === key);
      else hit = roster.filter(p => p.name === key);
      if (hit.length === 1) ok.push({ p: hit[0], email });
      else bad.push({ line, why: hit.length === 0 ? "找不到這位隊員" : "有同名，請改用序號" });
    });
    return { ok, bad };
  }, [bulk, roster]);
  const applyBulk = async () => {
    if (bulkPlan.ok.length === 0) return;
    const next = { ...bindings };
    bulkPlan.ok.forEach(({ p, email }) => { next[p.seq] = Array.from(new Set([...(next[p.seq] || []), email])); });
    const ok = await save(next, `批次綁定家長信箱（${bulkPlan.ok.length} 筆）`);
    if (ok) setBulk("");
  };

  return (
    <section className="rounded-2xl border-2 overflow-hidden" style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-4 py-3 text-left">
        <div className="flex items-center gap-2">
          <span className="display-cn text-base" style={{ color: "var(--ink)" }}>👪 家長綁定</span>
          <span className="text-[10px]" style={{ color: "var(--mute)" }}>已綁定 {totalBound} 個信箱</span>
        </div>
        <span style={{ color: "var(--mute)" }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div className="px-3 pb-4 sm:px-4 space-y-3">
          <div className="text-[11px] leading-relaxed" style={{ color: "var(--mute)" }}>
            填入家長的 Google 信箱後，家長用該帳號登入就會進入「家長專區」，只看得到自己孩子的出席，
            並可調整明天起 7 天的出席。一位家長有多個孩子，在每個孩子都填同一個信箱即可。
          </div>
          {msg && <div className="text-xs" style={{ color: msg.startsWith("✓") ? "var(--green)" : "var(--red)" }}>{msg}</div>}

          <div className="rounded-lg border p-2.5" style={{ borderColor: "var(--line)", background: "var(--bg)" }}>
            <div className="text-[11px] font-medium mb-1" style={{ color: "var(--ink-2)" }}>批次貼上（每行：姓名或序號，信箱）</div>
            <textarea value={bulk} onChange={e => setBulk(e.target.value)} rows={3}
                      placeholder={"選手01, parent1@gmail.com\n12, parent2@gmail.com"}
                      className="w-full px-2 py-1.5 rounded-md border text-xs num"
                      style={{ borderColor: "var(--line-strong)", background: "var(--panel)" }} />
            {bulk.trim() && (
              <div className="mt-1.5 text-xs flex flex-wrap items-center gap-2">
                <span style={{ color: "var(--green)" }}>可綁定 {bulkPlan.ok.length} 筆</span>
                {bulkPlan.bad.length > 0 && <span style={{ color: "var(--red)" }}>無法辨識 {bulkPlan.bad.length} 行：{bulkPlan.bad.slice(0, 3).map(b => `「${b.line}」${b.why}`).join("、")}</span>}
                <button onClick={applyBulk} disabled={bulkPlan.ok.length === 0}
                        className="btn-tactile ml-auto px-3 py-1 rounded-md text-xs font-medium"
                        style={{ background: bulkPlan.ok.length ? "var(--green)" : "var(--line)", color: bulkPlan.ok.length ? "#fff" : "var(--mute)" }}>
                  套用
                </button>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            {people.map(p => (
              <div key={p.seq} className="rounded-lg border px-2.5 py-2" style={{ borderColor: "var(--line)" }}>
                <div className="flex items-baseline gap-2">
                  <span className="num text-[10px]" style={{ color: "var(--mute)" }}>{pad(p.seq)}</span>
                  <span className="text-sm font-medium" style={{ color: "var(--ink)" }}>{p.name}</span>
                  <span className="num text-[10px]" style={{ color: "var(--mute)" }}>{p.cls}-{pad(p.num)}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {bound(p.seq).map(em => (
                    <span key={em} className="text-[11px] px-1.5 py-0.5 rounded flex items-center gap-1"
                          style={{ background: "var(--panel-2)", border: "1px solid var(--line-strong)" }}>
                      <span className="num">{em}</span>
                      {parentViews[em] && (parentViews[em].seqs || []).includes(p.seq)
                        ? <span title="已同步到家長端" style={{ color: "var(--green)" }}>✓</span>
                        : <span title="尚未同步（管理員開啟點名簿後會自動同步）" style={{ color: "var(--amber)" }}>…</span>}
                      <button onClick={() => removeEmail(p, em)} className="font-bold" style={{ color: "var(--red)" }} title="移除">×</button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-1.5 mt-1.5">
                  <input type="email" value={drafts[p.seq] || ""} placeholder="家長 Google 信箱"
                         onChange={e => setDrafts(d => ({ ...d, [p.seq]: e.target.value }))}
                         onKeyDown={e => { if (e.key === "Enter") addEmail(p); }}
                         className="flex-1 min-w-0 px-2 py-1 rounded-md border text-xs num"
                         style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
                  <button onClick={() => addEmail(p)} disabled={!(drafts[p.seq] || "").trim()}
                          className="btn-tactile px-2.5 py-1 rounded-md text-xs font-medium"
                          style={{ background: (drafts[p.seq] || "").trim() ? "var(--ink)" : "var(--line)", color: (drafts[p.seq] || "").trim() ? "var(--bg)" : "var(--mute)" }}>
                    ＋ 綁定
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

// ============ 家長專區 ============
const WEEKDAY_ZH = ["日", "一", "二", "三", "四", "五", "六"];
const fmtMD = (ds) => { const d = fromDateStr(ds); return `${d.getMonth() + 1}/${d.getDate()}（${WEEKDAY_ZH[d.getDay()]}）`; };
const PER_ZH = { am: "早訓", pm: "午訓" };

function ParentApp({ user, view, onSwitch, isOwner }) {
  const email = (user.email || "").toLowerCase();
  const children = view.children || [];
  const [sel, setSel] = useState(0);
  const [reqChanges, setReqChanges] = useState({});
  const [today, setToday] = useState(tpeDateStr(0));
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");
  const [recMonth, setRecMonth] = useState("");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+TC:wght@300;400;500;700;900&display=swap";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.innerHTML = CSS;
    document.head.appendChild(style);
    return () => {
      try { document.head.removeChild(link); } catch (e) {}
      try { document.head.removeChild(style); } catch (e) {}
    };
  }, []);
  useEffect(() => {
    const t = setInterval(() => setToday(p => { const n = tpeDateStr(0); return n === p ? p : n; }), 30000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const unsub = onSnapshot(doc(db, "teams", "longmen", "parent_requests", email), (snap) => {
      setReqChanges(snap.exists() ? (snap.data().changes || {}) : {});
    }, () => {});
    return unsub;
  }, [email]);

  const child = children[Math.min(sel, children.length - 1)];
  const win = useMemo(() => parentWindow(), [today]);
  const days = child.days || {};

  // 單一時段的有效狀態：{ s: 原表定, eff: 實際是否出席, tag: "leave"|"add"|null }
  const slotState = (ds, per) => {
    const slot = days[ds]?.[per];
    if (!slot) return null;
    const rv = reqChanges?.[ds]?.[child.seq]?.[per];
    const adjRaw = rv !== undefined ? ((rv === "leave" || rv === "add") ? rv : null) : (slot.j || null);
    const tag = (adjRaw === "leave" && slot.s === 1) ? "leave" : (adjRaw === "add" && slot.s === 0) ? "add" : null;
    const eff = slot.s === 1 ? (tag === "leave" ? 0 : 1) : (tag === "add" ? 1 : 0);
    return { slot, eff, tag };
  };

  const setSlot = async (ds, per, value) => {
    if (!win.includes(ds)) return;
    setErr(""); setBusy(`${ds}${per}`);
    try {
      await setDoc(doc(db, "teams", "longmen", "parent_requests", email), {
        email,
        changes: { [ds]: { [child.seq]: { [per]: value } } },
        updatedAt: serverTimestamp(),
      }, { merge: true });
    } catch (e) {
      console.error(e);
      setErr("儲存失敗：可能已超過修改時間（前一天 24:00 截止），或網路不穩，請重新整理後再試。");
    }
    setBusy("");
  };
  const toggle = (ds, per) => {
    const st = slotState(ds, per);
    if (!st || st.slot.c) return;
    if (st.slot.s === 1) setSlot(ds, per, st.eff ? "leave" : null);
    else setSlot(ds, per, st.eff ? null : "add");
  };

  const stt = child.stats || { att: 0, total: 0, min: 0, weeks: 0, toAtt: 0, toTotal: 0 };
  const below = stt.att < stt.min;
  const toLow = stt.toTotal > 0 && stt.total > 0 && (stt.toAtt / stt.toTotal) < (stt.min / stt.total);   // 至今出席率低於「最低次數 ÷ 總次數」
  // 學期每日紀錄：學期第一天～今天（不含休息日），依月份分頁
  const recDays = Object.keys(days).filter(ds => ds <= today && !days[ds].o && (!view.sem?.start || ds >= view.sem.start)).sort();
  const recMonths = Array.from(new Set(recDays.map(ds => ds.slice(0, 7))));
  const curMonth = recMonths.includes(recMonth) ? recMonth : (recMonths.includes(today.slice(0, 7)) ? today.slice(0, 7) : recMonths[recMonths.length - 1]);
  const monthDays = recDays.filter(ds => ds.slice(0, 7) === curMonth).reverse();
  const slotText = (ds, per) => {
    const st = slotState(ds, per);
    if (!st || st.slot.c) return { txt: "停練", col: "var(--mute)", hit: 0 };
    const a = st.slot.a;
    if (a === "p") return { txt: "✓ 出席", col: "var(--green)", hit: 1 };
    if (a === "l") return { txt: "✓ 遲到", col: "#E07B30", hit: 1 };
    if (a === "x") return st.eff ? { txt: "✗ 未到", col: "var(--red)", hit: 0 } : { txt: "請假", col: "var(--mute)", hit: 0 };
    if (st.tag === "leave") return { txt: "臨時請假", col: "var(--amber)", hit: 0 };
    if (st.eff) return { txt: ds === today ? "待點名" : "無紀錄", col: "var(--mute)", hit: 0 };
    return { txt: "—", col: "var(--mute)", hit: 0 };
  };
  const monthHits = monthDays.reduce((n, ds) => n + slotText(ds, "am").hit + slotText(ds, "pm").hit, 0);

  const card = { background: "var(--panel)", borderColor: "var(--line)" };

  return (
    <div className="att-root w-full min-h-screen">
      <div className="max-w-xl mx-auto px-3 sm:px-4 py-5 space-y-4">
        <header className="flex items-center gap-3">
          <TeamBadge size={44} />
          <div className="flex-1 min-w-0">
            <div className="display-cn text-lg" style={{ color: "var(--ink)" }}>龍門泳隊 · 家長專區</div>
            <div className="num text-[11px] truncate" style={{ color: "var(--mute)" }}>{user.email}</div>
          </div>
          {onSwitch && (
            <button onClick={onSwitch} className="btn-tactile px-3 py-1.5 rounded-md text-xs font-medium border-2"
                    style={{ borderColor: "var(--accent-2)", color: "#fff", background: "var(--accent-2)" }}>⇄ 點名管理</button>
          )}
          <button onClick={() => signOut(auth)} className="btn-tactile px-3 py-1.5 rounded-md text-xs border-2"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)", background: "var(--panel)" }}>登出</button>
        </header>

        {children.length > 1 && (
          <div className="flex gap-2 flex-wrap">
            {children.map((c, i) => (
              <button key={c.seq} onClick={() => setSel(i)}
                      className="btn-tactile px-3 py-1.5 rounded-full text-sm font-medium border-2"
                      style={{ borderColor: i === sel ? "var(--accent-2)" : "var(--line)", background: i === sel ? "var(--accent-2)" : "var(--panel)", color: i === sel ? "#fff" : "var(--ink)" }}>
                {c.name}
              </button>
            ))}
          </div>
        )}

        {/* 學期出席 */}
        <section className="rounded-2xl border-2 p-4" style={card}>
          <div className="flex items-baseline justify-between">
            <div className="display-cn text-base" style={{ color: "var(--ink)" }}>{child.name} 的學期出席</div>
            <div className="num text-[10px]" style={{ color: "var(--mute)" }}>{view.sem?.start} ～ {view.sem?.end}</div>
          </div>
          <div className="mt-2">
            <div className="text-[11px]" style={{ color: "var(--mute)" }}>至今（已出席 / 可練習總次數）</div>
            {stt.toTotal === undefined ? (
              <div className="text-sm py-1" style={{ color: "var(--amber)" }}>資料更新中，教練開啟點名簿後會自動更新，請稍後重新整理。</div>
            ) : (
              <div className="flex items-end gap-3">
                <div className="num text-4xl font-bold" style={{ color: toLow ? "var(--red)" : "var(--ink)" }}>
                  {stt.toAtt}<span className="text-xl" style={{ color: "var(--mute)" }}>/{stt.toTotal}</span>
                </div>
                <div className="num text-lg pb-1" style={{ color: toLow ? "var(--red)" : "var(--ink)" }}>{semPct(stt.toAtt, stt.toTotal)}</div>
              </div>
            )}
            {isOwner && toLow && stt.toTotal > 0 && (
              <div className="text-xs mt-0.5" style={{ color: "var(--red)" }}>
                低於整學期最低要求的比例（{semPct(stt.min, stt.total)}）
              </div>
            )}
          </div>
          <div className="mt-3 pt-3 border-t" style={{ borderColor: "var(--line)" }}>
            <div className="text-[11px]" style={{ color: "var(--mute)" }}>整學期（已出席 / 整學期可練習總次數）</div>
            <div className="flex items-end gap-3">
              <div className="num text-2xl font-bold" style={{ color: below ? "var(--red)" : "var(--green)" }}>
                {stt.att}<span className="text-base" style={{ color: "var(--mute)" }}>/{stt.total}</span>
              </div>
              <div className="num text-base pb-0.5" style={{ color: below ? "var(--red)" : "var(--green)" }}>{semPct(stt.att, stt.total)}</div>
            </div>
            {isOwner && (
              <div className="text-xs mt-1" style={{ color: below ? "var(--red)" : "var(--mute)" }}>
                每週至少 {MIN_PER_WEEK} 次，本學期共 {stt.weeks} 週，最低 {stt.min} 次
                {below ? `（目前差 ${stt.min - stt.att} 次）` : "　✓ 已達標"}
              </div>
            )}
          </div>
        </section>

        {/* 未來一週調整 */}
        <section className="rounded-2xl border-2 p-4" style={card}>
          <div className="display-cn text-base" style={{ color: "var(--ink)" }}>未來 7 天出席（可調整）</div>
          <div className="text-[11px] mt-0.5 mb-2" style={{ color: "var(--mute)" }}>
            點一下時段即可切換。每一天的修改截止時間是「前一天晚上 24:00」，之後就不能再改。
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] mb-3" style={{ color: "var(--ink-2)" }}>
            <span><span style={{ color: "var(--green)" }}>●</span> 表定出席</span>
            <span><span style={{ color: "var(--blue)" }}>＋</span> 前日登記出席（補訓出席）</span>
            <span><span style={{ color: "var(--amber)" }}>○</span> 臨時請假</span>
            <span><span style={{ color: "var(--mute)" }}>○</span> 未排課</span>
          </div>
          {err && <div className="text-xs mb-2" style={{ color: "var(--red)" }}>{err}</div>}
          <div className="space-y-2">
            {win.map(ds => {
              const day = days[ds];
              return (
                <div key={ds} className="rounded-xl border px-3 py-2" style={{ borderColor: "var(--line)" }}>
                  <div className="text-sm font-medium mb-1.5" style={{ color: "var(--ink)" }}>
                    {fmtMD(ds)}{ds === tpeDateStr(1) && <span className="text-[10px] ml-2" style={{ color: "var(--amber)" }}>今晚 24:00 截止</span>}
                  </div>
                  {!day ? (
                    <div className="text-xs" style={{ color: "var(--mute)" }}>資料尚未更新，請稍後再看</div>
                  ) : day.o ? (
                    <div className="text-xs" style={{ color: "var(--mute)" }}>當日無訓練</div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {["am", "pm"].map(per => {
                        const st = slotState(ds, per);
                        const c = st.slot.c;
                        let label, bg, fg, bd;
                        if (c) { label = "停練"; bg = "transparent"; fg = "var(--mute)"; bd = "var(--line)"; }
                        else if (st.tag === "add") { label = "＋ 前日登記出席（補訓出席）"; bg = "var(--blue)"; fg = "#fff"; bd = "var(--blue)"; }
                        else if (st.tag === "leave") { label = "○ 臨時請假"; bg = "var(--amber-bg)"; fg = "#5C4810"; bd = "var(--amber)"; }
                        else if (st.slot.s === 1) { label = "● 表定出席"; bg = "var(--green)"; fg = "#fff"; bd = "var(--green)"; }
                        else { label = "○ 未排課"; bg = "transparent"; fg = "var(--mute)"; bd = "var(--line-strong)"; }
                        return (
                          <button key={per} onClick={() => toggle(ds, per)} disabled={!!c || busy === `${ds}${per}`}
                                  className="btn-tactile rounded-lg border-2 px-2 py-2 text-left"
                                  style={{ background: bg, color: fg, borderColor: bd, opacity: busy === `${ds}${per}` ? 0.6 : 1 }}>
                            <div className="text-[11px] opacity-80">{PER_ZH[per]}{!c && st.slot.v ? `・${st.slot.v}` : ""}</div>
                            <div className="text-sm font-bold">{label}</div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 學期每日紀錄 */}
        <section className="rounded-2xl border-2 p-4" style={card}>
          <div className="display-cn text-base mb-2" style={{ color: "var(--ink)" }}>{child.name} 的每日出席紀錄</div>
          {recMonths.length === 0 ? (
            <div className="text-xs" style={{ color: "var(--mute)" }}>目前沒有紀錄</div>
          ) : (
            <>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {recMonths.map(m => (
                  <button key={m} onClick={() => setRecMonth(m)}
                          className="btn-tactile px-2.5 py-1 rounded-full text-xs font-medium border-2"
                          style={{ borderColor: m === curMonth ? "var(--accent-2)" : "var(--line)", background: m === curMonth ? "var(--accent-2)" : "var(--panel)", color: m === curMonth ? "#fff" : "var(--ink)" }}>
                    {Number(m.slice(5, 7))}月
                  </button>
                ))}
              </div>
              <div className="text-xs mb-2" style={{ color: "var(--mute)" }}>
                {Number(curMonth.slice(5, 7))} 月出席 <span className="num font-bold" style={{ color: "var(--ink)" }}>{monthHits}</span> 次
              </div>
              <div className="space-y-1.5">
                {monthDays.map(ds => (
                  <div key={ds} className="flex items-center gap-2 text-sm">
                    <span className="num w-24 shrink-0 text-xs" style={{ color: "var(--ink-2)" }}>{fmtMD(ds)}</span>
                    {["am", "pm"].map(per => {
                      const t = slotText(ds, per);
                      const st = slotState(ds, per);
                      return (
                        <span key={per} className="text-[12px] flex-1" style={{ color: t.col }}>
                          {PER_ZH[per]} {t.txt}{st && st.tag === "add" && st.slot.a ? "（臨時）" : ""}
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        <div className="text-center text-[10px] tk-l" style={{ color: "var(--mute)" }}>
          資料由教練點名後自動更新{view.updatedAt ? `（最近更新 ${new Date(view.updatedAt).toLocaleString("zh-TW", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}）` : ""}
        </div>
      </div>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center gap-3">
      <RefreshCw size={28} strokeWidth={2.5} className="animate-spin" style={{ color: "var(--accent-2)" }} />
      <span className="text-xs tk-l" style={{ color: "var(--mute)" }}>
        LOADING...
      </span>
    </div>
  );
}

// ============ SYNC STATUS BADGE ============
function SyncStatusBadge({ status, lastSaveTime }) {
  const cfg = {
    connecting: { Ic: RefreshCw, txt: "連線中…", color: "var(--mute)", spin: true },
    synced:     { Ic: Cloud,     txt: lastSaveTime ? `已同步` : "已連線", color: "var(--accent-text)", spin: false },
    saving:     { Ic: RefreshCw, txt: "儲存中…", color: "var(--amber)", spin: true },
    error:      { Ic: CloudOff,  txt: "同步失敗",  color: "var(--red)", spin: false },
  };
  const { Ic, txt, color, spin } = cfg[status] || cfg.connecting;
  return (
    <div className="flex items-center gap-1.5 text-xs" style={{ color }}>
      <Ic size={13} strokeWidth={2.5} className={spin ? "animate-spin" : ""} />
      <span className="font-medium">{txt}</span>
      {status === "synced" && lastSaveTime && (
        <span className="num text-[10px] opacity-60">
          · {new Date(lastSaveTime).toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" })}
        </span>
      )}
    </div>
  );
}

// ============ MANAGEMENT VIEW ============
function ManagementView({ user, config, setConfig, isOwner, isAdmin, noAdminsYet, logAction, parentBindings, setParentBindings, parentViews }) {
  const { roster, setRoster } = useRoster();
  const [editingPerson, setEditingPerson] = useState(null);
  const [editingSch, setEditingSch] = useState(null);
  const [adding, setAdding] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [showDeleted, setShowDeleted] = useState(false);
  const [deletedPersons, setDeletedPersons] = useState([]);
  const [importingSch, setImportingSch] = useState(false);

  // 訂閱軟刪除集合
  useEffect(() => {
    if (!isOwner && !isAdmin) return;
    const ref = doc(db, "teams", "longmen", "data", "deleted_persons");
    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists() && Array.isArray(snap.data().value)) {
        setDeletedPersons(snap.data().value);
      } else {
        setDeletedPersons([]);
      }
    });
    return unsub;
  }, [isOwner, isAdmin]);

  // CASE 1: No admins yet → bootstrap
  if (noAdminsYet) {
    return <BootstrapAdminPrompt user={user} setConfig={setConfig} logAction={logAction} />;
  }

  // CASE 2: Not admin → read-only
  if (!isAdmin) {
    return <ReadOnlyManagement roster={roster}
                                ownerEmail={config.owner}
                                adminEmails={config.admins || []}
                                userEmail={user.email} />;
  }

  // CASE 3: Admin → full edit
  const sortedRoster = [...roster].sort((a, b) => a.seq - b.seq);

  // ===== 匯出隊員名單 =====
  const exportRoster = () => {
    const wb = XLSX.utils.book_new();

    // ========== Sheet 1: 基本資料 ==========
    const basicData = sortedRoster.map(p => ({
      "序號": p.seq,
      "班級": p.cls,
      "座號": p.num,
      "姓名": p.name,
      "年級": GRADE_NAMES[p.grade],
    }));
    const ws1 = XLSX.utils.json_to_sheet(basicData);
    ws1["!cols"] = [
      { wch: 6 }, { wch: 8 }, { wch: 6 }, { wch: 12 }, { wch: 8 },
    ];
    XLSX.utils.book_append_sheet(wb, ws1, "基本資料");

    // ========== Sheet 2: 訓練表（每場勾選） ==========
    const schData = sortedRoster.map(p => ({
      "序號": p.seq,
      "班級": p.cls,
      "座號": p.num,
      "姓名": p.name,
      "年級": GRADE_NAMES[p.grade],
      "週一早": p.sch[0] === 1 ? "✓" : "",
      "週一午": p.sch[1] === 1 ? "✓" : "",
      "週二早": p.sch[2] === 1 ? "✓" : "",
      "週二午": p.sch[3] === 1 ? "✓" : "",
      "週三早": p.sch[4] === 1 ? "✓" : "",
      "週三午": p.sch[5] === 1 ? "✓" : "",
      "週四早": p.sch[6] === 1 ? "✓" : "",
      "週四午": p.sch[7] === 1 ? "✓" : "",
      "週五早": p.sch[8] === 1 ? "✓" : "",
      "週五午": p.sch[9] === 1 ? "✓" : "",
      "週六早": p.sch[10] === 1 ? "✓" : "",
      "週六午": p.sch[11] === 1 ? "✓" : "",
      "週訓練數": p.sch.filter(x => x === 1).length,
    }));
    const ws2 = XLSX.utils.json_to_sheet(schData);
    ws2["!cols"] = [
      { wch: 6 }, { wch: 8 }, { wch: 6 }, { wch: 12 }, { wch: 8 },
      { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 6 },
      { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 6 }, { wch: 6 },
      { wch: 9 },
    ];
    XLSX.utils.book_append_sheet(wb, ws2, "訓練表");

    // ========== Sheet 3: 訓練表（簡潔版） ==========
    const dayLabels = ["一", "二", "三", "四", "五", "六"];
    const schSimpleData = sortedRoster.map(p => {
      const amDays = [];
      const pmDays = [];
      for (let i = 0; i < 6; i++) {
        if (p.sch[i * 2] === 1) amDays.push(dayLabels[i]);
        if (p.sch[i * 2 + 1] === 1) pmDays.push(dayLabels[i]);
      }
      return {
        "序號": p.seq,
        "班級": p.cls,
        "座號": p.num,
        "姓名": p.name,
        "年級": GRADE_NAMES[p.grade],
        "早訓日": amDays.length > 0 ? amDays.join("、") : "—",
        "午訓日": pmDays.length > 0 ? pmDays.join("、") : "—",
        "早訓場數": amDays.length,
        "午訓場數": pmDays.length,
        "週總場數": amDays.length + pmDays.length,
      };
    });
    const ws3 = XLSX.utils.json_to_sheet(schSimpleData);
    ws3["!cols"] = [
      { wch: 6 }, { wch: 8 }, { wch: 6 }, { wch: 12 }, { wch: 8 },
      { wch: 18 }, { wch: 18 }, { wch: 9 }, { wch: 9 }, { wch: 9 },
    ];
    XLSX.utils.book_append_sheet(wb, ws3, "訓練表（簡潔版）");

    // ========== Sheet 4: 年級彙整 ==========
    const gradeData = [];
    [9, 8, 7].forEach(g => {
      const list = sortedRoster.filter(p => p.grade === g);
      list.forEach(p => {
        gradeData.push({
          "年級": GRADE_NAMES[g],
          "序號": p.seq,
          "班級": p.cls,
          "座號": p.num,
          "姓名": p.name,
          "週訓練數": p.sch.filter(x => x === 1).length,
        });
      });
      // 該年級小計
      gradeData.push({
        "年級": `─ ${GRADE_NAMES[g]}小計 ─`,
        "序號": "",
        "班級": "",
        "座號": "",
        "姓名": `共 ${list.length} 人`,
        "週訓練數": list.reduce((a, p) => a + p.sch.filter(x => x === 1).length, 0),
      });
      gradeData.push({}); // 空行分隔
    });
    // 總計
    gradeData.push({
      "年級": "─ 全隊合計 ─",
      "序號": "",
      "班級": "",
      "座號": "",
      "姓名": `共 ${sortedRoster.length} 人`,
      "週訓練數": sortedRoster.reduce((a, p) => a + p.sch.filter(x => x === 1).length, 0),
    });
    const ws4 = XLSX.utils.json_to_sheet(gradeData);
    ws4["!cols"] = [
      { wch: 14 }, { wch: 6 }, { wch: 8 }, { wch: 6 }, { wch: 14 }, { wch: 9 },
    ];
    XLSX.utils.book_append_sheet(wb, ws4, "年級彙整");

    // 檔名加日期
    const today = new Date();
    const dateStr = `${today.getFullYear()}${pad(today.getMonth() + 1)}${pad(today.getDate())}`;
    XLSX.writeFile(wb, `龍門泳隊_隊員名單_${dateStr}.xlsx`);

    // 編輯紀錄
    if (logAction) {
      logAction({
        action: "export_roster",
        target: "roster",
        targetLabel: `匯出隊員名單（${sortedRoster.length} 人）`,
        before: null,
        after: { count: sortedRoster.length, format: "xlsx" },
      });
    }
  };

  const updatePerson = (seq, patch, originalPerson) => {
    setRoster(prev => prev.map(p => p.seq === seq ? { ...p, ...patch } : p), {
      logAction: "edit_person",
      logPayload: {
        target: `person/${seq}`,
        targetLabel: `編輯隊員 - ${originalPerson?.name || `#${seq}`}`,
        before: originalPerson,
        after: { ...originalPerson, ...patch },
      },
    });
  };

  const softDeletePerson = (person) => {
    // 1) 從 roster 移除
    setRoster(prev => prev.filter(p => p.seq !== person.seq), {
      logAction: "delete_person",
      logPayload: {
        target: `person/${person.seq}`,
        targetLabel: `軟刪除隊員 - ${person.name}`,
        before: person,
        note: `30 天內可由主管理員還原`,
      },
    });
    // 2) 加進 deleted_persons + 加 deletedAt
    const ref = doc(db, "teams", "longmen", "data", "deleted_persons");
    const newList = [
      ...deletedPersons,
      { ...person, deletedAt: Date.now(), deletedBy: user.email },
    ];
    setDoc(ref, { value: newList, updatedAt: Date.now() }).catch(console.error);
    setConfirmDelete(null);
  };

  const restorePerson = (person) => {
    // 1) 加回 roster（避免 seq 重複，重新分配最大 seq+1）
    const exists = roster.find(p => p.seq === person.seq);
    let newSeq = person.seq;
    if (exists) {
      newSeq = Math.max(...roster.map(p => p.seq), 0) + 1;
    }
    const restored = { ...person, seq: newSeq };
    delete restored.deletedAt;
    delete restored.deletedBy;
    setRoster(prev => [...prev, restored], {
      logAction: "restore_person",
      logPayload: {
        target: `person/${newSeq}`,
        targetLabel: `還原隊員 - ${person.name}`,
        after: restored,
      },
    });
    // 2) 從 deleted_persons 移除
    const ref = doc(db, "teams", "longmen", "data", "deleted_persons");
    const newList = deletedPersons.filter(p => p.seq !== person.seq);
    setDoc(ref, { value: newList, updatedAt: Date.now() }).catch(console.error);
  };

  const permanentlyDelete = (person) => {
    const ref = doc(db, "teams", "longmen", "data", "deleted_persons");
    const newList = deletedPersons.filter(p => p.seq !== person.seq);
    setDoc(ref, { value: newList, updatedAt: Date.now() }).catch(console.error);
    logAction("permanent_delete_person", {
      target: `person/${person.seq}`,
      targetLabel: `永久刪除隊員 - ${person.name}`,
      before: person,
    });
  };

  // 批次套用匯入的課表（一次寫入，留一筆稽核紀錄）
  const applyImportedSch = (items) => {
    if (!items || items.length === 0) { setImportingSch(false); return; }
    const map = {};
    items.forEach(m => { map[m.person.seq] = m.newSch; });
    setRoster(prev => prev.map(p => map[p.seq] ? { ...p, sch: map[p.seq] } : p), {
      logAction: "import_schedule",
      logPayload: {
        target: "roster/sch",
        targetLabel: `批次匯入課表（${items.length} 人）：${items.map(m => m.person.name).join("、")}`,
        before: Object.fromEntries(items.map(m => [m.person.seq, m.oldSch])),
        after: Object.fromEntries(items.map(m => [m.person.seq, m.newSch])),
      },
    });
    setImportingSch(false);
  };

  const addPerson = (newP) => {
    const maxSeq = roster.reduce((m, p) => Math.max(m, p.seq), 0);
    const newPerson = { ...newP, seq: maxSeq + 1 };
    setRoster(prev => [...prev, newPerson], {
      logAction: "add_person",
      logPayload: {
        target: `person/${newPerson.seq}`,
        targetLabel: `新增隊員 - ${newPerson.name}`,
        after: newPerson,
      },
    });
  };

  const grouped = [9, 8, 7].map(g => ({
    grade: g, label: GRADE_NAMES[g],
    members: sortedRoster.filter(p => p.grade === g),
  })).filter(g => g.members.length > 0);

  return (
    <div className="space-y-4">
      {/* 主管理員徽章 */}
      {isOwner && (
        <div className="rounded-xl px-4 py-2 flex items-center gap-2 border-2"
             style={{ background: "var(--accent-2)", borderColor: "var(--accent-2)", color: "#fff" }}>
          <Crown size={14} strokeWidth={2.5} style={{ color: "#F6C53C" }} />
          <span className="text-xs font-medium">你是主管理員</span>
          <span className="text-[10px] opacity-70">· 可編輯任何日期 · 可查看編輯紀錄 · 可永久刪除</span>
        </div>
      )}

      {/* 待審核申請（owner 才能看） */}
      {isOwner && (
        <PendingApprovalSection config={config} setConfig={setConfig}
                                 user={user} logAction={logAction} />
      )}

      {/* 場地名稱（主管理員） */}
      {isOwner && (
        <VenueNameSection config={config} setConfig={setConfig} logAction={logAction} />
      )}

      {/* 家長綁定（主管理員） */}
      {isOwner && (
        <ParentBindingSection roster={roster} bindings={parentBindings || {}} setBindings={setParentBindings}
                              parentViews={parentViews || {}} logAction={logAction} />
      )}

      {/* Admin section */}
      <AdminListSection user={user} config={config} setConfig={setConfig}
                         isOwner={isOwner} logAction={logAction} />

      {/* Viewers section */}
      <ViewerListSection config={config} setConfig={setConfig}
                          user={user} isOwner={isOwner} logAction={logAction} />

      {/* Header */}
      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--accent-2)" }}>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="text-[10px] sm:text-xs tk-x mb-1" style={{ color: "var(--mute)" }}>
              MANAGEMENT · 隊員 / 課表管理
            </div>
            <div className="display-cn text-xl sm:text-2xl" style={{ color: "var(--accent-2)" }}>
              共 <span className="num">{roster.length}</span> 位隊員
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={exportRoster}
                    className="btn-tactile flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg border-2 font-medium text-sm"
                    style={{ borderColor: "var(--line-strong)", background: "var(--panel)", color: "var(--ink-2)" }}>
              <Download size={14} strokeWidth={2.5} />
              匯出名單
            </button>
            <button onClick={() => setImportingSch(true)}
                    className="btn-tactile flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg border-2 font-medium text-sm"
                    style={{ borderColor: "var(--line-strong)", background: "var(--panel)", color: "var(--ink-2)" }}>
              <Upload size={14} strokeWidth={2.5} />
              匯入課表
            </button>
            <button onClick={() => setAdding(true)}
                    className="btn-tactile flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg border-2 font-medium text-sm"
                    style={{ borderColor: "var(--accent-2)", background: "var(--accent-2)", color: "#fff" }}>
              <Plus size={16} strokeWidth={2.5} />
              新增隊員
            </button>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t text-xs leading-relaxed"
             style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}>
          <span className="font-medium">提示：</span>
          所有編輯都會被自動記錄。刪除隊員會先進入「已軟刪除」區，30 天內可由主管理員還原。
        </div>
      </section>

      {/* 軟刪除區（管理員都可看到，但只有主管理員能永久刪除） */}
      {deletedPersons.length > 0 && (
        <section className="rounded-2xl border-2 overflow-hidden"
                 style={{ borderColor: "var(--line-strong)" }}>
          <button onClick={() => setShowDeleted(s => !s)}
                  className="w-full flex items-center justify-between px-4 py-3"
                  style={{ background: "var(--panel-2)" }}>
            <div className="flex items-center gap-2">
              <Trash2 size={14} strokeWidth={2.5} style={{ color: "var(--mute)" }} />
              <span className="text-sm font-medium" style={{ color: "var(--ink)" }}>
                已軟刪除（{deletedPersons.length} 位）
              </span>
            </div>
            <ChevronRight size={14} strokeWidth={2.5}
                          style={{ color: "var(--mute)", transform: showDeleted ? "rotate(90deg)" : "none" }} />
          </button>
          {showDeleted && (
            <div className="p-3 space-y-2" style={{ background: "var(--panel)" }}>
              {deletedPersons.map(p => (
                <div key={p.seq} className="flex items-center gap-2 p-2 rounded border"
                     style={{ borderColor: "var(--line)", background: "var(--panel-2)" }}>
                  <span className="num text-xs" style={{ color: "var(--mute)" }}>{pad(p.seq)}</span>
                  <span className="font-medium text-sm flex-1" style={{ color: "var(--ink)" }}>{p.name}</span>
                  <span className="num text-[10px]" style={{ color: "var(--mute)" }}>{p.cls}-{pad(p.num)}</span>
                  <span className="text-[10px]" style={{ color: "var(--mute)" }}>
                    {new Date(p.deletedAt).toLocaleDateString("zh-TW")} 由 {p.deletedBy}
                  </span>
                  <button onClick={() => restorePerson(p)}
                          className="btn-tactile flex items-center gap-1 px-2 py-1 rounded text-xs border"
                          style={{ borderColor: "var(--accent)", color: "var(--accent-2)", background: "var(--accent-bg)" }}>
                    <Undo2 size={11} strokeWidth={2.5} />
                    還原
                  </button>
                  {isOwner && (
                    <button onClick={() => {
                              if (confirm(`永久刪除 ${p.name}？此動作無法復原。`)) permanentlyDelete(p);
                            }}
                            className="btn-tactile flex items-center px-2 py-1 rounded text-xs border"
                            style={{ borderColor: "var(--red)", color: "var(--red)" }}>
                      <Trash2 size={11} strokeWidth={2.5} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Roster list */}
      {grouped.map(g => (
        <section key={g.grade}>
          <div className="flex items-center gap-2 mb-2 px-1">
            <div className="w-1.5 h-7" style={{ background: "var(--accent-2)" }} />
            <h2 className="display-cn text-lg sm:text-xl" style={{ color: "var(--ink)" }}>{g.label}</h2>
            <div className="num text-xs" style={{ color: "var(--mute)" }}>{g.members.length} 人</div>
            <div className="flex-1 border-b border-dashed" style={{ borderColor: "var(--line-strong)" }} />
          </div>
          <div className="space-y-2">
            {g.members.map(m => (
              <ManagementRow key={m.seq} m={m}
                             onEditInfo={() => setEditingPerson(m)}
                             onEditSch={() => setEditingSch(m)}
                             onDelete={() => setConfirmDelete(m)} />
            ))}
          </div>
        </section>
      ))}

      {editingPerson && (
        <EditPersonModal person={editingPerson}
                         onSave={(patch) => { updatePerson(editingPerson.seq, patch, editingPerson); setEditingPerson(null); }}
                         onCancel={() => setEditingPerson(null)} />
      )}
      {importingSch && (
        <ImportScheduleModal roster={roster}
                             onApply={applyImportedSch}
                             onCancel={() => setImportingSch(false)} />
      )}
      {editingSch && (
        <EditScheduleModal person={editingSch}
                           onSave={(sch) => { updatePerson(editingSch.seq, { sch }, editingSch); setEditingSch(null); }}
                           onCancel={() => setEditingSch(null)} />
      )}
      {adding && (
        <EditPersonModal person={{ name: "", cls: "", num: "", grade: 7, sch: [0,0,0,0,0,0,0,0,0,0,0,0] }}
                         isNew={true}
                         onSave={(patch) => { addPerson(patch); setAdding(false); }}
                         onCancel={() => setAdding(false)} />
      )}
      {confirmDelete && (
        <ConfirmDeleteModal person={confirmDelete}
                            onConfirm={() => softDeletePerson(confirmDelete)}
                            onCancel={() => setConfirmDelete(null)} />
      )}
    </div>
  );
}

// ============ ADMIN BOOTSTRAP / READ-ONLY / ADMIN MGMT ============
// ============ 場地名稱設定（主管理員） ============
function VenueNameSection({ config, setConfig, logAction }) {
  const saved0 = config?.venueNames || {};
  const savedDef = cleanVName(saved0.yongyun) || DEFAULT_YONGYUN_LABEL;
  const savedRanges = Array.isArray(saved0.ranges) ? saved0.ranges.map(r => ({ start: r.start || "", end: r.end || r.start || "", name: r.name || "" })) : [];
  const [def, setDef] = useState(savedDef);
  const [ranges, setRanges] = useState(savedRanges);
  const [savedFlag, setSavedFlag] = useState(false);
  const sig = JSON.stringify([savedDef, savedRanges]);
  useEffect(() => { setDef(savedDef); setRanges(savedRanges); }, [sig]);

  const cleanedRanges = ranges.map(r => ({ start: r.start, end: r.end || r.start, name: r.name.trim() }));
  const rowOk = (r) => r.start && r.end && r.name && r.start <= r.end;
  const allOk = cleanedRanges.every(rowOk);
  const draftSig = JSON.stringify([def.trim() || DEFAULT_YONGYUN_LABEL, cleanedRanges]);
  const dirty = draftSig !== sig && allOk && def.trim().length > 0;

  const setRow = (i, patch) => setRanges(rs => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const save = () => {
    if (!dirty) return;
    const next = { yongyun: def.trim(), ranges: cleanedRanges };
    setConfig(prev => ({ ...prev, venueNames: next }));
    logAction("rename_venue", {
      target: "config/venueNames",
      targetLabel: "場地名稱／日期區間規則",
      before: { yongyun: savedDef, ranges: savedRanges },
      after: next,
    });
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 2500);
  };
  const inputStyle = { border: "1px solid var(--line-strong)", background: "var(--panel-2)", color: "var(--ink)" };
  return (
    <section className="rounded-2xl p-4 sm:p-5 border-2"
             style={{ background: "var(--panel)", borderColor: VENUES.yongyun.color }}>
      <div className="text-[10px] sm:text-xs tk-x mb-1" style={{ color: "var(--mute)" }}>
        VENUE NAME · 外練場地名稱
      </div>
      <div className="text-sm mb-3" style={{ color: "var(--ink-2)" }}>
        外練場地（週六／加練）的名稱會依日期決定：<b>單日設定</b>（到「行事曆」點那一天）優先，
        其次是下面的<b>日期區間</b>，都沒有就用<b>預設名稱</b>。如果臨時換到別的場地，在「行事曆」點那一天選「其他」，名稱自己寫（可勾收費）。名稱只影響顯示，過去的紀錄與費用計算不受影響，區間以外的日子維持原名稱。
      </div>

      <div className="text-[11px] mb-1" style={{ color: "var(--mute)" }}>預設名稱</div>
      <div className="flex items-center gap-2 flex-wrap mb-4">
        <input type="text" value={def} maxLength={8} onChange={e => setDef(e.target.value)}
               placeholder="例如：永運" className="px-3 py-2 rounded-md text-sm" style={{ ...inputStyle, width: 140 }} />
        {["永運", "師大", "松運"].map(n => (
          <button key={n} onClick={() => setDef(n)}
                  className="btn-tactile px-2.5 py-1 rounded-md border text-[11px]"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)", background: "var(--panel-2)" }}>
            {n}
          </button>
        ))}
      </div>

      <div className="text-[11px] mb-1" style={{ color: "var(--mute)" }}>
        日期區間（範圍較小的優先；例：12/13～5/31 = 師大，另加 12/25～12/25 = 松運）
      </div>
      {ranges.length === 0 && (
        <div className="text-xs mb-2" style={{ color: "var(--mute)" }}>尚未設定區間。</div>
      )}
      <div className="space-y-2 mb-2">
        {ranges.map((r, i) => {
          const c = cleanedRanges[i];
          const bad = !rowOk(c);
          return (
            <div key={i} className="flex items-center gap-1.5 flex-wrap p-2 rounded-lg"
                 style={{ background: "var(--panel-2)", border: bad ? "1px solid var(--red)" : "1px solid var(--line)" }}>
              <input type="date" value={r.start} onChange={e => setRow(i, { start: e.target.value })}
                     className="px-2 py-1.5 rounded-md text-xs" style={inputStyle} />
              <span className="text-xs" style={{ color: "var(--mute)" }}>～</span>
              <input type="date" value={r.end} onChange={e => setRow(i, { end: e.target.value })}
                     className="px-2 py-1.5 rounded-md text-xs" style={inputStyle} />
              <span className="text-xs" style={{ color: "var(--mute)" }}>＝</span>
              <input type="text" value={r.name} maxLength={8} placeholder="名稱"
                     onChange={e => setRow(i, { name: e.target.value })}
                     className="px-2 py-1.5 rounded-md text-xs" style={{ ...inputStyle, width: 90 }} />
              <button onClick={() => setRanges(rs => rs.filter((_, j) => j !== i))}
                      className="btn-tactile px-2 py-1 rounded-md text-xs border"
                      style={{ borderColor: "var(--line-strong)", color: "var(--red)" }}>
                刪除
              </button>
              {bad && <span className="text-[10px]" style={{ color: "var(--red)" }}>請填完整（起日不可晚於迄日）</span>}
            </div>
          );
        })}
      </div>
      <button onClick={() => setRanges(rs => [...rs, { start: "", end: "", name: "" }])}
              className="btn-tactile px-3 py-1.5 rounded-md text-xs border mb-4"
              style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)", background: "var(--panel-2)" }}>
        ＋ 新增區間
      </button>

      <div className="flex items-center gap-2">
        <button onClick={save} disabled={!dirty}
                className="btn-tactile px-4 py-2 rounded-lg text-sm font-medium"
                style={{ background: dirty ? "var(--green)" : "var(--line)", color: dirty ? "#fff" : "var(--mute)",
                         cursor: dirty ? "pointer" : "not-allowed" }}>
          儲存
        </button>
        {savedFlag && <span className="text-xs" style={{ color: "var(--green)" }}>✓ 已儲存</span>}
        {!allOk && <span className="text-xs" style={{ color: "var(--red)" }}>有區間尚未填完整</span>}
      </div>
    </section>
  );
}

function BootstrapAdminPrompt({ user, setConfig, logAction }) {
  const [confirming, setConfirming] = useState(false);
  const handleSetOwner = () => {
    setConfig({ owner: user.email, admins: [user.email] });
    if (logAction) {
      logAction("set_first_owner", {
        targetLabel: `初始化主管理員`,
        after: { owner: user.email },
      });
    }
  };
  return (
    <div className="space-y-4">
      <section className="rounded-2xl p-5 sm:p-6 border-2 text-center"
               style={{ background: "var(--accent-bg)", borderColor: "var(--accent-2)" }}>
        <div className="flex justify-center mb-3">
          <div className="rounded-full p-3" style={{ background: "var(--accent-2)" }}>
            <Crown size={28} strokeWidth={2} style={{ color: "#F6C53C" }} />
          </div>
        </div>
        <div className="text-[10px] tk-x mb-2" style={{ color: "var(--accent-2)" }}>
          INITIAL SETUP · 首次設定
        </div>
        <h2 className="display-cn text-xl mb-2" style={{ color: "var(--accent-2)" }}>
          尚未設定主管理員
        </h2>
        <p className="text-sm leading-relaxed mb-5 max-w-md mx-auto" style={{ color: "var(--ink-2)" }}>
          主管理員擁有最高權限：可隨時編輯任何日期、查看完整編輯紀錄、永久刪除隊員，並管理其他管理員。
        </p>
        <div className="rounded-lg px-4 py-3 inline-block mb-4 text-left"
             style={{ background: "var(--panel)", border: "1px solid var(--accent-2)" }}>
          <div className="text-[10px] tk-l mb-1" style={{ color: "var(--mute)" }}>您的帳號</div>
          <div className="num text-sm font-medium" style={{ color: "var(--accent-2)" }}>
            {user.email}
          </div>
        </div>
        <div>
          {!confirming ? (
            <button onClick={() => setConfirming(true)}
                    className="btn-tactile inline-flex items-center gap-2 px-5 py-3 rounded-lg border-2 font-medium"
                    style={{ borderColor: "var(--accent-2)", background: "var(--accent-2)", color: "#fff" }}>
              <Crown size={16} strokeWidth={2.5} style={{ color: "#F6C53C" }} />
              將我設為主管理員
            </button>
          ) : (
            <div className="flex gap-2 justify-center">
              <button onClick={() => setConfirming(false)}
                      className="btn-tactile px-4 py-2 rounded-lg border-2 text-sm font-medium"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                取消
              </button>
              <button onClick={handleSetOwner}
                      className="btn-tactile px-4 py-2 rounded-lg border-2 text-sm font-medium"
                      style={{ borderColor: "var(--accent-2)", background: "var(--accent-2)", color: "#fff" }}>
                確定設為主管理員
              </button>
            </div>
          )}
        </div>
      </section>
      <section className="rounded-xl p-4 text-xs leading-relaxed"
               style={{ background: "var(--panel)", border: "1px solid var(--line)", color: "var(--ink-2)" }}>
        <div className="font-medium mb-1" style={{ color: "var(--accent-2)" }}>💡 接下來</div>
        設為主管理員後，可以新增「一般管理員」協助你編輯名單、課表。一般管理員只能修改 24 小時內的點名，超過則需請你協助。
      </section>
    </div>
  );
}

function ReadOnlyManagement({ roster, ownerEmail, adminEmails, userEmail }) {
  const grouped = [9, 8, 7].map(g => ({
    grade: g, label: GRADE_NAMES[g],
    members: roster.filter(p => p.grade === g).sort((a, b) => a.seq - b.seq),
  })).filter(g => g.members.length > 0);

  return (
    <div className="space-y-4">

      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <div className="text-[10px] tk-x mb-2" style={{ color: "var(--mute)" }}>
          ROSTER · 隊員名單（唯讀）
        </div>
        <div className="display-cn text-lg" style={{ color: "var(--ink)" }}>
          共 <span className="num">{roster.length}</span> 位隊員
        </div>
      </section>

      {grouped.map(g => (
        <section key={g.grade}>
          <div className="flex items-center gap-2 mb-2 px-1">
            <div className="w-1.5 h-7" style={{ background: "var(--ink)" }} />
            <h2 className="display-cn text-lg" style={{ color: "var(--ink)" }}>{g.label}</h2>
            <div className="num text-xs" style={{ color: "var(--mute)" }}>{g.members.length} 人</div>
            <div className="flex-1 border-b border-dashed" style={{ borderColor: "var(--line-strong)" }} />
          </div>
          <div className="space-y-1.5">
            {g.members.map(m => (
              <div key={m.seq} className="flex items-center gap-3 px-3 py-2 rounded-lg border"
                   style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
                <span className="num text-xs" style={{ color: "var(--mute)", minWidth: 22 }}>
                  {pad(m.seq)}
                </span>
                <span className="text-sm font-medium flex-1" style={{ color: "var(--ink)" }}>{m.name}</span>
                <span className="num text-[10px]" style={{ color: "var(--mute)" }}>
                  {m.cls}-{pad(m.num)}
                </span>
                <span className="num text-[10px]" style={{ color: "var(--accent-2)" }}>
                  {m.sch.filter(x => x === 1).length}場/週
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function PendingApprovalSection({ config, setConfig, user, logAction }) {
  const pending = config.pending || [];
  const [confirmReject, setConfirmReject] = useState(null);

  // DEBUG: 主控台印 + 強制顯示提示
  console.log("[DEBUG PendingApprovalSection] config.pending =", config.pending);
  console.log("[DEBUG] pending.length =", pending.length);

  if (pending.length === 0) {
    // 仍顯示「目前沒有」的提示，讓主管理員知道功能正常運作
    return (
      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--panel-2)", borderColor: "var(--line)" }}>
        <div className="text-[10px] tk-x mb-1" style={{ color: "var(--mute)" }}>
          PENDING APPROVAL · 待審核申請
        </div>
        <div className="text-sm" style={{ color: "var(--mute)" }}>
          ✓ 目前沒有待審核的申請
        </div>
      </section>
    );
  }

  const approve = (entry) => {
    const newPending = pending.filter(p => p.email !== entry.email);
    const newViewers = [...(config.viewers || []), entry.email];
    setConfig({ ...config, pending: newPending, viewers: newViewers });
    if (logAction) {
      logAction("approve_viewer", {
        target: entry.email,
        targetLabel: `核准訪客 - ${entry.name}（${entry.email}）`,
      });
    }
  };

  const reject = (entry) => {
    const newPending = pending.filter(p => p.email !== entry.email);
    setConfig({ ...config, pending: newPending });
    if (logAction) {
      logAction("reject_viewer", {
        target: entry.email,
        targetLabel: `拒絕訪客 - ${entry.name}（${entry.email}）`,
      });
    }
    setConfirmReject(null);
  };

  return (
    <section className="rounded-2xl p-4 sm:p-5 border-2"
             style={{ background: "var(--amber-bg)", borderColor: "var(--amber)" }}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-[10px] tk-x mb-1" style={{ color: "#5C4810" }}>
            PENDING APPROVAL · 待審核申請
          </div>
          <div className="display-cn text-lg" style={{ color: "#5C4810" }}>
            <span className="num">{pending.length}</span> 位等候審核
          </div>
        </div>
        <span style={{ fontSize: 24 }}>⏳</span>
      </div>

      <div className="space-y-2">
        {pending.map(entry => (
          <div key={entry.email} className="rounded-lg p-3 flex items-start gap-3"
               style={{ background: "var(--panel)", border: "1px solid var(--amber)" }}>
            {entry.photoURL ? (
              <img src={entry.photoURL} alt="" className="w-10 h-10 rounded-full flex-shrink-0" />
            ) : (
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                   style={{ background: "var(--line)" }}>
                <User size={16} strokeWidth={2} style={{ color: "var(--mute)" }} />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm" style={{ color: "var(--ink)" }}>
                {entry.name}
              </div>
              <div className="text-[11px] num truncate" style={{ color: "var(--mute)" }}>
                {entry.email}
              </div>
              {entry.reason && (
                <div className="text-xs mt-1" style={{ color: "var(--ink-2)" }}>
                  {entry.reason}
                </div>
              )}
              <div className="text-[10px] mt-1" style={{ color: "var(--mute)" }}>
                申請於 {new Date(entry.requestedAt).toLocaleString("zh-TW")}
              </div>
            </div>
            <div className="flex flex-col gap-1.5 flex-shrink-0">
              <button onClick={() => approve(entry)}
                      className="btn-tactile px-3 py-1.5 rounded-md text-xs font-medium"
                      style={{ background: "var(--green)", color: "#fff" }}>
                ✓ 通過
              </button>
              {confirmReject === entry.email ? (
                <div className="flex gap-1">
                  <button onClick={() => setConfirmReject(null)}
                          className="btn-tactile px-2 py-1 rounded-md text-[10px] border"
                          style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                    取消
                  </button>
                  <button onClick={() => reject(entry)}
                          className="btn-tactile px-2 py-1 rounded-md text-[10px] font-medium"
                          style={{ background: "var(--red)", color: "#fff" }}>
                    確認拒絕
                  </button>
                </div>
              ) : (
                <button onClick={() => setConfirmReject(entry.email)}
                        className="btn-tactile px-3 py-1.5 rounded-md text-xs border-2"
                        style={{ borderColor: "var(--red)", color: "var(--red)", background: "var(--panel)" }}>
                  ✕ 拒絕
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="text-[10px] mt-3" style={{ color: "#5C4810" }}>
        💡 通過 = 加入訪客清單（可看，但不能編輯）｜拒絕 = 從待審核清單移除（可重新申請）
      </div>
    </section>
  );
}

function ViewerListSection({ config, setConfig, user, isOwner, logAction }) {
  const viewers = config.viewers || [];
  const userNotes = config.userNotes || {};
  const [confirmRemove, setConfirmRemove] = useState(null);
  const [adding, setAdding] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [newNote, setNewNote] = useState("");
  const [editingNote, setEditingNote] = useState(null);
  const [editNoteVal, setEditNoteVal] = useState("");

  const add = async () => {
    const email = newEmail.trim().toLowerCase();
    if (!email) return;
    if (!email.includes("@")) { alert("請輸入有效的 email"); return; }
    if (viewers.map(e => e.toLowerCase()).includes(email)) { alert("這個 email 已經是訪客"); return; }
    if ((config.owner || "").toLowerCase() === email) { alert("這是主管理員的 email"); return; }
    if ((config.admins || []).map(e => e.toLowerCase()).includes(email)) { alert("這個 email 已是一般管理員"); return; }
    const newPending = (config.pending || []).filter(p => (p.email || "").toLowerCase() !== email);
    const newNotes = { ...userNotes };
    if (newNote.trim()) newNotes[email] = newNote.trim();
    await setConfig({
      ...config,
      viewers: [...viewers, email],
      pending: newPending,
      userNotes: newNotes,
    });
    setNewEmail("");
    setNewNote("");
    setAdding(false);
    if (logAction) {
      logAction("add_viewer", {
        target: email,
        targetLabel: `新增訪客 - ${email}${newNote.trim() ? `（${newNote.trim()}）` : ""}`,
      });
    }
  };

  const remove = (email) => {
    const newViewers = viewers.filter(v => v !== email);
    const newNotes = { ...userNotes };
    delete newNotes[email];
    setConfig({ ...config, viewers: newViewers, userNotes: newNotes });
    if (logAction) logAction("remove_viewer", { target: email, targetLabel: `移除訪客 - ${email}` });
    setConfirmRemove(null);
  };

  const saveNote = async (email) => {
    const trimmed = editNoteVal.trim();
    const newNotes = { ...userNotes };
    if (trimmed) newNotes[email] = trimmed;
    else delete newNotes[email];
    await setConfig({ ...config, userNotes: newNotes });
    setEditingNote(null);
    if (logAction) logAction("edit_user_note", {
      target: email,
      targetLabel: `編輯備註 - ${email}：${trimmed || "（清除）"}`,
    });
  };

  return (
    <section className="rounded-2xl p-4 sm:p-5 border-2"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div>
          <div className="text-[10px] tk-x mb-1" style={{ color: "var(--mute)" }}>
            VIEWERS · 訪客清單（可看不能編輯）
          </div>
          <div className="display-cn text-lg" style={{ color: "var(--ink)" }}>
            共 <span className="num">{viewers.length}</span> 位 <span style={{ fontSize: 18 }}>👀</span>
          </div>
        </div>
        {isOwner && !adding && (
          <button onClick={() => setAdding(true)}
                  className="btn-tactile flex items-center gap-1 px-3 py-1.5 rounded-full font-medium text-xs"
                  style={{ background: "var(--accent-2)", color: "#fff" }}>
            <Plus size={14} strokeWidth={2.5} />
            新增訪客
          </button>
        )}
      </div>

      {isOwner && (
        <div className="text-[11px] mb-3 px-3 py-2 rounded-lg"
             style={{ background: "var(--accent-bg)", color: "var(--accent-2)" }}>
          💡 直接新增家長 email 後,對方用該 email 登入即可看見資料。建議填備註（誰的家長）方便管理。
        </div>
      )}

      {adding && (
        <div className="mb-3 p-3 rounded-lg space-y-2" style={{ background: "var(--accent-bg)" }}>
          <input type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)}
                 placeholder="家長 email,例如 parent@gmail.com"
                 className="w-full px-3 py-2 rounded-md border-2 text-sm num"
                 style={{ borderColor: "var(--accent-2)", background: "#fff" }} />
          <input type="text" value={newNote} onChange={e => setNewNote(e.target.value)}
                 onKeyDown={e => e.key === "Enter" && add()}
                 placeholder="備註,例如：李晨睿的媽媽（選填）"
                 className="w-full px-3 py-2 rounded-md border-2 text-sm"
                 style={{ borderColor: "var(--accent-2)", background: "#fff" }} />
          <div className="flex gap-2">
            <button onClick={add} disabled={!newEmail.trim()}
                    className="btn-tactile flex-1 px-3 py-2 rounded-md text-xs font-medium"
                    style={{
                      background: newEmail.trim() ? "var(--accent-2)" : "var(--line)",
                      color: newEmail.trim() ? "#fff" : "var(--mute)",
                    }}>確認</button>
            <button onClick={() => { setAdding(false); setNewEmail(""); setNewNote(""); }}
                    className="btn-tactile px-3 py-2 rounded-md text-xs"
                    style={{ color: "var(--mute)" }}>取消</button>
          </div>
        </div>
      )}

      {viewers.length === 0 ? (
        <div className="text-center py-6 text-sm" style={{ color: "var(--mute)" }}>
          目前沒有訪客
        </div>
      ) : (
        <div className="space-y-1.5">
          {viewers.map(email => {
            const note = userNotes[email] || "";
            const isEditing = editingNote === email;
            return (
              <div key={email} className="px-3 py-2 rounded-lg"
                   style={{ background: "var(--bg)", border: "1px solid var(--line)" }}>
                <div className="flex items-center gap-2">
                  <User size={13} strokeWidth={2.5} style={{ color: "var(--mute)" }} />
                  <span className="num text-sm flex-1 break-all" style={{ color: "var(--ink-2)" }}>
                    {email}
                  </span>
                  {isOwner && !isEditing && (
                    confirmRemove === email ? (
                      <div className="flex gap-1">
                        <button onClick={() => setConfirmRemove(null)}
                                className="btn-tactile px-2 py-1 rounded-md text-[10px] border"
                                style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                          取消
                        </button>
                        <button onClick={() => remove(email)}
                                className="btn-tactile px-2 py-1 rounded-md text-[10px] font-medium"
                                style={{ background: "var(--red)", color: "#fff" }}>
                          確認移除
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => setConfirmRemove(email)}
                              className="btn-tactile w-7 h-7 rounded-md flex items-center justify-center"
                              style={{ background: "var(--panel-2)", color: "var(--mute)" }}>
                        <X size={12} strokeWidth={2.5} />
                      </button>
                    )
                  )}
                </div>
                {isEditing ? (
                  <div className="flex gap-1 mt-1.5 pl-5">
                    <input type="text" value={editNoteVal} onChange={e => setEditNoteVal(e.target.value)}
                           onKeyDown={e => e.key === "Enter" && saveNote(email)}
                           autoFocus
                           placeholder="例如：李晨睿的媽媽"
                           className="flex-1 px-2 py-1 rounded border text-xs"
                           style={{ borderColor: "var(--accent-2)", background: "#fff" }} />
                    <button onClick={() => saveNote(email)}
                            className="btn-tactile px-2 py-1 rounded text-[10px] font-medium"
                            style={{ background: "var(--green)", color: "#fff" }}>儲存</button>
                    <button onClick={() => setEditingNote(null)}
                            className="btn-tactile px-2 py-1 rounded text-[10px]"
                            style={{ color: "var(--mute)" }}>取消</button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 mt-0.5 pl-5">
                    {note ? (
                      <span className="text-[11px]" style={{ color: "var(--ink)" }}>
                        📝 {note}
                      </span>
                    ) : (
                      <span className="text-[11px]" style={{ color: "var(--mute)", opacity: 0.6 }}>
                        （無備註）
                      </span>
                    )}
                    {isOwner && (
                      <button onClick={() => { setEditingNote(email); setEditNoteVal(note); }}
                              className="text-[10px] underline"
                              style={{ color: "var(--mute)" }}>
                        {note ? "編輯" : "加備註"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function AdminListSection({ user, config, setConfig, isOwner, logAction }) {
  const [adding, setAdding] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [newNote, setNewNote] = useState("");
  const [editingNote, setEditingNote] = useState(null);
  const [editNoteVal, setEditNoteVal] = useState("");
  const [confirmRemove, setConfirmRemove] = useState(null);
  const admins = config.admins || [];
  const userNotes = config.userNotes || {};
  const ownerEmail = (config.owner || "").toLowerCase();
  const userEmail = (user.email || "").toLowerCase();

  const addAdmin = () => {
    const trimmed = newEmail.trim().toLowerCase();
    if (!trimmed || !trimmed.includes("@")) return;
    if (admins.map(a => a.toLowerCase()).includes(trimmed)) {
      setNewEmail("");
      setNewNote("");
      setAdding(false);
      return;
    }
    const newNotes = { ...userNotes };
    if (newNote.trim()) newNotes[trimmed] = newNote.trim();
    setConfig({ ...config, admins: [...admins, trimmed], userNotes: newNotes });
    if (logAction) {
      logAction("add_admin", {
        target: trimmed,
        targetLabel: `新增管理員 - ${trimmed}${newNote.trim() ? `（${newNote.trim()}）` : ""}`,
      });
    }
    setNewEmail("");
    setNewNote("");
    setAdding(false);
  };

  const removeAdmin = (email) => {
    if (admins.length <= 1) return;
    if (email.toLowerCase() === ownerEmail) return;
    const newNotes = { ...userNotes };
    delete newNotes[email];
    setConfig({ ...config, admins: admins.filter(a => a !== email), userNotes: newNotes });
    if (logAction) {
      logAction("remove_admin", {
        target: email,
        targetLabel: `移除管理員 - ${email}`,
      });
    }
    setConfirmRemove(null);
  };

  const saveNote = async (email) => {
    const trimmed = editNoteVal.trim();
    const newNotes = { ...userNotes };
    if (trimmed) newNotes[email] = trimmed;
    else delete newNotes[email];
    await setConfig({ ...config, userNotes: newNotes });
    setEditingNote(null);
    if (logAction) logAction("edit_user_note", {
      target: email,
      targetLabel: `編輯備註 - ${email}：${trimmed || "（清除）"}`,
    });
  };

  return (
    <section className="rounded-2xl p-4 sm:p-5 border-2"
             style={{ background: "var(--accent-bg)", borderColor: "var(--accent-2)" }}>
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div>
          <div className="text-[10px] tk-x mb-1" style={{ color: "var(--accent-2)" }}>
            ADMINS · 管理員清單
          </div>
          <div className="display-cn text-lg" style={{ color: "var(--accent-2)" }}>
            共 <span className="num">{admins.length}</span> 位
          </div>
        </div>
        {!adding && (
          <button onClick={() => setAdding(true)}
                  className="btn-tactile flex items-center gap-1 px-3 py-1.5 rounded-md border-2 text-xs font-medium"
                  style={{ borderColor: "var(--accent-2)", background: "var(--accent-2)", color: "#fff" }}>
            <Plus size={12} strokeWidth={2.5} />
            新增管理員
          </button>
        )}
      </div>

      {adding && (
        <div className="mb-3 rounded-lg p-3 space-y-2" style={{ background: "var(--panel)", border: "2px solid var(--accent-2)" }}>
          <div>
            <div className="text-[11px] tk-l mb-1" style={{ color: "var(--mute)" }}>新管理員 Email</div>
            <input type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)}
                   placeholder="example@gmail.com"
                   className="w-full px-3 py-2 rounded-md border-2 text-sm num"
                   style={{ borderColor: "var(--line)" }}
                   autoFocus />
          </div>
          <div>
            <div className="text-[11px] tk-l mb-1" style={{ color: "var(--mute)" }}>備註（選填）</div>
            <input type="text" value={newNote} onChange={e => setNewNote(e.target.value)}
                   onKeyDown={e => e.key === "Enter" && addAdmin()}
                   placeholder="例如：總教練 / 助教 / 體育老師"
                   className="w-full px-3 py-2 rounded-md border-2 text-sm"
                   style={{ borderColor: "var(--line)" }} />
          </div>
          <div className="flex gap-2">
            <button onClick={() => { setAdding(false); setNewEmail(""); setNewNote(""); }}
                    className="btn-tactile flex-1 px-3 py-2 rounded-md border text-xs"
                    style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
              取消
            </button>
            <button onClick={addAdmin}
                    className="btn-tactile flex-1 px-3 py-2 rounded-md border-2 text-xs font-medium"
                    style={{ borderColor: "var(--accent-2)", background: "var(--accent-2)", color: "#fff" }}>
              加入
            </button>
          </div>
          <div className="text-[10px] leading-relaxed" style={{ color: "var(--mute)" }}>
            必須是對方用來登入的 Google 帳號 Email，他下次刷新頁面就會獲得管理權限。
          </div>
        </div>
      )}

      <div className="space-y-1.5">
        {admins.map(email => {
          const isMe = email.toLowerCase() === userEmail;
          const isOwnerEntry = email.toLowerCase() === ownerEmail;
          const canRemove = admins.length > 1 && !isOwnerEntry;
          const note = userNotes[email] || "";
          const isEditing = editingNote === email;
          return (
            <div key={email} className="px-3 py-2 rounded-lg"
                 style={{
                   background: "var(--panel)",
                   border: isOwnerEntry ? "2px solid var(--accent-2)" : "1px solid var(--accent)",
                 }}>
              <div className="flex items-center gap-2">
                {isOwnerEntry ? (
                  <Crown size={13} strokeWidth={2.5} style={{ color: "#F6C53C", fill: "#F6C53C" }} />
                ) : (
                  <User size={13} strokeWidth={2.5} style={{ color: "var(--accent-2)" }} />
                )}
                <span className="num text-sm flex-1 break-all" style={{ color: "var(--accent-2)" }}>
                  {email}
                </span>
                {isOwnerEntry && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                        style={{ background: "var(--accent-2)", color: "#F6C53C", border: "1px solid #F6C53C" }}>
                    主管理員
                  </span>
                )}
                {isMe && !isOwnerEntry && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                        style={{ background: "var(--accent-2)", color: "#fff" }}>
                    你
                  </span>
                )}
                {!isEditing && (
                  <button onClick={() => setConfirmRemove(email)}
                          disabled={!canRemove}
                          title={isOwnerEntry ? "主管理員不能被移除" : canRemove ? "移除管理員" : "至少需保留一位管理員"}
                          className="btn-tactile w-7 h-7 rounded flex items-center justify-center"
                          style={{
                            color: canRemove ? "var(--red)" : "var(--line-strong)",
                            cursor: canRemove ? "pointer" : "not-allowed",
                            opacity: canRemove ? 1 : 0.4,
                          }}>
                    <X size={14} strokeWidth={2.5} />
                  </button>
                )}
              </div>
              {/* 備註行 */}
              {isEditing ? (
                <div className="flex gap-1 mt-1.5 pl-5">
                  <input type="text" value={editNoteVal} onChange={e => setEditNoteVal(e.target.value)}
                         onKeyDown={e => e.key === "Enter" && saveNote(email)}
                         autoFocus
                         placeholder="例如：總教練 / 助教"
                         className="flex-1 px-2 py-1 rounded border text-xs"
                         style={{ borderColor: "var(--accent-2)", background: "#fff" }} />
                  <button onClick={() => saveNote(email)}
                          className="btn-tactile px-2 py-1 rounded text-[10px] font-medium"
                          style={{ background: "var(--green)", color: "#fff" }}>儲存</button>
                  <button onClick={() => setEditingNote(null)}
                          className="btn-tactile px-2 py-1 rounded text-[10px]"
                          style={{ color: "var(--mute)" }}>取消</button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 mt-0.5 pl-5">
                  {note ? (
                    <span className="text-[11px]" style={{ color: "var(--ink)" }}>
                      📝 {note}
                    </span>
                  ) : (
                    <span className="text-[11px]" style={{ color: "var(--mute)", opacity: 0.6 }}>
                      （無備註）
                    </span>
                  )}
                  {isOwner && (
                    <button onClick={() => { setEditingNote(email); setEditNoteVal(note); }}
                            className="text-[10px] underline"
                            style={{ color: "var(--mute)" }}>
                      {note ? "編輯" : "加備註"}
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {confirmRemove && (
        <ModalShell onClose={() => setConfirmRemove(null)}>
          <div className="display-cn text-lg mb-2" style={{ color: "var(--red)" }}>
            移除管理員？
          </div>
          <div className="text-sm mb-1" style={{ color: "var(--ink)" }}>
            確定要移除：
          </div>
          <div className="num text-sm font-medium mb-3" style={{ color: "var(--accent-2)" }}>
            {confirmRemove}
          </div>
          {confirmRemove.toLowerCase() === userEmail && (
            <div className="rounded-md p-3 text-xs leading-relaxed mb-3"
                 style={{ background: "var(--amber-bg)", color: "#5C4810", border: "1px solid var(--amber)" }}>
              ⚠ 你即將移除自己。移除後將無法再編輯名單 / 課表，需請其他管理員重新加你。
            </div>
          )}
          <div className="flex gap-2">
            <button onClick={() => setConfirmRemove(null)}
                    className="btn-tactile flex-1 py-2 rounded-md border-2 font-medium"
                    style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
              取消
            </button>
            <button onClick={() => removeAdmin(confirmRemove)}
                    className="btn-tactile flex-1 py-2 rounded-md border-2 font-medium"
                    style={{ borderColor: "var(--red)", background: "var(--red)", color: "#fff" }}>
              確認移除
            </button>
          </div>
        </ModalShell>
      )}
    </section>
  );
}

function ManagementRow({ m, onEditInfo, onEditSch, onDelete }) {
  const schDays = ["一","二","三","四","五","六"];
  const sessionCount = m.sch.filter(x => x === 1).length;
  return (
    <div className="rounded-xl border-2 p-3 sm:p-4"
         style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <div className="flex items-center gap-3 flex-wrap">
        <span className="num text-xs tabular-nums shrink-0"
              style={{ color: "var(--mute)", minWidth: "26px" }}>
          {pad(m.seq)}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-base sm:text-lg font-medium" style={{ color: "var(--ink)" }}>
              {m.name}
            </span>
            <span className="num text-xs" style={{ color: "var(--mute)" }}>
              {m.cls}-{pad(m.num)}
            </span>
          </div>
          <div className="text-[11px] mt-1 flex items-center gap-2 flex-wrap"
               style={{ color: "var(--ink-2)" }}>
            <span style={{ color: "var(--mute)" }}>表定：</span>
            {[0,1,2,3,4,5].map(di => {
              const am = m.sch[di * 2] === 1;
              const pm = m.sch[di * 2 + 1] === 1;
              if (!am && !pm) return null;
              return (
                <span key={di} className="num">
                  {schDays[di]}{am && pm ? "(全)" : am ? "(早)" : "(午)"}
                </span>
              );
            })}
            <span className="num" style={{ color: "var(--accent-text)", fontWeight: 600 }}>
              · {sessionCount}場/週
            </span>
          </div>
        </div>
        <div className="flex gap-1.5 shrink-0">
          <button onClick={onEditInfo}
                  className="btn-tactile flex items-center gap-1 px-2.5 py-1.5 rounded text-xs border"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            <Edit3 size={12} strokeWidth={2.5} />
            資料
          </button>
          <button onClick={onEditSch}
                  className="btn-tactile flex items-center gap-1 px-2.5 py-1.5 rounded text-xs border"
                  style={{ borderColor: "var(--accent)", color: "var(--accent-2)", background: "var(--accent-bg)" }}>
            <CalendarDays size={12} strokeWidth={2.5} />
            課表
          </button>
          <button onClick={onDelete}
                  className="btn-tactile flex items-center gap-1 px-2.5 py-1.5 rounded text-xs border"
                  style={{ borderColor: "var(--red)", color: "var(--red)" }}>
            <Trash2 size={12} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

function EditPersonModal({ person, isNew, onSave, onCancel }) {
  const [name, setName] = useState(person.name || "");
  const [cls, setCls] = useState(person.cls || "");
  const [num, setNum] = useState(person.num || "");
  const [grade, setGrade] = useState(person.grade || 7);
  const valid = name.trim() && cls && num !== "";

  const handleSave = () => {
    if (!valid) return;
    onSave({
      name: name.trim(),
      cls: Number(cls),
      num: Number(num),
      grade: Number(grade),
      ...(isNew ? { sch: person.sch } : {}),
    });
  };

  return (
    <ModalShell onClose={onCancel}>
      <div className="display-cn text-lg mb-3" style={{ color: "var(--accent-2)" }}>
        {isNew ? "新增隊員" : `編輯資料 - ${person.name}`}
      </div>
      <div className="space-y-3">
        <Field label="姓名">
          <input value={name} onChange={e => setName(e.target.value)}
                 className="w-full px-3 py-2 rounded-md border-2 text-base"
                 style={{ borderColor: "var(--line)" }}
                 placeholder="例：王小明" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="班級">
            <input type="number" value={cls} onChange={e => setCls(e.target.value)}
                   className="w-full px-3 py-2 rounded-md border-2 text-base num"
                   style={{ borderColor: "var(--line)" }}
                   placeholder="例：701" />
          </Field>
          <Field label="座號">
            <input type="number" value={num} onChange={e => setNum(e.target.value)}
                   className="w-full px-3 py-2 rounded-md border-2 text-base num"
                   style={{ borderColor: "var(--line)" }}
                   placeholder="例：15" />
          </Field>
        </div>
        <Field label="年級">
          <div className="grid grid-cols-3 gap-2">
            {[9, 8, 7].map(g => (
              <button key={g} onClick={() => setGrade(g)}
                      className="btn-tactile py-2 rounded-md border-2 text-sm font-medium"
                      style={{
                        borderColor: grade === g ? "var(--accent-2)" : "var(--line)",
                        background: grade === g ? "var(--accent-2)" : "transparent",
                        color: grade === g ? "#fff" : "var(--ink-2)",
                      }}>
                {GRADE_NAMES[g]}
              </button>
            ))}
          </div>
        </Field>
      </div>
      <ModalFooter onCancel={onCancel} onSave={handleSave} disabled={!valid} />
      {isNew && (
        <p className="text-[11px] mt-3 text-center" style={{ color: "var(--mute)" }}>
          新增完成後可以再進入「課表」設定每週訓練時段
        </p>
      )}
    </ModalShell>
  );
}

// ============ 批次匯入課表（意願調查「名單×場次 CSV 打勾表」→ roster.sch） ============
// CSV 格式（longmen-schedule 匯出）：序號,姓名,座號,年級,週一晨訓(龍門),週一午訓(龍門),…,週六午訓(永運),固定場次數,備註
// 最後一列「合計」會自動略過；備註欄可能含引號與換行，解析器支援 RFC4180。
const SLOT_LABELS = ["週一早", "週一午", "週二早", "週二午", "週三早", "週三午", "週四早", "週四午", "週五早", "週五午", "週六早", "週六午"];

// 簡易 RFC4180 CSV 解析：支援雙引號、引號內逗號/換行、CRLF、BOM
const parseCsvText = (text) => {
  const rows = [];
  let row = [], cell = "", inQ = false;
  const src = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (inQ) {
      if (c === '"') {
        if (src[i + 1] === '"') { cell += '"'; i++; }
        else inQ = false;
      } else cell += c;
    } else if (c === '"') inQ = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length > 0) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(x => String(x).trim() !== ""));
};

// 打勾判定：非空且不是明確的「否」符號 → 1
const isTick = (v) => {
  const s = String(v ?? "").trim();
  if (!s) return 0;
  return ["0", "x", "X", "✗", "✕", "-", "—", "否", "無"].includes(s) ? 0 : 1;
};

// 解析打勾表 → { entries, error }
const parseScheduleCsv = (text) => {
  const rows = parseCsvText(text);
  if (rows.length < 2) return { entries: [], error: "檔案沒有資料列" };
  const header = rows[0].map(h => String(h).trim());
  const findCol = (pred) => header.findIndex(pred);
  const nameCol = findCol(h => h === "姓名" || h.includes("姓名"));
  if (nameCol < 0) return { entries: [], error: "找不到「姓名」欄，請確認是意願調查匯出的「名單×場次 CSV（打勾表）」" };
  const seqCol = findCol(h => h === "序號");
  const numCol = findCol(h => h === "座號");
  const gradeCol = findCol(h => h === "年級");
  const noteCol = findCol(h => h === "備註");
  const dayKeys = ["週一", "週二", "週三", "週四", "週五", "週六"];
  const slotCols = [];
  dayKeys.forEach(day => {
    const am = findCol(h => h.startsWith(day) && (h.includes("晨") || h.includes("早")));
    const pm = findCol(h => h.startsWith(day) && h.includes("午"));
    slotCols.push(am, pm);
  });
  const missingSlots = slotCols.map((c, i) => c < 0 ? SLOT_LABELS[i] : null).filter(Boolean);
  if (missingSlots.length > 0) return { entries: [], error: `找不到場次欄：${missingSlots.join("、")}` };

  const entries = [];
  rows.slice(1).forEach(r => {
    const name = String(r[nameCol] ?? "").trim();
    if (!name || name === "合計" || name === "總計") return;
    entries.push({
      name,
      seqCsv: seqCol >= 0 ? parseInt(r[seqCol], 10) || null : null,
      num: numCol >= 0 ? parseInt(r[numCol], 10) || null : null,
      gradeLabel: gradeCol >= 0 ? String(r[gradeCol] ?? "").trim() : "",
      note: noteCol >= 0 ? String(r[noteCol] ?? "").trim() : "",
      sch: slotCols.map(c => isTick(r[c])),
    });
  });
  return { entries, error: null };
};

const normName = (s) => String(s || "").replace(/\s+/g, "").trim();

// 課表摘要文字：一(全) 二(早) …
const schSummary = (sch) => {
  const days = ["一", "二", "三", "四", "五", "六"];
  const parts = [];
  for (let d = 0; d < 6; d++) {
    const am = sch[d * 2] === 1, pm = sch[d * 2 + 1] === 1;
    if (am && pm) parts.push(`${days[d]}(全)`);
    else if (am) parts.push(`${days[d]}(早)`);
    else if (pm) parts.push(`${days[d]}(午)`);
  }
  return parts.length ? parts.join(" ") : "無";
};

function ImportScheduleModal({ roster, onApply, onCancel }) {
  const [fileName, setFileName] = useState("");
  const [parsed, setParsed] = useState(null);     // { entries, error }
  const [onlyChanged, setOnlyChanged] = useState(true);
  const [excluded, setExcluded] = useState({});   // seq → true（管理員取消勾選的人）
  const fileRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => setParsed(parseScheduleCsv(String(e.target.result || "")));
    reader.onerror = () => setParsed({ entries: [], error: "讀檔失敗" });
    reader.readAsText(file, "utf-8");
  };

  // 對應：姓名 → 同名再用座號 / 序號分辨
  const plan = useMemo(() => {
    if (!parsed || parsed.error) return null;
    const byName = {};
    roster.forEach(p => { const k = normName(p.name); (byName[k] = byName[k] || []).push(p); });
    const matched = [], unmatched = [], ambiguous = [];
    const usedSeq = new Set();
    parsed.entries.forEach(e => {
      const cands = byName[normName(e.name)] || [];
      let p = null;
      if (cands.length === 1) p = cands[0];
      else if (cands.length > 1) {
        p = cands.find(c => e.num != null && c.num === e.num)
          || cands.find(c => e.seqCsv != null && c.seq === e.seqCsv)
          || null;
        if (!p) { ambiguous.push(e); return; }
      }
      if (!p) { unmatched.push(e); return; }
      if (usedSeq.has(p.seq)) { ambiguous.push(e); return; }
      usedSeq.add(p.seq);
      const oldSch = Array.isArray(p.sch) ? p.sch.map(v => (v === 1 ? 1 : 0)) : Array(12).fill(0);
      const added = [], removed = [];
      for (let i = 0; i < 12; i++) {
        if (oldSch[i] !== e.sch[i]) (e.sch[i] === 1 ? added : removed).push(SLOT_LABELS[i]);
      }
      matched.push({ person: p, entry: e, oldSch, newSch: e.sch, added, removed, changed: added.length + removed.length > 0 });
    });
    const notInCsv = roster.filter(p => !usedSeq.has(p.seq)).sort((a, b) => a.seq - b.seq);
    matched.sort((a, b) => a.person.seq - b.person.seq);
    return { matched, unmatched, ambiguous, notInCsv };
  }, [parsed, roster]);

  const toApply = useMemo(() => plan ? plan.matched.filter(m => m.changed && !excluded[m.person.seq]) : [], [plan, excluded]);
  const visible = plan ? (onlyChanged ? plan.matched.filter(m => m.changed) : plan.matched) : [];

  return (
    <ModalShell onClose={onCancel} wide>
      <div className="display-cn text-lg mb-1" style={{ color: "var(--accent-2)" }}>
        批次匯入課表
      </div>
      <div className="text-xs mb-3" style={{ color: "var(--mute)" }}>
        來源：意願調查「⬇️ 名單×場次 CSV（打勾表）」。依姓名對應（同名再比座號），只會更新有變動的人；已鎖定月份的快照不受影響。
      </div>

      {/* 選檔 */}
      <div className="flex items-center gap-2 flex-wrap mb-3">
        <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden"
               onChange={e => { handleFile(e.target.files?.[0]); e.target.value = ""; }} />
        <button onClick={() => fileRef.current?.click()}
                className="btn-tactile flex items-center gap-1.5 px-3 py-2 rounded-lg border-2 font-medium text-sm"
                style={{ borderColor: "var(--accent)", color: "var(--accent-2)", background: "var(--accent-bg)" }}>
          <Upload size={14} strokeWidth={2.5} />
          選擇 CSV 檔
        </button>
        {fileName && <span className="num text-xs" style={{ color: "var(--ink-2)" }}>{fileName}</span>}
      </div>

      {parsed?.error && (
        <div className="rounded-lg px-3 py-2 text-xs mb-3"
             style={{ background: "var(--red-bg)", border: "1px solid var(--red)", color: "var(--red)" }}>
          {parsed.error}
        </div>
      )}

      {plan && (
        <>
          {/* 摘要 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
            <SessionStatCard label="CSV 人數" v={parsed.entries.length} sub="人" />
            <SessionStatCard label="對應成功" v={plan.matched.length} sub="人" color="var(--green)" />
            <SessionStatCard label="有變動" v={plan.matched.filter(m => m.changed).length} sub="人" color="var(--amber)" />
            <SessionStatCard label="對不到" v={plan.unmatched.length + plan.ambiguous.length} sub="人"
                             color={plan.unmatched.length + plan.ambiguous.length > 0 ? "var(--red)" : "var(--mute)"} />
          </div>

          {/* 對不到 / 名單中缺的 */}
          {(plan.unmatched.length > 0 || plan.ambiguous.length > 0) && (
            <div className="rounded-lg px-3 py-2 text-xs mb-2"
                 style={{ background: "var(--red-bg)", border: "1px solid var(--red)", color: "var(--red)" }}>
              <div className="font-bold mb-0.5">CSV 有、名單對不到（不會更新）：</div>
              <div>
                {plan.unmatched.map(e => `${e.name}${e.num ? `(座${e.num})` : ""}`).join("、")}
                {plan.ambiguous.length > 0 && (
                  <span>{plan.unmatched.length > 0 ? "；" : ""}同名無法分辨：{plan.ambiguous.map(e => e.name).join("、")}</span>
                )}
              </div>
            </div>
          )}
          {plan.notInCsv.length > 0 && (
            <div className="rounded-lg px-3 py-2 text-xs mb-2"
                 style={{ background: "var(--amber-bg)", border: "1px solid var(--amber)", color: "#5C4810" }}>
              <div className="font-bold mb-0.5">名單有、CSV 沒有（維持原課表）：</div>
              <div>{plan.notInCsv.map(p => p.name).join("、")}</div>
            </div>
          )}

          {/* 預覽差異 */}
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs tk-l" style={{ color: "var(--mute)" }}>預覽</span>
            <button onClick={() => setOnlyChanged(!onlyChanged)}
                    className="btn-tactile text-xs px-2.5 py-1 rounded-full border"
                    style={{
                      borderColor: onlyChanged ? "var(--ink)" : "var(--line)",
                      background: onlyChanged ? "var(--ink)" : "transparent",
                      color: onlyChanged ? "var(--bg)" : "var(--ink-2)",
                    }}>
              只看有變動
            </button>
            <span className="text-[10px] ml-auto" style={{ color: "var(--mute)" }}>取消勾選可略過該人</span>
          </div>
          <div className="overflow-x-auto rounded-lg border mb-3" style={{ borderColor: "var(--line)" }}>
            <table className="w-full text-xs" style={{ borderCollapse: "collapse", minWidth: 520 }}>
              <thead>
                <tr style={{ background: "var(--panel-2)", borderBottom: "2px solid var(--line-strong)" }}>
                  <th style={{ padding: "6px 6px" }}></th>
                  <th style={{ padding: "6px 6px", textAlign: "left" }}>隊員</th>
                  <th style={{ padding: "6px 6px", textAlign: "left" }}>目前課表</th>
                  <th style={{ padding: "6px 6px", textAlign: "left" }}>新課表</th>
                  <th style={{ padding: "6px 6px", textAlign: "left" }}>變動</th>
                </tr>
              </thead>
              <tbody>
                {visible.length === 0 && (
                  <tr><td colSpan={5} className="text-center py-3" style={{ color: "var(--mute)" }}>
                    {onlyChanged ? "沒有任何變動，課表已與 CSV 一致" : "沒有對應到的人"}
                  </td></tr>
                )}
                {visible.map(m => {
                  const off = !!excluded[m.person.seq];
                  return (
                    <tr key={m.person.seq}
                        style={{ borderTop: "1px solid var(--line)", opacity: off ? 0.45 : 1,
                                 background: m.changed ? "transparent" : "var(--panel-2)" }}>
                      <td style={{ padding: "5px 6px", textAlign: "center" }}>
                        {m.changed && (
                          <input type="checkbox" checked={!off}
                                 onChange={() => setExcluded(prev => ({ ...prev, [m.person.seq]: !off }))} />
                        )}
                      </td>
                      <td style={{ padding: "5px 6px", whiteSpace: "nowrap" }}>
                        <span className="font-medium" style={{ color: "var(--ink)" }}>{m.person.name}</span>
                        <span className="num ml-1" style={{ color: "var(--mute)" }}>{pad(m.person.seq)}</span>
                      </td>
                      <td className="num" style={{ padding: "5px 6px", color: "var(--mute)", whiteSpace: "nowrap" }}>{schSummary(m.oldSch)}</td>
                      <td className="num" style={{ padding: "5px 6px", color: m.changed ? "var(--ink)" : "var(--mute)", fontWeight: m.changed ? 600 : 400, whiteSpace: "nowrap" }}>{schSummary(m.newSch)}</td>
                      <td style={{ padding: "5px 6px", whiteSpace: "nowrap" }}>
                        {m.added.map(l => <span key={"+" + l} className="num mr-1" style={{ color: "var(--green)" }}>＋{l}</span>)}
                        {m.removed.map(l => <span key={"-" + l} className="num mr-1" style={{ color: "var(--red)" }}>－{l}</span>)}
                        {!m.changed && <span style={{ color: "var(--mute)" }}>—</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      <div className="flex gap-2 mt-2">
        <button onClick={onCancel}
                className="btn-tactile flex-1 py-2 rounded-md border-2 font-medium"
                style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
          取消
        </button>
        <button onClick={() => onApply(toApply)} disabled={toApply.length === 0}
                className="btn-tactile flex-1 py-2 rounded-md border-2 font-medium"
                style={{
                  borderColor: toApply.length > 0 ? "var(--accent-2)" : "var(--line)",
                  background: toApply.length > 0 ? "var(--accent-2)" : "var(--line)",
                  color: toApply.length > 0 ? "#fff" : "var(--mute)",
                }}>
          確認套用（{toApply.length} 人）
        </button>
      </div>
    </ModalShell>
  );
}

function EditScheduleModal({ person, onSave, onCancel }) {
  const [sch, setSch] = useState([...person.sch]);
  const days = ["週一", "週二", "週三", "週四", "週五", "週六"];

  const toggle = (i) => {
    setSch(prev => prev.map((v, idx) => idx === i ? (v === 1 ? 0 : 1) : v));
  };
  const setRow = (di, val) => {
    setSch(prev => prev.map((v, idx) => (idx === di * 2 || idx === di * 2 + 1) ? val : v));
  };
  const setAll = (val) => setSch(Array(12).fill(val));

  const total = sch.filter(x => x === 1).length;

  return (
    <ModalShell onClose={onCancel}>
      <div className="display-cn text-lg mb-1" style={{ color: "var(--accent-2)" }}>
        編輯課表 - {person.name}
      </div>
      <div className="text-xs mb-4" style={{ color: "var(--mute)" }}>
        {person.cls}-{pad(person.num)} · {GRADE_NAMES[person.grade]}
      </div>

      {/* Quick actions */}
      <div className="flex gap-2 mb-3">
        <button onClick={() => setAll(1)}
                className="btn-tactile flex-1 py-1.5 rounded text-xs border"
                style={{ borderColor: "var(--green)", color: "var(--green)" }}>
          全部出席
        </button>
        <button onClick={() => setAll(0)}
                className="btn-tactile flex-1 py-1.5 rounded text-xs border"
                style={{ borderColor: "var(--line-strong)", color: "var(--mute)" }}>
          全部清除
        </button>
      </div>

      {/* Schedule grid */}
      <div className="rounded-lg border-2 overflow-hidden"
           style={{ borderColor: "var(--accent-2)" }}>
        <div className="grid grid-cols-4 text-[11px] font-medium"
             style={{ background: "var(--accent-2)", color: "#fff" }}>
          <div className="px-2 py-2">星期</div>
          <div className="px-2 py-2 text-center flex items-center justify-center gap-1">
            <Sun size={11} />早訓
          </div>
          <div className="px-2 py-2 text-center flex items-center justify-center gap-1">
            <Moon size={11} />午訓
          </div>
          <div className="px-2 py-2 text-center text-[10px]">全選</div>
        </div>
        {days.map((d, di) => {
          const am = sch[di * 2] === 1;
          const pm = sch[di * 2 + 1] === 1;
          return (
            <div key={di} className="grid grid-cols-4 items-center"
                 style={{
                   borderTop: di === 0 ? "none" : "1px solid var(--line)",
                   background: di % 2 === 0 ? "var(--panel)" : "var(--panel-2)",
                 }}>
              <div className="px-2 py-2 text-sm font-medium" style={{ color: "var(--ink)" }}>
                {d}{di === 5 ? <span className="text-[10px]" style={{ color: "var(--mute)" }}> ({EXT_LABEL})</span> : null}
              </div>
              <SchToggle on={am} onClick={() => toggle(di * 2)} />
              <SchToggle on={pm} onClick={() => toggle(di * 2 + 1)} />
              <div className="flex justify-center">
                <button onClick={() => setRow(di, am && pm ? 0 : 1)}
                        className="btn-tactile text-[10px] px-2 py-0.5 rounded"
                        style={{
                          background: am && pm ? "var(--accent-2)" : "transparent",
                          color: am && pm ? "#fff" : "var(--ink-2)",
                          border: `1px solid ${am && pm ? "var(--accent-2)" : "var(--line-strong)"}`,
                        }}>
                  {am && pm ? "✓" : "全選"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center text-xs mt-3" style={{ color: "var(--ink-2)" }}>
        共 <span className="num font-bold" style={{ color: "var(--accent-2)" }}>{total}</span> 場 / 週
      </div>

      <ModalFooter onCancel={onCancel} onSave={() => onSave(sch)} />
    </ModalShell>
  );
}

function SchToggle({ on, onClick }) {
  return (
    <div className="flex justify-center">
      <button onClick={onClick}
              className="btn-tactile w-10 h-10 rounded-md flex items-center justify-center"
              style={{
                background: on ? "var(--green)" : "transparent",
                color: on ? "#fff" : "var(--mute)",
                border: `2px solid ${on ? "var(--green)" : "var(--line)"}`,
              }}>
        {on ? <Check size={18} strokeWidth={3.5} /> : <X size={14} strokeWidth={2.5} style={{ opacity: 0.4 }} />}
      </button>
    </div>
  );
}

function ConfirmDeleteModal({ person, onConfirm, onCancel }) {
  return (
    <ModalShell onClose={onCancel}>
      <div className="display-cn text-lg mb-2" style={{ color: "var(--red)" }}>
        確認刪除？
      </div>
      <div className="text-sm mb-1" style={{ color: "var(--ink)" }}>
        即將刪除隊員：<strong>{person.name}</strong>
      </div>
      <div className="text-xs mb-4" style={{ color: "var(--mute)" }}>
        {person.cls}-{pad(person.num)} · {GRADE_NAMES[person.grade]}
      </div>
      <div className="rounded-md p-3 text-xs leading-relaxed mb-4"
           style={{ background: "var(--red-bg)", color: "var(--red)", border: "1px solid var(--red)" }}>
        此動作不可復原。已點過名的歷史紀錄不會被刪除，但這位隊員將不再出現於日後的點名表。
      </div>
      <div className="flex gap-2">
        <button onClick={onCancel}
                className="btn-tactile flex-1 py-2 rounded-md border-2 font-medium"
                style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
          取消
        </button>
        <button onClick={onConfirm}
                className="btn-tactile flex-1 py-2 rounded-md border-2 font-medium"
                style={{ borderColor: "var(--red)", background: "var(--red)", color: "#fff" }}>
          確認刪除
        </button>
      </div>
    </ModalShell>
  );
}

function ModalShell({ children, onClose, wide }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
         style={{ background: "rgba(22,59,80,0.55)" }}
         onClick={onClose}>
      <div className={`rounded-2xl p-5 sm:p-6 ${wide ? "max-w-3xl" : "max-w-md"} w-full max-h-[90vh] overflow-y-auto`}
           style={{ background: "var(--panel)", border: "2px solid var(--accent-2)" }}
           onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

function ModalFooter({ onCancel, onSave, disabled }) {
  return (
    <div className="flex gap-2 mt-4">
      <button onClick={onCancel}
              className="btn-tactile flex-1 py-2 rounded-md border-2 font-medium"
              style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
        取消
      </button>
      <button onClick={onSave} disabled={disabled}
              className="btn-tactile flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md border-2 font-medium"
              style={{
                borderColor: disabled ? "var(--line)" : "var(--accent-2)",
                background: disabled ? "transparent" : "var(--accent-2)",
                color: disabled ? "var(--mute)" : "#fff",
                cursor: disabled ? "not-allowed" : "pointer",
              }}>
        <Save size={14} strokeWidth={2.5} />
        儲存
      </button>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <div className="text-[11px] tk-l mb-1" style={{ color: "var(--mute)" }}>
        {label}
      </div>
      {children}
    </label>
  );
}

// ============ AUDIT LOG VIEW (主管理員專屬) ============
function AuditLogView({ user, logAction }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterAction, setFilterAction] = useState("all");
  const [filterUser, setFilterUser] = useState("all");
  const [pageSize, setPageSize] = useState(50);

  // 載入紀錄
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoading(true);
        const colRef = collection(db, "teams", "longmen", "audit_log");
        const q = query(colRef, orderBy("timestamp", "desc"), limit(pageSize));
        const snap = await getDocs(q);
        const arr = [];
        snap.forEach(doc => arr.push({ id: doc.id, ...doc.data() }));
        if (!cancelled) {
          setLogs(arr);
          setLoading(false);
        }
      } catch (err) {
        console.error("Failed to load logs:", err);
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [pageSize]);

  // Filter
  const filteredLogs = useMemo(() => {
    return logs.filter(l => {
      if (filterAction !== "all" && !l.action?.startsWith(filterAction)) return false;
      if (filterUser !== "all" && l.user !== filterUser) return false;
      return true;
    });
  }, [logs, filterAction, filterUser]);

  const userList = useMemo(() => {
    const set = new Set();
    logs.forEach(l => l.user && set.add(l.user));
    return Array.from(set);
  }, [logs]);

  const exportLogsCSV = () => {
    const lines = [
      ["時間", "操作者", "動作類型", "對象", "備註"].join(",")
    ];
    filteredLogs.forEach(l => {
      lines.push([
        (() => { const d = new Date(typeof l.timestamp?.seconds === "number" ? l.timestamp.seconds * 1000 : l.timestamp); return isNaN(d.getTime()) ? "" : d.toLocaleString("zh-TW"); })(),
        safeText(l.user),
        ACTION_LABELS[l.action] || safeText(l.action),
        safeText(l.targetLabel || l.target),
        safeText(l.note).replace(/[\r\n,]/g, " "),
      ].join(","));
    });
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `編輯紀錄_${toDateStr(new Date())}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const reload = async () => {
    setLoading(true);
    try {
      const colRef = collection(db, "teams", "longmen", "audit_log");
      const q = query(colRef, orderBy("timestamp", "desc"), limit(pageSize));
      const snap = await getDocs(q);
      const arr = [];
      snap.forEach(doc => arr.push({ id: doc.id, ...doc.data() }));
      setLogs(arr);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--accent-2)", borderColor: "var(--accent-2)", color: "#fff" }}>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <History size={20} strokeWidth={2.5} style={{ color: "#F6C53C" }} />
            <div>
              <div className="text-[10px] tk-x" style={{ color: "rgba(255,255,255,0.6)" }}>
                AUDIT LOG · 編輯紀錄
              </div>
              <div className="display-cn text-lg sm:text-xl">主管理員後台</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={reload}
                    className="btn-tactile flex items-center gap-1 px-3 py-1.5 rounded text-xs border"
                    style={{ borderColor: "rgba(255,255,255,0.4)", color: "#fff" }}>
              <RefreshCw size={12} strokeWidth={2.5} />
              重新載入
            </button>
            <button onClick={exportLogsCSV}
                    className="btn-tactile flex items-center gap-1 px-3 py-1.5 rounded text-xs border-2 font-medium"
                    style={{ borderColor: "#F6C53C", background: "#F6C53C", color: "var(--accent-2)" }}>
              <Download size={12} strokeWidth={2.5} />
              匯出
            </button>
          </div>
        </div>
        <div className="mt-2 text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>
          所有編輯動作的完整紀錄。僅主管理員可看。資料永久保留。
        </div>
      </section>

      {/* Filters */}
      <section className="rounded-xl p-3 border"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <Filter size={12} strokeWidth={2.5} style={{ color: "var(--mute)" }} />
          <span className="tk-l" style={{ color: "var(--mute)" }}>篩選</span>
          <select value={filterAction} onChange={e => setFilterAction(e.target.value)}
                  className="px-2 py-1 rounded border text-xs"
                  style={{ borderColor: "var(--line)" }}>
            <option value="all">全部動作</option>
            <option value="edit_attendance">點名修改</option>
            <option value="add_person">新增隊員</option>
            <option value="edit_person">編輯隊員</option>
            <option value="import_schedule">批次匯入課表</option>
            <option value="delete_person">刪除隊員</option>
            <option value="restore_person">還原隊員</option>
            <option value="permanent_delete_person">永久刪除</option>
            <option value="add_admin">新增管理員</option>
            <option value="remove_admin">移除管理員</option>
          </select>
          <select value={filterUser} onChange={e => setFilterUser(e.target.value)}
                  className="px-2 py-1 rounded border text-xs num"
                  style={{ borderColor: "var(--line)" }}>
            <option value="all">所有操作者</option>
            {userList.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
          <select value={pageSize} onChange={e => setPageSize(Number(e.target.value))}
                  className="px-2 py-1 rounded border text-xs"
                  style={{ borderColor: "var(--line)" }}>
            <option value={50}>最近 50 筆</option>
            <option value={100}>最近 100 筆</option>
            <option value={500}>最近 500 筆</option>
          </select>
          <span className="ml-auto num text-[11px]" style={{ color: "var(--mute)" }}>
            顯示 {filteredLogs.length} / 共 {logs.length} 筆
          </span>
        </div>
      </section>

      {/* Logs */}
      {loading ? (
        <div className="text-center py-12" style={{ color: "var(--mute)" }}>
          <RefreshCw size={20} className="inline animate-spin mr-2" />
          載入中...
        </div>
      ) : filteredLogs.length === 0 ? (
        <div className="text-center py-12 rounded-xl border-2 border-dashed"
             style={{ borderColor: "var(--line)", color: "var(--mute)" }}>
          <FileText size={28} className="inline mb-2" />
          <div className="text-sm">沒有符合條件的紀錄</div>
        </div>
      ) : (
        <section className="space-y-2">
          {filteredLogs.map(log => <AuditLogRow key={log.id} log={log} />)}
        </section>
      )}
    </div>
  );
}

const ACTION_LABELS = {
  edit_attendance: "✏️ 點名修改",
  add_person: "➕ 新增隊員",
  edit_person: "✏️ 編輯隊員",
  delete_person: "🗑️ 軟刪除隊員",
  restore_person: "⏪ 還原隊員",
  permanent_delete_person: "🔥 永久刪除",
  add_admin: "👤 新增管理員",
  remove_admin: "✗ 移除管理員",
  set_first_owner: "👑 初始化主管理員",
  reimport_calendar: "🔄 重新匯入行事曆",
  edit_calendar: "📅 編輯行事曆",
  export_roster: "📥 匯出隊員名單",
  promote_grade: "🎓 升年級",
  lock_month: "🔒 鎖定月份",
  unlock_month: "🔓 解鎖月份",
  approve_viewer: "✓ 核准訪客",
  reject_viewer: "✕ 拒絕訪客",
  remove_viewer: "🗑 移除訪客",
  request_access: "📨 申請存取",
  import_schedule: "📥 批次匯入課表",
};

// 把紀錄欄位轉成可安全顯示的字串（舊資料或其他來源可能存成物件/數字）
const safeText = (v) => {
  if (v == null) return "";
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  try { return JSON.stringify(v); } catch { return String(v); }
};
const safeJson = (v) => { try { return JSON.stringify(v, null, 2); } catch { return String(v); } };

function AuditLogRow({ log }) {
  const [expanded, setExpanded] = useState(false);
  // timestamp 可能是數字、字串、或 Firestore Timestamp 物件
  const ts = typeof log.timestamp?.toMillis === "function" ? log.timestamp.toMillis()
           : typeof log.timestamp?.seconds === "number" ? log.timestamp.seconds * 1000
           : log.timestamp;
  const dt = new Date(ts);
  const valid = !isNaN(dt.getTime());
  const dateStr = valid ? dt.toLocaleDateString("zh-TW") : "—";
  const timeStr = valid ? dt.toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" }) : "";
  const action = safeText(log.action);
  const label = ACTION_LABELS[action] || action || "(未知動作)";
  const hasDetails = log.before != null || log.after != null || log.note != null;

  // 動作類型決定顏色
  let accent = "var(--ink)";
  if (action.includes("delete")) accent = "var(--red)";
  else if (action.includes("add") || action.includes("restore")) accent = "var(--green)";
  else if (action.includes("edit") || action.includes("import")) accent = "var(--blue)";
  else if (action === "set_first_owner") accent = "var(--accent-2)";

  return (
    <div className="rounded-xl border p-3"
         style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <div className="flex items-baseline gap-2 flex-wrap">
        <div className="num text-[10px]" style={{ color: "var(--mute)", minWidth: 80 }}>
          {dateStr} {timeStr}
        </div>
        <span className="text-sm font-medium" style={{ color: accent }}>
          {label}
        </span>
        <span className="num text-[11px]" style={{ color: "var(--mute)" }}>
          by {safeText(log.user)}
        </span>
        {hasDetails && (
          <button onClick={() => setExpanded(e => !e)}
                  className="ml-auto text-[11px] px-2 py-0.5 rounded border"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            {expanded ? "收合" : "詳情"}
          </button>
        )}
      </div>
      {log.targetLabel != null && (
        <div className="text-sm mt-1" style={{ color: "var(--ink)" }}>
          {safeText(log.targetLabel)}
        </div>
      )}
      {expanded && (
        <div className="mt-2 pt-2 border-t text-xs space-y-2"
             style={{ borderColor: "var(--line)" }}>
          {log.note != null && (
            <div>
              <div className="text-[10px] tk-l mb-1" style={{ color: "var(--mute)" }}>備註</div>
              <div style={{ color: "var(--ink-2)" }}>{safeText(log.note)}</div>
            </div>
          )}
          {log.before != null && (
            <div>
              <div className="text-[10px] tk-l mb-1" style={{ color: "var(--red)" }}>修改前</div>
              <pre className="text-[10px] p-2 rounded overflow-x-auto"
                   style={{ background: "var(--red-bg)", color: "var(--ink-2)" }}>
                {safeJson(log.before)}
              </pre>
            </div>
          )}
          {log.after != null && (
            <div>
              <div className="text-[10px] tk-l mb-1" style={{ color: "var(--green)" }}>修改後</div>
              <pre className="text-[10px] p-2 rounded overflow-x-auto"
                   style={{ background: "var(--green-bg)", color: "var(--ink-2)" }}>
                {safeJson(log.after)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============ SETTINGS VIEW ============
function SettingsView({ user, attendance, setAttendance, roster, setRoster, logAction }) {
  const [reimporting, setReimporting] = useState(false);
  const [confirmStep, setConfirmStep] = useState(0); // 0=idle, 1=confirm, 2=done
  const [resultText, setResultText] = useState("");
  // 升年級狀態
  const [pgConfirm, setPgConfirm] = useState(0); // 0=idle, 1=preview, 2=confirm, 3=done
  const [pgResult, setPgResult] = useState("");

  // 計算行事曆統計
  const calStats = useMemo(() => {
    const dates = Object.keys(VENUE_CALENDAR);
    const months = new Set(dates.map(d => d.slice(0, 7)));
    let yyDays = 0, longmenDays = 0, closedDays = 0;
    let yyAm = 0, yyPm = 0;
    Object.values(VENUE_CALENDAR).forEach(v => {
      if (v.am === "yongyun") yyAm++;
      if (v.pm === "yongyun") yyPm++;
      if (v.am === "yongyun" || v.pm === "yongyun") yyDays++;
      if (v.am === "longmen" || v.pm === "longmen") longmenDays++;
      if (v.am === "closed" && v.pm === "closed") closedDays++;
    });
    return {
      total: dates.length,
      months: months.size,
      firstDate: dates.sort()[0],
      lastDate: dates.sort().slice(-1)[0],
      yyAm, yyPm,
      yyDays, longmenDays, closedDays,
      noteDays: Object.values(VENUE_CALENDAR).filter(v => v.note).length,
    };
  }, []);

  // 判斷一天是否「已有任何點名資料」
  // 包含：任何人的 am/pm 點名、遲到、個練、備註、整日備註
  const hasAttendanceData = (dayData) => {
    if (!dayData) return false;
    const checkObj = (o) => o && Object.keys(o).length > 0;
    if (checkObj(dayData.am)) return true;
    if (checkObj(dayData.pm)) return true;
    if (checkObj(dayData.am_late)) return true;
    if (checkObj(dayData.pm_late)) return true;
    if (checkObj(dayData.am_solo)) return true;
    if (checkObj(dayData.pm_solo)) return true;
    if (checkObj(dayData.am_notes)) return true;
    if (checkObj(dayData.pm_notes)) return true;
    if (dayData.notes && dayData.notes.trim()) return true;
    return false;
  };

  // 預覽：哪些日期會被覆蓋、哪些會被保留
  const reimportPreview = useMemo(() => {
    const willUpdate = [];   // 沒人點名 → 會被重設
    const willKeep = [];     // 有人點名 → 保留
    Object.keys(VENUE_CALENDAR).forEach(dateStr => {
      const dayData = attendance[dateStr];
      if (hasAttendanceData(dayData)) {
        willKeep.push(dateStr);
      } else {
        willUpdate.push(dateStr);
      }
    });
    return { willUpdate: willUpdate.length, willKeep: willKeep.length };
  }, [attendance]);

  const doReimport = async () => {
    setReimporting(true);
    let updatedCount = 0;
    let skippedCount = 0;
    const updateDates = [];

    setAttendance(prev => {
      const next = { ...prev };
      Object.keys(VENUE_CALENDAR).forEach(dateStr => {
        const dayData = next[dateStr];
        if (hasAttendanceData(dayData)) {
          skippedCount++;
          return;
        }
        // 重設此日的場地（保留可能存在的整日備註，因為使用者可能加過）
        const calEntry = VENUE_CALENDAR[dateStr];
        const newDay = { ...(dayData || {}) };
        newDay.venue = { am: calEntry.am, pm: calEntry.pm };
        // 如果該日沒人手動加過備註且行事曆有備註 → 套用
        if (!newDay.notes && calEntry.note) {
          newDay.notes = calEntry.note;
        }
        next[dateStr] = newDay;
        updatedCount++;
        if (updateDates.length < 5) updateDates.push(dateStr);
      });
      return next;
    }, {
      // 不指定 dateStr，所以這個 setAttendance 只會本地保存（合理：是大量批次操作）
      // 實際每日資料的儲存由 setAttendance 內建邏輯處理
      logPayload: null, // 不寫到日誌（我們手動寫一筆統合的）
    });

    // 補一筆統合的編輯紀錄
    if (logAction) {
      try {
        await logAction({
          action: "reimport_calendar",
          target: "calendar",
          targetLabel: `重新匯入行事曆（更新 ${updatedCount} 天，保留 ${skippedCount} 天）`,
          before: null,
          after: { updatedCount, skippedCount, sampleDates: updateDates },
          note: "從 Excel 行事曆預設值重新匯入。已有點名資料的日期保持原樣。",
        });
      } catch (e) {
        console.error("logAction failed:", e);
      }
    }

    setResultText(`✅ 重新匯入完成！更新 ${updatedCount} 天、保留 ${skippedCount} 天（已有點名資料）`);
    setConfirmStep(2);
    setReimporting(false);
  };

  return (
    <div className="space-y-4">
      <header>
        <h2 className="display-cn text-xl sm:text-2xl mb-1" style={{ color: "var(--ink)" }}>
          ⚙️ 系統設定
        </h2>
        <p className="text-xs sm:text-sm" style={{ color: "var(--mute)" }}>
          重要管理功能（僅主管理員可存取）
        </p>
      </header>

      {/* 行事曆狀態 */}
      <section className="rounded-2xl border-2 p-4 sm:p-5"
               style={{ background: "var(--panel)", borderColor: "var(--line-strong)" }}>
        <div className="flex items-center gap-2 mb-3">
          <CalendarDays size={18} strokeWidth={2.5} style={{ color: "var(--ink-2)" }} />
          <h3 className="display-cn text-base sm:text-lg" style={{ color: "var(--ink)" }}>
            Excel 行事曆狀態
          </h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
          <div>
            <div className="text-[10px] tk-l" style={{ color: "var(--mute)" }}>涵蓋月份</div>
            <div className="num text-2xl font-bold" style={{ color: "var(--ink)" }}>{calStats.months}</div>
            <div className="text-[10px]" style={{ color: "var(--mute)" }}>個月</div>
          </div>
          <div>
            <div className="text-[10px] tk-l" style={{ color: "var(--mute)" }}>總天數</div>
            <div className="num text-2xl font-bold" style={{ color: "var(--ink)" }}>{calStats.total}</div>
            <div className="text-[10px]" style={{ color: "var(--mute)" }}>天</div>
          </div>
          <div>
            <div className="text-[10px] tk-l" style={{ color: VENUES.yongyun.color }}>{EXT_LABEL}場次</div>
            <div className="num text-2xl font-bold" style={{ color: VENUES.yongyun.color }}>
              {calStats.yyAm + calStats.yyPm}
            </div>
            <div className="text-[10px]" style={{ color: "var(--mute)" }}>場 (早+午)</div>
          </div>
          <div>
            <div className="text-[10px] tk-l" style={{ color: VENUES.closed.color }}>整日停練</div>
            <div className="num text-2xl font-bold" style={{ color: VENUES.closed.color }}>
              {calStats.closedDays}
            </div>
            <div className="text-[10px]" style={{ color: "var(--mute)" }}>天</div>
          </div>
        </div>
        <div className="text-xs px-3 py-2 rounded-lg"
             style={{ background: "var(--panel-2)", color: "var(--ink-2)" }}>
          📅 範圍：<span className="num">{calStats.firstDate}</span> ~ <span className="num">{calStats.lastDate}</span>
          {" · "}
          <span style={{ color: "var(--mute)" }}>
            其中 {calStats.noteDays} 天有特殊備註（比賽、月考、節日）
          </span>
        </div>
      </section>

      {/* 重新匯入行事曆 */}
      <section className="rounded-2xl border-2 p-4 sm:p-5"
               style={{ background: "var(--amber-bg)", borderColor: "var(--amber)" }}>
        <div className="flex items-center gap-2 mb-2">
          <RefreshCw size={18} strokeWidth={2.5} style={{ color: "#5C4810" }} />
          <h3 className="display-cn text-base sm:text-lg" style={{ color: "#5C4810" }}>
            重新匯入行事曆
          </h3>
        </div>
        <div className="text-xs sm:text-sm space-y-2 mb-3" style={{ color: "#5C4810" }}>
          <p>從 Excel 行事曆重新套用場地預設值。</p>
          <p>
            ✅ <strong>不會影響</strong>已有任何點名資料的日期（出席/缺席/遲到/個練/備註）
          </p>
          <p>
            🔄 <strong>會重設</strong>沒人點過名的日期，套用 Excel 排定的場地
          </p>
        </div>

        {/* 預覽 */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="rounded-lg p-3" style={{ background: "rgba(255, 255, 255, 0.6)" }}>
            <div className="text-[10px] tk-l" style={{ color: "#5C4810" }}>會被重設</div>
            <div className="num text-2xl font-bold" style={{ color: "#5C4810" }}>{reimportPreview.willUpdate}</div>
            <div className="text-[10px]" style={{ color: "#5C4810", opacity: 0.7 }}>天（沒人點名）</div>
          </div>
          <div className="rounded-lg p-3" style={{ background: "rgba(255, 255, 255, 0.6)" }}>
            <div className="text-[10px] tk-l" style={{ color: "var(--green)" }}>會被保留</div>
            <div className="num text-2xl font-bold" style={{ color: "var(--green)" }}>{reimportPreview.willKeep}</div>
            <div className="text-[10px]" style={{ color: "#5C4810", opacity: 0.7 }}>天（已有點名）</div>
          </div>
        </div>

        {confirmStep === 0 && (
          <button onClick={() => setConfirmStep(1)}
                  className="btn-tactile w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm"
                  style={{ background: "var(--amber)", color: "#3D2F00" }}>
            <RefreshCw size={14} strokeWidth={2.5} />
            重新匯入行事曆
          </button>
        )}

        {confirmStep === 1 && (
          <div className="space-y-2">
            <div className="rounded-lg p-3 border-2"
                 style={{ background: "var(--red-bg)", borderColor: "var(--red)" }}>
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle size={16} strokeWidth={2.5} style={{ color: "var(--red)" }} />
                <span className="font-bold text-sm" style={{ color: "var(--red)" }}>確認要重新匯入嗎？</span>
              </div>
              <p className="text-xs" style={{ color: "var(--ink-2)" }}>
                將更新 <strong>{reimportPreview.willUpdate}</strong> 天的場地設定。
                此動作會記錄在編輯紀錄中。
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setConfirmStep(0)} disabled={reimporting}
                      className="btn-tactile flex-1 px-4 py-2 rounded-lg text-sm font-medium border-2"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                取消
              </button>
              <button onClick={doReimport} disabled={reimporting}
                      className="btn-tactile flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
                      style={{ background: "var(--red)", color: "#fff", opacity: reimporting ? 0.6 : 1 }}>
                {reimporting ? "處理中..." : "✓ 確認執行"}
              </button>
            </div>
          </div>
        )}

        {confirmStep === 2 && (
          <div className="rounded-lg p-3 border-2"
               style={{ background: "var(--green-bg)", borderColor: "var(--green)" }}>
            <div className="text-sm font-bold mb-1" style={{ color: "var(--green)" }}>
              {resultText}
            </div>
            <button onClick={() => setConfirmStep(0)}
                    className="btn-tactile mt-2 px-3 py-1 rounded text-xs"
                    style={{ background: "var(--ink)", color: "var(--bg)" }}>
              關閉
            </button>
          </div>
        )}
      </section>

      {/* 月份鎖定區 */}
      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <h3 className="display-cn text-base sm:text-lg mb-2" style={{ color: "var(--ink)" }}>
          🔒 月份鎖定
        </h3>
        <p className="text-xs mb-3" style={{ color: "var(--mute)" }}>
          每月底鎖定該月，之後修改隊員訓練表（sch）不會影響該月歷史統計。<br/>
          鎖定時系統會把當下訓練表「快照」存進去。
        </p>
        <MonthLockSection
          attendance={attendance}
          setAttendance={setAttendance}
          roster={roster}
          user={user}
          logAction={logAction}
        />
      </section>

      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <h3 className="display-cn text-base sm:text-lg mb-3" style={{ color: "var(--ink)" }}>
          🎓 升年級工具
        </h3>
        <p className="text-xs mb-4" style={{ color: "var(--mute)" }}>
          學期末用：9 年級畢業（軟刪除）、8 年級升 9、7 年級升 8。歷史紀錄全部保留。
        </p>

        {(() => {
          const grade9 = roster.filter(p => p.grade === 9);
          const grade8 = roster.filter(p => p.grade === 8);
          const grade7 = roster.filter(p => p.grade === 7);
          return (
            <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
              <div className="rounded-lg p-3 border-2"
                   style={{ background: "var(--red-bg)", borderColor: "var(--red)" }}>
                <div className="font-bold mb-1" style={{ color: "var(--red)" }}>9 年級 → 畢業</div>
                <div className="num text-2xl font-bold" style={{ color: "var(--red)" }}>{grade9.length}</div>
                <div style={{ color: "var(--ink-2)" }}>位將軟刪除</div>
              </div>
              <div className="rounded-lg p-3 border-2"
                   style={{ background: "var(--accent-bg)", borderColor: "var(--accent)" }}>
                <div className="font-bold mb-1" style={{ color: "var(--accent-2)" }}>8 → 9 年級</div>
                <div className="num text-2xl font-bold" style={{ color: "var(--accent-2)" }}>{grade8.length}</div>
                <div style={{ color: "var(--ink-2)" }}>位升年級</div>
              </div>
              <div className="rounded-lg p-3 border-2"
                   style={{ background: "var(--green-bg)", borderColor: "var(--green)" }}>
                <div className="font-bold mb-1" style={{ color: "var(--green)" }}>7 → 8 年級</div>
                <div className="num text-2xl font-bold" style={{ color: "var(--green)" }}>{grade7.length}</div>
                <div style={{ color: "var(--ink-2)" }}>位升年級</div>
              </div>
            </div>
          );
        })()}

        {pgConfirm === 0 && (
          <button onClick={() => setPgConfirm(1)}
                  className="btn-tactile w-full px-4 py-3 rounded-lg font-medium border-2 flex items-center justify-center gap-2"
                  style={{ background: "var(--accent-bg)", borderColor: "var(--accent)", color: "var(--accent-2)" }}>
            🎓 開始升年級
          </button>
        )}

        {pgConfirm === 1 && (
          <div className="rounded-lg p-3 sm:p-4 border-2 space-y-3"
               style={{ background: "var(--amber-bg)", borderColor: "var(--amber)" }}>
            <div className="flex items-start gap-2">
              <AlertTriangle size={16} strokeWidth={2.5} style={{ color: "#5C4810", marginTop: 2 }} />
              <div className="text-xs sm:text-sm" style={{ color: "#5C4810" }}>
                <div className="font-bold mb-1">⚠️ 即將執行：</div>
                <div>• {roster.filter(p => p.grade === 9).length} 位 9 年級 → 軟刪除（歷史紀錄保留，可在「管理」分頁還原）</div>
                <div>• {roster.filter(p => p.grade === 8).length} 位 8 年級 → 升 9 年級</div>
                <div>• {roster.filter(p => p.grade === 7).length} 位 7 年級 → 升 8 年級</div>
                <div className="mt-2 font-bold">記得學期初來新增 7 年級新生！</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setPgConfirm(0)}
                      className="btn-tactile flex-1 px-3 py-2 rounded-md text-sm font-medium border-2"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                取消
              </button>
              <button onClick={async () => {
                // 執行升年級
                const grade9 = roster.filter(p => p.grade === 9);
                const grade8 = roster.filter(p => p.grade === 8);
                const grade7 = roster.filter(p => p.grade === 7);
                
                // 1. 把 9 年級加入 deleted_persons
                try {
                  const ref = doc(db, "teams", "longmen", "data", "deleted_persons");
                  const snap = await getDoc(ref);
                  const existing = snap.exists() ? (snap.data().value || []) : [];
                  const toDelete = grade9.map(p => ({
                    ...p,
                    deletedAt: Date.now(),
                    deletedBy: user.email,
                    deleteReason: "畢業（升年級工具）",
                  }));
                  await setDoc(ref, { value: [...existing, ...toDelete] });
                } catch (e) {
                  console.error("加入 deleted_persons 失敗", e);
                }

                // 2. 更新 roster：移除 9 年級、8 升 9、7 升 8
                setRoster(prev => prev
                  .filter(p => p.grade !== 9)  // 移除原 9 年級
                  .map(p => {
                    if (p.grade === 8) return { ...p, grade: 9 };
                    if (p.grade === 7) return { ...p, grade: 8 };
                    return p;
                  }), {
                  logPayload: {
                    target: "roster",
                    targetLabel: `升年級：9升畢業 ${grade9.length} 人 / 8升9 ${grade8.length} 人 / 7升8 ${grade7.length} 人`,
                    before: { grade9: grade9.length, grade8: grade8.length, grade7: grade7.length },
                    after: { grade9: grade8.length, grade8: grade7.length, grade7: 0, graduated: grade9.length },
                  },
                });
                if (logAction) {
                  logAction({
                    action: "promote_grade",
                    target: "roster",
                    targetLabel: `升年級：${grade9.length} 位畢業、${grade8.length} 位 8→9、${grade7.length} 位 7→8`,
                  });
                }
                setPgResult(`✅ 完成！9 年級 ${grade9.length} 位已軟刪除、8 年級 ${grade8.length} 位升 9、7 年級 ${grade7.length} 位升 8`);
                setPgConfirm(3);
              }}
                      className="btn-tactile flex-1 px-3 py-2 rounded-md text-sm font-medium"
                      style={{ background: "var(--accent-2)", color: "#fff" }}>
                確認執行
              </button>
            </div>
          </div>
        )}

        {pgConfirm === 3 && (
          <div className="rounded-lg p-3 sm:p-4 border-2"
               style={{ background: "var(--green-bg)", borderColor: "var(--green)" }}>
            <div className="flex items-start gap-2">
              <Check size={16} strokeWidth={2.5} style={{ color: "var(--green)", marginTop: 2 }} />
              <div className="text-xs sm:text-sm" style={{ color: "var(--green)" }}>
                {pgResult}
              </div>
            </div>
            <button onClick={() => { setPgConfirm(0); setPgResult(""); }}
                    className="btn-tactile mt-3 w-full px-3 py-2 rounded-md text-sm font-medium"
                    style={{ background: "var(--green)", color: "#fff" }}>
              完成
            </button>
          </div>
        )}
      </section>
      {/* 系統資訊 */}
      <section className="rounded-2xl border-2 p-4 sm:p-5"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <h3 className="display-cn text-base sm:text-lg mb-3" style={{ color: "var(--ink)" }}>
          系統資訊
        </h3>
        <div className="text-xs space-y-1.5" style={{ color: "var(--ink-2)" }}>
          <div>📍 場地預設邏輯：手動設定 → Excel 行事曆 → 週六外練場地（預設{VENUES.yongyun.label}，可依日期改名）/ 週日停練 / 平日龍門</div>
          <div>💰 外練場地費用：每人每場次 ${VENUE_FEE}（個練免費）</div>
          <div>⭐ 個練規則：外練場次當日勾選任一場 → 整天免費</div>
          <div>🔒 編輯期限：點名後 24 小時可修改（主管理員不受限）</div>
        </div>
      </section>
    </div>
  );
}

// ============ MONTH LOCK SECTION ============
function MonthLockSection({ attendance, setAttendance, roster, user, logAction }) {
  const today = new Date();
  const [viewY, setViewY] = useState(today.getFullYear());
  const [viewM, setViewM] = useState(today.getMonth());
  const [confirmLock, setConfirmLock] = useState(null); // { Y, M } or null
  const [confirmUnlock, setConfirmUnlock] = useState(null); // { Y, M } or null

  const monthStr = `${viewY}-${pad(viewM + 1)}`;
  const isLocked = isMonthLocked(attendance, monthStr);
  const lockData = attendance[`__lock_${monthStr}`];

  // 統計該月有多少天有點名紀錄
  const monthStats = useMemo(() => {
    let daysWithAttendance = 0;
    Object.keys(attendance).forEach(dateStr => {
      if (!dateStr.startsWith(monthStr)) return;
      if (dateStr.startsWith("__")) return;  // skip __lock_*
      const d = attendance[dateStr];
      if (d && (Object.keys(d.am || {}).length > 0 || Object.keys(d.pm || {}).length > 0)) {
        daysWithAttendance++;
      }
    });
    return { daysWithAttendance };
  }, [attendance, monthStr]);

  const goPrev = () => {
    const { Y: nY, M: nM } = shiftMonth(viewY, viewM, -1);
    setViewY(nY); setViewM(nM);
  };
  const goNext = () => {
    const { Y: nY, M: nM } = shiftMonth(viewY, viewM, 1);
    setViewY(nY); setViewM(nM);
  };

  const doLock = () => {
    // 把當前 roster 的 sch 快照存進該月 lock 區
    const schSnapshot = {};
    roster.forEach(p => {
      schSnapshot[p.seq] = [...p.sch];
    });
    setAttendance(prev => ({
      ...prev,
      [`__lock_${monthStr}`]: {
        lockedAt: Date.now(),
        lockedBy: user.email,
        schSnapshot,
        rosterSize: roster.length,
      },
    }), {
      logPayload: {
        target: `lock/${monthStr}`,
        targetLabel: `鎖定 ${viewY} 年 ${viewM + 1} 月`,
        before: null,
        after: { rosterSize: roster.length, lockedBy: user.email },
      },
    });
    if (logAction) {
      logAction({
        action: "lock_month",
        target: `lock/${monthStr}`,
        targetLabel: `鎖定 ${viewY} 年 ${viewM + 1} 月（${roster.length} 位隊員的訓練表已快照）`,
      });
    }
    setConfirmLock(null);
  };

  const doUnlock = () => {
    setAttendance(prev => {
      const next = { ...prev };
      delete next[`__lock_${monthStr}`];
      return next;
    }, {
      logPayload: {
        target: `lock/${monthStr}`,
        targetLabel: `解鎖 ${viewY} 年 ${viewM + 1} 月`,
        before: { rosterSize: lockData?.rosterSize },
        after: null,
      },
    });
    if (logAction) {
      logAction({
        action: "unlock_month",
        target: `lock/${monthStr}`,
        targetLabel: `解鎖 ${viewY} 年 ${viewM + 1} 月`,
      });
    }
    setConfirmUnlock(null);
  };

  return (
    <>
      {/* 月份切換 */}
      <div className="flex items-center justify-between gap-2 mb-3 p-3 rounded-lg"
           style={{ background: "var(--panel-2)" }}>
        <button onClick={goPrev}
                className="btn-tactile w-8 h-8 rounded-md flex items-center justify-center border"
                style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
          <ChevronLeft size={16} strokeWidth={2.5} />
        </button>
        <div className="display-cn text-base sm:text-lg font-bold" style={{ color: "var(--ink)" }}>
          {viewY} 年 {viewM + 1} 月
          {isLocked && (
            <span className="ml-2 text-xs px-2 py-0.5 rounded-full"
                  style={{ background: "var(--green-bg)", color: "var(--green)", fontWeight: 700 }}>
              🔒 已鎖定
            </span>
          )}
        </div>
        <button onClick={goNext}
                className="btn-tactile w-8 h-8 rounded-md flex items-center justify-center border"
                style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
          <ChevronRight size={16} strokeWidth={2.5} />
        </button>
      </div>

      {/* 月份資訊 */}
      <div className="text-xs mb-3 space-y-1" style={{ color: "var(--ink-2)" }}>
        <div>📊 該月有點名紀錄：<span className="num font-bold">{monthStats.daysWithAttendance}</span> 天</div>
        {isLocked && lockData && (
          <>
            <div>🔒 鎖定時間：{new Date(lockData.lockedAt).toLocaleString("zh-TW")}</div>
            <div>👤 鎖定人：{lockData.lockedBy}</div>
            <div>👥 鎖定當下隊員數：{lockData.rosterSize} 人</div>
          </>
        )}
      </div>

      {/* 鎖定/解鎖按鈕 */}
      {!isLocked ? (
        confirmLock ? (
          <div className="rounded-lg p-3 border-2 space-y-2"
               style={{ background: "var(--amber-bg)", borderColor: "var(--amber)" }}>
            <div className="text-xs sm:text-sm" style={{ color: "#5C4810" }}>
              <div className="font-bold mb-1">⚠️ 確認鎖定 {viewY} 年 {viewM + 1} 月？</div>
              <div>系統會把當下 {roster.length} 位隊員的訓練表快照存進去。</div>
              <div>之後改 sch（管理分頁）→ 不影響此月份統計。</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setConfirmLock(null)}
                      className="btn-tactile flex-1 px-3 py-2 rounded-md text-sm border-2"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                取消
              </button>
              <button onClick={doLock}
                      className="btn-tactile flex-1 px-3 py-2 rounded-md text-sm font-medium"
                      style={{ background: "var(--green)", color: "#fff" }}>
                🔒 確認鎖定
              </button>
            </div>
          </div>
        ) : (
          <button onClick={() => setConfirmLock(true)}
                  className="btn-tactile w-full px-4 py-3 rounded-lg font-medium border-2 flex items-center justify-center gap-2"
                  style={{ background: "var(--accent-bg)", borderColor: "var(--accent)", color: "var(--accent-2)" }}>
            🔒 鎖定 {viewY} 年 {viewM + 1} 月
          </button>
        )
      ) : (
        confirmUnlock ? (
          <div className="rounded-lg p-3 border-2 space-y-2"
               style={{ background: "var(--red-bg)", borderColor: "var(--red)" }}>
            <div className="text-xs sm:text-sm" style={{ color: "var(--red)" }}>
              <div className="font-bold mb-1">⚠️ 確認解鎖？</div>
              <div>解鎖後，當下訓練表（sch）會生效於此月份。</div>
              <div>歷史統計可能會跟著變動。</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setConfirmUnlock(null)}
                      className="btn-tactile flex-1 px-3 py-2 rounded-md text-sm border-2"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                取消
              </button>
              <button onClick={doUnlock}
                      className="btn-tactile flex-1 px-3 py-2 rounded-md text-sm font-medium"
                      style={{ background: "var(--red)", color: "#fff" }}>
                🔓 確認解鎖
              </button>
            </div>
          </div>
        ) : (
          <button onClick={() => setConfirmUnlock(true)}
                  className="btn-tactile w-full px-4 py-3 rounded-lg font-medium border-2"
                  style={{ background: "var(--panel-2)", borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            🔓 解鎖此月份
          </button>
        )
      )}
    </>
  );
}

// ============ SWIM STATS VIEW (比賽成績) ============
// 工具：把秒數轉成 m:ss.xx 格式
const formatTime = (sec) => {
  if (sec === null || sec === undefined || isNaN(sec)) return "—";
  const totalSec = Number(sec);
  if (totalSec < 60) return totalSec.toFixed(2);
  const min = Math.floor(totalSec / 60);
  const s = (totalSec - min * 60).toFixed(2).padStart(5, "0");
  return `${min}:${s}`;
};

// 解析時間字串：1:23.45 / 1:23:45 / 83.45 / 純秒數
const parseTime = (str) => {
  if (typeof str === "number") return str;
  if (!str || typeof str !== "string") return null;
  str = str.trim();
  if (!str) return null;
  // m:ss.xx 或 m:ss:xx
  if (str.includes(":")) {
    const parts = str.split(/[:：]/).map(p => parseFloat(p));
    if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    }
    if (parts.length === 3) {
      // 1:23:45 也視為 1分23.45秒
      return parts[0] * 60 + parts[1] + parts[2] / 100;
    }
  }
  const n = parseFloat(str);
  return isNaN(n) ? null : n;
};

function SwimStatsView({ swimStats, setSwimStats, swimStatsLoaded, isAdmin, isOwner, logAction, user }) {
  const [subTab, setSubTab] = useState("swimmer");  // swimmer / event / meet
  const [selectedSwimmer, setSelectedSwimmer] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedMeet, setSelectedMeet] = useState(null);

  // 處理初始化（如果還沒有資料）
  if (!swimStatsLoaded) {
    return (
      <div className="rounded-2xl p-8 border-2 text-center"
           style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <div className="text-sm" style={{ color: "var(--mute)" }}>載入中...</div>
      </div>
    );
  }

  const hasData = swimStats.swimmers && Object.keys(swimStats.swimmers).length > 0;

  if (!hasData) {
    // 沒資料畫面（首次初始化）
    return (
      <div className="space-y-4">
        <section className="rounded-2xl p-6 sm:p-8 border-2 text-center"
                 style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
          <div className="text-6xl mb-3">🏆</div>
          <h2 className="display-cn text-xl sm:text-2xl mb-2" style={{ color: "var(--ink)" }}>
            比賽成績
          </h2>
          {isOwner ? (
            <>
              <p className="text-sm mb-4" style={{ color: "var(--ink-2)" }}>
                目前還沒有比賽成績資料。<br/>
                可以從原本的 swim-stats 系統匯出 JSON 後上傳。
              </p>
              <SwimStatsImporter swimStats={swimStats} setSwimStats={setSwimStats} logAction={logAction} />
            </>
          ) : (
            <p className="text-sm" style={{ color: "var(--mute)" }}>
              比賽成績資料尚未匯入。
            </p>
          )}
        </section>
      </div>
    );
  }

  // 主要介面
  return (
    <div className="space-y-4">
      {/* Header */}
      <section className="rounded-2xl p-4 sm:p-5 border-2"
               style={{ background: "var(--ink)", borderColor: "var(--ink)", color: "var(--bg)" }}>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="text-[10px] sm:text-xs tk-x mb-1" style={{ color: "rgba(255,252,246,0.6)" }}>
              SWIM STATS · 比賽成績
            </div>
            <div className="display-cn text-2xl sm:text-3xl" style={{ color: "var(--bg)" }}>
              {Object.keys(swimStats.swimmers).length} 位選手 · {swimStats.meets.length} 場比賽
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] tk-x" style={{ color: "rgba(255,252,246,0.6)" }}>EVENTS</div>
            <div className="num text-3xl sm:text-4xl font-bold" style={{ color: "var(--green-2)" }}>
              {swimStats.events.length}
            </div>
          </div>
        </div>
      </section>

      {/* Sub tabs */}
      <div className="flex gap-1 p-1 rounded-2xl border-2 overflow-x-auto"
           style={{ borderColor: "var(--ink)", background: "var(--panel)" }}>
        {[
          { k: "swimmer", l: "選手", icon: User },
          { k: "event", l: "項目", icon: Trophy },
          { k: "meet", l: "比賽", icon: CalendarDays },
          { k: "compare", l: "對比", icon: BarChart3 },
          { k: "records", l: "紀錄", icon: FileText },
          ...(isOwner ? [{ k: "input", l: "錄入", icon: Edit3 }] : []),
        ].map(t => {
          const active = subTab === t.k;
          const Ic = t.icon;
          return (
            <button key={t.k} onClick={() => setSubTab(t.k)}
                    className="btn-tactile flex-1 flex items-center justify-center gap-1 px-2 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap"
                    style={{
                      background: active ? "var(--ink)" : "transparent",
                      color: active ? "var(--bg)" : "var(--ink-2)",
                      minWidth: 60,
                    }}>
              <Ic size={14} strokeWidth={2.5} />
              {t.l}
            </button>
          );
        })}
      </div>

      {/* 主內容 */}
      {subTab === "swimmer" && (
        <SwimmerView
          swimStats={swimStats}
          selectedSwimmer={selectedSwimmer}
          setSelectedSwimmer={setSelectedSwimmer}
          setSwimStats={setSwimStats}
          isOwner={isOwner}
          logAction={logAction}
        />
      )}
      {subTab === "event" && (
        <EventView
          swimStats={swimStats}
          selectedEvent={selectedEvent}
          setSelectedEvent={setSelectedEvent}
        />
      )}
      {subTab === "meet" && (
        <MeetView
          swimStats={swimStats}
          selectedMeet={selectedMeet}
          setSelectedMeet={setSelectedMeet}
        />
      )}
      {subTab === "compare" && (
        <CompareView swimStats={swimStats} />
      )}
      {subTab === "records" && (
        <RecordsView swimStats={swimStats} />
      )}
      {subTab === "input" && isOwner && (
        <InputView
          swimStats={swimStats}
          setSwimStats={setSwimStats}
          logAction={logAction}
          user={user}
        />
      )}

      {/* 管理員的匯入工具 */}
      {isOwner && (
        <section className="rounded-xl p-3 border"
                 style={{ background: "var(--panel-2)", borderColor: "var(--line)" }}>
          <details>
            <summary className="text-xs cursor-pointer" style={{ color: "var(--mute)" }}>
              ⚙️ 管理工具（主管理員）
            </summary>
            <div className="mt-3">
              <SwimStatsImporter swimStats={swimStats} setSwimStats={setSwimStats} logAction={logAction} />
              {swimStats._version && (
                <div className="text-[10px] mt-2" style={{ color: "var(--mute)" }}>
                  上次更新：{new Date(swimStats._version).toLocaleString("zh-TW")}
                </div>
              )}
            </div>
          </details>
        </section>
      )}
    </div>
  );
}

// === 選手檢視 ===
function SwimmerView({ swimStats, selectedSwimmer, setSelectedSwimmer, setSwimStats, isOwner, logAction }) {
  const { roster } = useRoster();

  // B：合併「成績有的名字」+「roster 全員」→ 確保 roster 上的新選手也會出現
  const statNames = Object.keys(swimStats.swimmers || {});
  const rosterNames = (roster || []).map(p => p.name);
  const allNamesSet = new Set([...statNames, ...rosterNames]);
  const names = sortSwimmerNames([...allNamesSet], roster);

  // 哪些名字「有成績紀錄」（用來標示「尚無成績」）
  const hasRecords = (n) => (swimStats.swimmers[n] || []).length > 0;

  // 依年級分組（比照點名：九 → 八 → 七 → 其他）
  const nameGrade = {};
  (roster || []).forEach(p => { nameGrade[p.name] = p.grade; });
  const grouped = [9, 8, 7]
    .map(g => ({ grade: g, label: GRADE_NAMES[g], members: names.filter(n => nameGrade[n] === g) }))
    .filter(g => g.members.length > 0);
  const others = names.filter(n => nameGrade[n] === undefined);

  // C：偵測「可能改名」的選手 = 有成績、但名字不在 roster 上
  const orphanNames = statNames.filter(n => !rosterNames.includes(n) && hasRecords(n));

  const renderBtn = (n) => {
    const active = selectedSwimmer === n;
    const noRec = !hasRecords(n);
    return (
      <button key={n} onClick={() => setSelectedSwimmer(active ? null : n)}
              className="btn-tactile px-2.5 py-1 rounded-md text-xs font-medium border inline-flex items-center gap-1"
              style={{
                background: active ? "var(--ink)" : "transparent",
                color: active ? "var(--bg)" : (noRec ? "var(--mute)" : "var(--ink-2)"),
                borderColor: active ? "var(--ink)" : "var(--line-strong)",
                borderStyle: noRec ? "dashed" : "solid",
              }}>
        {n}
        {noRec && <span className="text-[9px]" style={{ opacity: 0.7 }}>·無成績</span>}
      </button>
    );
  };

  return (
    <section className="rounded-2xl p-4 sm:p-5 border-2"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <div className="text-[10px] tk-x mb-3" style={{ color: "var(--mute)" }}>
        選擇選手 · {names.length} 位
      </div>

      {/* C：改名偵測提示（只有主管理員看得到 + 能操作） */}
      {isOwner && orphanNames.length > 0 && setSwimStats && (
        <RenameDetector
          orphanNames={orphanNames}
          roster={roster}
          swimStats={swimStats}
          setSwimStats={setSwimStats}
          logAction={logAction}
        />
      )}

      {/* 選手選擇（依年級分組） */}
      <div className="space-y-3 mb-4">
        {grouped.map(g => (
          <div key={g.grade}>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-bold px-2 py-0.5 rounded"
                    style={{ background: "var(--accent-bg)", color: "var(--accent-2)" }}>
                {g.label}
              </span>
              <span className="num text-[10px]" style={{ color: "var(--mute)" }}>
                {g.members.length} 位
              </span>
              <span className="flex-1 h-px" style={{ background: "var(--line)" }} />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.members.map(renderBtn)}
            </div>
          </div>
        ))}
        {others.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-bold px-2 py-0.5 rounded"
                    style={{ background: "#FBE7D5", color: "#9A6420" }}>
                其他
              </span>
              <span className="num text-[10px]" style={{ color: "var(--mute)" }}>
                {others.length} 位（不在點名名單）
              </span>
              <span className="flex-1 h-px" style={{ background: "var(--line)" }} />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {others.map(renderBtn)}
            </div>
          </div>
        )}
      </div>

      {selectedSwimmer ? (
        <SwimmerDetail name={selectedSwimmer} swimStats={swimStats} />
      ) : (
        <div className="text-center py-8" style={{ color: "var(--mute)" }}>
          <div className="text-4xl mb-2">🏊</div>
          <div className="text-sm">點選上方選手查看詳細成績</div>
        </div>
      )}
    </section>
  );
}

// === C：改名偵測 + 對應工具（主管理員專用） ===
function RenameDetector({ orphanNames, roster, swimStats, setSwimStats, logAction }) {
  const [open, setOpen] = useState(false);
  const [mapping, setMapping] = useState({});  // { 舊名: 新名 }
  const [busy, setBusy] = useState(false);

  // roster 上「沒有成績」的名字 = 可能的新名字候選
  const statNames = Object.keys(swimStats.swimmers || {});
  const candidates = (roster || [])
    .map(p => p.name)
    .filter(name => !statNames.includes(name));  // roster 有、成績沒有 → 可能是改名後的新名字

  const applyRename = async (oldName) => {
    const newName = mapping[oldName];
    if (!newName) return;
    if (!confirm(`將成績選手「${oldName}」改名為「${newName}」？\n所有歷史成績會一併轉移。`)) return;
    setBusy(true);
    try {
      const next = { ...swimStats.swimmers };
      // 把舊名的成績搬到新名（若新名已存在則合併，以新名為主）
      const oldRecords = next[oldName] || [];
      const existingNew = next[newName] || [];
      next[newName] = [...existingNew, ...oldRecords];
      delete next[oldName];
      await setSwimStats({ ...swimStats, swimmers: next });
      if (logAction) logAction("rename_swimmer", {
        target: `${oldName}→${newName}`,
        targetLabel: `成績選手改名：${oldName} → ${newName}`,
      });
      setMapping(m => { const c = { ...m }; delete c[oldName]; return c; });
    } catch (e) {
      alert("改名失敗：" + e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mb-4 rounded-xl border-2 overflow-hidden"
         style={{ borderColor: "#E89B3C", background: "#FFF8F0" }}>
      <button onClick={() => setOpen(!open)}
              className="w-full flex items-center justify-between px-3 py-2.5 text-left">
        <div className="flex items-center gap-2">
          <span style={{ fontSize: 16 }}>⚠️</span>
          <span className="text-sm font-bold" style={{ color: "#9A6420" }}>
            偵測到 {orphanNames.length} 位選手可能改名了
          </span>
        </div>
        <span style={{ color: "#9A6420" }}>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="px-3 pb-3 space-y-2">
          <div className="text-[11px] leading-relaxed px-2 py-1.5 rounded"
               style={{ background: "#FBEAD5", color: "#7A5018" }}>
            這些選手有比賽成績，但名字不在目前的點名名單上。<br/>
            可能原因：① 在點名改了名字 → 請對應到新名字 ② 已畢業 → 不用處理（保留歷史成績）
          </div>
          {orphanNames.map(oldName => (
            <div key={oldName} className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium px-2 py-1 rounded"
                    style={{ background: "#FBE7D5", color: "#9A6420" }}>
                {oldName}
              </span>
              <span style={{ color: "var(--mute)" }}>→</span>
              <select value={mapping[oldName] || ""}
                      onChange={e => setMapping(m => ({ ...m, [oldName]: e.target.value }))}
                      className="flex-1 min-w-[120px] px-2 py-1 rounded border text-sm"
                      style={{ borderColor: "var(--line-strong)", background: "#fff" }}>
                <option value="">-- 對應到點名名單上的選手 --</option>
                {candidates.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <button onClick={() => applyRename(oldName)}
                      disabled={!mapping[oldName] || busy}
                      className="btn-tactile px-3 py-1 rounded text-xs font-medium"
                      style={{
                        background: mapping[oldName] && !busy ? "var(--green)" : "var(--line)",
                        color: mapping[oldName] && !busy ? "#fff" : "var(--mute)",
                      }}>
                轉移成績
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// === 選手詳細成績 ===
function SwimmerDetail({ name, swimStats }) {
  const records = swimStats.swimmers[name] || [];

  // 計算每項目的 PB（最佳成績）
  const pbMap = useMemo(() => {
    const map = {};
    records.forEach(r => {
      Object.entries(r.results || {}).forEach(([ev, time]) => {
        if (!map[ev] || time < map[ev].time) {
          map[ev] = { time, meet: r.meet };
        }
      });
    });
    return map;
  }, [records]);

  const pbEvents = Object.keys(pbMap).sort((a, b) => {
    const ai = swimStats.events.indexOf(a);
    const bi = swimStats.events.indexOf(b);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });

  if (records.length === 0) {
    return (
      <div className="text-center py-6" style={{ color: "var(--mute)" }}>
        <div className="text-sm">這位選手還沒有比賽紀錄</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* PB 區塊 */}
      <div>
        <div className="display-cn text-base mb-2 flex items-center gap-2" style={{ color: "var(--ink)" }}>
          <Trophy size={16} strokeWidth={2.5} style={{ color: "var(--accent-text)" }} />
          <span>個人最佳 PB · {pbEvents.length} 項</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {pbEvents.map(ev => (
            <div key={ev} className="rounded-lg p-2 border"
                 style={{ background: "var(--bg)", borderColor: "var(--line)" }}>
              <div className="text-[11px]" style={{ color: "var(--mute)" }}>{ev}</div>
              <div className="num text-lg font-bold" style={{ color: "var(--ink)" }}>
                {formatTime(pbMap[ev].time)}
              </div>
              <div className="text-[10px] truncate" style={{ color: "var(--mute)" }}>
                {pbMap[ev].meet}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 進步曲線 */}
      <ProgressChart name={name} swimStats={swimStats} pbMap={pbMap} pbEvents={pbEvents} />

      {/* 歷次比賽 */}
      <div>
        <div className="display-cn text-base mb-2" style={{ color: "var(--ink)" }}>
          📅 歷次比賽 · {records.length} 場
        </div>
        <div className="space-y-2">
          {records.map((r, i) => (
            <div key={i} className="rounded-lg p-3 border"
                 style={{ background: "var(--bg)", borderColor: "var(--line)" }}>
              <div className="font-bold text-sm mb-2" style={{ color: "var(--ink)" }}>
                {r.meet}
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {Object.entries(r.results || {}).map(([ev, t]) => {
                  const isPB = pbMap[ev] && pbMap[ev].meet === r.meet && pbMap[ev].time === t;
                  return (
                    <div key={ev} className="rounded px-2 py-1 border"
                         style={{
                           background: isPB ? "var(--green-bg)" : "transparent",
                           borderColor: isPB ? "var(--green)" : "var(--line)",
                         }}>
                      <span className="text-[11px]" style={{ color: "var(--mute)" }}>{ev}</span>
                      <span className="num font-bold ml-1" style={{ color: isPB ? "var(--green)" : "var(--ink)" }}>
                        {formatTime(t)}
                      </span>
                      {isPB && <span className="ml-1" style={{ color: "var(--green)" }}>★</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// === 進步曲線（SVG 折線圖） ===
// 游泳邏輯：秒數越小越快，所以 Y 軸要「上面=快，下面=慢」
// 也就是 SVG 的 Y 軸要反轉（畫面上 = 高分 = 低秒數）
function ProgressChart({ name, swimStats, pbMap, pbEvents }) {
  const [selectedEvent, setSelectedEvent] = useState(pbEvents[0] || null);

  // 收集這個選手該項目的所有紀錄（按 meet 順序）
  const dataPoints = useMemo(() => {
    if (!selectedEvent) return [];
    const records = swimStats.swimmers[name] || [];
    const points = [];
    // 按 swimStats.meets 的順序排列（不是 records 內部順序）
    swimStats.meets.forEach((meetName, idx) => {
      const r = records.find(x => x.meet === meetName);
      if (r && r.results?.[selectedEvent] != null) {
        points.push({
          meet: meetName,
          meetIdx: idx,
          time: r.results[selectedEvent],
          isPB: pbMap[selectedEvent]?.meet === meetName,
        });
      }
    });
    return points;
  }, [selectedEvent, name, swimStats, pbMap]);

  // 計算趨勢
  const trend = useMemo(() => {
    if (dataPoints.length < 2) return null;
    const first = dataPoints[0].time;
    const last = dataPoints[dataPoints.length - 1].time;
    const diff = last - first;
    return {
      diff,
      improved: diff < 0,  // 秒數減少 = 進步
      pct: ((Math.abs(diff) / first) * 100).toFixed(1),
    };
  }, [dataPoints]);

  if (pbEvents.length === 0) return null;

  return (
    <div>
      <div className="display-cn text-base mb-2 flex items-center gap-2" style={{ color: "var(--ink)" }}>
        <BarChart3 size={16} strokeWidth={2.5} style={{ color: "var(--accent-2)" }} />
        <span>📈 進步曲線</span>
      </div>

      {/* 項目選擇 */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {pbEvents.map(ev => {
          const active = selectedEvent === ev;
          return (
            <button key={ev} onClick={() => setSelectedEvent(ev)}
                    className="btn-tactile px-2.5 py-1 rounded-md text-xs font-medium border"
                    style={{
                      background: active ? "var(--accent-2)" : "transparent",
                      color: active ? "#fff" : "var(--accent-2)",
                      borderColor: "var(--accent-2)",
                    }}>
              {ev}
            </button>
          );
        })}
      </div>

      {/* 圖表 */}
      {dataPoints.length === 0 ? (
        <div className="text-center py-6 text-sm" style={{ color: "var(--mute)" }}>
          選擇項目查看進步曲線
        </div>
      ) : dataPoints.length === 1 ? (
        <div className="rounded-lg p-4 border text-center"
             style={{ background: "var(--bg)", borderColor: "var(--line)" }}>
          <div className="text-sm mb-1" style={{ color: "var(--mute)" }}>
            目前只有 1 場紀錄
          </div>
          <div className="num font-bold text-lg" style={{ color: "var(--ink)" }}>
            {formatTime(dataPoints[0].time)}
          </div>
          <div className="text-xs" style={{ color: "var(--mute)" }}>
            {dataPoints[0].meet}
          </div>
        </div>
      ) : (
        <ChartSVG dataPoints={dataPoints} trend={trend} />
      )}
    </div>
  );
}

// === 折線圖 SVG ===
function ChartSVG({ dataPoints, trend }) {
  const [hovered, setHovered] = useState(null);

  // SVG 尺寸 - 拉大讓空間更足
  const W = 700;
  const H = 360;
  const padL = 60;
  const padR = 30;
  const padT = 30;
  const padB = 110;  // 底下留更多空間給比賽名
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;

  // 取得時間範圍
  const times = dataPoints.map(p => p.time);
  const minT = Math.min(...times);
  const maxT = Math.max(...times);
  const range = maxT - minT;
  const padding = range * 0.2 || 1;
  const yMin = minT - padding;
  const yMax = maxT + padding;

  // x: 平均分配，y: 反轉（小秒數=高位置）
  const getX = (i) => padL + (chartW * i) / (Math.max(dataPoints.length - 1, 1));
  const getY = (time) => padT + chartH * ((time - yMin) / (yMax - yMin));

  // 折線 path
  const linePath = dataPoints.map((p, i) =>
    `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(p.time)}`
  ).join(" ");

  // 漸層填色 path（折線到底部）
  const fillPath = linePath +
    ` L ${getX(dataPoints.length - 1)} ${padT + chartH}` +
    ` L ${getX(0)} ${padT + chartH} Z`;

  // Y 軸刻度（5 條水平線，看起來更密）
  const yTicks = [];
  for (let i = 0; i <= 4; i++) {
    const t = yMin + (yMax - yMin) * (i / 4);
    yTicks.push({ time: t, y: padT + chartH * (i / 4) });
  }

  // 縮短比賽名稱（取後段，例如 "115年全中運" → "全中運"）
  const shortenMeet = (name) => {
    // 移除「年」前面的數字（如「113年市中運」→「市中運」）
    const m = name.match(/年(.+)$/);
    if (m) return m[1];
    if (name.length > 6) return name.slice(0, 6) + "…";
    return name;
  };

  return (
    <div className="rounded-lg p-3 border"
         style={{ background: "var(--bg)", borderColor: "var(--line)" }}>
      {/* 趨勢摘要 */}
      {trend && (
        <div className="mb-2 flex items-center justify-between flex-wrap gap-2">
          <div className="text-xs" style={{ color: "var(--mute)" }}>
            第一場 → 最後一場
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="num text-xs" style={{ color: "var(--ink-2)" }}>
              {formatTime(dataPoints[0].time)} → {formatTime(dataPoints[dataPoints.length - 1].time)}
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded"
                  style={{
                    background: trend.improved ? "var(--green-bg)" : "#FBE5DA",
                    color: trend.improved ? "var(--green)" : "#B83A3A",
                  }}>
              {trend.improved ? "▼" : "▲"} {Math.abs(trend.diff).toFixed(2)}s ({trend.pct}%)
              {trend.improved ? " 進步" : " 退步"}
            </span>
          </div>
        </div>
      )}

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto" }}>
        {/* 漸層定義 */}
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Y 軸刻度線 + 標籤 */}
        {yTicks.map((tk, i) => (
          <g key={i}>
            <line x1={padL} y1={tk.y} x2={W - padR} y2={tk.y}
                  stroke="var(--line)" strokeWidth={1} strokeDasharray={i === 4 ? "" : "3,3"} />
            <text x={padL - 10} y={tk.y + 4} textAnchor="end"
                  fontSize={11} fill="var(--mute)" className="num">
              {formatTime(tk.time)}
            </text>
          </g>
        ))}

        {/* Y 軸標示「快 ↑」「慢 ↓」 - 放在圖外左側上方 */}
        <text x={padL} y={padT - 14} fontSize={10} fill="var(--green)" fontWeight="bold">↑ 快 (秒數少)</text>
        <text x={W - padR} y={padT - 14} fontSize={10} fill="#B83A3A" fontWeight="bold" textAnchor="end">↓ 慢 (秒數多)</text>

        {/* 漸層填色 */}
        <path d={fillPath} fill="url(#chartGradient)" />

        {/* 折線 */}
        <path d={linePath} fill="none" stroke="var(--accent-2)" strokeWidth={2.5}
              strokeLinecap="round" strokeLinejoin="round" />

        {/* 資料點 + 互動 */}
        {dataPoints.map((p, i) => {
          const cx = getX(i);
          const cy = getY(p.time);
          const isHovered = hovered === i;
          return (
            <g key={i}>
              {/* 透明大圓 - 增加 hover 範圍 */}
              <circle cx={cx} cy={cy} r={20} fill="transparent"
                      onMouseEnter={() => setHovered(i)}
                      onMouseLeave={() => setHovered(null)}
                      style={{ cursor: "pointer" }} />
              {/* PB 點：綠色雙圈 */}
              {p.isPB && (
                <circle cx={cx} cy={cy} r={10} fill="none"
                        stroke="var(--green)" strokeWidth={1.5} opacity={0.4} />
              )}
              {/* 主圓點 */}
              <circle cx={cx} cy={cy} r={p.isPB ? 6 : 4.5}
                      fill={p.isPB ? "var(--green)" : "var(--accent-2)"}
                      stroke="#fff" strokeWidth={2}
                      style={{ pointerEvents: "none" }} />
            </g>
          );
        })}

        {/* X 軸底線 */}
        <line x1={padL} y1={padT + chartH} x2={W - padR} y2={padT + chartH}
              stroke="var(--ink)" strokeWidth={1.5} />

        {/* X 軸：比賽名（短版，直立 + 縮短） */}
        {dataPoints.map((p, i) => {
          const cx = getX(i);
          const cy = padT + chartH + 12;
          return (
            <g key={`x-${i}`}>
              {/* 連到資料點的虛線（淡） */}
              <line x1={cx} y1={padT + chartH} x2={cx} y2={cy - 2}
                    stroke="var(--line-strong)" strokeWidth={0.5} strokeDasharray="2,2" opacity={0.5} />
              {/* PB 場次標 ★ 在 X 軸 */}
              {p.isPB && (
                <text x={cx} y={cy + 8} textAnchor="middle" fontSize={11} fill="var(--green)" fontWeight="bold">
                  ★
                </text>
              )}
              {/* 比賽名（直立 90 度避免重疊） */}
              <text x={cx} y={cy + (p.isPB ? 22 : 10)}
                    transform={`rotate(-45 ${cx} ${cy + (p.isPB ? 22 : 10)})`}
                    textAnchor="end" fontSize={10} fill="var(--ink-2)">
                {shortenMeet(p.meet)}
              </text>
            </g>
          );
        })}

        {/* Hover Tooltip */}
        {hovered !== null && dataPoints[hovered] && (() => {
          const p = dataPoints[hovered];
          const cx = getX(hovered);
          const cy = getY(p.time);
          const tipW = 130;
          const tipH = 45;
          // 防止 tooltip 超出邊界
          let tipX = cx - tipW / 2;
          if (tipX < padL) tipX = padL;
          if (tipX + tipW > W - padR) tipX = W - padR - tipW;
          // 預設 tooltip 在點上方，如果太擠就放下方
          let tipY = cy - tipH - 15;
          if (tipY < padT) tipY = cy + 15;
          return (
            <g style={{ pointerEvents: "none" }}>
              {/* 連接線 */}
              <line x1={cx} y1={cy} x2={cx} y2={tipY + (tipY < cy ? tipH : 0)}
                    stroke="var(--ink)" strokeWidth={1} strokeDasharray="2,2" />
              {/* 強調點 */}
              <circle cx={cx} cy={cy} r={p.isPB ? 8 : 7}
                      fill={p.isPB ? "var(--green)" : "var(--accent-2)"}
                      stroke="#fff" strokeWidth={3} />
              {/* Tooltip 框 */}
              <rect x={tipX} y={tipY} width={tipW} height={tipH} rx={6}
                    fill="var(--ink)" />
              <text x={tipX + 8} y={tipY + 18} fontSize={11} fill="rgba(255,252,246,0.7)">
                {p.meet}
              </text>
              <text x={tipX + 8} y={tipY + 36} fontSize={15}
                    fontWeight="bold" fill="#fff" className="num">
                {formatTime(p.time)}
                {p.isPB && <tspan fill="var(--green-2)" fontWeight="bold"> ★ PB</tspan>}
              </text>
            </g>
          );
        })()}
      </svg>

      <div className="text-[10px] mt-1 text-center" style={{ color: "var(--mute)" }}>
        ★ = 個人最佳 · 點圖上資料點查看詳細 · 線往下表示時間減少（進步）
      </div>
    </div>
  );
}

function EventView({ swimStats, selectedEvent, setSelectedEvent }) {
  return (
    <section className="rounded-2xl p-4 sm:p-5 border-2"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <div className="text-[10px] tk-x mb-3" style={{ color: "var(--mute)" }}>
        選擇項目
      </div>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {swimStats.events.map(ev => {
          const active = selectedEvent === ev;
          return (
            <button key={ev} onClick={() => setSelectedEvent(active ? null : ev)}
                    className="btn-tactile px-2.5 py-1 rounded-md text-xs font-medium border"
                    style={{
                      background: active ? "var(--ink)" : "transparent",
                      color: active ? "var(--bg)" : "var(--ink-2)",
                      borderColor: active ? "var(--ink)" : "var(--line-strong)",
                    }}>
              {ev}
            </button>
          );
        })}
      </div>

      {selectedEvent ? (
        <EventRanking event={selectedEvent} swimStats={swimStats} />
      ) : (
        <div className="text-center py-8" style={{ color: "var(--mute)" }}>
          <div className="text-4xl mb-2">📊</div>
          <div className="text-sm">點選上方項目查看隊內排行</div>
        </div>
      )}
    </section>
  );
}

// === 項目排行內容 ===
function EventRanking({ event, swimStats }) {
  const rankings = useMemo(() => {
    const arr = [];
    Object.entries(swimStats.swimmers).forEach(([name, records]) => {
      let best = null, bestMeet = null;
      records.forEach(r => {
        const t = r.results?.[event];
        if (t != null && (best === null || t < best)) {
          best = t;
          bestMeet = r.meet;
        }
      });
      if (best !== null) arr.push({ name, time: best, meet: bestMeet });
    });
    arr.sort((a, b) => a.time - b.time);
    return arr;
  }, [event, swimStats]);

  if (rankings.length === 0) {
    return (
      <div className="text-center py-6" style={{ color: "var(--mute)" }}>
        <div className="text-sm">沒有 {event} 的紀錄</div>
      </div>
    );
  }

  return (
    <div>
      <div className="display-cn text-base mb-3 flex items-center gap-2" style={{ color: "var(--ink)" }}>
        🏆 <span>{event}</span>
        <span className="text-xs font-normal" style={{ color: "var(--mute)" }}>· 隊內 PB 排行</span>
      </div>
      <div className="space-y-1">
        {rankings.map((r, i) => (
          <div key={r.name} className="grid items-center gap-2 px-3 py-2 rounded-lg border"
               style={{
                 gridTemplateColumns: "30px 1fr auto auto",
                 background: i < 3 ? "var(--green-bg)" : "var(--bg)",
                 borderColor: i < 3 ? "var(--green)" : "var(--line)",
               }}>
            <span className="num font-bold text-center" style={{
              color: i < 3 ? "var(--green)" : "var(--mute)",
              fontSize: i < 3 ? 16 : 12,
            }}>
              {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
            </span>
            <span className="font-medium text-sm" style={{ color: "var(--ink)" }}>
              {r.name}
            </span>
            <span className="num font-bold" style={{ color: "var(--ink)" }}>
              {formatTime(r.time)}
            </span>
            <span className="text-[10px] hidden sm:inline" style={{ color: "var(--mute)" }}>
              {r.meet}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// === 比賽檢視 ===
function MeetView({ swimStats, selectedMeet, setSelectedMeet }) {
  return (
    <section className="rounded-2xl p-4 sm:p-5 border-2"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <div className="text-[10px] tk-x mb-3" style={{ color: "var(--mute)" }}>
        選擇比賽
      </div>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {swimStats.meets.map(m => {
          const active = selectedMeet === m;
          return (
            <button key={m} onClick={() => setSelectedMeet(active ? null : m)}
                    className="btn-tactile px-2.5 py-1 rounded-md text-xs font-medium border"
                    style={{
                      background: active ? "var(--ink)" : "transparent",
                      color: active ? "var(--bg)" : "var(--ink-2)",
                      borderColor: active ? "var(--ink)" : "var(--line-strong)",
                    }}>
              {m}
            </button>
          );
        })}
      </div>

      {selectedMeet ? (
        <MeetDetail meet={selectedMeet} swimStats={swimStats} />
      ) : (
        <div className="text-center py-8" style={{ color: "var(--mute)" }}>
          <div className="text-4xl mb-2">🏆</div>
          <div className="text-sm">點選上方比賽查看全隊成績</div>
        </div>
      )}
    </section>
  );
}

// === 比賽內容 ===
function MeetDetail({ meet, swimStats }) {
  // 收集所有選手在這場比賽的成績
  const meetData = useMemo(() => {
    const arr = [];
    Object.entries(swimStats.swimmers).forEach(([name, records]) => {
      const r = records.find(x => x.meet === meet);
      if (r && r.results && Object.keys(r.results).length > 0) {
        arr.push({ name, results: r.results });
      }
    });
    return arr;
  }, [meet, swimStats]);

  if (meetData.length === 0) {
    return (
      <div className="text-center py-6" style={{ color: "var(--mute)" }}>
        <div className="text-sm">沒有這場比賽的紀錄</div>
      </div>
    );
  }

  return (
    <div>
      <div className="display-cn text-base mb-3" style={{ color: "var(--ink)" }}>
        🏆 {meet} · {meetData.length} 位參賽
      </div>
      <div className="space-y-2">
        {meetData.map(d => (
          <div key={d.name} className="rounded-lg p-3 border"
               style={{ background: "var(--bg)", borderColor: "var(--line)" }}>
            <div className="font-bold text-sm mb-2" style={{ color: "var(--ink)" }}>
              {d.name}
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {Object.entries(d.results).map(([ev, t]) => (
                <div key={ev} className="rounded px-2 py-1 border"
                     style={{ background: "transparent", borderColor: "var(--line)" }}>
                  <span className="text-[11px]" style={{ color: "var(--mute)" }}>{ev}</span>
                  <span className="num font-bold ml-1" style={{ color: "var(--ink)" }}>
                    {formatTime(t)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// === 選手對比 (A vs B) ===
function CompareView({ swimStats }) {
  const { roster } = useRoster();
  const [swimmerA, setSwimmerA] = useState(null);
  const [swimmerB, setSwimmerB] = useState(null);
  const names = sortSwimmerNames(Object.keys(swimStats.swimmers), roster);

  // 計算 PB
  const calcPB = (name) => {
    if (!name) return {};
    const pb = {};
    (swimStats.swimmers[name] || []).forEach(r => {
      Object.entries(r.results || {}).forEach(([ev, t]) => {
        if (!pb[ev] || t < pb[ev].time) pb[ev] = { time: t, meet: r.meet };
      });
    });
    return pb;
  };

  const pbA = useMemo(() => calcPB(swimmerA), [swimmerA, swimStats]);
  const pbB = useMemo(() => calcPB(swimmerB), [swimmerB, swimStats]);

  // 找兩人都有紀錄的項目
  const commonEvents = swimStats.events.filter(ev => pbA[ev] || pbB[ev]);

  return (
    <section className="rounded-2xl p-4 sm:p-5 border-2"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <div className="text-[10px] tk-x mb-3" style={{ color: "var(--mute)" }}>
        選手對比 · A vs B
      </div>

      {/* 兩個下拉 */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <select value={swimmerA || ""} onChange={e => setSwimmerA(e.target.value || null)}
                className="px-3 py-2 rounded-md border-2 text-sm font-medium"
                style={{ borderColor: "var(--accent)", background: "var(--accent-bg)", color: "var(--accent-2)" }}>
          <option value="">選手 A</option>
          {names.map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        <select value={swimmerB || ""} onChange={e => setSwimmerB(e.target.value || null)}
                className="px-3 py-2 rounded-md border-2 text-sm font-medium"
                style={{ borderColor: "var(--purple, #7C4DBC)", background: "#EFE4F8", color: "#7C4DBC" }}>
          <option value="">選手 B</option>
          {names.map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>

      {(!swimmerA || !swimmerB) ? (
        <div className="text-center py-8" style={{ color: "var(--mute)" }}>
          <div className="text-4xl mb-2">⚖️</div>
          <div className="text-sm">請選擇兩位選手進行對比</div>
        </div>
      ) : commonEvents.length === 0 ? (
        <div className="text-center py-8" style={{ color: "var(--mute)" }}>
          <div className="text-sm">兩位選手沒有共同項目</div>
        </div>
      ) : (
        <div className="space-y-1">
          {/* 表頭 */}
          <div className="grid items-center gap-2 px-2 py-2 rounded"
               style={{
                 gridTemplateColumns: "1fr 60px auto 60px 1fr",
                 background: "var(--panel-2)",
               }}>
            <div className="text-xs font-bold text-right" style={{ color: "var(--accent-2)" }}>{swimmerA}</div>
            <div className="text-[10px] tk-x text-center" style={{ color: "var(--mute)" }}>A 時間</div>
            <div className="text-[10px] tk-x text-center" style={{ color: "var(--mute)" }}>項目</div>
            <div className="text-[10px] tk-x text-center" style={{ color: "var(--mute)" }}>B 時間</div>
            <div className="text-xs font-bold" style={{ color: "#7C4DBC" }}>{swimmerB}</div>
          </div>
          {commonEvents.map(ev => {
            const tA = pbA[ev]?.time;
            const tB = pbB[ev]?.time;
            const hasA = tA !== undefined;
            const hasB = tB !== undefined;
            const aWins = hasA && hasB && tA < tB;
            const bWins = hasA && hasB && tB < tA;
            const diff = hasA && hasB ? Math.abs(tA - tB) : null;
            return (
              <div key={ev} className="grid items-center gap-2 px-2 py-2 rounded border"
                   style={{
                     gridTemplateColumns: "1fr 60px auto 60px 1fr",
                     borderColor: "var(--line)",
                     background: "var(--bg)",
                   }}>
                {/* A 的勝負標 */}
                <div className="text-right">
                  {aWins && <span className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                                  style={{ background: "var(--accent-bg)", color: "var(--accent-2)" }}>
                    快 {diff.toFixed(2)}s
                  </span>}
                </div>
                {/* A 的時間 */}
                <div className="num text-sm font-bold text-center"
                     style={{ color: aWins ? "var(--accent-2)" : (hasA ? "var(--ink)" : "var(--mute)") }}>
                  {hasA ? formatTime(tA) : "—"}
                </div>
                {/* 項目名 */}
                <div className="text-xs font-bold text-center px-2" style={{ color: "var(--ink)", minWidth: 50 }}>
                  {ev}
                </div>
                {/* B 的時間 */}
                <div className="num text-sm font-bold text-center"
                     style={{ color: bWins ? "#7C4DBC" : (hasB ? "var(--ink)" : "var(--mute)") }}>
                  {hasB ? formatTime(tB) : "—"}
                </div>
                {/* B 的勝負標 */}
                <div>
                  {bWins && <span className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                                  style={{ background: "#EFE4F8", color: "#7C4DBC" }}>
                    快 {diff.toFixed(2)}s
                  </span>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

// === 完整成績清單（含篩選） ===
function RecordsView({ swimStats }) {
  const { roster } = useRoster();
  const [filterSwimmer, setFilterSwimmer] = useState("");
  const [filterMeet, setFilterMeet] = useState("");
  const [filterEvent, setFilterEvent] = useState("");

  // 攤平所有紀錄
  const allRecords = useMemo(() => {
    const arr = [];
    Object.entries(swimStats.swimmers || {}).forEach(([name, records]) => {
      (records || []).forEach(r => {
        Object.entries(r.results || {}).forEach(([ev, t]) => {
          arr.push({ swimmer: name, meet: r.meet, event: ev, time: t });
        });
      });
    });
    return arr;
  }, [swimStats]);

  // 篩選
  const filtered = allRecords.filter(r =>
    (!filterSwimmer || r.swimmer === filterSwimmer) &&
    (!filterMeet || r.meet === filterMeet) &&
    (!filterEvent || r.event === filterEvent)
  );

  // 計算每人每項目的 PB（用於標 ★）
  const pbSet = useMemo(() => {
    const map = {};
    allRecords.forEach(r => {
      const k = `${r.swimmer}|${r.event}`;
      if (!map[k] || r.time < map[k].time) map[k] = { time: r.time, meet: r.meet };
    });
    const set = new Set();
    Object.entries(map).forEach(([k, v]) => {
      set.add(`${k}|${v.meet}|${v.time}`);
    });
    return set;
  }, [allRecords]);

  const clearFilters = () => {
    setFilterSwimmer(""); setFilterMeet(""); setFilterEvent("");
  };

  const hasFilter = filterSwimmer || filterMeet || filterEvent;

  return (
    <section className="rounded-2xl p-4 sm:p-5 border-2"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div className="text-[10px] tk-x" style={{ color: "var(--mute)" }}>
          完整成績清單 · 共 {allRecords.length} 筆{hasFilter && ` · 篩選後 ${filtered.length} 筆`}
        </div>
        {hasFilter && (
          <button onClick={clearFilters}
                  className="btn-tactile text-[11px] px-2 py-1 rounded border"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            清除篩選
          </button>
        )}
      </div>

      {/* 篩選器 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
        <select value={filterSwimmer} onChange={e => setFilterSwimmer(e.target.value)}
                className="px-3 py-2 rounded-md border text-xs"
                style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }}>
          <option value="">所有選手</option>
          {sortSwimmerNames(Object.keys(swimStats.swimmers || {}), roster).map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        <select value={filterMeet} onChange={e => setFilterMeet(e.target.value)}
                className="px-3 py-2 rounded-md border text-xs"
                style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }}>
          <option value="">所有比賽</option>
          {(swimStats.meets || []).map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <select value={filterEvent} onChange={e => setFilterEvent(e.target.value)}
                className="px-3 py-2 rounded-md border text-xs"
                style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }}>
          <option value="">所有項目</option>
          {(swimStats.events || []).map(e => <option key={e} value={e}>{e}</option>)}
        </select>
      </div>

      {/* 表格 */}
      {filtered.length === 0 ? (
        <div className="text-center py-8" style={{ color: "var(--mute)" }}>
          <div className="text-sm">沒有符合條件的紀錄</div>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--line)" }}>
          <div className="grid items-center text-xs font-bold px-2 py-2"
               style={{
                 gridTemplateColumns: "1fr 1.5fr 60px 70px",
                 background: "var(--ink)", color: "var(--bg)",
               }}>
            <div>選手</div>
            <div>比賽</div>
            <div className="text-center">項目</div>
            <div className="text-right">時間</div>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {filtered.map((r, i) => {
              const isPB = pbSet.has(`${r.swimmer}|${r.event}|${r.meet}|${r.time}`);
              return (
                <div key={i} className="grid items-center px-2 py-1.5 text-xs"
                     style={{
                       gridTemplateColumns: "1fr 1.5fr 60px 70px",
                       borderBottom: "1px solid var(--line)",
                       background: i % 2 === 0 ? "var(--bg)" : "var(--panel-2)",
                     }}>
                  <div className="font-medium truncate" style={{ color: "var(--ink)" }}>{r.swimmer}</div>
                  <div className="truncate" style={{ color: "var(--ink-2)" }}>{r.meet}</div>
                  <div className="text-center" style={{ color: "var(--ink-2)" }}>{r.event}</div>
                  <div className="num text-right font-bold" style={{ color: isPB ? "var(--green)" : "var(--ink)" }}>
                    {formatTime(r.time)}{isPB && " ★"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <div className="text-[10px] mt-2" style={{ color: "var(--mute)" }}>
        ★ 表示該選手該項目的個人最佳
      </div>
    </section>
  );
}


// === 整場比賽錄入（管理員） ===
function InputView({ swimStats, setSwimStats, logAction, user }) {
  const [mode, setMode] = useState("meet");  // meet / single / manage
  return (
    <div className="space-y-3">
      {/* 模式切換 */}
      <div className="flex gap-1 p-1 rounded-xl border-2 flex-wrap"
           style={{ borderColor: "var(--accent-2)", background: "var(--accent-bg)" }}>
        {[
          { k: "meet", l: "整場比賽錄入", icon: "🏆" },
          { k: "single", l: "快速單筆", icon: "⚡" },
          { k: "manage", l: "選手 / 比賽管理", icon: "📋" },
        ].map(t => {
          const active = mode === t.k;
          return (
            <button key={t.k} onClick={() => setMode(t.k)}
                    className="btn-tactile flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap"
                    style={{
                      background: active ? "var(--accent-2)" : "transparent",
                      color: active ? "#fff" : "var(--accent-2)",
                      minWidth: 100,
                    }}>
              <span>{t.icon}</span>
              {t.l}
            </button>
          );
        })}
      </div>

      {mode === "meet" && <MeetInput swimStats={swimStats} setSwimStats={setSwimStats} logAction={logAction} />}
      {mode === "single" && <SingleInput swimStats={swimStats} setSwimStats={setSwimStats} logAction={logAction} />}
      {mode === "manage" && <SwimStatsManage swimStats={swimStats} setSwimStats={setSwimStats} logAction={logAction} />}
    </div>
  );
}

// === 整場比賽錄入 ===
function MeetInput({ swimStats, setSwimStats, logAction }) {
  const { roster } = useRoster();
  const [selectedMeet, setSelectedMeet] = useState("");
  const [showNewMeet, setShowNewMeet] = useState(false);
  const [newMeetName, setNewMeetName] = useState("");
  const [selectedSwimmers, setSelectedSwimmers] = useState(new Set());
  const [draft, setDraft] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveResult, setSaveResult] = useState("");

  const allNames = sortSwimmerNames(Object.keys(swimStats.swimmers || {}), roster);

  const applyLastSwimmers = () => {
    if (swimStats.meets.length === 0) return;
    const lastMeet = swimStats.meets[swimStats.meets.length - 1];
    const last = new Set();
    Object.entries(swimStats.swimmers || {}).forEach(([name, records]) => {
      if (records.some(r => r.meet === lastMeet)) last.add(name);
    });
    setSelectedSwimmers(last);
  };

  const getExisting = (name, ev) => {
    const records = swimStats.swimmers[name] || [];
    const r = records.find(x => x.meet === selectedMeet);
    return r?.results?.[ev];
  };

  const addNewMeet = () => {
    const trimmed = newMeetName.trim();
    if (!trimmed) return;
    if (swimStats.meets.includes(trimmed)) {
      alert("這場比賽已存在");
      return;
    }
    setSwimStats({
      ...swimStats,
      meets: [...swimStats.meets, trimmed],
    });
    setSelectedMeet(trimmed);
    setNewMeetName("");
    setShowNewMeet(false);
    if (logAction) logAction("add_meet", { target: trimmed, targetLabel: `新增比賽：${trimmed}` });
  };

  const toggleSwimmer = (name) => {
    const next = new Set(selectedSwimmers);
    if (next.has(name)) next.delete(name);
    else next.add(name);
    setSelectedSwimmers(next);
  };

  const setCellDraft = (name, ev, val) => {
    setDraft(d => ({ ...d, [name]: { ...(d[name] || {}), [ev]: val } }));
  };

  const changeCount = useMemo(() => {
    let n = 0;
    Object.entries(draft).forEach(([name, evs]) => {
      Object.entries(evs).forEach(([ev, v]) => {
        const trimmed = (v || "").trim();
        const existing = getExisting(name, ev);
        const newTime = trimmed ? parseTime(trimmed) : null;
        if (newTime !== null) {
          if (existing === undefined || Math.abs(existing - newTime) > 0.001) n++;
        }
      });
    });
    return n;
  }, [draft, swimStats, selectedMeet]);

  const saveAll = async () => {
    if (!selectedMeet) {
      setSaveResult("✗ 請先選比賽");
      return;
    }
    setSaving(true);
    setSaveResult("");
    try {
      const newSwimmers = { ...(swimStats.swimmers || {}) };
      let updateCount = 0;
      Object.entries(draft).forEach(([name, evs]) => {
        const records = [...(newSwimmers[name] || [])];
        let meetRecIdx = records.findIndex(r => r.meet === selectedMeet);
        let meetRec;
        if (meetRecIdx < 0) {
          meetRec = { meet: selectedMeet, results: {} };
          records.push(meetRec);
          meetRecIdx = records.length - 1;
        } else {
          meetRec = { meet: selectedMeet, results: { ...records[meetRecIdx].results } };
          records[meetRecIdx] = meetRec;
        }
        Object.entries(evs).forEach(([ev, v]) => {
          const trimmed = (v || "").trim();
          if (trimmed === "") return;
          const t = parseTime(trimmed);
          if (t === null) return;
          if (meetRec.results[ev] !== t) {
            meetRec.results[ev] = t;
            updateCount++;
          }
        });
        if (Object.keys(meetRec.results).length === 0) {
          records.splice(meetRecIdx, 1);
        }
        newSwimmers[name] = records;
      });
      await setSwimStats({ ...swimStats, swimmers: newSwimmers });
      setSaveResult(`✓ 已儲存 ${updateCount} 筆成績`);
      setDraft({});
      if (logAction) logAction("save_meet_input", {
        target: selectedMeet,
        targetLabel: `錄入「${selectedMeet}」共 ${updateCount} 筆`,
      });
    } catch (e) {
      setSaveResult(`✗ ${e.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-3">
      <section className="rounded-xl p-3 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <div className="flex items-center gap-2 mb-2">
          <span className="num text-[10px] font-bold px-2 py-0.5 rounded"
                style={{ background: "var(--accent-2)", color: "#fff" }}>1</span>
          <span className="text-sm font-bold" style={{ color: "var(--ink)" }}>選擇比賽</span>
        </div>
        {!showNewMeet ? (
          <div className="flex gap-2 flex-wrap">
            <select value={selectedMeet} onChange={e => setSelectedMeet(e.target.value)}
                    className="flex-1 min-w-[180px] px-3 py-2 rounded-md border-2 text-sm"
                    style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }}>
              <option value="">-- 選一場比賽 --</option>
              {swimStats.meets.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <button onClick={() => setShowNewMeet(true)}
                    className="btn-tactile px-3 py-2 rounded-md text-xs font-medium border-2"
                    style={{ borderColor: "var(--green)", color: "var(--green)" }}>
              + 新增比賽
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input type="text" value={newMeetName} onChange={e => setNewMeetName(e.target.value)}
                   onKeyDown={e => e.key === "Enter" && addNewMeet()}
                   placeholder="例：115 年市中運"
                   className="flex-1 px-3 py-2 rounded-md border-2 text-sm"
                   style={{ borderColor: "var(--green)", background: "var(--bg)" }} />
            <button onClick={addNewMeet} disabled={!newMeetName.trim()}
                    className="btn-tactile px-3 py-2 rounded-md text-xs font-medium"
                    style={{ background: "var(--green)", color: "#fff" }}>
              建立
            </button>
            <button onClick={() => { setShowNewMeet(false); setNewMeetName(""); }}
                    className="btn-tactile px-3 py-2 rounded-md text-xs"
                    style={{ color: "var(--mute)" }}>
              取消
            </button>
          </div>
        )}
      </section>

      <section className="rounded-xl p-3 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="num text-[10px] font-bold px-2 py-0.5 rounded"
                  style={{ background: "var(--accent-2)", color: "#fff" }}>2</span>
            <span className="text-sm font-bold" style={{ color: "var(--ink)" }}>
              勾選參賽選手 <span className="num" style={{ color: "var(--accent-2)" }}>{selectedSwimmers.size}</span> / {allNames.length}
            </span>
          </div>
          <div className="flex gap-1">
            <button onClick={() => setSelectedSwimmers(new Set(allNames))}
                    className="btn-tactile text-[11px] px-2 py-1 rounded border"
                    style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>全選</button>
            <button onClick={() => setSelectedSwimmers(new Set())}
                    className="btn-tactile text-[11px] px-2 py-1 rounded border"
                    style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>清除</button>
            <button onClick={applyLastSwimmers}
                    className="btn-tactile text-[11px] px-2 py-1 rounded border"
                    style={{ borderColor: "var(--accent)", color: "var(--accent-2)" }}>套用上一場</button>
          </div>
        </div>
        <div className="space-y-2.5">
          {(() => {
            const nameGrade = {};
            (roster || []).forEach(p => { nameGrade[p.name] = p.grade; });
            const groups = [9, 8, 7]
              .map(g => ({ grade: g, label: GRADE_NAMES[g], members: allNames.filter(n => nameGrade[n] === g) }))
              .filter(g => g.members.length > 0);
            const others = allNames.filter(n => nameGrade[n] === undefined);
            const renderChip = (n) => {
              const sel = selectedSwimmers.has(n);
              return (
                <button key={n} onClick={() => toggleSwimmer(n)}
                        className="btn-tactile px-2 py-1 rounded text-[11px] sm:text-xs font-medium border"
                        style={{
                          background: sel ? "var(--accent-2)" : "transparent",
                          color: sel ? "#fff" : "var(--ink-2)",
                          borderColor: sel ? "var(--accent-2)" : "var(--line-strong)",
                        }}>
                  {sel && "✓ "}{n}
                </button>
              );
            };
            return (
              <>
                {groups.map(g => (
                  <div key={g.grade}>
                    <div className="text-[10px] font-bold mb-1" style={{ color: "var(--accent-2)" }}>
                      {g.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {g.members.map(renderChip)}
                    </div>
                  </div>
                ))}
                {others.length > 0 && (
                  <div>
                    <div className="text-[10px] font-bold mb-1" style={{ color: "#9A6420" }}>
                      其他
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {others.map(renderChip)}
                    </div>
                  </div>
                )}
              </>
            );
          })()}
        </div>
      </section>

      <section className="rounded-xl p-3 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <div className="flex items-center gap-2 mb-3">
          <span className="num text-[10px] font-bold px-2 py-0.5 rounded"
                style={{ background: "var(--accent-2)", color: "#fff" }}>3</span>
          <span className="text-sm font-bold" style={{ color: "var(--ink)" }}>
            填入成績 <span className="text-[10px] font-normal" style={{ color: "var(--mute)" }}>
              （藍底為既有,留空表示未參賽）
            </span>
          </span>
        </div>
        {!selectedMeet || selectedSwimmers.size === 0 ? (
          <div className="text-center py-6 text-sm" style={{ color: "var(--mute)" }}>
            請先選擇比賽與參賽選手
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{
                    position: "sticky", left: 0, zIndex: 2,
                    background: "var(--ink)", color: "var(--bg)",
                    padding: "6px 8px", textAlign: "left", minWidth: 80,
                    borderBottom: "2px solid var(--ink)",
                  }}>選手</th>
                  {swimStats.events.map(ev => (
                    <th key={ev} style={{
                      background: "var(--ink)", color: "var(--bg)",
                      padding: "6px 4px", minWidth: 60, fontSize: 10,
                      borderBottom: "2px solid var(--ink)",
                    }}>{ev}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sortSwimmerNames([...selectedSwimmers], roster).map(name => (
                  <tr key={name}>
                    <td style={{
                      position: "sticky", left: 0, zIndex: 1,
                      background: "var(--panel-2)", padding: "4px 8px",
                      fontWeight: 600, color: "var(--ink)",
                      borderBottom: "1px solid var(--line)",
                    }}>{name}</td>
                    {swimStats.events.map(ev => {
                      const existing = getExisting(name, ev);
                      const draftVal = draft[name]?.[ev];
                      const hasExisting = existing !== undefined;
                      const displayVal = draftVal !== undefined ? draftVal :
                        (hasExisting ? formatTime(existing) : "");
                      return (
                        <td key={ev} style={{
                          padding: 1, borderBottom: "1px solid var(--line)",
                          background: hasExisting && draftVal === undefined ? "#E8F1F8" : "transparent",
                        }}>
                          <input type="text" value={displayVal}
                                 onChange={e => setCellDraft(name, ev, e.target.value)}
                                 className="num w-full px-1 py-1 rounded text-xs"
                                 style={{
                                   background: "transparent", border: "1px solid transparent",
                                   minWidth: 50,
                                 }} />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="sticky bottom-2 z-10 rounded-xl border-2 p-3 flex items-center justify-between flex-wrap gap-2 shadow-lg"
           style={{ background: "var(--ink)", borderColor: "var(--ink)" }}>
        <div className="text-xs" style={{ color: "rgba(242,237,226,0.8)" }}>
          {changeCount > 0 ? (
            <>準備儲存 <span className="num font-bold" style={{ color: "var(--green-2)" }}>{changeCount}</span> 筆變更</>
          ) : "尚無變更"}
          {saveResult && (
            <span className="ml-2 font-medium"
                  style={{ color: saveResult.startsWith("✓") ? "var(--green-2)" : "#FAA8A8" }}>
              · {saveResult}
            </span>
          )}
        </div>
        <div className="flex gap-2">
          <button onClick={() => { setDraft({}); setSaveResult(""); }}
                  className="btn-tactile px-3 py-1.5 rounded text-xs border"
                  style={{ borderColor: "rgba(242,237,226,0.3)", color: "rgba(242,237,226,0.8)" }}>
            清空草稿
          </button>
          <button onClick={saveAll} disabled={changeCount === 0 || saving}
                  className="btn-tactile px-4 py-1.5 rounded font-bold text-xs"
                  style={{
                    background: changeCount > 0 && !saving ? "var(--green)" : "rgba(255,255,255,0.15)",
                    color: changeCount > 0 && !saving ? "#fff" : "rgba(242,237,226,0.4)",
                  }}>
            {saving ? "儲存中..." : "💾 儲存全部"}
          </button>
        </div>
      </div>
    </div>
  );
}

// === 快速單筆輸入 ===
function SingleInput({ swimStats, setSwimStats, logAction }) {
  const { roster } = useRoster();
  const [name, setName] = useState("");
  const [meet, setMeet] = useState("");
  const [event, setEvent] = useState("");
  const [timeStr, setTimeStr] = useState("");
  const [result, setResult] = useState("");
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!name || !meet || !event || !timeStr.trim()) {
      setResult("✗ 請填完整");
      return;
    }
    const t = parseTime(timeStr.trim());
    if (t === null) {
      setResult("✗ 時間格式錯誤");
      return;
    }
    setSaving(true);
    try {
      const newSwimmers = { ...(swimStats.swimmers || {}) };
      const records = [...(newSwimmers[name] || [])];
      const idx = records.findIndex(r => r.meet === meet);
      if (idx >= 0) {
        records[idx] = {
          meet,
          results: { ...records[idx].results, [event]: t },
        };
      } else {
        records.push({ meet, results: { [event]: t } });
      }
      newSwimmers[name] = records;
      await setSwimStats({ ...swimStats, swimmers: newSwimmers });
      setResult(`✓ ${name} / ${meet} / ${event} = ${formatTime(t)}`);
      setTimeStr("");
      if (logAction) logAction("save_single_input", {
        target: `${name}-${meet}-${event}`,
        targetLabel: `${name} ${meet} ${event}：${formatTime(t)}`,
      });
    } catch (e) {
      setResult(`✗ ${e.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-xl p-4 border-2"
             style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <div className="text-sm font-bold mb-3" style={{ color: "var(--ink)" }}>⚡ 快速新增 / 修改單筆</div>
      <div className="space-y-2">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <select value={name} onChange={e => setName(e.target.value)}
                  className="px-3 py-2 rounded-md border text-sm"
                  style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }}>
            <option value="">選手</option>
            {sortSwimmerNames(Object.keys(swimStats.swimmers || {}), roster).map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <select value={meet} onChange={e => setMeet(e.target.value)}
                  className="px-3 py-2 rounded-md border text-sm"
                  style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }}>
            <option value="">比賽</option>
            {(swimStats.meets || []).map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <select value={event} onChange={e => setEvent(e.target.value)}
                  className="px-3 py-2 rounded-md border text-sm"
                  style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }}>
            <option value="">項目</option>
            {(swimStats.events || []).map(ev => <option key={ev} value={ev}>{ev}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <input type="text" value={timeStr} onChange={e => setTimeStr(e.target.value)}
                 onKeyDown={e => e.key === "Enter" && save()}
                 placeholder="時間 (1:23.45 或 83.45)"
                 className="num flex-1 px-3 py-2 rounded-md border text-sm"
                 style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
          <button onClick={save} disabled={saving}
                  className="btn-tactile px-4 py-2 rounded-md font-bold text-sm"
                  style={{ background: "var(--accent-2)", color: "#fff" }}>
            {saving ? "..." : "儲存"}
          </button>
        </div>
        {result && (
          <div className="text-xs mt-1"
               style={{ color: result.startsWith("✓") ? "var(--green)" : "var(--red)" }}>
            {result}
          </div>
        )}
        <div className="text-[10px]" style={{ color: "var(--mute)" }}>
          時間格式：1:23.45 / 1:23:45 / 83.45。同選手同比賽同項目會自動覆蓋。
        </div>
      </div>
    </section>
  );
}

// === 選手 / 比賽管理 ===
function SwimStatsManage({ swimStats, setSwimStats, logAction }) {
  const { roster } = useRoster();
  const [newSwimmer, setNewSwimmer] = useState("");
  const [newMeet, setNewMeet] = useState("");

  const addSwimmer = async () => {
    const n = newSwimmer.trim();
    if (!n) return;
    if (swimStats.swimmers[n]) { alert("選手已存在"); return; }
    await setSwimStats({
      ...swimStats,
      swimmers: { ...swimStats.swimmers, [n]: [] },
    });
    setNewSwimmer("");
    if (logAction) logAction("add_swimmer", { target: n, targetLabel: `新增選手：${n}` });
  };

  const removeSwimmer = async (n) => {
    if (!confirm(`刪除選手「${n}」？所有相關成績會一併移除。`)) return;
    const next = { ...swimStats.swimmers };
    delete next[n];
    await setSwimStats({ ...swimStats, swimmers: next });
    if (logAction) logAction("remove_swimmer", { target: n, targetLabel: `刪除選手：${n}` });
  };

  // 從點名名單批次匯入：把 roster 有、但成績沒有的選手全部加進來（空成績）
  const syncFromRoster = async () => {
    const existing = swimStats.swimmers || {};
    const toAdd = (roster || []).map(p => p.name).filter(name => !existing[name]);
    if (toAdd.length === 0) {
      alert("點名名單上的選手都已在成績名單中");
      return;
    }
    if (!confirm(`將從點名名單新增 ${toAdd.length} 位選手到成績名單：\n${toAdd.join("、")}`)) return;
    const next = { ...existing };
    toAdd.forEach(name => { next[name] = []; });
    await setSwimStats({ ...swimStats, swimmers: next });
    if (logAction) logAction("sync_swimmers_from_roster", {
      target: "swim_stats",
      targetLabel: `從點名名單匯入 ${toAdd.length} 位選手`,
    });
  };

  const addMeet = async () => {
    const m = newMeet.trim();
    if (!m) return;
    if (swimStats.meets.includes(m)) { alert("比賽已存在"); return; }
    await setSwimStats({ ...swimStats, meets: [...swimStats.meets, m] });
    setNewMeet("");
    if (logAction) logAction("add_meet", { target: m, targetLabel: `新增比賽：${m}` });
  };

  const removeMeet = async (m) => {
    if (!confirm(`刪除比賽「${m}」？所有相關成績會一併移除。`)) return;
    const newSwimmers = { ...swimStats.swimmers };
    Object.keys(newSwimmers).forEach(n => {
      newSwimmers[n] = newSwimmers[n].filter(r => r.meet !== m);
    });
    await setSwimStats({
      ...swimStats,
      meets: swimStats.meets.filter(x => x !== m),
      swimmers: newSwimmers,
    });
    if (logAction) logAction("remove_meet", { target: m, targetLabel: `刪除比賽：${m}` });
  };

  const moveMeet = async (m, dir) => {
    const idx = swimStats.meets.indexOf(m);
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= swimStats.meets.length) return;
    const newMeets = [...swimStats.meets];
    [newMeets[idx], newMeets[newIdx]] = [newMeets[newIdx], newMeets[idx]];
    await setSwimStats({ ...swimStats, meets: newMeets });
  };

  return (
    <div className="space-y-3">
      <section className="rounded-xl p-3 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
          <div className="text-sm font-bold" style={{ color: "var(--ink)" }}>
            選手管理 <span className="num text-xs font-normal" style={{ color: "var(--mute)" }}>
              ({Object.keys(swimStats.swimmers || {}).length})
            </span>
          </div>
          <button onClick={syncFromRoster}
                  className="btn-tactile px-2.5 py-1 rounded-md text-[11px] font-medium border"
                  style={{ borderColor: "var(--accent-2)", color: "var(--accent-2)" }}>
            ↻ 從點名名單匯入
          </button>
        </div>
        <div className="text-[10px] mb-2" style={{ color: "var(--mute)" }}>
          選手順序自動依照「點名名單」排列。橘點 = 不在點名名單上的選手。
        </div>
        <div className="flex gap-2 mb-3">
          <input type="text" value={newSwimmer} onChange={e => setNewSwimmer(e.target.value)}
                 onKeyDown={e => e.key === "Enter" && addSwimmer()}
                 placeholder="新選手名字"
                 className="flex-1 px-3 py-1.5 rounded-md border text-sm"
                 style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
          <button onClick={addSwimmer} disabled={!newSwimmer.trim()}
                  className="btn-tactile px-3 py-1.5 rounded-md text-xs font-medium"
                  style={{ background: "var(--green)", color: "#fff" }}>+ 新增</button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {sortSwimmerNames(Object.keys(swimStats.swimmers || {}), roster).map(n => {
            const inRoster = (roster || []).some(p => p.name === n);
            return (
              <div key={n} className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs border"
                   style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }}>
                {!inRoster && (
                  <span title="不在點名名單上" style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: "#E89B3C", display: "inline-block",
                  }} />
                )}
                <span>{n}</span>
                <button onClick={() => removeSwimmer(n)}
                        className="text-[10px] hover:text-red-600"
                        style={{ color: "var(--mute)" }}>✕</button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl p-3 border-2"
               style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
        <div className="text-sm font-bold mb-2" style={{ color: "var(--ink)" }}>
          比賽管理 <span className="num text-xs font-normal" style={{ color: "var(--mute)" }}>
            ({(swimStats.meets || []).length})
          </span>
        </div>
        <div className="flex gap-2 mb-3">
          <input type="text" value={newMeet} onChange={e => setNewMeet(e.target.value)}
                 onKeyDown={e => e.key === "Enter" && addMeet()}
                 placeholder="新比賽名稱"
                 className="flex-1 px-3 py-1.5 rounded-md border text-sm"
                 style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
          <button onClick={addMeet} disabled={!newMeet.trim()}
                  className="btn-tactile px-3 py-1.5 rounded-md text-xs font-medium"
                  style={{ background: "var(--green)", color: "#fff" }}>+ 新增</button>
        </div>
        <div className="space-y-1">
          {(swimStats.meets || []).map((m, i) => (
            <div key={m} className="flex items-center gap-2 px-2 py-1.5 rounded border"
                 style={{ borderColor: "var(--line)", background: "var(--bg)" }}>
              <span className="num text-[10px]" style={{ color: "var(--mute)", minWidth: 20 }}>{i + 1}</span>
              <span className="flex-1 text-sm" style={{ color: "var(--ink)" }}>{m}</span>
              <button onClick={() => moveMeet(m, -1)} disabled={i === 0}
                      className="text-xs px-1.5 py-0.5 rounded border"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>▲</button>
              <button onClick={() => moveMeet(m, 1)} disabled={i === swimStats.meets.length - 1}
                      className="text-xs px-1.5 py-0.5 rounded border"
                      style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>▼</button>
              <button onClick={() => removeMeet(m)}
                      className="text-xs px-1.5 py-0.5 rounded border"
                      style={{ borderColor: "var(--red)", color: "var(--red)" }}>✕</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


function SwimStatsImporter({ swimStats, setSwimStats, logAction }) {
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState("");

  const handleImport = async (file) => {
    setImporting(true);
    setResult("");
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      if (!data.swimmers || !data.events || !data.meets) {
        throw new Error("檔案格式不正確（缺少 swimmers/events/meets 欄位）");
      }
      await setSwimStats({
        events: data.events,
        meets: data.meets,
        swimmers: data.swimmers,
      });
      const cnt = Object.keys(data.swimmers).length;
      setResult(`✓ 成功匯入 ${cnt} 位選手 / ${data.meets.length} 場比賽 / ${data.events.length} 個項目`);
      if (logAction) logAction("import_swim_stats", {
        target: "swim_stats",
        targetLabel: `匯入比賽成績（${cnt} 位選手）`,
      });
    } catch (e) {
      setResult(`✗ ${e.message}`);
    } finally {
      setImporting(false);
    }
  };

  const handleExport = () => {
    try {
      const exportData = {
        events: swimStats.events || [],
        meets: swimStats.meets || [],
        swimmers: swimStats.swimmers || {},
        _version: swimStats._version || new Date().toISOString(),
      };
      const json = JSON.stringify(exportData, null, 2);
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const ts = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      a.href = url;
      a.download = `swim_stats_${ts}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setResult("✓ 已下載 JSON 備份");
      if (logAction) logAction("export_swim_stats", {
        target: "swim_stats",
        targetLabel: `匯出比賽成績備份`,
      });
    } catch (e) {
      setResult(`✗ ${e.message}`);
    }
  };

  return (
    <div>
      <div className="flex gap-2 flex-wrap">
        <label className="btn-tactile inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium cursor-pointer"
               style={{ background: "var(--accent-2)", color: "#fff" }}>
          📥 匯入 JSON
          <input type="file" accept=".json" className="hidden"
                 onChange={e => e.target.files[0] && handleImport(e.target.files[0])} />
        </label>
        <button onClick={handleExport}
                className="btn-tactile inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium border-2"
                style={{ borderColor: "var(--accent-2)", color: "var(--accent-2)" }}>
          📤 匯出 JSON 備份
        </button>
      </div>
      {importing && (
        <div className="text-xs mt-2" style={{ color: "var(--mute)" }}>處理中...</div>
      )}
      {result && (
        <div className="text-xs mt-2" style={{ color: result.startsWith("✓") ? "var(--green)" : "var(--red)" }}>
          {result}
        </div>
      )}
    </div>
  );
}


// ============ CALENDAR EDITOR VIEW ============
// 貼上的問卷結果（Google 試算表複製，或 CSV）→ 解析成各日期的出席／不出席名單
const parseDelimited = (text) => {
  const first = (text.split("\n")[0] || "");
  const D = first.includes("\t") ? "\t" : ",";
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
    else if (ch === '"' && cell === "") q = true;
    else if (ch === D) { row.push(cell); cell = ""; }
    else if (ch === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (ch === "\r") { /* skip */ }
    else cell += ch;
  }
  row.push(cell);
  if (row.length > 1 || row[0] !== "") rows.push(row);
  return rows;
};
const parseSurveyPaste = (text, people) => {
  const rows = parseDelimited((text || "").trim());
  if (rows.length < 2) return { error: "請連同標題列一起貼上（至少 2 列）。" };
  const header = rows[0];
  const dateCols = [];
  header.forEach((h, i) => {
    const m = String(h).match(/(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/);
    if (m) dateCols.push({ i, ds: `${m[1]}-${pad(Number(m[2]))}-${pad(Number(m[3]))}` });
  });
  if (dateCols.length === 0) return { error: "標題列找不到日期（需要像「2026/12/25 …」的欄位標題）。" };
  const byName = new Map(people.map(pp => [String(pp.name).trim(), pp.seq]));
  const isDateCol = (i) => dateCols.some(c => c.i === i);
  let nameCol = -1, best = 0;
  header.forEach((h, i) => {
    if (isDateCol(i)) return;
    let n = 0;
    rows.slice(1).forEach(r => { if (byName.has(String(r[i] || "").trim())) n++; });
    if (n > best || (n === best && n > 0 && /姓名/.test(h) && !/姓名/.test(header[nameCol] || ""))) { best = n; nameCol = i; }
  });
  if (nameCol < 0) return { error: "找不到姓名欄（欄位內的姓名需和隊員名單一致）。" };
  const status = {};            // ds -> {seq: "yes"|"no"}
  dateCols.forEach(c => { status[c.ds] = {}; });
  const unmatched = [];
  rows.slice(1).forEach(r => {
    const nm = String(r[nameCol] || "").trim();
    if (!nm) return;
    const seq = byName.get(nm);
    if (seq === undefined) { if (!unmatched.includes(nm)) unmatched.push(nm); return; }
    dateCols.forEach(c => {
      const ans = String(r[c.i] || "");
      const st = /不出席|不參加|不會|請假/.test(ans) ? "no" : /出席|參加/.test(ans) ? "yes" : null;
      if (st) status[c.ds][seq] = st;      // 同一人填多次：以最後一列為準
    });
  });
  const dates = dateCols.map(c => ({
    ds: c.ds,
    yes: people.filter(pp => status[c.ds][pp.seq] === "yes").map(pp => pp.seq),
    no: people.filter(pp => status[c.ds][pp.seq] === "no").map(pp => pp.seq),
    none: people.filter(pp => !status[c.ds][pp.seq]).map(pp => pp.seq),
  }));
  return { dates, unmatched, responses: rows.length - 1 };
};

// ============ 單日課表特別調整（行事曆編輯）============
// 指定某一天、某一場（早訓／午訓），自己勾選「這場表定出席的人」。
// 資料：attendance[date].schAll[am|pm] = { incl: [seq…] }（名單內的人表定出席；優先於每週課表）。
// 舊版「週日全隊表定」的 { excl: [seq…] }（名單以外的人表定出席）仍然有效。
function DayScheduleAdjustPanel({ attendance, setAttendance, logAction, isAdmin }) {
  const { roster } = useRoster();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(() => tpeDateStr(0));
  const [per, setPer] = useState("am");
  const [sel, setSel] = useState([]);
  const [flag, setFlag] = useState("");
  const [paste, setPaste] = useState("");
  const [showSurvey, setShowSurvey] = useState(false);
  const [noneAs, setNoneAs] = useState("no");
  const people = useMemo(() => [...roster].sort((a, b) => a.seq - b.seq), [roster]);
  const nameOf = (seq) => (people.find(p => p.seq === seq) || {}).name || `#${seq}`;
  const md = (ds) => `${Number(ds.slice(5, 7))}/${Number(ds.slice(8, 10))}`;
  const note = (t) => { setFlag(t); setTimeout(() => setFlag(""), 3500); };
  const perLabelOf = (k) => (k === "am" ? "早訓" : "午訓");
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date);

  const info = validDate ? getDateInfo(date, attendance) : null;
  const idx = info ? (per === "am" ? info.amIdx : info.pmIdx) : 0;
  const ov = validDate ? attendance?.[date]?.schAll?.[per] : null;
  const ovSig = JSON.stringify(ov || null);
  // 沒有特別調整時的原本表定（每週課表／快照）
  const baseSet = useMemo(() => {
    if (!validDate) return [];
    const d0 = attendance?.[date];
    let att0 = attendance;
    if (d0 && d0.schAll) { const { schAll, ...rest } = d0; att0 = { ...attendance, [date]: rest }; }
    return people.filter(pp => getSchBase(att0, date, pp, idx)).map(pp => pp.seq);
  }, [attendance, date, per, people, validDate, idx]);
  const currentSet = useMemo(() => {
    if (!ov) return baseSet;
    if (Array.isArray(ov.incl)) return people.filter(pp => ov.incl.includes(pp.seq)).map(pp => pp.seq);
    return people.filter(pp => !(ov.excl || []).includes(pp.seq)).map(pp => pp.seq);
  }, [ovSig, baseSet, people]);
  const currentSig = JSON.stringify(currentSet);
  useEffect(() => { setSel(currentSet); }, [date, per, currentSig]);

  const sameSet = (x, y) => x.length === y.length && x.every(v => y.includes(v));
  const dirty = !sameSet(sel, currentSet);
  const toggle = (seq) => setSel(sel.includes(seq) ? sel.filter(x => x !== seq) : [...sel, seq]);
  const existing = useMemo(() => Object.keys(attendance || {})
    .filter(k => /^\d{4}-\d{2}-\d{2}$/.test(k) && attendance[k] && attendance[k].schAll)
    .sort(), [attendance]);
  const survey = useMemo(() => (paste.trim() ? parseSurveyPaste(paste, people) : null), [paste, people]);

  const save = () => {
    if (!isAdmin || !validDate) return;
    const sorted = [...sel].sort((a, b) => a - b);
    const backToBase = sameSet(sorted, baseSet);
    setAttendance(prev => {
      const next = { ...prev };
      const day = { ...(next[date] || {}) };
      const sa = { ...(day.schAll || {}) };
      if (backToBase) delete sa[per]; else sa[per] = { incl: sorted, src: "manual" };
      if (Object.keys(sa).length === 0) delete day.schAll; else day.schAll = sa;
      next[date] = day;
      return next;
    }, {
      logPayload: {
        target: "calendar/schAll", targetLabel: backToBase ? `單日課表特別調整（取消）：${date} ${perLabelOf(per)}` : `單日課表特別調整：${date} ${perLabelOf(per)} 表定 ${sorted.length} 人（原 ${baseSet.length} 人）`,
        before: ov || null, after: backToBase ? null : { incl: sorted },
      },
    });
    note(backToBase ? "✓ 已回復原表定" : `✓ 已儲存：${md(date)} ${perLabelOf(per)} 表定 ${sorted.length} 人`);
  };
  const removeOne = (ds, k) => {
    if (!isAdmin) return;
    setAttendance(prev => {
      const next = { ...prev };
      if (!next[ds] || !next[ds].schAll) return prev;
      const day = { ...next[ds] }; const sa = { ...day.schAll };
      delete sa[k];
      if (Object.keys(sa).length === 0) delete day.schAll; else day.schAll = sa;
      next[ds] = day;
      return next;
    }, {
      logPayload: { target: "calendar/schAll", targetLabel: `單日課表特別調整（取消）：${ds} ${perLabelOf(k)}`, before: { ds, per: k }, after: null },
    });
    note("✓ 已取消，回到原本的表定");
  };
  const applySurvey = () => {
    if (!isAdmin || !survey || !survey.dates) return;
    const plan = survey.dates.map(d => ({ ds: d.ds, incl: [...d.yes, ...(noneAs === "yes" ? d.none : [])].sort((a, b) => a - b) }));
    setAttendance(prev => {
      const next = { ...prev };
      plan.forEach(({ ds, incl }) => {
        const day = { ...(next[ds] || {}) };
        day.schAll = { ...(day.schAll || {}), [per]: { incl, src: "survey" } };
        next[ds] = day;
      });
      return next;
    }, {
      logPayload: {
        target: "calendar/schAll", targetLabel: `問卷單日表定（${perLabelOf(per)}）：${plan.map(x => `${md(x.ds)} ${x.incl.length}人`).join("、")}`,
        before: null, after: { per, dates: plan.map(x => ({ ds: x.ds, n: x.incl.length })), noneAs },
      },
    });
    note(`✓ 已套用到 ${plan.length} 天`);
  };

  return (
    <section className="rounded-2xl border-2 overflow-hidden" style={{ background: "var(--panel)", borderColor: "var(--line)" }}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-4 py-3 text-left">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="display-cn text-base" style={{ color: "var(--ink)" }}>🗓 單日課表特別調整</span>
          <span className="text-[11px]" style={{ color: "var(--mute)" }}>
            {existing.length > 0 ? `已調整 ${existing.length} 天` : "指定某一天、勾選當天表定出席的人"}
          </span>
        </div>
        <span style={{ color: "var(--mute)" }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div className="px-3 pb-4 sm:px-4 space-y-3">
          {!isAdmin && <div className="text-xs" style={{ color: "var(--red)" }}>只有管理員可以設定。</div>}
          <div className="flex items-center gap-2 flex-wrap">
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="num px-2 py-1.5 rounded-md border-2 text-sm"
                   style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
            {validDate && <span className="text-sm" style={{ color: "var(--ink-2)" }}>{info.dayLabel}</span>}
            {["am", "pm"].map(k => (
              <button key={k} onClick={() => setPer(k)} className="btn-tactile px-3 py-1.5 rounded-md text-sm border-2 font-medium"
                      style={{ borderColor: per === k ? "var(--accent-2)" : "var(--line)", background: per === k ? "var(--accent-2)" : "var(--bg)", color: per === k ? "#fff" : "var(--ink)" }}>
                {perLabelOf(k)}
              </button>
            ))}
          </div>
          {!validDate && <div className="text-xs" style={{ color: "var(--red)" }}>請選擇日期。</div>}
          {validDate && info.off && (
            <div className="text-xs" style={{ color: "var(--amber)" }}>※ 這天目前是停練（週日未開放），請先在下方月曆把那天設成開放，點名簿才會出現。</div>
          )}
          {validDate && (
            <>
              <div className="text-xs" style={{ color: "var(--ink-2)" }}>
                點選隊員切換：<b style={{ color: "var(--green)" }}>綠色＝表定出席</b>，灰色＝不表定。
                <span style={{ color: "var(--amber)" }}>　＋ 比原表定多　－ 比原表定少</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {people.map(pp => {
                  const on = sel.includes(pp.seq);
                  const was = baseSet.includes(pp.seq);
                  const mark = on && !was ? "＋" : !on && was ? "－" : "";
                  return (
                    <button key={pp.seq} onClick={() => toggle(pp.seq)}
                            className="btn-tactile px-2 py-1 rounded-md text-xs border-2"
                            style={{
                              borderColor: mark ? "var(--amber)" : on ? "var(--green)" : "var(--line)",
                              background: on ? "var(--green-bg)" : "var(--bg)",
                              color: on ? "var(--green)" : "var(--mute)",
                              fontWeight: on ? 700 : 400,
                            }}>
                      {mark && <span style={{ color: "var(--amber)" }}>{mark} </span>}{pp.name}
                    </button>
                  );
                })}
              </div>
              <div className="rounded-xl p-3 text-sm" style={{ background: "var(--panel-2)", color: "var(--ink-2)" }}>
                {md(date)} {perLabelOf(per)}　表定 <b className="num" style={{ color: "var(--ink)" }}>{sel.length}</b> 人
                （原表定 <span className="num">{baseSet.length}</span> 人{ov ? "，目前已有特別調整" : ""}）
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <button onClick={save} disabled={!isAdmin || !dirty}
                        className="btn-tactile px-4 py-2 rounded-lg text-sm font-medium"
                        style={{ background: isAdmin && dirty ? "var(--green)" : "var(--line)", color: isAdmin && dirty ? "#fff" : "var(--mute)" }}>
                  儲存這天的調整
                </button>
                <button onClick={() => setSel(people.map(pp => pp.seq))} className="btn-tactile px-2.5 py-2 rounded-lg text-xs border-2" style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>全選</button>
                <button onClick={() => setSel([])} className="btn-tactile px-2.5 py-2 rounded-lg text-xs border-2" style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>全不選</button>
                <button onClick={() => setSel(baseSet)} className="btn-tactile px-2.5 py-2 rounded-lg text-xs border-2" style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>回到原表定</button>
                {flag && <span className="text-xs" style={{ color: "var(--green)" }}>{flag}</span>}
              </div>
            </>
          )}

          <div className="rounded-xl border-2" style={{ borderColor: "var(--line)" }}>
            <button onClick={() => setShowSurvey(!showSurvey)} className="w-full flex items-center justify-between px-3 py-2 text-left text-sm font-medium" style={{ color: "var(--ink)" }}>
              <span>📋 用問卷結果填入（Google 表單／試算表）</span>
              <span style={{ color: "var(--mute)" }}>{showSurvey ? "▲" : "▼"}</span>
            </button>
            {showSurvey && (
              <div className="px-3 pb-3 space-y-2">
                <div className="text-xs" style={{ color: "var(--ink-2)" }}>
                  在 Google 試算表選取整張表（含標題列）→ 複製 → 貼到下面。標題含日期的欄位（例如「2026/12/25 …」）各自成為一天，
                  回答「出席」的人表定出席，其餘不列入；同一個人填多次以最後一筆為準。場次依上方選的早訓／午訓。
                </div>
                <textarea value={paste} onChange={e => setPaste(e.target.value)} rows={4} placeholder="貼上問卷結果…"
                          className="w-full px-2 py-1.5 rounded-md border-2 text-xs num"
                          style={{ borderColor: "var(--line-strong)", background: "var(--bg)" }} />
                {survey && survey.error && <div className="text-xs" style={{ color: "var(--red)" }}>{survey.error}</div>}
                {survey && survey.dates && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap text-xs">
                      <span style={{ color: "var(--ink-2)" }}>沒回覆的人</span>
                      {[["no", "不列入表定"], ["yes", "列入表定"]].map(([k, t]) => (
                        <button key={k} onClick={() => setNoneAs(k)} className="btn-tactile px-2.5 py-1 rounded-md border-2"
                                style={{ borderColor: noneAs === k ? "var(--accent-2)" : "var(--line)", background: noneAs === k ? "var(--accent-2)" : "var(--bg)", color: noneAs === k ? "#fff" : "var(--ink)" }}>
                          {t}
                        </button>
                      ))}
                    </div>
                    <div className="rounded-lg border" style={{ borderColor: "var(--line)" }}>
                      {survey.dates.map(d => {
                        const off = getDateInfo(d.ds, attendance).off;
                        const total = d.yes.length + (noneAs === "yes" ? d.none.length : 0);
                        return (
                          <div key={d.ds} className="px-3 py-2 text-xs border-b last:border-b-0" style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="num font-medium" style={{ color: "var(--ink)" }}>{d.ds}</span>
                              <span>表定 <b className="num" style={{ color: "var(--green)" }}>{total}</b> 人 ／ 出席 {d.yes.length}・不出席 {d.no.length}・沒回覆 {d.none.length}</span>
                              <button onClick={() => { setDate(d.ds); setSel(people.filter(pp => d.yes.includes(pp.seq) || (noneAs === "yes" && d.none.includes(pp.seq))).map(pp => pp.seq)); }}
                                      className="font-medium" style={{ color: "var(--accent-2)" }}>載入上方修改</button>
                              {off && <span style={{ color: "var(--amber)" }}>※ 這天目前是停練</span>}
                            </div>
                            {d.none.length > 0 && <div className="mt-0.5">沒回覆：{d.none.map(nameOf).join("、")}</div>}
                          </div>
                        );
                      })}
                    </div>
                    {survey.unmatched.length > 0 && (
                      <div className="text-xs" style={{ color: "var(--amber)" }}>
                        ※ 問卷中有 {survey.unmatched.length} 個姓名對不到隊員名單，已略過：{survey.unmatched.join("、")}
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <button onClick={applySurvey} disabled={!isAdmin}
                              className="btn-tactile px-4 py-2 rounded-lg text-sm font-medium"
                              style={{ background: isAdmin ? "var(--green)" : "var(--line)", color: isAdmin ? "#fff" : "var(--mute)" }}>
                        全部套用到 {survey.dates.length} 天（{perLabelOf(per)}）
                      </button>
                      <span className="text-[11px]" style={{ color: "var(--mute)" }}>共 {survey.responses} 筆回覆</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {existing.length > 0 && (
            <div className="rounded-lg border" style={{ borderColor: "var(--line)" }}>
              <div className="px-3 py-1.5 text-[11px]" style={{ color: "var(--mute)", background: "var(--panel-2)" }}>目前已特別調整的日子</div>
              {existing.flatMap(ds => ["am", "pm"].filter(k => attendance[ds].schAll[k]).map(k => {
                const ov0 = attendance[ds].schAll[k];
                const ex = ov0.excl || [];
                const isIncl = Array.isArray(ov0.incl);
                return (
                  <div key={ds + k} className="flex items-center gap-2 px-3 py-1.5 text-xs border-t" style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}>
                    <span className="num font-medium" style={{ color: "var(--ink)" }}>{ds}</span>
                    <span>{perLabelOf(k)}</span>
                    <span className="flex-1 min-w-0 truncate">{isIncl ? `表定 ${ov0.incl.length} 人` : `全隊表定，除外 ${ex.length} 人${ex.length > 0 ? `（${ex.map(nameOf).join("、")}）` : ""}`}</span>
                    <button onClick={() => { setDate(ds); setPer(k); }} className="font-medium" style={{ color: "var(--accent-2)" }}>編輯</button>
                    {isAdmin && <button onClick={() => removeOne(ds, k)} className="font-medium" style={{ color: "var(--red)" }}>取消</button>}
                  </div>
                );
              }))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function CalendarEditorView({ attendance, setAttendance, logAction, isOwner, isAdmin }) {
  const today = new Date();
  const [viewY, setViewY] = useState(today.getFullYear());
  const [viewM, setViewM] = useState(today.getMonth());
  const [editingDate, setEditingDate] = useState(null); // 正在編輯的日期 dateStr
  const [confirmOverwrite, setConfirmOverwrite] = useState(null); // 已有點名的覆蓋警告
  // 正在編輯時的暫存值
  const [editAm, setEditAm] = useState(null);
  const [editPm, setEditPm] = useState(null);
  const [editNote, setEditNote] = useState("");
  // 各時段的自填名稱（外練：留空＝依規則；其他：必填），以及「其他」是否收費
  const [editNameAm, setEditNameAm] = useState("");
  const [editNamePm, setEditNamePm] = useState("");
  const [editPaidAm, setEditPaidAm] = useState(false);
  const [editPaidPm, setEditPaidPm] = useState(false);

  // 月份切換
  const goPrev = () => {
    const { Y: nY, M: nM } = shiftMonth(viewY, viewM, -1);
    setViewY(nY); setViewM(nM);
  };
  const goNext = () => {
    const { Y: nY, M: nM } = shiftMonth(viewY, viewM, 1);
    setViewY(nY); setViewM(nM);
  };
  const goToday = () => {
    setViewY(today.getFullYear());
    setViewM(today.getMonth());
  };

  // 一個日期是否「已有點名」
  const hasAttendanceData = (dateStr) => {
    const a = attendance[dateStr];
    if (!a) return false;
    const checkObj = (o) => o && Object.keys(o).length > 0;
    return checkObj(a.am) || checkObj(a.pm) || checkObj(a.am_late) || checkObj(a.pm_late) ||
           checkObj(a.am_solo) || checkObj(a.pm_solo) || checkObj(a.am_notes) || checkObj(a.pm_notes);
  };

  // 開啟編輯：載入該日當前場地與備註
  const openEdit = (dateStr) => {
    const am = getVenueRaw(attendance, dateStr, "am");   // 編輯器看原始場地類型（師大、松運仍顯示為外練那一格）
    const pm = getVenueRaw(attendance, dateStr, "pm");
    const dayData = attendance[dateStr];
    const note = dayData?.notes || getCalendarNote(dateStr) || "";
    setEditAm(am);
    setEditPm(pm);
    setEditNote(note);
    const vn = dayData?.venueNames || {};
    const lg = dayData?.venueName || "";   // 舊版：一天一個名稱
    setEditNameAm(vn.am || (am === "yongyun" ? lg : ""));
    setEditNamePm(vn.pm || (pm === "yongyun" ? lg : ""));
    setEditPaidAm(false);
    setEditPaidPm(false);
    setEditingDate(dateStr);
  };

  const closeEdit = () => {
    setEditingDate(null);
    setEditAm(null);
    setEditPm(null);
    setEditNote("");
    setEditNameAm("");
    setEditNamePm("");
    setEditPaidAm(false);
    setEditPaidPm(false);
    setConfirmOverwrite(null);
  };

  // 實際儲存
  const doSave = async () => {
    const dateStr = editingDate;
    const beforeAm = getVenue(attendance, dateStr, "am");
    const beforePm = getVenue(attendance, dateStr, "pm");
    const beforeNote = attendance[dateStr]?.notes || "";
    const beforeNames = attendance[dateStr]?.venueNames || (attendance[dateStr]?.venueName ? { am: attendance[dateStr].venueName, pm: attendance[dateStr].venueName } : {});
    // 「其他」勾收費 → 存成外練（yongyun）+ 自填名稱，費用與個練規則就與外練一致
    const finalAm = editAm === "other" && editPaidAm ? "yongyun" : editAm;
    const finalPm = editPm === "other" && editPaidPm ? "yongyun" : editPm;
    const nmAm = (editAm === "yongyun" || editAm === "other") ? editNameAm.trim() : "";
    const nmPm = (editPm === "yongyun" || editPm === "other") ? editNamePm.trim() : "";
    const afterNames = {};
    if (nmAm) afterNames.am = nmAm;
    if (nmPm) afterNames.pm = nmPm;

    setAttendance(prev => {
      const next = { ...prev };
      const day = { ...(next[dateStr] || {}) };
      day.venue = { am: finalAm, pm: finalPm };
      if (editNote.trim()) {
        day.notes = editNote.trim();
      } else {
        delete day.notes;
      }
      delete day.venueName;   // 舊版欄位，改存 venueNames
      if (Object.keys(afterNames).length > 0) {
        day.venueNames = afterNames;
      } else {
        delete day.venueNames;
      }
      next[dateStr] = day;
      return next;
    }, {
      dateStr: dateStr,
      logPayload: {
        target: `calendar/${dateStr}`,
        targetLabel: `編輯行事曆：${dateStr}`,
        before: { am: beforeAm, pm: beforePm, notes: beforeNote, venueNames: beforeNames },
        after: { am: finalAm, pm: finalPm, notes: editNote, venueNames: afterNames },
      },
    });
    closeEdit();
  };

  // 儲存（含確認）
  const handleSave = () => {
    if ((editAm === "other" && !editNameAm.trim()) || (editPm === "other" && !editNamePm.trim())) return;
    if (hasAttendanceData(editingDate)) {
      setConfirmOverwrite(true);
      return;
    }
    doSave();
  };

  // 快速套用：刪除訓練日（兩場都 closed）
  const setAsClosed = () => {
    setEditAm("closed");
    setEditPm("closed");
  };
  // 快速套用：龍門全天
  const setAsLongmen = () => {
    setEditAm("longmen");
    setEditPm("longmen");
  };
  // 快速套用：永運全天
  const setAsYongyun = () => {
    setEditAm("yongyun");
    setEditPm("yongyun");
  };

  // 月曆網格
  const Y = viewY, M = viewM;
  const firstDay = new Date(Y, M, 1).getDay();
  const lastDate = new Date(Y, M + 1, 0).getDate();
  const lead = (firstDay + 6) % 7; // 週一開始
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push({ blank: true });
  for (let d = 1; d <= lastDate; d++) cells.push({ d });
  while (cells.length % 7 !== 0) cells.push({ blank: true });

  const todayStr = (today.getFullYear() === Y && today.getMonth() === M) ? toDateStr(today) : null;

  // 編輯中這一天的外練場地名稱：單日輸入 > 區間規則 > 預設
  const editRuleName = editingDate ? (yyRuleName(editingDate) || VENUE_RULES.def) : VENUE_RULES.def;
  const editYY = editRuleName;   // 快速套用用：這一天依規則的外練名稱
  const otherNameMissing = (editAm === "other" && !editNameAm.trim()) || (editPm === "other" && !editNamePm.trim());
  const nameChoices = Array.from(new Set([VENUE_RULES.def, ...VENUE_RULES.ranges.map(x => x.name), "永運", "師大", "松運"]));

  return (
    <div className="space-y-4">
      <header>
        <h2 className="display-cn text-xl sm:text-2xl mb-1" style={{ color: "var(--ink)" }}>
          📅 行事曆編輯
        </h2>
        <p className="text-xs sm:text-sm" style={{ color: "var(--mute)" }}>
          每天的場地與備註可隨時編輯，覆蓋預設值
        </p>
      </header>

      <DayScheduleAdjustPanel attendance={attendance} setAttendance={setAttendance} logAction={logAction} isAdmin={isAdmin} />

      {/* 月份切換列 */}
      <section className="rounded-2xl border-2 p-3 sm:p-4"
               style={{ background: "var(--panel)", borderColor: "var(--ink)" }}>
        <div className="flex items-center justify-between gap-2 mb-3">
          <button onClick={goPrev}
                  className="btn-tactile flex items-center gap-1 px-3 py-2 rounded-lg border-2"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            <ChevronLeft size={16} strokeWidth={2.5} />
            上個月
          </button>
          <div className="display-cn text-lg sm:text-xl font-bold text-center" style={{ color: "var(--ink)" }}>
            {Y} 年 {MONTH_NAMES_CN[M]}
          </div>
          <button onClick={goNext}
                  className="btn-tactile flex items-center gap-1 px-3 py-2 rounded-lg border-2"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
            下個月
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>
        <button onClick={goToday}
                className="btn-tactile w-full flex items-center justify-center gap-1 py-2 rounded-lg border"
                style={{
                  borderColor: "var(--accent)",
                  background: "var(--accent-bg)",
                  color: "var(--accent-text)",
                }}>
          <RotateCcw size={13} strokeWidth={2.5} />
          回今天
        </button>

        {/* 提示橫條 - 只給管理員看 */}
        {isAdmin && (
          <div className="mt-3 px-3 py-2 rounded-lg flex items-start gap-2"
               style={{ background: "var(--accent-bg)", color: "var(--accent-2)" }}>
            <span className="text-base shrink-0" style={{ marginTop: 1 }}>💡</span>
            <div className="text-[11px] sm:text-xs leading-relaxed">
              點任一格可編輯該日場地與備註。已有點名的日期會顯示 🔒，需要確認才能改。
            </div>
          </div>
        )}

        {/* 圖例 */}
        <div className="mt-2 flex items-center gap-3 flex-wrap text-[11px]" style={{ color: "var(--mute)" }}>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm" style={{ background: "var(--panel)", border: "0.5px solid var(--line-strong)" }} />
            龍門
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm" style={{ background: VENUES.yongyun.bg, border: `0.5px solid ${VENUES.yongyun.color}` }} />
            {EXT_LABEL}場地
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm" style={{ background: VENUES.other.bg, border: `0.5px solid ${VENUES.other.color}` }} />
            其他（自訂）
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm" style={{ background: VENUES.closed.bg, border: `0.5px solid ${VENUES.closed.color}` }} />
            停練
          </span>
          <span className="flex items-center gap-1">🔒 已有點名</span>
          <span className="flex items-center gap-1">⭐ 整日備註</span>
        </div>
      </section>

      {/* 月曆網格 */}
      <section className="rounded-2xl border-2 p-2 sm:p-3"
               style={{ background: "var(--panel-2)", borderColor: "var(--line-strong)" }}>
        {/* 星期標頭 */}
        <div className="grid grid-cols-7 gap-1 mb-1.5 text-[10px] sm:text-xs"
             style={{ color: "var(--mute)" }}>
          {["一","二","三","四","五","六","日"].map((d, i) => (
            <div key={d} className="text-center font-medium tk-l py-1"
                 style={{ color: "var(--ink-2)" }}>
              {d}
            </div>
          ))}
        </div>

        {/* 日期格子 */}
        <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
          {cells.map((c, i) => {
            if (c.blank) return <div key={i} />;
            const dateStr = `${Y}-${pad(M + 1)}-${pad(c.d)}`;
            const dateInfo = getDateInfo(dateStr, attendance);
            const isSun = dateInfo.isSun;
            // 判斷此日是否「實際無訓練」（沒設場地 + 沒備註 + 沒點名 + Excel 沒設定）
            const dayData = attendance[dateStr];
            const hasManualVenue = !!dayData?.venue;
            const hasCalendarEntry = !!VENUE_CALENDAR[dateStr];
            const am = getVenue(attendance, dateStr, "am");
            const pm = getVenue(attendance, dateStr, "pm");
            const note = dayData?.notes || getCalendarNote(dateStr);
            const hasData = hasAttendanceData(dateStr);
            const isToday = dateStr === todayStr;
            const isAllClosed = am === "closed" && pm === "closed";
            const isAllYongyun = am === "yongyun" && pm === "yongyun";

            // 「空白格」= 週日且沒任何資料
            const isEmpty = isSun && !hasManualVenue && !hasCalendarEntry && !hasData && !note;

            // 主背景色
            let bg = "var(--panel)";
            let bd = "var(--line)";
            if (isEmpty) { bg = "transparent"; bd = "var(--line)"; }
            else if (isAllClosed) { bg = VENUES.closed.bg; bd = VENUES.closed.color; }
            else if (isAllYongyun) { bg = VENUES.yongyun.bg; bd = VENUES.yongyun.color; }
            else if (am === "yongyun" || pm === "yongyun") { bg = VENUES.yongyun.bg; bd = VENUES.yongyun.color; }
            else if (am === "other" || pm === "other") { bg = VENUES.other.bg; bd = VENUES.other.color; }

            return (
              <button key={i}
                      onClick={() => isAdmin && openEdit(dateStr)}
                      className="btn-tactile relative rounded-lg p-1.5 sm:p-2 text-left flex flex-col"
                      style={{
                        background: bg,
                        border: isToday ? `2px solid var(--accent)` : isEmpty ? `1px dashed var(--line-strong)` : `1px solid ${bd}`,
                        minHeight: 70,
                        cursor: isAdmin ? "pointer" : "default",
                        opacity: isAllClosed && !isEmpty ? 0.85 : 1,
                      }}>
                {/* 日期數字 */}
                <div className="flex items-start justify-between">
                  <span className="num text-sm sm:text-base font-bold"
                        style={{
                          color: isEmpty ? "var(--mute)"
                            : isAllClosed ? VENUES.closed.color
                            : "var(--ink)",
                        }}>
                    {c.d}
                  </span>
                  {hasData && (
                    <span className="text-[9px]" title="已有點名資料">🔒</span>
                  )}
                </div>

                {/* 空白格：顯示「+ 新增」按鈕 */}
                {isEmpty ? (
                  <div className="flex-1 flex flex-col items-center justify-center" style={{ color: "var(--mute)" }}>
                    <div className="text-base font-bold leading-none">+</div>
                    <div className="text-[8px] sm:text-[9px] leading-tight mt-1">新增訓練</div>
                  </div>
                ) : (
                  <>
                    {/* 場地內容 */}
                    <div className="text-[9px] sm:text-[10px] leading-tight mt-1 space-y-0.5" style={{ color: VENUES[am].color }}>
                      {am === "closed" && pm === "closed" ? (
                        <div style={{ color: VENUES.closed.color, fontWeight: 600 }}>停練</div>
                      ) : (
                        <>
                          <div style={{ color: VENUES[am].color }}>
                            早:{vLabel(am, dateStr, "am")}
                          </div>
                          <div style={{ color: VENUES[pm].color }}>
                            午:{vLabel(pm, dateStr, "pm")}
                          </div>
                        </>
                      )}
                    </div>

                    {/* 備註 */}
                    {note && (
                      <div className="text-[9px] mt-0.5 truncate font-bold"
                           style={{ color: "var(--ink-2)" }}
                           title={note}>
                        ⭐{note}
                      </div>
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 編輯對話框 */}
      {editingDate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
             style={{ background: "rgba(22, 59, 80, 0.6)" }}
             onClick={(e) => { if (e.target === e.currentTarget) closeEdit(); }}>
          <div className="rounded-2xl border-2 p-4 sm:p-5 max-w-md w-full max-h-[90vh] overflow-y-auto"
               style={{ background: "var(--panel)", borderColor: "var(--ink)" }}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[10px] tk-l" style={{ color: "var(--mute)" }}>編輯行事曆</div>
                <div className="display-cn text-lg sm:text-xl font-bold" style={{ color: "var(--ink)" }}>
                  {editingDate.split("-").join(" / ")} {getDateInfo(editingDate, attendance).dayLabel}
                </div>
              </div>
              <button onClick={closeEdit}
                      className="btn-tactile w-8 h-8 rounded-md flex items-center justify-center"
                      style={{ color: "var(--mute)" }}>
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>

            {/* 已有點名警告 */}
            {hasAttendanceData(editingDate) && (
              <div className="mb-3 px-3 py-2 rounded-lg border flex items-start gap-2"
                   style={{ background: "var(--amber-bg)", borderColor: "var(--amber)" }}>
                <AlertTriangle size={14} strokeWidth={2.5} style={{ color: "#5C4810", marginTop: 2 }} />
                <div className="text-[11px]" style={{ color: "#5C4810" }}>
                  此日已有點名資料。改場地不會清除點名紀錄，但會影響統計。
                </div>
              </div>
            )}

            {/* 週日新增訓練提示 */}
            {getDateInfo(editingDate, attendance).isSun && !hasAttendanceData(editingDate) && (
              <div className="mb-3 px-3 py-2 rounded-lg border flex items-start gap-2"
                   style={{ background: VENUES.yongyun.bg, borderColor: VENUES.yongyun.color }}>
                <span style={{ color: VENUES.yongyun.color, fontWeight: 700, marginTop: 1 }}>+</span>
                <div className="text-[11px]" style={{ color: VENUES.yongyun.color }}>
                  這是週日，預設停練。選好場地並儲存後，這天就會開放點名。例：選「整天{editYY}」+ 備註「比賽前加練」
                </div>
              </div>
            )}

            {/* 快速套用 */}
            <div className="mb-3">
              <div className="text-[10px] tk-l mb-1.5" style={{ color: "var(--mute)" }}>快速套用</div>
              <div className="grid grid-cols-3 gap-1.5">
                <button onClick={setAsLongmen}
                        className="btn-tactile py-1.5 rounded-md text-xs font-medium border"
                        style={{
                          background: "var(--panel-2)",
                          borderColor: "var(--line-strong)",
                          color: VENUES.longmen.color,
                        }}>
                  整天龍門
                </button>
                <button onClick={setAsYongyun}
                        className="btn-tactile py-1.5 rounded-md text-xs font-medium border"
                        style={{
                          background: VENUES.yongyun.bg,
                          borderColor: VENUES.yongyun.color,
                          color: VENUES.yongyun.color,
                        }}>
                  整天{editYY}
                </button>
                <button onClick={setAsClosed}
                        className="btn-tactile py-1.5 rounded-md text-xs font-medium border"
                        style={{
                          background: VENUES.closed.bg,
                          borderColor: VENUES.closed.color,
                          color: VENUES.closed.color,
                        }}>
                  整天停練
                </button>
              </div>
            </div>

            {/* 早訓／午訓場地（每個時段可各自選、各自命名） */}
            {[
              { per: "am", title: "早訓場地", kind: editAm, setKind: setEditAm, name: editNameAm, setName: setEditNameAm, paid: editPaidAm, setPaid: setEditPaidAm },
              { per: "pm", title: "午訓場地", kind: editPm, setKind: setEditPm, name: editNamePm, setName: setEditNamePm, paid: editPaidPm, setPaid: setEditPaidPm },
            ].map(s => (
              <div key={s.per} className="mb-3">
                <div className="text-[10px] tk-l mb-1.5" style={{ color: "var(--mute)" }}>{s.title}</div>
                <div className="grid grid-cols-4 gap-1.5">
                  {["longmen", "yongyun", "other", "closed"].map(v => (
                    <button key={v} onClick={() => s.setKind(v)}
                            className="btn-tactile py-2 rounded-md text-xs font-medium border-2"
                            style={{
                              background: s.kind === v ? VENUES[v].color : VENUES[v].bg,
                              borderColor: VENUES[v].color,
                              color: s.kind === v ? "#fff" : VENUES[v].color,
                            }}>
                      {v === "yongyun" ? (s.name.trim() || editRuleName) : VENUES[v].label}
                    </button>
                  ))}
                </div>
                {s.kind === "yongyun" && (
                  <div className="mt-2">
                    <input type="text" value={s.name} maxLength={8}
                           onChange={e => s.setName(e.target.value)}
                           placeholder={`外練場地名稱（只改這一場，留空＝依規則：${editRuleName}）`}
                           className="w-full px-3 py-2 rounded-md text-sm"
                           style={{ border: "1px solid var(--line-strong)", background: "var(--panel-2)", color: "var(--ink)" }} />
                    <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
                      {nameChoices.map(n => (
                        <button key={n} onClick={() => s.setName(n)}
                                className="btn-tactile px-2.5 py-1 rounded-md border text-[11px]"
                                style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)", background: s.name.trim() === n ? VENUES.yongyun.bg : "var(--panel-2)" }}>
                          {n}
                        </button>
                      ))}
                      {s.name && (
                        <button onClick={() => s.setName("")}
                                className="btn-tactile px-2.5 py-1 rounded-md border text-[11px]"
                                style={{ borderColor: "var(--line-strong)", color: "var(--mute)" }}>
                          清除（依規則）
                        </button>
                      )}
                    </div>
                  </div>
                )}
                {s.kind === "other" && (
                  <div className="mt-2">
                    <input type="text" value={s.name} maxLength={12}
                           onChange={e => s.setName(e.target.value)}
                           placeholder="自訂場地名稱（必填）"
                           className="w-full px-3 py-2 rounded-md text-sm"
                           style={{ border: `1px solid ${s.name.trim() ? "var(--line-strong)" : "var(--red)"}`, background: "var(--panel-2)", color: "var(--ink)" }} />
                    <label className="flex items-center gap-2 mt-1.5 text-[12px] cursor-pointer" style={{ color: "var(--ink-2)" }}>
                      <input type="checkbox" checked={s.paid} onChange={e => s.setPaid(e.target.checked)} />
                      收費（每人每場 ${VENUE_FEE}，個練免費，計入外練費用）
                    </label>
                  </div>
                )}
              </div>
            ))}

            {/* 整日備註 */}
            <div className="mb-3">
              <div className="text-[10px] tk-l mb-1.5" style={{ color: "var(--mute)" }}>整日備註（選填）</div>
              <input type="text" value={editNote}
                     onChange={e => setEditNote(e.target.value)}
                     placeholder="例如：青年盃比賽 / 兒童節 / 月考..."
                     className="w-full px-3 py-2 rounded-md text-sm"
                     style={{
                       border: "1px solid var(--line-strong)",
                       background: "var(--panel-2)",
                       color: "var(--ink)",
                     }} />
              <div className="text-[10px] mt-1" style={{ color: "var(--mute)" }}>
                會顯示在月曆格子上方
              </div>
            </div>

            {/* 操作按鈕 */}
            {!confirmOverwrite ? (
              <div className="flex gap-2">
                <button onClick={closeEdit}
                        className="btn-tactile flex-1 px-4 py-2 rounded-lg text-sm font-medium border-2"
                        style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                  取消
                </button>
                <button onClick={handleSave} disabled={otherNameMissing}
                        title={otherNameMissing ? "選「其他」請先填場地名稱" : ""}
                        className="btn-tactile flex-1 flex items-center justify-center gap-1 px-4 py-2 rounded-lg text-sm font-medium"
                        style={{ background: otherNameMissing ? "var(--line)" : "var(--green)", color: otherNameMissing ? "var(--mute)" : "#fff",
                                 cursor: otherNameMissing ? "not-allowed" : "pointer" }}>
                  <Check size={14} strokeWidth={2.5} />
                  儲存變更
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="rounded-lg p-3 border-2"
                     style={{ background: "var(--red-bg)", borderColor: "var(--red)" }}>
                  <div className="text-sm font-bold mb-1" style={{ color: "var(--red)" }}>
                    ⚠️ 確認覆蓋？
                  </div>
                  <div className="text-xs" style={{ color: "var(--ink-2)" }}>
                    此日已有點名資料。改場地會影響當月統計與費用計算，但點名紀錄不會被刪除。
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setConfirmOverwrite(null)}
                          className="btn-tactile flex-1 px-4 py-2 rounded-lg text-sm font-medium border-2"
                          style={{ borderColor: "var(--line-strong)", color: "var(--ink-2)" }}>
                    取消
                  </button>
                  <button onClick={doSave}
                          className="btn-tactile flex-1 flex items-center justify-center gap-1 px-4 py-2 rounded-lg text-sm font-medium"
                          style={{ background: "var(--red)", color: "#fff" }}>
                    <Check size={14} strokeWidth={2.5} />
                    確認覆蓋
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
