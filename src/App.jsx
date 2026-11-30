<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>2026 龍門泳隊訓練時間 · 出席調查</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,900;1,9..144,500&family=Noto+Sans+TC:wght@400;500;700;900&display=swap" rel="stylesheet">
<style>
  :root{
    --pool-deep:#0a4f5e; --pool:#13a3b8; --pool-bright:#2bc4d6;
    --pool-light:#d6f2f5; --pool-mist:#eef9fa; --sun:#ffb02e; --coral:#ff6f5e;
    --ink:#082a31; --ink-soft:#3c6068;
    --yes:#0f9d8f; --yes-soft:#d4f3ef;
    --venue-long:#2f6fb0; --venue-long-soft:#e3eef9;
    --venue-yong:#e0764f; --venue-yong-soft:#fbe9e1;
    --line:#cfe6e9; --shadow:0 18px 45px -22px rgba(8,42,49,.45);
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html{-webkit-text-size-adjust:100%}
  body{font-family:"Noto Sans TC",system-ui,sans-serif;color:var(--ink);
    background:radial-gradient(circle at 12% -5%, #fff5dd 0%, transparent 42%),
      radial-gradient(circle at 92% 0%, #d6f2f5 0%, transparent 45%),
      linear-gradient(180deg,#eef9fa 0%, #f9fdfd 60%);
    background-attachment:fixed;min-height:100vh;line-height:1.55;padding:clamp(14px,3vw,40px)}
  .wrap{max-width:1040px;margin:0 auto}
  header{position:relative;background:linear-gradient(135deg,var(--pool-deep) 0%, var(--pool) 78%);
    color:#fff;border-radius:26px;padding:clamp(26px,5vw,46px) clamp(22px,5vw,48px) clamp(58px,7vw,72px);
    overflow:hidden;box-shadow:var(--shadow)}
  header::after{content:"";position:absolute;left:0;right:0;bottom:0;height:34px;
    background:repeating-linear-gradient(90deg,rgba(255,255,255,.85) 0 26px, transparent 26px 46px);opacity:.5}
  .sun{position:absolute;top:-50px;right:-30px;width:170px;height:170px;border-radius:50%;
    background:radial-gradient(circle at 50% 50%, var(--sun) 0%, #ff9d2e 60%, transparent 72%);opacity:.7;filter:blur(2px)}
  .eyebrow{font-size:.78rem;letter-spacing:.34em;text-transform:uppercase;font-weight:700;color:var(--pool-light);margin-bottom:14px}
  h1{font-family:"Fraunces",serif;font-weight:900;font-size:clamp(1.9rem,5.5vw,3.2rem);line-height:1.04;letter-spacing:-.01em;margin-bottom:6px}
  h1 .yr{font-style:italic;font-weight:500;color:var(--sun)}
  .sub{font-size:clamp(1rem,2.4vw,1.18rem);color:#e8fbfc;font-weight:500;max-width:36ch}
  .meta{margin-top:18px;display:flex;flex-wrap:wrap;gap:8px}
  .chip{font-size:.82rem;font-weight:500;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28);color:#fff;padding:5px 13px;border-radius:999px;backdrop-filter:blur(4px)}

  .authbar{display:none;align-items:center;gap:12px;flex-wrap:wrap;margin:18px 2px 0;font-size:.9rem;color:var(--ink-soft)}
  .authbar .who{font-weight:700;color:var(--pool-deep)}
  .authbar .who small{font-weight:500;color:var(--ink-soft)}
  .authbar .badge-admin{background:var(--sun);color:#3a2700;font-weight:900;font-size:.72rem;padding:2px 9px;border-radius:999px}
  .linkbtn{margin-left:auto;font-family:inherit;font-size:.85rem;font-weight:700;cursor:pointer;border:1.5px solid var(--line);background:#fff;color:var(--ink-soft);padding:7px 15px;border-radius:999px;transition:.15s}
  .linkbtn:hover{border-color:var(--coral);color:var(--coral)}

  .login-card{display:none;background:#fff;border-radius:22px;box-shadow:var(--shadow);border:1px solid #eaf5f6;
    padding:clamp(34px,6vw,56px) clamp(22px,5vw,40px);margin-top:22px;text-align:center}
  .login-card .ic{font-size:3rem;margin-bottom:10px}
  .login-card h2{font-family:"Fraunces",serif;font-weight:600;font-size:1.7rem;color:var(--pool-deep);margin-bottom:8px}
  .login-card p{color:var(--ink-soft);font-size:.96rem;max-width:38ch;margin:0 auto 26px}
  .gbtn{display:inline-flex;align-items:center;gap:11px;font-family:inherit;font-size:1rem;font-weight:700;cursor:pointer;
    background:#fff;color:#3c4043;border:1.5px solid #dadce0;border-radius:13px;padding:13px 26px;transition:.18s}
  .gbtn:hover{box-shadow:0 4px 14px rgba(60,64,67,.18);border-color:#cdd1d6}
  .gbtn svg{width:20px;height:20px}

  .tabs{display:flex;gap:8px;margin:26px 0 18px;flex-wrap:wrap}
  .tab{font-family:inherit;font-size:.96rem;font-weight:700;cursor:pointer;border:1.5px solid var(--line);background:#fff;color:var(--ink-soft);padding:10px 20px;border-radius:999px;transition:.18s}
  .tab:hover{border-color:var(--pool-bright);color:var(--pool-deep)}
  .tab.active{background:var(--pool-deep);color:#fff;border-color:var(--pool-deep)}
  #tabAdmin{display:none}

  #appShell{display:none}
  .panel{display:none;animation:fade .35s ease}
  .panel.show{display:block}
  @keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

  .card{background:#fff;border-radius:20px;padding:clamp(18px,3.4vw,30px);box-shadow:var(--shadow);border:1px solid #eaf5f6;margin-bottom:18px}
  .card h2{font-family:"Fraunces",serif;font-weight:600;font-size:1.35rem;color:var(--pool-deep);margin-bottom:4px;display:flex;align-items:center;gap:9px;flex-wrap:wrap}
  .card h2 .n{font-size:.85rem;font-family:"Noto Sans TC";font-weight:900;color:#fff;background:var(--pool);width:26px;height:26px;border-radius:50%;display:grid;place-items:center;flex:none}
  .card p.lead{color:var(--ink-soft);font-size:.94rem;margin-bottom:18px}

  .students{display:flex;flex-wrap:wrap;gap:9px;margin-bottom:6px}
  .stud-chip{display:inline-flex;align-items:center;gap:8px;font-family:inherit;font-size:.92rem;font-weight:700;cursor:pointer;
    border:1.5px solid var(--line);background:#fff;color:var(--ink-soft);padding:9px 16px;border-radius:999px;transition:.15s}
  .stud-chip:hover{border-color:var(--pool-bright);color:var(--pool-deep)}
  .stud-chip.active{background:var(--pool);color:#fff;border-color:var(--pool)}
  .stud-chip small{font-weight:500;opacity:.85}

  .field{margin-bottom:4px}
  .field label{display:block;font-weight:700;font-size:.92rem;margin-bottom:7px;color:var(--ink)}
  .field input,.field textarea{width:100%;font-family:inherit;font-size:1.05rem;padding:13px 16px;border:1.5px solid var(--line);border-radius:13px;background:var(--pool-mist);transition:.18s;color:var(--ink)}
  .field textarea{resize:vertical;min-height:90px;line-height:1.6}
  .field input:focus,.field textarea:focus{outline:none;border-color:var(--pool-bright);background:#fff;box-shadow:0 0 0 4px var(--pool-light)}

  .who-now{background:var(--pool-mist);border:1px solid #e3f1f2;border-radius:13px;padding:13px 16px;margin-bottom:4px;font-weight:700;color:var(--pool-deep)}
  .who-now small{display:block;font-weight:500;color:var(--ink-soft);font-size:.82rem;margin-top:2px}

  .mystats{display:flex;flex-wrap:wrap;gap:10px;margin:2px 0 4px}
  .mystat{flex:1;min-width:108px;background:var(--pool-mist);border:1px solid #e3f1f2;border-radius:13px;padding:12px 14px}
  .mystat .num{font-family:"Fraunces",serif;font-weight:900;font-size:1.7rem;color:var(--pool-deep);line-height:1}
  .mystat .lbl{font-size:.78rem;color:var(--ink-soft);font-weight:500;margin-top:3px}
  .mystat.long{background:var(--venue-long-soft);border-color:#cfe0f4}.mystat.long .num{color:var(--venue-long)}
  .mystat.yong{background:var(--venue-yong-soft);border-color:#f4d8cc}.mystat.yong .num{color:var(--venue-yong)}

  .legend{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:6px 0 8px}
  .legend .lab{font-size:.85rem;font-weight:700;color:var(--ink-soft)}
  .key{display:inline-flex;align-items:center;gap:6px;font-size:.82rem;font-weight:500}
  .dot{width:15px;height:15px;border-radius:5px;display:inline-block}
  .dot.y{background:var(--yes)} .dot.e{background:#e7eef0;border:1px solid var(--line)}
  .dot.vl{background:var(--venue-long)} .dot.vy{background:var(--venue-yong)}

  .quick{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 4px;align-items:center}
  .quick .qlab{font-size:.82rem;font-weight:700;color:var(--ink-soft)}
  .quick .qnote{font-size:.8rem;color:var(--ink-soft)}
  .qbtn{font-family:inherit;font-size:.82rem;font-weight:600;cursor:pointer;border:1.5px solid var(--line);background:#fff;color:var(--ink-soft);padding:7px 13px;border-radius:9px;transition:.15s}
  .qbtn:hover{border-color:var(--pool);color:var(--pool-deep);background:var(--pool-mist)}
  .qbtn.clear:hover{border-color:var(--coral);color:var(--coral);background:#fcece8}
  .qbtn.mini-q{font-size:.76rem;padding:5px 11px}
  .qbtn.yes-q:hover{border-color:var(--yes);color:var(--yes);background:var(--yes-soft)}

  .month{margin-top:26px}
  .month-h{font-family:"Fraunces",serif;font-weight:600;font-size:1.5rem;color:var(--pool-deep);margin-bottom:12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;border-bottom:2px dashed var(--line);padding-bottom:9px}
  .month-h em{font-style:normal;font-size:.82rem;font-weight:500;color:var(--ink-soft);font-family:"Noto Sans TC"}
  .month-h .mq{margin-left:auto;display:flex;gap:7px;flex-wrap:wrap}
  .dow{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-bottom:6px}
  .dow div{text-align:center;font-size:.74rem;font-weight:700;color:var(--ink-soft);padding:2px}
  .dow div.sun-h{color:#b6c4c7}
  .grid{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
  .cell{background:var(--pool-mist);border:1px solid #e3f1f2;border-radius:11px;padding:6px 4px 7px;min-height:96px;display:flex;flex-direction:column}
  .cell.empty{background:transparent;border:none}
  .cell.rest{background:#f1f4f5;border:1px dashed #d3dee0}
  .cell.school{background:#fff5e6;border:1px dashed #f1d39a}
  .date{font-weight:900;font-size:.92rem;line-height:1;margin-bottom:6px}
  .date .wd{font-size:.62rem;font-weight:500;color:var(--ink-soft);margin-left:3px}
  .rest-tag{margin-top:auto;text-align:center;font-size:.72rem;font-weight:700;color:#aebbbe;padding-bottom:4px}
  .school-tag{margin-top:auto;text-align:center;font-size:.72rem;font-weight:700;color:#c79325;padding-bottom:4px}
  .sess{display:flex;flex-direction:column;gap:4px;margin-top:auto}
  .pill{font-family:inherit;cursor:pointer;border:none;border-radius:8px;padding:4px 4px;background:#e7eef0;color:var(--ink-soft);
    display:flex;flex-direction:column;align-items:center;gap:1px;transition:.13s;user-select:none;line-height:1.1}
  .pill:hover{filter:brightness(.97);transform:translateY(-1px)}
  .pill .top{display:flex;align-items:center;gap:3px;font-size:.74rem;font-weight:900}
  .pill .top .ic{font-size:.72rem}
  .pill .venue{font-size:.62rem;font-weight:700}
  .pill .venue.vl{color:var(--venue-long)} .pill .venue.vy{color:var(--venue-yong)}
  .pill[data-on="1"]{background:var(--yes);color:#fff}
  .pill[data-on="1"] .venue{color:#eafff9 !important}

  .submit-row{margin-top:6px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}
  .btn{font-family:inherit;font-size:1rem;font-weight:700;cursor:pointer;border:none;border-radius:13px;padding:15px 30px;transition:.18s}
  .btn-primary{background:var(--pool-deep);color:#fff;box-shadow:0 10px 22px -10px var(--pool-deep)}
  .btn-primary:hover{background:#073f4b;transform:translateY(-2px)}
  .btn-ghost{background:#fff;color:var(--pool-deep);border:1.5px solid var(--line)}
  .btn-ghost:hover{border-color:var(--pool);background:var(--pool-mist)}
  .btn-sm{padding:9px 16px;font-size:.86rem;border-radius:10px}
  .hint{font-size:.85rem;color:var(--ink-soft)}
  .toast{margin-top:14px;padding:13px 18px;border-radius:12px;font-weight:600;font-size:.92rem;display:none}
  .toast.ok{display:block;background:var(--yes-soft);color:#0a6b60;border:1px solid #9fe0d6}
  .toast.err{display:block;background:#fcdcd6;color:#a83523;border:1px solid #f2b3a8}

  .stat-row{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:22px}
  .stat{flex:1;min-width:130px;background:var(--pool-mist);border:1px solid #e3f1f2;border-radius:15px;padding:16px 18px}
  .stat .num{font-family:"Fraunces",serif;font-weight:900;font-size:2.1rem;color:var(--pool-deep);line-height:1}
  .stat .lbl{font-size:.82rem;color:var(--ink-soft);font-weight:500;margin-top:4px}

  /* 名單與綁定列表 */
  .roster-admin{display:flex;flex-direction:column;gap:7px}
  .radmin-row{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:11px;background:var(--pool-mist);border:1px solid #e3f1f2;flex-wrap:wrap}
  .radmin-row.off{opacity:.5}
  .radmin-row .ord{font-weight:900;color:var(--pool);min-width:26px;text-align:center;font-size:.86rem}
  .radmin-row .nm{font-weight:700;min-width:120px}
  .radmin-row .nm small{display:block;font-weight:500;color:var(--ink-soft);font-size:.76rem}
  .radmin-row .info-edit{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
  .radmin-row .info-edit .ord-badge{font-weight:900;color:var(--pool);font-size:.86rem;min-width:22px;text-align:center}
  .radmin-row .info-edit input{font-family:inherit;font-size:.88rem;padding:7px 9px;border:1.5px solid var(--line);border-radius:8px;background:#fff}
  .radmin-row .info-edit input.w-name{width:88px}
  .radmin-row .info-edit input.w-grade{width:78px}
  .radmin-row .info-edit input.w-small{width:52px}
  .radmin-row .info-edit input:focus{outline:none;border-color:var(--pool-bright);box-shadow:0 0 0 3px var(--pool-light)}
  .radmin-row .info-edit label{font-size:.72rem;color:var(--ink-soft);font-weight:600}
  .radmin-row .bind{flex:1;min-width:180px}
  .radmin-row .bind input{width:100%;font-family:inherit;font-size:.9rem;padding:8px 12px;border:1.5px solid var(--line);border-radius:9px;background:#fff}
  .radmin-row .bind input:focus{outline:none;border-color:var(--pool-bright);box-shadow:0 0 0 3px var(--pool-light)}
  .radmin-row .acts{display:flex;gap:6px}
  .radmin-row .unlock-cell{display:flex;flex-direction:column;gap:3px}
  .radmin-row .unlock-cell label{font-size:.74rem;font-weight:600;color:var(--ink-soft);display:flex;align-items:center;gap:4px;cursor:pointer}
  .radmin-row .unlock-cell input{width:15px;height:15px}
  .iconbtn{font-family:inherit;cursor:pointer;border:1.5px solid var(--line);background:#fff;color:var(--ink-soft);border-radius:9px;padding:7px 11px;font-size:.82rem;font-weight:700;transition:.15s}
  .iconbtn.save:hover{border-color:var(--yes);color:var(--yes);background:var(--yes-soft)}
  .iconbtn.toggle:hover{border-color:var(--sun);color:#a8730f;background:#fff3da}
  .iconbtn.editatt:hover{border-color:var(--pool);color:var(--pool-deep);background:var(--pool-mist)}
  .iconbtn.del:hover{border-color:var(--coral);color:#fff;background:var(--coral)}
  .add-form{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;margin-top:14px;padding-top:14px;border-top:1px dashed var(--line)}
  .add-form .fg{display:flex;flex-direction:column;gap:4px}
  .add-form .fg label{font-size:.78rem;font-weight:700;color:var(--ink-soft)}
  .add-form .fg input{font-family:inherit;font-size:.92rem;padding:9px 12px;border:1.5px solid var(--line);border-radius:9px;background:#fff;width:110px}
  .add-form .fg input.wide{width:150px}

  .roster{display:flex;flex-direction:column;gap:8px}
  .person{display:flex;align-items:flex-start;gap:12px;padding:12px 15px;border-radius:12px;background:var(--pool-mist);border:1px solid #e3f1f2;flex-wrap:wrap}
  .avatar{width:38px;height:38px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:900;color:#fff;background:var(--pool);font-size:1rem}
  .person .info{flex:1;min-width:120px}
  .person .nm{font-weight:700;font-size:.98rem}
  .person .tm{font-size:.78rem;color:var(--ink-soft)}
  .person .tally{display:flex;gap:6px;flex-wrap:wrap;font-size:.74rem;align-items:center}
  .tag{padding:2px 8px;border-radius:7px;font-weight:700}
  .tag.jul{background:var(--pool-light);color:#0a5562}
  .tag.aug{background:#e7f4d6;color:#4e7320}
  .tag.vl{background:var(--venue-long-soft);color:var(--venue-long)}
  .tag.vy{background:var(--venue-yong-soft);color:var(--venue-yong)}
  .person .cmt{flex-basis:100%;font-size:.84rem;color:var(--ink-soft);background:#fff;border-left:3px solid var(--pool-bright);padding:7px 12px;border-radius:0 8px 8px 0;margin-top:2px}
  .empty-state{text-align:center;color:var(--ink-soft);padding:36px 18px;font-size:.95rem}
  .empty-state .big{font-size:2.4rem;margin-bottom:8px}

  .daily{margin-top:6px;overflow-x:auto}
  table{width:100%;border-collapse:collapse;font-size:.85rem;min-width:520px}
  th,td{padding:8px 10px;text-align:center;border-bottom:1px solid var(--line)}
  th{background:var(--pool-mist);font-weight:700;color:var(--pool-deep)}
  td.d{text-align:left;font-weight:700;white-space:nowrap}
  td .mini{display:inline-block;min-width:26px;padding:2px 7px;border-radius:6px;font-weight:700}
  .mini.has{background:var(--yes-soft);color:#0a6b60}
  .mini.zero{color:#b6c4c7}
  .vbadge{display:inline-block;font-size:.68rem;font-weight:700;padding:1px 6px;border-radius:5px;margin-left:4px}
  .vbadge.vl{background:var(--venue-long-soft);color:var(--venue-long)}
  .vbadge.vy{background:var(--venue-yong-soft);color:var(--venue-yong)}
  .wk-divider td{background:#f3fafb;font-weight:900;color:var(--pool-deep);text-align:left}

  .export-row{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:8px}
  .export-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
  .export-card{text-align:left;font-family:inherit;cursor:pointer;background:var(--pool-mist);border:1.5px solid #e3f1f2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:5px;transition:.15s}
  .export-card:hover{border-color:var(--pool);background:#fff;transform:translateY(-2px);box-shadow:0 10px 22px -14px var(--pool-deep)}
  .export-card .ec-ic{font-size:1.7rem}
  .export-card .ec-t{font-weight:900;color:var(--pool-deep);font-size:1rem}
  .export-card .ec-d{font-size:.8rem;color:var(--ink-soft);line-height:1.5}
  .query-tabs,.q-result{margin-top:4px}
  .qblock{padding:16px;border:1.5px solid #e3f1f2;border-radius:14px;margin-bottom:14px;background:#fbfdfe}
  .qblock-h{font-weight:900;color:var(--pool-deep);font-size:.98rem;margin-bottom:12px}
  .query-tabs{display:flex;gap:8px;margin-bottom:14px}
  .q-select{width:100%;font-family:inherit;font-size:1rem;padding:11px 14px;border:1.5px solid var(--line);border-radius:11px;background:var(--pool-mist)}
  .q-select:focus{outline:none;border-color:var(--pool-bright);background:#fff}
  .q-result{margin-top:16px}
  .q-empty{color:var(--ink-soft);font-size:.9rem;padding:18px;text-align:center;background:var(--pool-mist);border-radius:12px}
  .q-namelist{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
  .q-name{background:var(--yes-soft);color:#0a6b60;font-weight:700;font-size:.88rem;padding:7px 13px;border-radius:999px}
  .q-sess-block{margin-bottom:14px}
  .q-sess-h{font-weight:900;color:var(--pool-deep);margin-bottom:6px;display:flex;align-items:center;gap:8px}
  .q-cnt{background:var(--pool);color:#fff;font-size:.78rem;padding:2px 10px;border-radius:999px}
  .note{font-size:.82rem;color:var(--ink-soft);background:var(--pool-mist);border-left:3px solid var(--pool);padding:11px 15px;border-radius:0 10px 10px 0;margin-top:6px}
  .mode-switch{display:flex;gap:0;margin-bottom:18px;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:5px;box-shadow:var(--shadow);max-width:560px}
  .mode-btn{flex:1;font-family:inherit;font-size:.98rem;font-weight:700;cursor:pointer;border:none;background:transparent;color:var(--ink-soft);padding:11px 14px;border-radius:10px;transition:.18s}
  .mode-btn.active{background:linear-gradient(135deg,var(--pool-deep),var(--pool));color:#fff}
  .subtabs{display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap}
  /* 學期：週表 */
  .weekgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-top:10px}
  .weekgrid.admin-tpl{grid-template-columns:repeat(7,1fr)}
  .wcol{background:var(--pool-mist);border:1px solid #e3f1f2;border-radius:12px;padding:10px 7px;display:flex;flex-direction:column;gap:7px}
  .wcol.rest{background:#f1f4f5;border-style:dashed}
  .wcol .wd-h{text-align:center;font-weight:900;color:var(--pool-deep);font-size:.92rem}
  .wcol .rest-mini{text-align:center;color:#aab;font-size:.74rem;font-weight:700;padding:8px 0}
  .wpill{font-family:inherit;cursor:pointer;border:none;border-radius:8px;padding:7px 4px;background:#e7eef0;color:var(--ink-soft);display:flex;flex-direction:column;align-items:center;gap:2px;transition:.13s;line-height:1.15}
  .wpill:hover{filter:brightness(.97);transform:translateY(-1px)}
  .wpill .wtop{font-size:.78rem;font-weight:900;display:flex;align-items:center;gap:3px}
  .wpill .wven{font-size:.64rem;font-weight:700}
  .wpill .wven.vl{color:var(--venue-long)} .wpill .wven.vy{color:var(--venue-yong)}
  .wpill[data-on="1"]{background:var(--yes);color:#fff}
  .wpill[data-on="1"] .wven{color:#eafff9 !important}
  /* 學期模板設定列 */
  .tpl-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:9px 12px;border-radius:11px;background:var(--pool-mist);border:1px solid #e3f1f2;margin-bottom:7px}
  .tpl-row .tpl-day{font-weight:900;color:var(--pool-deep);min-width:48px}
  .tpl-seg{display:flex;align-items:center;gap:5px;background:#fff;border:1.5px solid var(--line);border-radius:9px;padding:5px 9px}
  .tpl-seg label{font-size:.82rem;font-weight:700;color:var(--ink-soft)}
  .tpl-seg input[type=text]{font-family:inherit;font-size:.85rem;padding:5px 8px;border:1.5px solid var(--line);border-radius:7px;width:80px}
  .tpl-seg input[type=checkbox]{width:16px;height:16px}
  .subtab{font-family:inherit;font-size:.9rem;font-weight:700;cursor:pointer;border:1.5px solid var(--line);background:#fff;color:var(--ink-soft);padding:8px 16px;border-radius:10px;transition:.15s}
  .subtab.active{background:var(--pool);color:#fff;border-color:var(--pool)}
  .subpanel{display:none}.subpanel.show{display:block}
  /* 寒假：月曆與逐日設定 */
  .cell.out{background:transparent;border:1px dashed #e3eef0;opacity:.45}
  .cell.out .date{color:#b6c4c7}
  .pill-off{font-size:.66rem;font-weight:700;color:#aebbbe;text-align:center;padding:6px 0;background:#f1f4f5;border-radius:8px}
  .tpl-day small{display:block;font-weight:500;font-size:.72rem;color:var(--ink-soft)}
  .tpl-row.off{background:#f1f4f5;border-style:dashed}
  .tpl-row.off .tpl-seg{opacity:.55}
  .wd-note{font-family:inherit;font-size:.85rem;padding:7px 9px;border:1.5px solid var(--line);border-radius:8px;width:150px;background:#fff}
  .wd-note:focus{outline:none;border-color:var(--pool-bright);box-shadow:0 0 0 3px var(--pool-light)}
  footer{text-align:center;color:var(--ink-soft);font-size:.8rem;padding:24px 0 8px}
  /* 代改出席 modal */
  .modal-bg{position:fixed;inset:0;background:rgba(8,42,49,.55);z-index:100;display:flex;align-items:flex-start;justify-content:center;padding:24px 12px;overflow-y:auto}
  .modal-box{background:#fff;border-radius:20px;max-width:860px;width:100%;padding:22px;box-shadow:var(--shadow);margin:auto}
  .modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
  .modal-head h2{font-family:"Fraunces",serif;font-weight:600;font-size:1.3rem;color:var(--pool-deep)}
  .modal-tabs{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap}
  .modal-foot{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px dashed var(--line)}

  @media(max-width:560px){
    .cell{min-height:88px;padding:5px 3px 6px}
    .pill .top{font-size:.68rem}.pill .venue{font-size:.56rem}
    .date{font-size:.82rem}.date .wd{display:none}
    .month-h .mq{margin-left:0;width:100%}
    .linkbtn{margin-left:0}
    .radmin-row .bind{flex-basis:100%}
    .mode-btn{font-size:.86rem;padding:10px 6px}
    .wd-note{width:100%}
  }
</style>
</head>
<body>
<div class="wrap">

  <header>
    <div class="sun"></div>
    <div class="eyebrow">Longmen Swim Team · Summer</div>
    <h1><span class="yr">2026</span> 龍門泳隊訓練時間</h1>
    <div class="sub">晨訓 / 午訓 出席調查</div>
    <div class="meta">
      <span class="chip">🏊 晨訓 · 午訓</span>
      <span class="chip">📍 龍門 / 永運</span>
    </div>
  </header>

  <div class="authbar" id="authBar">
    <span class="who" id="whoText"></span>
    <span class="badge-admin" id="adminBadge" style="display:none">管理員</span>
    <button type="button" class="linkbtn" id="logoutBtn">登出</button>
  </div>

  <section class="login-card" id="loginCard">
    <div class="ic">🏊</div>
    <h2>請先登入</h2>
    <p>請用你的 Google 帳號登入。登入後會看到管理員指派給你的孩子，即可填寫出席意願。</p>
    <button type="button" class="gbtn" id="loginBtn">
      <svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
      使用 Google 登入
    </button>
    <div class="toast" id="loginToast" style="text-align:left"></div>
  </section>

  <div id="appShell">
    <div class="mode-switch" id="modeSwitch">
      <button type="button" class="mode-btn" data-mode="summer" id="modeSummer">☀️ 暑期訓練</button>
      <button type="button" class="mode-btn active" data-mode="semester" id="modeSemester">📚 學期訓練</button>
      <button type="button" class="mode-btn" data-mode="winter" id="modeWinter">❄️ 寒假訓練</button>
    </div>

    <div class="tabs">
      <button type="button" class="tab active" data-tab="fill" id="tabFill">✍️ 填寫意願</button>
      <button type="button" class="tab" data-tab="admin" id="tabAdmin">🔒 管理員專區</button>
    </div>

    <!-- ===== 填寫（家長） ===== -->
    <section class="panel" id="panel-fill">
      <div id="noChild" class="card" style="display:none">
        <div class="empty-state"><div class="big">🔑</div>
          你目前還沒有被指派任何學員。<br>請聯絡管理員 泳隊家長後援會，用你登入的這個 Google 信箱完成綁定後，再回來填寫。
        </div>
      </div>

      <div id="fillArea" style="display:none">
        <div class="card">
          <h2><span class="n">1</span>選擇學員</h2>
          <p class="lead">以下是管理員指派給你的孩子。點名字可切換填寫對象，切換前記得先按下方「儲存」。</p>
          <div class="students" id="students"></div>
        </div>

        <div class="card">
          <h2><span class="n">2</span>勾選會出席的場次</h2>
          <div class="who-now" id="whoNow"></div>
          <div class="note" id="summerLockBanner" style="display:none;border-left-color:#e0764f;background:#fdeeea">🔒 暑期填寫已截止，目前無法修改。如需更動，請聯絡管理員 泳隊家長後援會。</div>
          <p class="lead">點一下每天的「晨」或「午」即標記會出席（綠勾），再點一次取消。每場下方標示訓練地點。每週日休息、8/31 開學不安排訓練。</p>
          <div class="mystats">
            <div class="mystat"><div class="num" id="msJul">0</div><div class="lbl">七月出席場次</div></div>
            <div class="mystat"><div class="num" id="msAug">0</div><div class="lbl">八月出席場次</div></div>
            <div class="mystat long"><div class="num" id="msLong">0</div><div class="lbl">在龍門場次</div></div>
            <div class="mystat yong"><div class="num" id="msYong">0</div><div class="lbl">在永運場次</div></div>
          </div>
          <div class="legend">
            <span class="lab">說明：</span>
            <span class="key"><span class="dot e"></span>未填</span>
            <span class="key"><span class="dot y"></span>會出席</span>
            <span class="key"><span class="dot vl"></span>龍門</span>
            <span class="key"><span class="dot vy"></span>永運</span>
          </div>
          <div class="quick">
            <span class="qlab">快速填入：</span>
            <button type="button" class="qbtn clear" id="clearBtn">全部清空</button>
            <span class="qnote">每個月可用標題旁的「本月全部出席」一鍵填入。</span>
          </div>
          <div id="calendars"></div>
        </div>

        <div class="card">
          <h2><span class="n">3</span>其他意見</h2>
          <div class="field">
            <label for="commentInput">其他意見（選填）</label>
            <textarea id="commentInput" maxlength="500" placeholder="例如：7/20 那週要出國，無法參加。"></textarea>
          </div>
        </div>

        <div class="card">
          <div class="submit-row">
            <button type="button" class="btn btn-primary" id="submitBtn">儲存這位學員</button>
            <button type="button" class="btn btn-ghost" id="printBtn">🖨️ 列印 / 存成 PDF</button>
            <span class="hint">每位學員分開儲存；列印前請先儲存。</span>
          </div>
          <div class="toast" id="toast"></div>
        </div>
      </div>
    </section>

    <!-- ===== 管理員 ===== -->
    <section class="panel" id="panel-admin">
      <div class="subtabs">
        <button type="button" class="subtab active" data-sub="bind" id="subtabBind">👨‍👩‍👧 名單與家長綁定</button>
        <button type="button" class="subtab" data-sub="perm" id="subtabPerm">🛡️ 人員權限</button>
        <button type="button" class="subtab" data-sub="summary" id="subtabSummary">📊 出席彙總與匯出</button>
      </div>

      <!-- 名單與綁定 -->
      <div class="subpanel show" id="sub-bind">
        <div class="card">
          <h2>🔓 暑期填寫開關</h2>
          <p class="lead">控制家長能不能填寫／修改「暑期」出席。切到「已截止」後，家長就改不了（這是規則層級的真鎖定）；要放行個別家長，可在下方名單該位的「暑期特例」打勾。</p>
          <button type="button" class="btn btn-ghost" id="summerLockBtn">🟢 暑期填寫：開放中</button>
          <div class="hint" id="summerLockState" style="margin-top:8px"></div>
        </div>

        <div class="card" id="initCard" style="display:none">
          <h2>📥 名單是空的</h2>
          <p class="lead">目前系統裡沒有任何學員。為保護學生個資，名單已改存於雲端資料庫、不再寫在程式裡。你可以用下方「新增學員」逐位建立，或使用一次性的匯入工具批次匯入。</p>
          <div class="toast" id="initToast"></div>
        </div>

        <div class="card" id="bindCard" style="display:none">
          <h2>👨‍👩‍👧 名單與家長綁定
            <button type="button" class="iconbtn save btn-sm" id="reloadRosterBtn" style="margin-left:auto">🔄 重新整理</button>
          </h2>
          <p class="lead">每位學員的「姓名／年級／班級／座號」都可以直接改（例如升年級、補上新隊員的班級座號），右邊填家長的 Google 信箱，改完按「儲存」。家長用該信箱登入後就會看到孩子。一個家長可填在多位學員上；新增的人加在最後、停用的人不重排，順序固定不變。</p>
          <div class="roster-admin" id="rosterAdmin"></div>

          <div class="add-form">
            <div class="fg"><label>姓名</label><input id="newName" class="wide" placeholder="新學員姓名"></div>
            <div class="fg"><label>座號</label><input id="newSeat" placeholder="座號"></div>
            <div class="fg"><label>班級</label><input id="newCls" placeholder="班級"></div>
            <div class="fg"><label>年級</label><input id="newGrade" placeholder="如 七年級"></div>
            <button type="button" class="btn btn-ghost btn-sm" id="addStuBtn">＋ 新增學員</button>
          </div>
          <div class="toast" id="bindToast"></div>
        </div>
      </div>

      <!-- 人員權限 -->
      <div class="subpanel" id="sub-perm">
        <div class="card">
          <h2>🛡️ 人員權限（檢視者）</h2>
          <p class="lead">這裡管理「只能看與匯出」的人員——師長、正/副會長、沒有小孩但需要看資料的人都可加在這裡。他們用自己的 Google 信箱登入後，會看到「出席彙總與匯出」，但不能修改名單或綁定。頭銜只是給你自己辨識用。<b>只有最高管理員能修改這份名單。</b></p>
          <button type="button" class="btn btn-ghost btn-sm" id="seedViewerBtn" style="display:none;margin-bottom:12px">匯入預設檢視者</button>
          <div class="roster-admin" id="viewerList"></div>
          <div class="add-form">
            <div class="fg"><label>Google 信箱</label><input id="newViewerEmail" class="wide" placeholder="someone@gmail.com"></div>
            <div class="fg"><label>頭銜（辨識用）</label><input id="newViewerTitle" class="wide" placeholder="如：師長 / 正會長 / 副會長"></div>
            <button type="button" class="btn btn-primary btn-sm" id="addViewerBtn">＋ 新增檢視者</button>
          </div>
          <div class="toast" id="permToast"></div>
        </div>
      </div>

      <!-- 彙總 -->
      <div class="subpanel" id="sub-summary">
        <div class="card">
          <h2>📊 整體彙總</h2>
          <div class="stat-row" id="statRow"></div>
          <div id="unfilledBox"></div>
        </div>

        <div class="card">
          <h2>⬇️ 匯出</h2>
          <p class="lead">三種格式，依用途選用：</p>
          <div class="export-grid">
            <button type="button" class="export-card" id="exportCalBtn">
              <span class="ec-ic">📅</span>
              <span class="ec-t">月曆版（列印 / PDF）</span>
              <span class="ec-d">七、八月真月曆，每格顯示晨／午出席人數，適合貼公布欄。</span>
            </button>
            <button type="button" class="export-card" id="exportGridBtn">
              <span class="ec-ic">📋</span>
              <span class="ec-t">匯總版 Excel</span>
              <span class="ec-d">一人一列、橫向每天每場次打勾，含篩選與凍結，方便查名字。</span>
            </button>
            <button type="button" class="export-card" id="exportMonthBtn">
              <span class="ec-ic">📈</span>
              <span class="ec-t">個人月統計 Excel</span>
              <span class="ec-d">每位七月、八月各幾場、龍門／永運分佈，一人一列。</span>
            </button>
          </div>
        </div>

        <div class="card">
          <h2>🔍 快速查詢</h2>
          <div class="qblock">
            <div class="qblock-h">👤 查某人 — 看他整個暑假哪幾場會出席</div>
            <div class="field" style="max-width:340px"><label>選擇學員</label>
              <select id="qPersonSel" class="q-select"></select></div>
            <div id="qPersonResult" class="q-result"></div>
          </div>
          <div class="qblock">
            <div class="qblock-h">📆 查某天某場 — 看那一場有哪些人出席</div>
            <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end">
              <div class="field" style="flex:1;min-width:150px"><label>日期</label><input id="qDayDate" type="date" min="2026-07-01" max="2026-08-30"></div>
              <div class="field" style="min-width:120px"><label>場次</label>
                <select id="qDaySess" class="q-select"><option value="am">晨訓</option><option value="pm">午訓</option></select></div>
            </div>
            <div id="qDayResult" class="q-result"></div>
          </div>
        </div>

        <div class="card">
          <h2>👥 出席名單（依名單順序）</h2>
          <div class="roster" id="roster"></div>
        </div>
        <div class="card">
          <h2>📅 每日出席人數</h2>
          <p class="lead">數字代表勾選「會出席」的人數；場次旁標示訓練地點。</p>
          <div class="daily" id="daily"></div>
        </div>
      </div>
    </section>

    <!-- ===== 學期：填寫（家長） ===== -->
    <section class="panel show" id="panel-sem-fill">
      <div id="semNoSetup" class="card" style="display:none">
        <div class="empty-state"><div class="big">🗓️</div>學期訓練尚未開放，管理員設定好學期區間後即可填寫。</div>
      </div>
      <div id="semNoChild" class="card" style="display:none">
        <div class="empty-state"><div class="big">🔑</div>你目前還沒有被指派任何學員。<br>請聯絡管理員 泳隊家長後援會完成綁定後，再回來填寫。</div>
      </div>
      <div id="semFillArea" style="display:none">
        <div class="card">
          <h2><span class="n">1</span>選擇學員</h2>
          <p class="lead">點名字可切換填寫對象，切換前記得先按下方「儲存」。</p>
          <div class="students" id="semStudents"></div>
        </div>
        <div class="card">
          <h2><span class="n">2</span>勾選每週固定出席的場次</h2>
          <div class="who-now" id="semWhoNow"></div>
          <div class="note" id="semLockBanner" style="display:none;border-left-color:#e0764f;background:#fdeeea">🔒 學期填寫已截止，目前無法修改。如需更動，請聯絡管理員 泳隊家長後援會。</div>
          <div class="note" id="semPeriodNote"></div>
          <p class="lead">這是「每週的常規」——勾選孩子<b>每週固定</b>會出席哪些晨訓/午訓，系統會套用到整個學期。臨時的請假或變動，請寫在下方備註。每格已標好訓練地點。</p>
          <div class="legend">
            <span class="lab">說明：</span>
            <span class="key"><span class="dot e"></span>未填</span>
            <span class="key"><span class="dot y"></span>固定出席</span>
            <span class="key"><span class="dot vl"></span>龍門</span>
            <span class="key"><span class="dot vy"></span>永運</span>
          </div>
          <div class="quick">
            <span class="qlab">快速：</span>
            <button type="button" class="qbtn yes-q" id="semAllYes">全部固定出席</button>
            <button type="button" class="qbtn clear" id="semClear">全部清空</button>
          </div>
          <div class="weekgrid" id="semWeek"></div>
        </div>
        <div class="card">
          <h2><span class="n">3</span>其他意見</h2>
          <div class="field"><label for="semComment">其他意見（選填）</label>
            <textarea id="semComment" maxlength="500" placeholder="例如：每月第一週固定請假、某段期間出國等。"></textarea></div>
        </div>
        <div class="card">
          <div class="submit-row">
            <button type="button" class="btn btn-primary" id="semSubmitBtn">儲存這位學員</button>
            <button type="button" class="btn btn-ghost" id="semPrintBtn">🖨️ 列印 / 存成 PDF</button>
            <span class="hint">每位學員分開儲存；列印前請先儲存。</span>
          </div>
          <div class="toast" id="semToast"></div>
        </div>
      </div>
    </section>

    <!-- ===== 學期：管理員 ===== -->
    <section class="panel" id="panel-sem-admin">
      <div class="subtabs">
        <button type="button" class="subtab active" data-ssub="setup" id="ssubSetup">⚙️ 學期設定</button>
        <button type="button" class="subtab" data-ssub="summary" id="ssubSummary">📊 出席彙總與匯出</button>
      </div>

      <!-- 學期設定 -->
      <div class="subpanel show" id="ssub-setup">
        <div class="card">
          <h2>⚙️ 學期設定</h2>
          <p class="lead">設定學期名稱與起訖日，並調整每週各天的訓練場次與地點。預設為週一～週五在龍門、週六在永運、週日休息；你可以任意修改（含取消某天、改地點）。設定只有最高管理員能改。</p>
          <div class="field" style="margin-bottom:12px"><label>學期名稱</label><input id="semName" type="text" placeholder="例如：2026 上學期"></div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px">
            <div class="field" style="flex:1;min-width:150px"><label>開始日期</label><input id="semStart" type="date"></div>
            <div class="field" style="flex:1;min-width:150px"><label>結束日期</label><input id="semEnd" type="date"></div>
          </div>
          <label style="display:block;font-weight:700;font-size:.92rem;margin-bottom:8px">每週訓練模板</label>
          <div id="tplRows"></div>
          <div style="margin-top:16px"><button type="button" class="btn btn-primary" id="semSaveSetup">儲存學期設定</button></div>
          <div class="toast" id="semSetupToast"></div>
        </div>
        <div class="card">
          <h2>🔓 學期填寫開關</h2>
          <p class="lead">控制家長能不能填寫／修改「學期」每週常規。切到「已截止」後家長就改不了（規則層級真鎖）；要放行個別家長，可到「暑期訓練 → 名單與家長綁定」該位的「學期特例」打勾。</p>
          <button type="button" class="btn btn-ghost" id="semLockBtn">🟢 學期填寫：開放中</button>
          <div class="hint" id="semLockState" style="margin-top:8px"></div>
        </div>
      </div>

      <!-- 學期彙總 -->
      <div class="subpanel" id="ssub-summary">
        <div class="card">
          <h2>📊 學期彙總（每週常規）</h2>
          <div class="stat-row" id="semStatRow"></div>
          <div id="semUnfilledBox"></div>
          <div class="export-row">
            <button type="button" class="btn btn-primary" id="semExportBtn">⬇️ 匯出 CSV（明細）</button>
            <button type="button" class="btn btn-ghost" id="semExportWeekBtn">⬇️ 每週彙總 CSV</button>
            <button type="button" class="btn btn-ghost" id="semExportMatrixBtn">⬇️ 名單×場次 CSV（打勾表）</button>
          </div>
          <div class="note">明細為「一列一個固定出席場次」（姓名／座號／年級／家長信箱／星期／場次／地點）；每週彙總列出每個場次有幾人固定出席；打勾表為一人一列、橫向依「星期×場次」排列（✓＝固定出席），適合當點名底表。</div>
        </div>
        <div class="card">
          <h2>👥 出席名單（依名單順序）</h2>
          <div class="roster" id="semRoster"></div>
        </div>
        <div class="card">
          <h2>📅 每週固定出席人數</h2>
          <p class="lead">數字代表「每週固定會出席」的人數。</p>
          <div class="daily" id="semWeekly"></div>
        </div>
      </div>
    </section>

    <!-- ===== 寒假：填寫（家長） ===== -->
    <section class="panel" id="panel-win-fill">
      <div id="winNoSetup" class="card" style="display:none">
        <div class="empty-state"><div class="big">❄️</div>寒假訓練尚未開放，管理員設定好寒假日期後即可填寫。</div>
      </div>
      <div id="winNoChild" class="card" style="display:none">
        <div class="empty-state"><div class="big">🔑</div>你目前還沒有被指派任何學員。<br>請聯絡管理員 泳隊家長後援會完成綁定後，再回來填寫。</div>
      </div>
      <div id="winFillArea" style="display:none">
        <div class="card">
          <h2><span class="n">1</span>選擇學員</h2>
          <p class="lead">點名字可切換填寫對象，切換前記得先按下方「儲存」。</p>
          <div class="students" id="winStudents"></div>
        </div>
        <div class="card">
          <h2><span class="n">2</span>勾選會出席的場次</h2>
          <div class="who-now" id="winWhoNow"></div>
          <div class="note" id="winLockBanner" style="display:none;border-left-color:#e0764f;background:#fdeeea">🔒 寒假填寫已截止，目前無法修改。如需更動，請聯絡管理員 泳隊家長後援會。</div>
          <div class="note" id="winPeriodNote"></div>
          <p class="lead">點一下每天的「晨」或「午」即標記會出席（綠勾），再點一次取消。每場下方標示訓練地點；灰色格為休息或停練日。</p>
          <div class="mystats" id="winMyStats"></div>
          <div class="legend">
            <span class="lab">說明：</span>
            <span class="key"><span class="dot e"></span>未填</span>
            <span class="key"><span class="dot y"></span>會出席</span>
            <span class="key"><span class="dot vl"></span>龍門</span>
            <span class="key"><span class="dot vy"></span>永運／其他</span>
          </div>
          <div class="quick">
            <span class="qlab">快速填入：</span>
            <button type="button" class="qbtn yes-q" id="winAllYes">全部出席</button>
            <button type="button" class="qbtn clear" id="winClear">全部清空</button>
            <span class="qnote">也可用每月標題旁的「本月全部出席」。</span>
          </div>
          <div id="winCalendars"></div>
        </div>
        <div class="card">
          <h2><span class="n">3</span>其他意見</h2>
          <div class="field"><label for="winComment">其他意見（選填）</label>
            <textarea id="winComment" maxlength="500" placeholder="例如：1/25 那週要出國，無法參加。"></textarea></div>
        </div>
        <div class="card">
          <div class="submit-row">
            <button type="button" class="btn btn-primary" id="winSubmitBtn">儲存這位學員</button>
            <button type="button" class="btn btn-ghost" id="winPrintBtn">🖨️ 列印 / 存成 PDF</button>
            <span class="hint">每位學員分開儲存；列印前請先儲存。</span>
          </div>
          <div class="toast" id="winToast"></div>
        </div>
      </div>
    </section>

    <!-- ===== 寒假：管理員 ===== -->
    <section class="panel" id="panel-win-admin">
      <div class="subtabs">
        <button type="button" class="subtab active" data-wsub="setup" id="wsubSetup">⚙️ 寒假設定</button>
        <button type="button" class="subtab" data-wsub="summary" id="wsubSummary">📊 出席彙總與匯出</button>
      </div>

      <!-- 寒假設定 -->
      <div class="subpanel show" id="wsub-setup">
        <div class="card">
          <h2>⚙️ 寒假設定</h2>
          <p class="lead">設定寒假名稱與起訖日，並逐日調整每天晨訓／午訓是否開訓與地點。取消勾選＝該場停練；「整天停練」一鍵關掉兩場，可在旁邊寫原因（如春節）。停練的場次家長端不會顯示，之前勾過的也不再計入人數；恢復開訓後會自動回來。設定只有最高管理員能改。</p>
          <div id="winSetupStatus"></div>
          <div class="field" style="margin-bottom:12px"><label>寒假名稱</label><input id="winName" type="text" placeholder="例如：2027 寒假訓練"></div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:10px;align-items:flex-end">
            <div class="field" style="flex:1;min-width:150px"><label>開始日期</label><input id="winStart" type="date"></div>
            <div class="field" style="flex:1;min-width:150px"><label>結束日期</label><input id="winEnd" type="date"></div>
            <button type="button" class="btn btn-ghost btn-sm" id="winRegenBtn" style="margin-bottom:6px">↻ 依起訖日更新天數</button>
          </div>
          <div class="hint" id="winSetupCount" style="margin-bottom:10px"></div>
          <label style="display:block;font-weight:700;font-size:.92rem;margin-bottom:8px">每日訓練場次</label>
          <div id="winDayRows"></div>
          <div style="margin-top:16px"><button type="button" class="btn btn-primary" id="winSaveSetup">儲存寒假設定</button></div>
          <div class="toast" id="winSetupToast"></div>
        </div>
        <div class="card">
          <h2>🔓 寒假填寫開關</h2>
          <p class="lead">控制家長能不能填寫／修改「寒假」出席。切到「已截止」後家長就改不了（規則層級真鎖）；要放行個別家長，可到「暑期訓練 → 名單與家長綁定」該位的「寒假特例」打勾。</p>
          <button type="button" class="btn btn-ghost" id="winLockBtn">🟢 寒假填寫：開放中</button>
          <div class="hint" id="winLockState" style="margin-top:8px"></div>
        </div>
      </div>

      <!-- 寒假彙總 -->
      <div class="subpanel" id="wsub-summary">
        <div class="card">
          <h2>📊 寒假彙總</h2>
          <div class="stat-row" id="winStatRow"></div>
          <div id="winUnfilledBox"></div>
        </div>
        <div class="card">
          <h2>⬇️ 匯出</h2>
          <p class="lead">三種格式，依用途選用：</p>
          <div class="export-grid">
            <button type="button" class="export-card" id="winExportCalBtn">
              <span class="ec-ic">📅</span>
              <span class="ec-t">月曆版（列印 / PDF）</span>
              <span class="ec-d">寒假期間月曆，每格顯示晨／午出席人數，停練日標示原因。</span>
            </button>
            <button type="button" class="export-card" id="winExportGridBtn">
              <span class="ec-ic">📋</span>
              <span class="ec-t">匯總版 Excel</span>
              <span class="ec-d">一人一列、橫向每天每場次打勾，底部附每場合計，含篩選與凍結。</span>
            </button>
            <button type="button" class="export-card" id="winExportStatBtn">
              <span class="ec-ic">📈</span>
              <span class="ec-t">個人統計 Excel</span>
              <span class="ec-d">每位各月幾場、晨／午、各場地分佈與填寫狀態，一人一列。</span>
            </button>
          </div>
        </div>
        <div class="card">
          <h2>🔍 快速查詢</h2>
          <div class="qblock">
            <div class="qblock-h">👤 查某人 — 看他整個寒假哪幾場會出席</div>
            <div class="field" style="max-width:340px"><label>選擇學員</label>
              <select id="winQPersonSel" class="q-select"></select></div>
            <div id="winQPersonResult" class="q-result"></div>
          </div>
          <div class="qblock">
            <div class="qblock-h">📆 查某天某場 — 看那一場有哪些人出席</div>
            <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end">
              <div class="field" style="flex:1;min-width:150px"><label>日期</label><input id="winQDayDate" type="date"></div>
              <div class="field" style="min-width:120px"><label>場次</label>
                <select id="winQDaySess" class="q-select"><option value="am">晨訓</option><option value="pm">午訓</option></select></div>
            </div>
            <div id="winQDayResult" class="q-result"></div>
          </div>
        </div>
        <div class="card">
          <h2>👥 出席名單（依名單順序）</h2>
          <div class="roster" id="winRoster"></div>
        </div>
        <div class="card">
          <h2>📅 每日出席人數</h2>
          <p class="lead">數字代表勾選「會出席」的人數；場次旁標示訓練地點，停練的場次顯示「停」。</p>
          <div class="daily" id="winDaily"></div>
        </div>
      </div>
    </section>
  </div>

  <!-- 代改出席：彈出編輯面板 -->
  <div id="attModal" class="modal-bg" style="display:none">
    <div class="modal-box">
      <div class="modal-head">
        <h2 id="attModalTitle">代改出席</h2>
        <button type="button" class="iconbtn" id="attClose">✕ 關閉</button>
      </div>
      <div class="modal-tabs">
        <button type="button" class="subtab active" id="attTabSummer" data-att="summer">☀️ 暑期</button>
        <button type="button" class="subtab" id="attTabSemester" data-att="semester">📚 學期</button>
        <button type="button" class="subtab" id="attTabWinter" data-att="winter">❄️ 寒假</button>
      </div>
      <div id="attBody"></div>
      <div class="modal-foot">
        <button type="button" class="btn btn-ghost btn-sm" id="attClearAll">全部清空</button>
        <button type="button" class="btn btn-primary" id="attSave">儲存變更</button>
        <span class="hint" id="attHint"></span>
      </div>
      <div class="toast" id="attToast"></div>
    </div>
  </div>

  <footer>龍門泳隊訓練出席系統 · 採 Google 帳號登入；家長由管理員綁定後填寫，名單與匯出僅管理員可見。</footer>

<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
  import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged }
    from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
  import { getFirestore, doc, setDoc, updateDoc, getDoc, getDocs, deleteDoc, collection, query, where, serverTimestamp }
    from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

  /* ════════ Firebase 設定 ════════ */
  const firebaseConfig = {
    apiKey: "AIzaSyCU6ZBOVid-aCcooxtYPlVPHLnLd_PRmzw",
    authDomain: "summer-swim-2026.firebaseapp.com",
    projectId: "summer-swim-2026",
    storageBucket: "summer-swim-2026.firebasestorage.app",
    messagingSenderId: "890910687436",
    appId: "1:890910687436:web:e9bd3c70654595db6d4269"
  };
  /* ★ 最高管理員 Email（唯一可修改名單/綁定/權限的人，可多個）。這是安全根基，請勿隨意增加。 */
  const ADMIN_EMAILS = ["huichungw@gmail.com"];
  /* 檢視者（師長/正副會長等，只能看與匯出）改為在「人員權限」介面動態管理，存於資料庫。
     此處留空即可；檢視者名單以 Firebase 為準。 */
  const SEED_VIEWERS = [];
  /* ═══════════════════════════════ */

  /* 名單已改存於 Firebase（保護學生個資，程式碼不再內含任何姓名）。
     如需重建初始名單，請另用一次性的匯入工具，不要把名單寫回這裡。 */
  const DEFAULT_ROSTER = [];

  const app=initializeApp(firebaseConfig), auth=getAuth(app), db=getFirestore(app);
  const provider=new GoogleAuthProvider();

  const YEAR=2026;
  const MONTHS=[{m:6,label:"七月",en:"July"},{m:7,label:"八月",en:"August"}];
  const WD=["週日","週一","週二","週三","週四","週五","週六"];
  const DOW=["日","一","二","三","四","五","六"];
  const SESS_LABEL={am:"晨訓",pm:"午訓"}, SESS_SHORT={am:"晨",pm:"午"};
  const LONG_AM_DAYS={7:[13,14,15,16,17,20,21,22,23,24,27,28,29,30,31],8:[3,4,5,6,7]};
  function venueOfKey(key){ const [date,sess]=key.split("_"); const p=date.split("-"); const mm=+p[1],d=+p[2]; if(sess==="pm")return "永運"; return (LONG_AM_DAYS[mm]||[]).includes(d)?"龍門":"永運"; }
  const venueClass=v=>v==="龍門"?"vl":"vy";

  let currentUser=null, isAdmin=false, isViewer=false, myTitle="";
  let allStudents=[];          // 管理員/檢視者：全部
  let myStudents=[];           // 家長：被指派的
  let viewers=[];              // 檢視者名單（資料庫）
  let activeId=null, responses={};

  /* ===== 學期版狀態 ===== */
  let mode="semester";         // "summer" | "semester"（預設學期訓練）
  // 週模板：weekDays[dow] = { am:{on,venue}, pm:{on,venue} }，dow 1=週一..6=週六，0=週日
  const DEFAULT_WEEK_TPL = (()=>{ const t={};
    for(let i=0;i<=6;i++){
      if(i===0){ t[i]={am:{on:false,venue:""},pm:{on:false,venue:""}}; }       // 週日休息
      else if(i===6){ t[i]={am:{on:true,venue:"永運"},pm:{on:true,venue:"永運"}}; } // 週六永運
      else { t[i]={am:{on:true,venue:"龍門"},pm:{on:true,venue:"龍門"}}; }       // 一~五龍門
    }
    return t; })();
  let semSetup=null;           // {name, start, end, week:{...}}  讀自 Firestore
  let semActiveId=null, semResponses={};   // 家長學期填寫：key = "1_am"(週一晨)
  const SEM_WD=["","週一","週二","週三","週四","週五","週六"];  // 1..6
  let locks={summerOpen:true, semesterOpen:true, winterOpen:true};   // 填寫開關（讀自 config/locks）

  const $=id=>document.getElementById(id);
  const pad=n=>String(n).padStart(2,"0");
  const dateKey=(mo,d)=>`${YEAR}-${pad(mo+1)}-${pad(d)}`;
  const daysIn=mo=>new Date(YEAR,mo+1,0).getDate();
  const isRest=(mo,d)=>new Date(YEAR,mo,d).getDay()===0;
  const isSchoolStart=(mo,d)=>(mo===7&&d===31);
  const isTrainingDay=(mo,d)=>!isRest(mo,d)&&!isSchoolStart(mo,d);
  const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
  const lc=s=>String(s||"").trim().toLowerCase();
  // 把 年級/班級/座號 組成一行，空的自動略過
  function studentMeta(s){
    const parts=[];
    if(s.grade) parts.push(esc(s.grade));
    if(s.cls!=null && String(s.cls).trim()!=="") parts.push(esc(s.cls)+"班");
    if(s.seat!=null && String(s.seat).trim()!=="") parts.push(esc(s.seat)+"號");
    return parts.join(" · ");
  }

  /* ---------- 登入 ---------- */
  onAuthStateChanged(auth, async (user)=>{
    currentUser=user;
    if(!user){ showLogin(); return; }
    isAdmin=ADMIN_EMAILS.map(lc).includes(lc(user.email));
    await loadViewers();                                   // 先載入檢視者名單
    const vrec=viewers.find(v=>lc(v.email)===lc(user.email));
    isViewer=!isAdmin && !!vrec;
    myTitle=vrec?vrec.title||"":"";
    await loadLocks();                                     // 載入填寫開關
    showApp(user);
    if(isAdmin || isViewer){ await loadAllStudents(); renderBindUI(); renderViewersUI(); renderSummary(); }
    if(isAdmin){ renderLockUI(); }
    await loadMyStudents();
    // 登入後一律回到「填寫意願」分頁（家長 default 直接進填寫畫面）
    curTab="fill";
    document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
    $("tabFill").classList.add("active");
    showPanels();
    if(mode==="semester"){ refreshSemester(); }  // 預設是學期模式,登入後直接載入學期資料
  });
  function showLogin(){ $("loginCard").style.display="block"; $("appShell").style.display="none"; $("authBar").style.display="none"; }
  function showApp(user){
    $("loginCard").style.display="none"; $("appShell").style.display="block"; $("authBar").style.display="flex";
    $("whoText").innerHTML=`以 <small>${esc(user.email||"")}</small> 登入中`;
    const badge=$("adminBadge");
    if(isAdmin){ badge.style.display="inline-block"; badge.textContent="管理員"; }
    else if(isViewer){ badge.style.display="inline-block"; badge.textContent=(myTitle?myTitle+"・":"")+"檢視者"; }
    else { badge.style.display="none"; }
    $("tabAdmin").style.display=(isAdmin||isViewer)?"inline-block":"none";
    // 只有最高管理員看得到「名單與家長綁定」「人員權限」；檢視者只看彙總
    $("subtabBind").style.display=isAdmin?"inline-block":"none";
    $("subtabPerm").style.display=isAdmin?"inline-block":"none";
    if(isViewer && !isAdmin){
      $("sub-bind").classList.remove("show"); $("subtabBind").classList.remove("active");
      $("sub-perm").classList.remove("show"); $("subtabPerm").classList.remove("active");
      $("subtabSummary").classList.add("active"); $("sub-summary").classList.add("show");
    }
  }
  $("loginBtn").addEventListener("click", async ()=>{ const t=$("loginToast");
    try{ await signInWithPopup(auth,provider); }catch(e){ t.className="toast err"; t.textContent="登入未完成："+(e.code||e.message)+"。"; } });
  $("logoutBtn").addEventListener("click", ()=>signOut(auth));

  /* ---------- 家長：載入被指派的學員（查 信箱1 與 信箱2 兩個欄位） ---------- */
  async function loadMyStudents(){
    myStudents=[];
    const myEmail=lc(currentUser.email);
    try{
      const [q1,q2]=await Promise.all([
        getDocs(query(collection(db,"students"), where("parentEmail","==",myEmail))),
        getDocs(query(collection(db,"students"), where("parentEmail2","==",myEmail)))
      ]);
      const map={};
      [...q1.docs, ...q2.docs].forEach(d=>{ map[d.id]={id:d.id, ...d.data()}; });
      myStudents=Object.values(map).filter(s=>s.active!==false);
      myStudents.sort((a,b)=>(a.order||0)-(b.order||0));
    }catch(e){ myStudents=[]; }
    if(myStudents.length===0){
      $("noChild").style.display="block"; $("fillArea").style.display="none";
    }else{
      $("noChild").style.display="none"; $("fillArea").style.display="block";
      activeId=myStudents[0].id;
      renderStudentChips(); loadActiveIntoForm();
    }
  }
  function activeStudent(){ return myStudents.find(s=>s.id===activeId); }
  function renderStudentChips(){
    $("students").innerHTML=myStudents.map(s=>
      `<button class="stud-chip ${s.id===activeId?'active':''}" data-id="${s.id}" type="button">${esc(s.name)} <small>${studentMeta(s)}</small></button>`
    ).join("");
    $("students").querySelectorAll(".stud-chip").forEach(b=> b.addEventListener("click",()=>switchStudent(b.dataset.id)));
  }
  function loadActiveIntoForm(){
    const s=activeStudent();
    responses=s.responses?{...s.responses}:{};
    $("whoNow").innerHTML=`正在填寫：${esc(s.name)}<small>${studentMeta(s)}</small>`;
    $("commentInput").value=s.comment||"";
    $("toast").className="toast"; $("toast").textContent="";
    repaintAll(); updateMyStats();
    applySummerLock(s);
  }
  function applySummerLock(s){
    const editable=canParentEdit(s,"summer");
    const area=$("calendars");
    document.querySelectorAll("#calendars .pill").forEach(p=>{ p.style.pointerEvents=editable?"":"none"; p.style.opacity=editable?"":".55"; });
    $("submitBtn").disabled=!editable; $("submitBtn").style.opacity=editable?"":".5";
    $("clearBtn").style.display=editable?"":"none";
    $("commentInput").disabled=!editable;
    const banner=$("summerLockBanner");
    if(banner) banner.style.display=editable?"none":"block";
  }
  function switchStudent(id){
    if(id===activeId)return;
    const s=activeStudent(); if(s){ s.responses={...responses}; s.comment=$("commentInput").value.trim(); }
    activeId=id; renderStudentChips(); loadActiveIntoForm();
  }

  /* ---------- 月曆 ---------- */
  function buildCalendars(){
    const root=$("calendars"); root.innerHTML="";
    MONTHS.forEach(({m,label,en})=>{
      const sec=document.createElement("div"); sec.className="month";
      let html=`<div class="month-h">${label} <em>${en} ${YEAR}</em><span class="mq"><button type="button" class="qbtn mini-q yes-q" data-q="yes" data-month="${m+1}">本月全部出席</button></span></div>`;
      html+=`<div class="dow">`+DOW.map((d,i)=>`<div class="${i===0?'sun-h':''}">${d}</div>`).join("")+`</div><div class="grid">`;
      const first=new Date(YEAR,m,1).getDay();
      for(let i=0;i<first;i++) html+=`<div class="cell empty"></div>`;
      const total=daysIn(m);
      for(let d=1;d<=total;d++){
        const dow=new Date(YEAR,m,d).getDay(), dk=dateKey(m,d);
        if(isSchoolStart(m,d)){ html+=`<div class="cell school"><div class="date">${d}<span class="wd">${WD[dow]}</span></div><div class="school-tag">開學日</div></div>`; }
        else if(dow===0){ html+=`<div class="cell rest"><div class="date">${d}<span class="wd">${WD[dow]}</span></div><div class="rest-tag">休息</div></div>`; }
        else{
          let pills="";
          ["am","pm"].forEach(sess=>{ const key=dk+"_"+sess, v=venueOfKey(key), vc=venueClass(v);
            pills+=`<button class="pill" data-key="${key}" type="button"><span class="top"><span class="ic"></span>${SESS_SHORT[sess]}</span><span class="venue ${vc}">${v}</span></button>`; });
          html+=`<div class="cell"><div class="date">${d}<span class="wd">${WD[dow]}</span></div><div class="sess">${pills}</div></div>`;
        }
      }
      html+=`</div>`; sec.innerHTML=html; root.appendChild(sec);
    });
    root.querySelectorAll(".pill").forEach(p=>p.addEventListener("click",()=>togglePill(p)));
    root.querySelectorAll(".mini-q").forEach(b=>b.addEventListener("click",()=>quick(b.dataset.q,+b.dataset.month)));
  }
  function paintPill(p){ const on=responses[p.dataset.key]==="yes"; const ic=p.querySelector(".ic");
    if(on){ p.setAttribute("data-on","1"); ic.textContent="✓"; } else { p.removeAttribute("data-on"); ic.textContent=""; } }
  function togglePill(p){ const k=p.dataset.key; if(responses[k]==="yes")delete responses[k]; else responses[k]="yes"; paintPill(p); updateMyStats(); }
  function repaintAll(){ document.querySelectorAll(".pill").forEach(paintPill); }
  function quick(action,month){
    document.querySelectorAll(".pill").forEach(p=>{ const k=p.dataset.key;
      if(action==="clear"){ delete responses[k]; return; }
      if(month && (+k.split("-")[1])!==month) return;
      if(action==="yes") responses[k]="yes";
    });
    repaintAll(); updateMyStats();
  }
  function tallyResponses(resp){ let jul=0,aug=0,long=0,yong=0;
    Object.keys(resp||{}).forEach(k=>{ if(resp[k]!=="yes")return; const mm=+k.split("-")[1];
      if(mm===7)jul++; else if(mm===8)aug++; if(venueOfKey(k)==="龍門")long++; else yong++; });
    return {jul,aug,long,yong,total:jul+aug}; }
  function updateMyStats(){ const t=tallyResponses(responses);
    $("msJul").textContent=t.jul; $("msAug").textContent=t.aug; $("msLong").textContent=t.long; $("msYong").textContent=t.yong; }

  /* ---------- 家長：儲存 ---------- */
  async function submit(){
    const toast=$("toast");
    const s=activeStudent(); if(!s){ return; }
    s.responses={...responses}; s.comment=$("commentInput").value.trim();
    if(Object.keys(responses).length===0){ toast.className="toast err"; toast.textContent="請至少勾選一個會出席的場次再儲存。"; return; }
    try{
      await updateDoc(doc(db,"students",s.id), { responses:{...responses}, comment:s.comment, updatedAt:serverTimestamp() });
      const t=tallyResponses(responses);
      toast.className="toast ok"; toast.textContent=`已儲存「${s.name}」：七月 ${t.jul} 場、八月 ${t.aug} 場，共 ${t.total} 場。`;
    }catch(e){ toast.className="toast err"; toast.textContent="儲存失敗："+(e.code||e.message); }
  }

  /* ---------- 家長：下載目前這位學員的出席紀錄 ---------- */
  function printMyStudent(){
    const s=activeStudent(); if(!s)return;
    const resp={...responses};
    const t=tallyResponses(resp);
    if(t.total===0){ const tt=$("toast"); tt.className="toast err"; tt.textContent="這位學員目前沒有勾選任何出席場次，請先勾選再列印。"; return; }

    // 組出兩個月的列印用月曆
    function monthHtml(m,label){
      let cells="";
      const first=new Date(YEAR,m,1).getDay();
      for(let i=0;i<first;i++) cells+=`<td class="empty"></td>`;
      const total=daysIn(m);
      let col=first;
      for(let d=1;d<=total;d++){
        const dow=new Date(YEAR,m,d).getDay(), dk=dateKey(m,d);
        let inner="";
        if(isSchoolStart(m,d)){ inner=`<div class="dn">${d}</div><div class="rt">開學</div>`; }
        else if(dow===0){ inner=`<div class="dn">${d}</div><div class="rt">休息</div>`; }
        else{
          let marks="";
          ["am","pm"].forEach(sess=>{ const key=dk+"_"+sess;
            if(resp[key]==="yes"){ const v=venueOfKey(key); marks+=`<div class="mk"><span class="ck">✓</span>${SESS_SHORT[sess]} ${v}</div>`; }
          });
          inner=`<div class="dn">${d}</div>${marks||'<div class="no">—</div>'}`;
        }
        cells+=`<td>${inner}</td>`;
        col++; if(col%7===0){ cells+=`</tr><tr>`; }
      }
      return `<h2>${label} ${YEAR}</h2>
        <table class="cal"><thead><tr>${DOW.map(x=>`<th>${x}</th>`).join("")}</tr></thead>
        <tbody><tr>${cells}</tr></tbody></table>`;
    }

    const w=window.open("","_blank");
    if(!w){ const tt=$("toast"); tt.className="toast err"; tt.textContent="瀏覽器擋住了列印視窗，請允許彈出視窗後再試。"; return; }
    w.document.write(`<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8">
      <title>${esc(s.name)} 暑期訓練出席表</title>
      <style>
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;color:#0a2228;padding:24px;line-height:1.5}
        h1{font-size:22px;color:#0a4f5e;margin-bottom:4px}
        .info{font-size:13px;color:#3c6068;margin-bottom:6px}
        .sum{font-size:13px;margin:10px 0 16px;padding:9px 12px;background:#eef9fa;border-left:3px solid #13a3b8;border-radius:0 6px 6px 0}
        h2{font-size:16px;color:#0a4f5e;margin:18px 0 6px;border-bottom:1.5px solid #cfe6e9;padding-bottom:4px}
        table.cal{width:100%;border-collapse:collapse;table-layout:fixed}
        .cal th{font-size:11px;color:#3c6068;padding:4px;border:1px solid #e0eef0;background:#f4fafb}
        .cal td{border:1px solid #e0eef0;vertical-align:top;height:62px;padding:3px;font-size:11px}
        .cal td.empty{background:#fafdfd;border:none}
        .dn{font-weight:700;font-size:12px;margin-bottom:2px}
        .mk{font-size:10px;font-weight:700;color:#0a6b60;background:#e4f6f2;border-radius:3px;padding:1px 3px;margin-top:2px}
        .mk .ck{color:#0f9d8f;margin-right:2px}
        .no{color:#c2cdcf;font-size:11px}
        .rt{color:#aab;font-size:10px;font-weight:700;margin-top:6px}
        .foot{margin-top:18px;font-size:11px;color:#8aa}
        @media print{ body{padding:0} .noprint{display:none} }
        .pbtn{margin:16px 0;padding:10px 22px;font-size:14px;font-weight:700;background:#0a4f5e;color:#fff;border:none;border-radius:10px;cursor:pointer}
      </style></head><body>
      <button type="button" class="pbtn noprint" onclick="window.print()">🖨️ 列印 / 另存為 PDF</button>
      <h1>2026 龍門泳隊暑期訓練 · 出席表</h1>
      <div class="info">學員：${esc(s.name)}${studentMeta(s)?" ｜ "+studentMeta(s):""}</div>
      <div class="sum">出席合計 <b>${t.total}</b> 場（七月 ${t.jul}、八月 ${t.aug}）｜ 龍門 ${t.long} 場、永運 ${t.yong} 場</div>
      ${monthHtml(6,"七月")}
      ${monthHtml(7,"八月")}
      <div class="foot">綠底打勾為填報「會出席」的場次，每格標示晨/午與地點。每週日休息、8/31 開學不訓練。</div>
      <script>window.onload=function(){setTimeout(function(){window.print();},400);};<\/script>
      </body></html>`);
    w.document.close();
  }
  async function loadAllStudents(){
    allStudents=[];
    try{ const qs=await getDocs(collection(db,"students")); allStudents=qs.docs.map(d=>({id:d.id,...d.data()})); }catch(e){ allStudents=[]; }
    allStudents.sort((a,b)=>(a.order||0)-(b.order||0));
  }

  /* ---------- 填寫開關（config/locks，僅最高管理員可改） ---------- */
  async function loadLocks(){
    try{ const snap=await getDoc(doc(db,"config","locks"));
      if(snap.exists()){ const d=snap.data(); locks={ summerOpen:d.summerOpen!==false, semesterOpen:d.semesterOpen!==false, winterOpen:d.winterOpen!==false }; }
      else { locks={summerOpen:true,semesterOpen:true,winterOpen:true}; }
    }catch(e){ locks={summerOpen:true,semesterOpen:true,winterOpen:true}; }
  }
  async function setLock(which, open){
    try{
      await setDoc(doc(db,"config","locks"), { ...locks, [which]:open }, { merge:true });
      locks[which]=open;
      renderLockUI();
    }catch(e){ alert("切換失敗："+(e.code||e.message)); }
  }
  function renderLockUI(){
    const ss=$("summerLockBtn"), sl=$("semLockBtn");
    if(ss){ ss.textContent=locks.summerOpen?"🟢 暑期填寫：開放中（點擊截止）":"🔴 暑期填寫：已截止（點擊開放）";
      ss.className="btn "+(locks.summerOpen?"btn-ghost":"btn-primary"); }
    const st=$("summerLockState"); if(st) st.textContent=locks.summerOpen?"目前開放家長填寫／修改":"目前已截止，家長無法修改（特例開放者除外）";
    if(sl){ sl.textContent=locks.semesterOpen?"🟢 學期填寫：開放中（點擊截止）":"🔴 學期填寫：已截止（點擊開放）";
      sl.className="btn "+(locks.semesterOpen?"btn-ghost":"btn-primary"); }
    const st2=$("semLockState"); if(st2) st2.textContent=locks.semesterOpen?"目前開放家長填寫／修改":"目前已截止，家長無法修改（特例開放者除外）";
    const wl=$("winLockBtn");
    if(wl){ wl.textContent=locks.winterOpen?"🟢 寒假填寫：開放中（點擊截止）":"🔴 寒假填寫：已截止（點擊開放）";
      wl.className="btn "+(locks.winterOpen?"btn-ghost":"btn-primary"); }
    const st3=$("winLockState"); if(st3) st3.textContent=locks.winterOpen?"目前開放家長填寫／修改":"目前已截止，家長無法修改（特例開放者除外）";
  }
  // 某生在某模式是否可被家長編輯
  function canParentEdit(student, which){
    if(which==="summer") return locks.summerOpen || student.unlockSummer===true;
    if(which==="winter") return locks.winterOpen || student.unlockWinter===true;
    return locks.semesterOpen || student.unlockSemester===true;
  }

  /* ---------- 檢視者名單（資料庫，僅最高管理員可改） ---------- */
  async function loadViewers(){
    viewers=[];
    try{ const qs=await getDocs(collection(db,"viewers")); viewers=qs.docs.map(d=>({id:d.id,...d.data()})); }catch(e){ viewers=[]; }
    viewers.sort((a,b)=>(a.createdAt||0)-(b.createdAt||0));
  }
  async function seedViewers(){
    const t=$("permToast");
    try{
      for(const v of SEED_VIEWERS){
        const em=lc(v.email); if(!em) continue;
        await setDoc(doc(db,"viewers", em), { email:em, title:v.title||"", createdAt:Date.now() });
      }
      t.className="toast ok"; t.textContent="已匯入預設檢視者。";
      await loadViewers(); renderViewersUI();
    }catch(e){ t.className="toast err"; t.textContent="匯入失敗："+(e.code||e.message); }
  }
  async function addViewer(){
    const email=lc($("newViewerEmail").value);
    const title=($("newViewerTitle").value||"").trim();
    const t=$("permToast");
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ t.className="toast err"; t.textContent="請輸入正確的 Google 信箱。"; return; }
    if(ADMIN_EMAILS.map(lc).includes(email)){ t.className="toast err"; t.textContent="這已經是最高管理員，不需加入檢視者。"; return; }
    try{
      await setDoc(doc(db,"viewers", email), { email, title, createdAt:Date.now() });
      $("newViewerEmail").value=$("newViewerTitle").value="";
      t.className="toast ok"; t.textContent=`已新增檢視者：${email}${title?"（"+title+"）":""}`;
      await loadViewers(); renderViewersUI();
    }catch(e){ t.className="toast err"; t.textContent="新增失敗："+(e.code||e.message); }
  }
  async function removeViewer(email){
    if(!confirm(`確定移除檢視者「${email}」嗎？移除後他將無法再看資料。`)) return;
    const t=$("permToast");
    try{
      await deleteDoc(doc(db,"viewers", lc(email)));
      t.className="toast ok"; t.textContent=`已移除檢視者：${email}`;
      await loadViewers(); renderViewersUI();
    }catch(e){ t.className="toast err"; t.textContent="移除失敗："+(e.code||e.message); }
  }
  function renderViewersUI(){
    if(!isAdmin) return;
    const seedBtn=$("seedViewerBtn");
    if(seedBtn) seedBtn.style.display = (viewers.length===0 && SEED_VIEWERS.length>0) ? "inline-block" : "none";
    const el=$("viewerList");
    if(viewers.length===0){ el.innerHTML=`<div class="empty-state" style="padding:18px">目前沒有檢視者。可在下方新增（例如師長、正/副會長）。</div>`; return; }
    el.innerHTML=viewers.map(v=>`
      <div class="radmin-row" data-vid="${esc(v.email)}">
        <span class="nm">${esc(v.title||"（未填頭銜）")}<small>${esc(v.email)}</small></span>
        <span class="acts"><button type="button" class="iconbtn toggle" data-rmview="${esc(v.email)}">移除</button></span>
      </div>`).join("");
    el.querySelectorAll("[data-rmview]").forEach(b=> b.addEventListener("click",()=>removeViewer(b.dataset.rmview)));
  }

  async function initRoster(){
    const t=$("initToast");
    t.className="toast err";
    t.textContent="名單已改存於 Firebase，程式碼不再內含名單，因此沒有可一鍵匯入的內建名單。若名單是空的需要重建，請使用一次性的匯入工具，或在下方「新增學員」逐位建立。";
  }

  function renderBindUI(){
    if(!isAdmin) return;   // 只有正管理員需要綁定介面
    const hasRoster=allStudents.length>0;
    $("initCard").style.display=hasRoster?"none":"block";
    $("bindCard").style.display=hasRoster?"block":"none";
    if(!hasRoster) return;
    $("rosterAdmin").innerHTML=allStudents.map(s=>`
      <div class="radmin-row ${s.active===false?'off':''}" data-id="${s.id}">
        <span class="info-edit">
          <span class="ord-badge">${s.order}</span>
          <input class="w-name" placeholder="姓名" value="${esc(s.name||"")}" data-f-name="${s.id}">
          <input class="w-grade" placeholder="年級" value="${esc(s.grade||"")}" data-f-grade="${s.id}">
          <input class="w-small" placeholder="班級" value="${esc(s.cls!=null?s.cls:"")}" data-f-cls="${s.id}">
          <input class="w-small" placeholder="座號" value="${esc(s.seat!=null?s.seat:"")}" data-f-seat="${s.id}">
        </span>
        <span class="bind"><input type="email" placeholder="家長信箱 1（如爸爸）" value="${esc(s.parentEmail||"")}" data-bind="${s.id}"></span>
        <span class="bind"><input type="email" placeholder="家長信箱 2（如媽媽，可留空）" value="${esc(s.parentEmail2||"")}" data-bind2="${s.id}"></span>
        <span class="bind"><input type="text" placeholder="備註（如：小明媽，僅你看得到）" value="${esc(s.parentNote||"")}" data-note="${s.id}"></span>
        <span class="unlock-cell">
          <label title="即使暑期已截止，仍允許此家長修改"><input type="checkbox" data-unlock-su="${s.id}" ${s.unlockSummer===true?"checked":""}>暑期特例</label>
          <label title="即使學期已截止，仍允許此家長修改"><input type="checkbox" data-unlock-se="${s.id}" ${s.unlockSemester===true?"checked":""}>學期特例</label>
          <label title="即使寒假已截止，仍允許此家長修改"><input type="checkbox" data-unlock-wi="${s.id}" ${s.unlockWinter===true?"checked":""}>寒假特例</label>
        </span>
        <span class="acts">
          <button type="button" class="iconbtn save" data-save="${s.id}">儲存</button>
          <button type="button" class="iconbtn toggle" data-toggle="${s.id}">${s.active===false?'啟用':'停用'}</button>
          <button type="button" class="iconbtn editatt" data-editatt="${s.id}">代改出席</button>
          <button type="button" class="iconbtn del" data-del="${s.id}">刪除</button>
        </span>
      </div>`).join("");
    $("rosterAdmin").querySelectorAll("[data-save]").forEach(b=> b.addEventListener("click",()=>saveBind(b.dataset.save)));
    $("rosterAdmin").querySelectorAll("[data-toggle]").forEach(b=> b.addEventListener("click",()=>toggleActive(b.dataset.toggle)));
    $("rosterAdmin").querySelectorAll("[data-editatt]").forEach(b=> b.addEventListener("click",()=>openAttEditor(b.dataset.editatt)));
    $("rosterAdmin").querySelectorAll("[data-del]").forEach(b=> b.addEventListener("click",()=>deleteStudent(b.dataset.del)));
  }

  async function saveBind(id){
    const email=lc(document.querySelector(`[data-bind="${id}"]`).value);
    const email2=lc(document.querySelector(`[data-bind2="${id}"]`).value);
    const note=(document.querySelector(`[data-note="${id}"]`).value||"").trim();
    const name=(document.querySelector(`[data-f-name="${id}"]`).value||"").trim();
    const grade=(document.querySelector(`[data-f-grade="${id}"]`).value||"").trim();
    const cls=(document.querySelector(`[data-f-cls="${id}"]`).value||"").trim();
    const seat=(document.querySelector(`[data-f-seat="${id}"]`).value||"").trim();
    const unlockSummer=document.querySelector(`[data-unlock-su="${id}"]`).checked;
    const unlockSemester=document.querySelector(`[data-unlock-se="${id}"]`).checked;
    const unlockWinter=document.querySelector(`[data-unlock-wi="${id}"]`).checked;
    const t=$("bindToast");
    const re=/^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if(!name){ t.className="toast err"; t.textContent="姓名不能空白。"; return; }
    if(email && !re.test(email)){ t.className="toast err"; t.textContent="家長信箱 1 格式怪怪的，請再確認。"; return; }
    if(email2 && !re.test(email2)){ t.className="toast err"; t.textContent="家長信箱 2 格式怪怪的，請再確認。"; return; }
    try{
      await updateDoc(doc(db,"students",id), { name, grade, cls, seat, parentEmail:email, parentEmail2:email2, parentNote:note, unlockSummer, unlockSemester, unlockWinter });
      const s=allStudents.find(x=>x.id===id);
      if(s){ s.name=name; s.grade=grade; s.cls=cls; s.seat=seat; s.parentEmail=email; s.parentEmail2=email2; s.parentNote=note; s.unlockSummer=unlockSummer; s.unlockSemester=unlockSemester; s.unlockWinter=unlockWinter; }
      t.className="toast ok"; t.textContent=`已更新「${name}」的資料與綁定。`;
      renderSummary();
    }catch(e){ t.className="toast err"; t.textContent="儲存失敗："+(e.code||e.message); }
  }
  async function toggleActive(id){
    const s=allStudents.find(x=>x.id===id); if(!s)return;
    const next=!(s.active===false)? false : true; // 反轉
    try{ await updateDoc(doc(db,"students",id), { active:next }); s.active=next; renderBindUI(); renderSummary(); }
    catch(e){ const t=$("bindToast"); t.className="toast err"; t.textContent="更新失敗："+(e.code||e.message); }
  }
  async function deleteStudent(id){
    const s=allStudents.find(x=>x.id===id); if(!s)return;
    const t=$("bindToast");
    if(!confirm(`確定要永久刪除「${s.name}」嗎？\n\n這會連同他的暑期、學期與寒假出席資料一起清除，且無法復原。\n\n（若只是暫時不訓練，建議用「停用」就好。）`)) return;
    if(!confirm(`再次確認：真的要刪除「${s.name}」？此動作不可復原。`)) return;
    try{
      await deleteDoc(doc(db,"students",id));
      allStudents=allStudents.filter(x=>x.id!==id);
      t.className="toast ok"; t.textContent=`已永久刪除「${s.name}」。`;
      renderBindUI(); renderSummary();
    }catch(e){ t.className="toast err"; t.textContent="刪除失敗："+(e.code||e.message); }
  }

  /* ---------- 代改出席（管理員） ---------- */
  let attEditId=null, attMode="summer", attSummer={}, attSem={};
  let attCommentSummer="", attCommentSem="";   // 代填意見草稿（跨分頁切換保留）
  let attWinter={}, attCommentWinter="", attWinterTouched=false;
  function setAttTabActive(m){ [["summer","attTabSummer"],["semester","attTabSemester"],["winter","attTabWinter"]].forEach(([k,id])=>$(id).classList.toggle("active",k===m)); }
  async function openAttEditor(id){
    const s=allStudents.find(x=>x.id===id); if(!s)return;
    if(!winSetup) await loadWinSetup();
    attWinter=s.winterResponses?{...s.winterResponses}:{};
    attCommentWinter=s.winterComment||""; attWinterTouched=false;
    attEditId=id; attMode="summer";
    attSummer=s.responses?{...s.responses}:{};
    attSem=s.semResponses?{...s.semResponses}:{};
    attCommentSummer=s.comment||"";
    attCommentSem=s.semComment||"";
    $("attModalTitle").textContent="代改出席 · "+s.name;
    setAttTabActive("summer");
    $("attToast").className="toast"; $("attToast").textContent="";
    $("attModal").style.display="flex";
    renderAttBody();
  }
  function closeAttEditor(){ $("attModal").style.display="none"; attEditId=null; }
  function renderAttBody(){
    const body=$("attBody");
    if(attMode==="summer"){
      body.innerHTML=`<p class="lead" style="margin-bottom:10px">點一下「晨/午」格子切換出席（綠勾＝會出席）。每週日休息、8/31 開學不訓練。</p><div id="attCalendars"></div>
        <div class="field" style="margin-top:14px"><label for="attCommentSummer">其他意見（代填,家長端會看到）</label>
        <textarea id="attCommentSummer" maxlength="500" placeholder="例如:7/20 那週要出國,無法參加。"></textarea></div>`;
      $("attCommentSummer").value=attCommentSummer;
      $("attCommentSummer").addEventListener("input",e=>{ attCommentSummer=e.target.value; });
      const root=$("attCalendars");
      MONTHS.forEach(({m,label,en})=>{
        const sec=document.createElement("div"); sec.className="month";
        let html=`<div class="month-h">${label} <em>${en} ${YEAR}</em></div>`;
        html+=`<div class="dow">`+DOW.map((d,i)=>`<div class="${i===0?'sun-h':''}">${d}</div>`).join("")+`</div><div class="grid">`;
        const first=new Date(YEAR,m,1).getDay();
        for(let i=0;i<first;i++) html+=`<div class="cell empty"></div>`;
        const total=daysIn(m);
        for(let d=1;d<=total;d++){
          const dow=new Date(YEAR,m,d).getDay(), dk=dateKey(m,d);
          if(isSchoolStart(m,d)){ html+=`<div class="cell school"><div class="date">${d}</div><div class="school-tag">開學</div></div>`; }
          else if(dow===0){ html+=`<div class="cell rest"><div class="date">${d}</div><div class="rest-tag">休息</div></div>`; }
          else{
            let pills="";
            ["am","pm"].forEach(sess=>{ const key=dk+"_"+sess, v=venueOfKey(key);
              pills+=`<button class="pill" data-attkey="${key}" type="button"><span class="top"><span class="ic"></span>${SESS_SHORT[sess]}</span><span class="venue ${venueClass(v)}">${v}</span></button>`; });
            html+=`<div class="cell"><div class="date">${d}</div><div class="sess">${pills}</div></div>`;
          }
        }
        html+=`</div>`; sec.innerHTML=html; root.appendChild(sec);
      });
      root.querySelectorAll(".pill").forEach(p=>{
        const on=attSummer[p.dataset.attkey]==="yes"; const ic=p.querySelector(".ic");
        if(on){ p.setAttribute("data-on","1"); ic.textContent="✓"; }
        p.addEventListener("click",()=>{ const k=p.dataset.attkey;
          if(attSummer[k]==="yes"){ delete attSummer[k]; p.removeAttribute("data-on"); ic.textContent=""; }
          else { attSummer[k]="yes"; p.setAttribute("data-on","1"); ic.textContent="✓"; }
          $("attHint").textContent=`暑期目前勾選 ${Object.keys(attSummer).length} 場`; });
      });
      $("attHint").textContent=`暑期目前勾選 ${Object.keys(attSummer).length} 場`;
    } else if(attMode==="winter"){
      if(!winSetup){ body.innerHTML=`<div class="note">尚未設定寒假日期，無法編輯寒假出席。</div>`; $("attHint").textContent=""; return; }
      body.innerHTML=`<p class="lead" style="margin-bottom:10px">點一下「晨/午」格子切換出席（綠勾＝會出席）。灰色格為休息或停練日。</p><div id="attWinCalendars"></div>
        <div class="field" style="margin-top:14px"><label for="attCommentWinter">其他意見（代填,家長端會看到）</label>
        <textarea id="attCommentWinter" maxlength="500" placeholder="例如:1/25 那週要出國,無法參加。"></textarea></div>`;
      $("attCommentWinter").value=attCommentWinter;
      $("attCommentWinter").addEventListener("input",e=>{ attCommentWinter=e.target.value; attWinterTouched=true; });
      const root=$("attWinCalendars"); root.innerHTML=winCalendarHtml("data-attwkey",false);
      const hint=()=>{ $("attHint").textContent=`寒假目前勾選 ${winTally(attWinter).total} 場`; };
      root.querySelectorAll(".pill").forEach(p=>{
        const ic=p.querySelector(".ic");
        if(attWinter[p.dataset.attwkey]==="yes"){ p.setAttribute("data-on","1"); ic.textContent="✓"; }
        p.addEventListener("click",()=>{ const k=p.dataset.attwkey; attWinterTouched=true;
          if(attWinter[k]==="yes"){ delete attWinter[k]; p.removeAttribute("data-on"); ic.textContent=""; }
          else { attWinter[k]="yes"; p.setAttribute("data-on","1"); ic.textContent="✓"; }
          hint(); });
      });
      hint();
    } else {
      if(!semSetup){ body.innerHTML=`<div class="note">尚未設定學期，無法編輯學期出席。</div>`; $("attHint").textContent=""; return; }
      body.innerHTML=`<p class="lead" style="margin-bottom:10px">點一下切換「每週固定出席」。</p><div class="weekgrid" id="attWeek"></div>
        <div class="field" style="margin-top:14px"><label for="attCommentSem">其他意見（代填,家長端會看到）</label>
        <textarea id="attCommentSem" maxlength="500" placeholder="例如:每月第一週固定請假、某段期間出國等。"></textarea></div>`;
      $("attCommentSem").value=attCommentSem;
      $("attCommentSem").addEventListener("input",e=>{ attCommentSem=e.target.value; });
      const el=$("attWeek"); let html="";
      for(let dow=1;dow<=6;dow++){
        const am=semVenueOf(dow,"am"), pm=semVenueOf(dow,"pm");
        if(am===null&&pm===null){ html+=`<div class="wcol rest"><div class="wd-h">${SEM_WD[dow]}</div><div class="rest-mini">休息</div></div>`; continue; }
        let pills="";
        [["am","晨"],["pm","午"]].forEach(([sess,short])=>{ const v=semVenueOf(dow,sess);
          if(v===null){ pills+=`<div class="rest-mini">—</div>`; }
          else{ pills+=`<button class="wpill" data-attskey="${dow}_${sess}" type="button"><span class="wtop"><span class="ic"></span>${short}</span><span class="wven ${venueClass(v)}">${esc(v)}</span></button>`; } });
        html+=`<div class="wcol"><div class="wd-h">${SEM_WD[dow]}</div>${pills}</div>`;
      }
      el.innerHTML=html;
      el.querySelectorAll(".wpill").forEach(p=>{
        const on=attSem[p.dataset.attskey]==="yes"; const ic=p.querySelector(".ic");
        if(on){ p.setAttribute("data-on","1"); ic.textContent="✓"; }
        p.addEventListener("click",()=>{ const k=p.dataset.attskey;
          if(attSem[k]==="yes"){ delete attSem[k]; p.removeAttribute("data-on"); ic.textContent=""; }
          else { attSem[k]="yes"; p.setAttribute("data-on","1"); ic.textContent="✓"; }
          $("attHint").textContent=`學期目前勾選 ${Object.keys(attSem).length} 場`; });
      });
      $("attHint").textContent=`學期目前勾選 ${Object.keys(attSem).length} 場`;
    }
  }
  async function saveAttEditor(){
    if(!attEditId)return; const t=$("attToast");
    const s=allStudents.find(x=>x.id===attEditId); if(!s)return;
    try{
      const payload={
        responses:{...attSummer}, semResponses:{...attSem},
        comment:attCommentSummer.trim(), semComment:attCommentSem.trim(),
        winterResponses:{...attWinter}, winterComment:attCommentWinter.trim(),
        updatedAt:serverTimestamp()
      };
      if(attWinterTouched) payload.winterUpdatedAt=serverTimestamp();   // 有動到寒假才算「已填寫」
      await updateDoc(doc(db,"students",attEditId), payload);
      s.responses={...attSummer}; s.semResponses={...attSem};
      s.comment=attCommentSummer.trim(); s.semComment=attCommentSem.trim();
      s.winterResponses={...attWinter}; s.winterComment=attCommentWinter.trim();
      if(attWinterTouched) s.winterUpdatedAt=Date.now();
      t.className="toast ok"; t.textContent="已儲存變更（含其他意見）。";
      renderSummary(); if(typeof renderSemSummary==="function") renderSemSummary();
      setTimeout(closeAttEditor, 700);
    }catch(e){ t.className="toast err"; t.textContent="儲存失敗："+(e.code||e.message); }
  }
  async function addStudent(){
    const name=$("newName").value.trim(), seat=$("newSeat").value.trim(), cls=$("newCls").value.trim(), grade=$("newGrade").value.trim();
    const t=$("bindToast");
    if(!name){ t.className="toast err"; t.textContent="請至少填姓名。"; return; }
    const maxOrder=allStudents.reduce((m,s)=>Math.max(m,s.order||0),0);
    const id="s"+Date.now().toString(36);
    try{
      await setDoc(doc(db,"students",id), { order:maxOrder+1, cls:cls||"", seat:seat||"", name, grade:grade||"", parentEmail:"", parentEmail2:"", parentNote:"", unlockSummer:false, unlockSemester:false, unlockWinter:false, active:true, responses:{}, comment:"" });
      $("newName").value=$("newSeat").value=$("newCls").value=$("newGrade").value="";
      t.className="toast ok"; t.textContent=`已新增「${name}」（順序 ${maxOrder+1}，加在名單最後）。`;
      await loadAllStudents(); renderBindUI(); renderSummary();
    }catch(e){ t.className="toast err"; t.textContent="新增失敗："+(e.code||e.message); }
  }

  /* ---------- 管理員：彙總 ---------- */
  function activeAll(){ return allStudents.filter(s=>s.active!==false); }
  function renderSummary(){ renderStats(); renderRoster(); renderDaily(); if(typeof renderQueryPerson==="function") renderQueryPerson(); renderWinSummary(); }
  function renderStats(){
    const list=activeAll();
    const filledList=list.filter(s=>s.responses&&Object.keys(s.responses).length>0);
    const unfilled=list.filter(s=>!(s.responses&&Object.keys(s.responses).length>0));
    let attend=0; list.forEach(s=>Object.values(s.responses||{}).forEach(v=>{ if(v==="yes")attend++; }));
    $("statRow").innerHTML=`
      <div class="stat"><div class="num">${list.length}</div><div class="lbl">在籍學員</div></div>
      <div class="stat"><div class="num">${filledList.length}</div><div class="lbl">已填寫</div></div>
      <div class="stat" style="background:#fdeeea;border-color:#f4d2c8"><div class="num" style="color:#c0392b">${unfilled.length}</div><div class="lbl">尚未填寫</div></div>
      <div class="stat"><div class="num">${attend}</div><div class="lbl">出席場次總數</div></div>`;
    // 未填名單提醒
    const ue=$("unfilledBox");
    if(ue){
      if(list.length===0){ ue.innerHTML=""; }
      else if(unfilled.length===0){ ue.innerHTML=`<div class="note" style="border-left-color:#0f9d8f;background:#e4f6f2">🎉 全部 ${list.length} 位都已填寫完成！</div>`; }
      else{
        ue.innerHTML=`<div class="note" style="border-left-color:#e0764f;background:#fdeeea">
          ⏳ 還有 <b>${unfilled.length}</b> 位尚未填寫：${unfilled.map(s=>{
            const em=[s.parentEmail,s.parentEmail2].filter(e=>e&&e.trim());
            return `${esc(s.name)}${em.length?`（${esc(em.join("、"))}）`:`（未綁定家長）`}`;
          }).join("、")}
        </div>`;
      }
    }
  }
  function renderRoster(){
    const el=$("roster"); const list=activeAll();
    if(list.length===0){ el.innerHTML=`<div class="empty-state"><div class="big">🏊</div>名單是空的，請先到上方分頁匯入名單。</div>`; return; }
    el.innerHTML=list.map(s=>{
      const t=tallyResponses(s.responses);
      const filled=s.responses&&Object.keys(s.responses).length>0;
      const emails=[s.parentEmail,s.parentEmail2].filter(e=>e&&e.trim());
      const bind=emails.length?esc(emails.join("、")):'<span style="color:#c47">未綁定家長</span>';
      const note=s.parentNote?` <span style="color:var(--pool-deep);font-weight:700">（${esc(s.parentNote)}）</span>`:"";
      const cmt=s.comment?`<div class="cmt">💬 ${esc(s.comment)}</div>`:"";
      return `<div class="person">
        <div class="avatar">${s.order}</div>
        <div class="info"><div class="nm">${esc(s.name)} <small style="font-weight:500;color:var(--ink-soft)">${studentMeta(s)}</small></div>
          <div class="tm">家長：${bind}${note}${filled?"":" · <span style='color:#c47'>尚未填寫</span>"}</div></div>
        <div class="tally"><span class="tag jul">七月 ${t.jul}</span><span class="tag aug">八月 ${t.aug}</span><span class="tag vl">龍門 ${t.long}</span><span class="tag vy">永運 ${t.yong}</span></div>
        ${cmt}</div>`;
    }).join("");
  }
  function renderDaily(){
    const el=$("daily"); const list=activeAll();
    if(list.length===0){ el.innerHTML=`<div class="empty-state">尚無資料</div>`; return; }
    const tally={};
    list.forEach(s=>Object.entries(s.responses||{}).forEach(([k,v])=>{ if(v==="yes")tally[k]=(tally[k]||0)+1; }));
    let html=`<table><thead><tr><th class="d">日期</th><th>星期</th><th>晨訓 🌅</th><th>午訓 🌇</th></tr></thead><tbody>`;
    MONTHS.forEach(({m,label})=>{
      html+=`<tr class="wk-divider"><td colspan="4">${label}</td></tr>`;
      const total=daysIn(m);
      for(let d=1;d<=total;d++){
        if(!isTrainingDay(m,d))continue;
        const dk=dateKey(m,d), dow=new Date(YEAR,m,d).getDay();
        const am=tally[dk+"_am"]||0, pm=tally[dk+"_pm"]||0;
        const va=venueOfKey(dk+"_am"), vp=venueOfKey(dk+"_pm");
        html+=`<tr><td class="d">${m+1}/${d}</td><td>${WD[dow]}</td>
          <td><span class="mini ${am?'has':'zero'}">${am}</span><span class="vbadge ${venueClass(va)}">${va}</span></td>
          <td><span class="mini ${pm?'has':'zero'}">${pm}</span><span class="vbadge ${venueClass(vp)}">${vp}</span></td></tr>`;
      }
    });
    html+=`</tbody></table>`; el.innerHTML=html;
  }

  /* ---------- 匯出 ---------- */
  function stamp(){ const d=new Date(); return `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`; }

  // 動態載入 SheetJS（產生 .xlsx）
  let _xlsxLib=null;
  async function ensureXLSX(){
    if(_xlsxLib) return _xlsxLib;
    _xlsxLib=await import("https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs");
    return _xlsxLib;
  }
  function saveXlsx(wb, filename){
    return ensureXLSX().then(XLSX=>{ XLSX.writeFile(wb, filename); });
  }

  // 1) 月曆版（列印 / PDF）
  function exportCalendar(){
    const list=activeAll(); if(list.length===0){ alert("名單是空的。"); return; }
    const tally={};
    list.forEach(s=>Object.entries(s.responses||{}).forEach(([k,v])=>{ if(v==="yes")tally[k]=(tally[k]||0)+1; }));
    function monthBlock(m,label){
      let cells="";
      const first=new Date(YEAR,m,1).getDay();
      for(let i=0;i<first;i++) cells+=`<td class="empty"></td>`;
      const total=daysIn(m); let col=first;
      for(let d=1;d<=total;d++){
        const dow=new Date(YEAR,m,d).getDay(), dk=dateKey(m,d);
        let inner="";
        if(isSchoolStart(m,d)) inner=`<div class="dn">${d}</div><div class="rt">開學</div>`;
        else if(dow===0) inner=`<div class="dn">${d}</div><div class="rt">休息</div>`;
        else{
          const am=tally[dk+"_am"]||0, pm=tally[dk+"_pm"]||0;
          const va=venueOfKey(dk+"_am"), vp=venueOfKey(dk+"_pm");
          inner=`<div class="dn">${d}</div>
            <div class="mk"><span class="v ${venueClass(va)}">晨</span>${am}</div>
            <div class="mk"><span class="v ${venueClass(vp)}">午</span>${pm}</div>`;
        }
        cells+=`<td>${inner}</td>`; col++; if(col%7===0) cells+=`</tr><tr>`;
      }
      return `<h2>${label} ${YEAR}</h2><table class="cal"><thead><tr>${DOW.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody><tr>${cells}</tr></tbody></table>`;
    }
    const w=window.open("","_blank");
    if(!w){ alert("瀏覽器擋住了列印視窗，請允許彈出視窗後再試。"); return; }
    w.document.write(`<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><title>龍門暑訓出席月曆</title>
      <style>*{margin:0;padding:0;box-sizing:border-box}
      body{font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;color:#0a2228;padding:24px;line-height:1.4}
      h1{font-size:20px;color:#0a4f5e;margin-bottom:4px}.sub{font-size:12px;color:#3c6068;margin-bottom:16px}
      h2{font-size:15px;color:#0a4f5e;margin:18px 0 6px;border-bottom:1.5px solid #cfe6e9;padding-bottom:4px}
      table.cal{width:100%;border-collapse:collapse;table-layout:fixed;margin-bottom:10px}
      .cal th{font-size:11px;color:#3c6068;padding:4px;border:1px solid #e0eef0;background:#f4fafb}
      .cal td{border:1px solid #e0eef0;vertical-align:top;height:64px;padding:3px;font-size:11px}
      .cal td.empty{background:#fafdfd;border:none}
      .dn{font-weight:700;font-size:12px;margin-bottom:2px}
      .mk{font-size:11px;font-weight:700;color:#0a4f5e;display:flex;align-items:center;gap:4px;margin-top:1px}
      .mk .v{font-size:9px;font-weight:700;padding:0 4px;border-radius:3px;color:#fff}
      .v.vl{background:#2f6fb0}.v.vy{background:#e0764f}
      .rt{color:#aab;font-size:10px;font-weight:700;margin-top:8px}
      .legend{font-size:11px;color:#3c6068;margin:6px 0 0}
      .pbtn{margin:14px 0;padding:10px 22px;font-size:14px;font-weight:700;background:#0a4f5e;color:#fff;border:none;border-radius:10px;cursor:pointer}
      @media print{body{padding:0}.noprint{display:none}}</style></head><body>
      <button type="button" class="pbtn noprint" onclick="window.print()">🖨️ 列印 / 另存為 PDF</button>
      <h1>2026 龍門泳隊暑期訓練 · 出席月曆</h1>
      <div class="sub">每格數字為「會出席」人數；晨＝晨訓、午＝午訓；<span style="color:#2f6fb0">藍</span>＝龍門、<span style="color:#e0764f">橘</span>＝永運。</div>
      ${monthBlock(6,"七月")}${monthBlock(7,"八月")}
      <script>window.onload=function(){setTimeout(function(){window.print();},400);};<\/script></body></html>`);
    w.document.close();
  }

  // 2) 匯總版 Excel（一人一列、橫向每天每場次）
  async function exportGrid(){
    const list=activeAll(); if(list.length===0){ alert("名單是空的。"); return; }
    const XLSX=await ensureXLSX();
    // 欄位：基本資料 + 每個訓練日的 晨/午
    const days=[];
    MONTHS.forEach(({m})=>{ const total=daysIn(m); for(let d=1;d<=total;d++){ if(!isTrainingDay(m,d))continue; days.push([m,d]); } });
    // 表頭兩列：第一列日期(跨晨午合併概念，這裡用文字)、第二列 晨/午
    const head1=["序號","姓名","年級","班級","座號","家長信箱1","家長信箱2","七月","八月","合計"];
    const head2=["","","","","","","","","",""];
    days.forEach(([m,d])=>{ const dow=new Date(YEAR,m,d).getDay();
      head1.push(`${m+1}/${d}(${DOW[dow]})`,""); head2.push("晨","午"); });
    head1.push("其他意見"); head2.push("");
    const aoa=[head1,head2];
    list.forEach(s=>{
      const t=tallyResponses(s.responses);
      const row=[s.order,s.name,s.grade,s.cls,s.seat,s.parentEmail||"",s.parentEmail2||"",t.jul,t.aug,t.total];
      days.forEach(([m,d])=>{ const dk=dateKey(m,d);
        row.push(s.responses&&s.responses[dk+"_am"]==="yes"?"✓":"",
                 s.responses&&s.responses[dk+"_pm"]==="yes"?"✓":""); });
      row.push(s.comment||"");
      aoa.push(row);
    });
    const ws=XLSX.utils.aoa_to_sheet(aoa);
    // 合併日期表頭（每個日期跨兩欄）
    const merges=[];
    let c=10; // 第一個日期欄(0-based)：序號..合計共10欄 → index 10
    days.forEach(()=>{ merges.push({s:{r:0,c},e:{r:0,c:c+1}}); c+=2; });
    // 基本欄位上下兩列合併
    [0,1,2,3,4,5,6,7,8,9].forEach(ci=>merges.push({s:{r:0,c:ci},e:{r:1,c:ci}}));
    merges.push({s:{r:0,c},e:{r:1,c}}); // 其他意見
    ws["!merges"]=merges;
    ws["!views"]=[{state:"frozen",xSplit:2,ySplit:2}]; // 凍結前兩欄與表頭兩列
    ws["!cols"]=[{wch:5},{wch:9},{wch:7},{wch:6},{wch:5},{wch:22},{wch:22},{wch:5},{wch:5},{wch:6},
      ...days.flatMap(()=>[{wch:4},{wch:4}]),{wch:30}];
    ws["!autofilter"]={ref:XLSX.utils.encode_range({s:{r:1,c:0},e:{r:aoa.length-1,c:head1.length-1}})};
    const wb=XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb,ws,"暑期出席匯總");
    XLSX.writeFile(wb,`龍門暑訓出席_匯總_${stamp()}.xlsx`);
  }

  // 3) 個人月統計 Excel
  async function exportMonthly(){
    const list=activeAll(); if(list.length===0){ alert("名單是空的。"); return; }
    const XLSX=await ensureXLSX();
    const aoa=[["序號","姓名","年級","班級","座號","家長信箱1","家長信箱2","七月場次","八月場次","合計","龍門場次","永運場次","其他意見"]];
    list.forEach(s=>{ const t=tallyResponses(s.responses);
      aoa.push([s.order,s.name,s.grade,s.cls,s.seat,s.parentEmail||"",s.parentEmail2||"",t.jul,t.aug,t.total,t.long,t.yong,s.comment||""]); });
    const ws=XLSX.utils.aoa_to_sheet(aoa);
    ws["!cols"]=[{wch:5},{wch:9},{wch:7},{wch:6},{wch:5},{wch:22},{wch:22},{wch:9},{wch:9},{wch:7},{wch:9},{wch:9},{wch:30}];
    ws["!views"]=[{state:"frozen",xSplit:2,ySplit:1}];
    ws["!autofilter"]={ref:XLSX.utils.encode_range({s:{r:0,c:0},e:{r:aoa.length-1,c:12}})};
    const wb=XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb,ws,"個人月統計");
    XLSX.writeFile(wb,`龍門暑訓出席_個人月統計_${stamp()}.xlsx`);
  }

  /* ---------- 快速查詢 ---------- */
  function renderQueryPerson(){
    const sel=$("qPersonSel"); const list=activeAll();
    sel.innerHTML=`<option value="">— 請選擇 —</option>`+list.map(s=>`<option value="${s.id}">${esc(s.name)}（${studentMeta(s)}）</option>`).join("");
    $("qPersonResult").innerHTML="";
  }
  function showPersonResult(id){
    const s=activeAll().find(x=>x.id===id); const el=$("qPersonResult");
    if(!s){ el.innerHTML=""; return; }
    const resp=s.responses||{};
    const keys=Object.keys(resp).filter(k=>resp[k]==="yes").sort();
    if(keys.length===0){ el.innerHTML=`<div class="q-empty">${esc(s.name)} 暑期沒有勾選任何出席場次。</div>`; return; }
    const t=tallyResponses(resp);
    let rows="";
    keys.forEach(k=>{ const [date,sess]=k.split("_"); const dt=new Date(date+"T00:00:00");
      rows+=`<tr><td class="d">${date.slice(5).replace("-","/")}</td><td>${WD[dt.getDay()]}</td><td>${SESS_LABEL[sess]}</td><td><span class="vbadge ${venueClass(venueOfKey(k))}">${venueOfKey(k)}</span></td></tr>`; });
    el.innerHTML=`<div class="note" style="margin-bottom:10px">${esc(s.name)}：七月 <b>${t.jul}</b> 場、八月 <b>${t.aug}</b> 場，共 <b>${t.total}</b> 場（龍門 ${t.long}、永運 ${t.yong}）</div>
      <div class="daily"><table><thead><tr><th class="d">日期</th><th>星期</th><th>場次</th><th>地點</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function showDayResult(){
    const date=$("qDayDate").value, sess=$("qDaySess").value;
    const el=$("qDayResult");
    if(!date){ el.innerHTML=`<div class="q-empty">請先選擇日期。</div>`; return; }
    const p=date.split("-"); const m=+p[1]-1, d=+p[2];
    if(!isTrainingDay(m,d)){ el.innerHTML=`<div class="q-empty">這天沒有訓練（休息日或開學日）。</div>`; return; }
    const key=date+"_"+sess;
    const names=activeAll().filter(s=>s.responses&&s.responses[key]==="yes").map(s=>s.name);
    const v=venueOfKey(key);
    el.innerHTML=`<div class="q-sess-block"><div class="q-sess-h">${date.slice(5).replace("-","/")} ${SESS_LABEL[sess]} <span class="vbadge ${venueClass(v)}">${v}</span> <span class="q-cnt">${names.length} 人</span></div>`+
      (names.length? `<div class="q-namelist">${names.map(n=>`<span class="q-name">${esc(n)}</span>`).join("")}</div>` : `<div class="q-empty">這個場次目前沒有人勾選出席。</div>`)+`</div>`;
  }

  /* ════════════════ 學期版 ════════════════ */
  function semVenueOf(dow,sess){
    const wk=(semSetup&&semSetup.week)?semSetup.week:DEFAULT_WEEK_TPL;
    const seg=wk[dow]&&wk[dow][sess]; return (seg&&seg.on)?(seg.venue||""):null; // null = 該場無訓練
  }
  // 載入學期設定
  async function loadSemSetup(){
    semSetup=null;
    try{ const snap=await getDoc(doc(db,"config","semester")); if(snap.exists()) semSetup=snap.data(); }catch(e){}
  }
  // 進入學期模式時刷新（依角色）
  async function refreshSemester(){
    await loadSemSetup();
    if(isAdmin){ renderSemSetupUI(); renderLockUI(); }
    if(isAdmin||isViewer){ renderSemSummary(); }
    loadSemForParent();
    // 管理員/檢視者的學期子分頁可見性
    $("ssubSetup").style.display=isAdmin?"inline-block":"none";
    if(!isAdmin){
      // 非最高管理員（含檢視者、一般家長）一律看不到「學期設定」,只留彙總
      $("ssub-setup").classList.remove("show"); $("ssubSetup").classList.remove("active");
      $("ssubSummary").classList.add("active"); $("ssub-summary").classList.add("show");
    }
  }

  /* ----- 管理員：學期設定 UI ----- */
  function currentWeekTpl(){ return (semSetup&&semSetup.week)?semSetup.week:JSON.parse(JSON.stringify(DEFAULT_WEEK_TPL)); }
  function renderSemSetupUI(){
    if(!isAdmin) return;
    $("semName").value=semSetup?.name||"";
    $("semStart").value=semSetup?.start||"";
    $("semEnd").value=semSetup?.end||"";
    const wk=currentWeekTpl();
    const rows=[1,2,3,4,5,6,0].map(dow=>{
      const d=wk[dow]||{am:{on:false,venue:""},pm:{on:false,venue:""}};
      function seg(sess,label){ const s=d[sess]||{on:false,venue:""};
        return `<span class="tpl-seg">
          <input type="checkbox" data-tpl-on="${dow}_${sess}" ${s.on?"checked":""}>
          <label>${label}</label>
          <input type="text" data-tpl-ven="${dow}_${sess}" placeholder="地點" value="${esc(s.venue||"")}" ${s.on?"":"disabled"} style="${s.on?"":"opacity:.4"}">
        </span>`; }
      return `<div class="tpl-row"><span class="tpl-day">${dow===0?"週日":SEM_WD[dow]}</span>${seg("am","晨訓")}${seg("pm","午訓")}</div>`;
    }).join("");
    $("tplRows").innerHTML=rows;
    // checkbox 連動 enable 地點欄
    $("tplRows").querySelectorAll("[data-tpl-on]").forEach(cb=> cb.addEventListener("change",()=>{
      const ven=$("tplRows").querySelector(`[data-tpl-ven="${cb.dataset.tplOn}"]`);
      ven.disabled=!cb.checked; ven.style.opacity=cb.checked?"1":".4";
      if(cb.checked && !ven.value) ven.value="龍門";
    }));
  }
  async function saveSemSetup(){
    const t=$("semSetupToast");
    if(!isAdmin){ t.className="toast err"; t.textContent="只有最高管理員能修改學期設定。"; return; }
    const name=$("semName").value.trim(), start=$("semStart").value, end=$("semEnd").value;
    if(!name){ t.className="toast err"; t.textContent="請填學期名稱。"; return; }
    if(!start||!end){ t.className="toast err"; t.textContent="請填開始與結束日期。"; return; }
    if(start>end){ t.className="toast err"; t.textContent="結束日期不能早於開始日期。"; return; }
    const week={};
    [0,1,2,3,4,5,6].forEach(dow=>{
      week[dow]={};
      ["am","pm"].forEach(sess=>{
        const cb=$("tplRows").querySelector(`[data-tpl-on="${dow}_${sess}"]`);
        const ven=$("tplRows").querySelector(`[data-tpl-ven="${dow}_${sess}"]`);
        const on=cb?cb.checked:false;
        week[dow][sess]={on, venue:on?((ven.value||"").trim()||"龍門"):""};
      });
    });
    try{
      await setDoc(doc(db,"config","semester"), { name, start, end, week, updatedAt:serverTimestamp() });
      semSetup={name,start,end,week};
      t.className="toast ok"; t.textContent="學期設定已儲存。家長現在可以填寫了。";
      renderSemSummary();
    }catch(e){ t.className="toast err"; t.textContent="儲存失敗："+(e.code||e.message); }
  }

  /* ----- 家長：學期週表填寫 ----- */
  function semActiveStudent(){ return myStudents.find(s=>s.id===semActiveId); }
  function loadSemForParent(){
    // 沒設定學期
    if(!semSetup){ $("semNoSetup").style.display="block"; $("semNoChild").style.display="none"; $("semFillArea").style.display="none"; return; }
    $("semNoSetup").style.display="none";
    if(!myStudents || myStudents.length===0){ $("semNoChild").style.display="block"; $("semFillArea").style.display="none"; return; }
    $("semNoChild").style.display="none"; $("semFillArea").style.display="block";
    if(!semActiveId || !myStudents.find(s=>s.id===semActiveId)) semActiveId=myStudents[0].id;
    $("semPeriodNote").innerHTML=`📅 <b>${esc(semSetup.name)}</b>：${esc(semSetup.start)} ～ ${esc(semSetup.end)}`;
    renderSemStudentChips(); buildSemWeek(); loadSemActiveIntoForm();
  }
  function renderSemStudentChips(){
    $("semStudents").innerHTML=myStudents.map(s=>
      `<button class="stud-chip ${s.id===semActiveId?'active':''}" data-sid="${s.id}" type="button">${esc(s.name)} <small>${studentMeta(s)}</small></button>`
    ).join("");
    $("semStudents").querySelectorAll(".stud-chip").forEach(b=> b.addEventListener("click",()=>switchSemStudent(b.dataset.sid)));
  }
  function buildSemWeek(){
    const el=$("semWeek"); let html="";
    for(let dow=1;dow<=6;dow++){
      const am=semVenueOf(dow,"am"), pm=semVenueOf(dow,"pm");
      if(am===null && pm===null){ html+=`<div class="wcol rest"><div class="wd-h">${SEM_WD[dow]}</div><div class="rest-mini">休息</div></div>`; continue; }
      let pills="";
      [["am","晨"],["pm","午"]].forEach(([sess,short])=>{
        const v=semVenueOf(dow,sess);
        if(v===null){ pills+=`<div class="rest-mini">—</div>`; }
        else{ pills+=`<button class="wpill" data-skey="${dow}_${sess}" type="button"><span class="wtop"><span class="ic"></span>${short}</span><span class="wven ${venueClass(v)}">${esc(v)}</span></button>`; }
      });
      html+=`<div class="wcol"><div class="wd-h">${SEM_WD[dow]}</div>${pills}</div>`;
    }
    el.innerHTML=html;
    el.querySelectorAll(".wpill").forEach(p=> p.addEventListener("click",()=>semToggle(p)));
  }
  function semPaint(p){ const on=semResponses[p.dataset.skey]==="yes"; const ic=p.querySelector(".ic");
    if(on){ p.setAttribute("data-on","1"); ic.textContent="✓"; } else { p.removeAttribute("data-on"); ic.textContent=""; } }
  function semToggle(p){ const k=p.dataset.skey; if(semResponses[k]==="yes")delete semResponses[k]; else semResponses[k]="yes"; semPaint(p); }
  function semRepaint(){ document.querySelectorAll(".wpill").forEach(semPaint); }
  function semQuick(action){
    document.querySelectorAll(".wpill").forEach(p=>{ const k=p.dataset.skey;
      if(action==="clear") delete semResponses[k]; else if(action==="yes") semResponses[k]="yes"; });
    semRepaint();
  }
  function loadSemActiveIntoForm(){
    const s=semActiveStudent(); if(!s)return;
    semResponses=s.semResponses?{...s.semResponses}:{};
    $("semWhoNow").innerHTML=`正在填寫：${esc(s.name)}<small>${studentMeta(s)}</small>`;
    $("semComment").value=s.semComment||"";
    $("semToast").className="toast"; $("semToast").textContent="";
    semRepaint();
    applySemLock(s);
  }
  function applySemLock(s){
    const editable=canParentEdit(s,"semester");
    document.querySelectorAll("#semWeek .wpill").forEach(p=>{ p.style.pointerEvents=editable?"":"none"; p.style.opacity=editable?"":".55"; });
    $("semSubmitBtn").disabled=!editable; $("semSubmitBtn").style.opacity=editable?"":".5";
    $("semAllYes").style.display=editable?"":"none"; $("semClear").style.display=editable?"":"none";
    $("semComment").disabled=!editable;
    const banner=$("semLockBanner"); if(banner) banner.style.display=editable?"none":"block";
  }
  function switchSemStudent(id){
    if(id===semActiveId)return;
    const s=semActiveStudent(); if(s){ s.semResponses={...semResponses}; s.semComment=$("semComment").value.trim(); }
    semActiveId=id; renderSemStudentChips(); loadSemActiveIntoForm();
  }
  async function semSubmit(){
    const t=$("semToast"); const s=semActiveStudent(); if(!s)return;
    s.semResponses={...semResponses}; s.semComment=$("semComment").value.trim();
    if(Object.keys(semResponses).length===0){ t.className="toast err"; t.textContent="請至少勾選一個固定出席的場次再儲存。"; return; }
    try{
      await updateDoc(doc(db,"students",s.id), { semResponses:{...semResponses}, semComment:s.semComment, semUpdatedAt:serverTimestamp() });
      t.className="toast ok"; t.textContent=`已儲存「${s.name}」的每週常規，共 ${Object.keys(semResponses).length} 個固定場次。`;
    }catch(e){ t.className="toast err"; t.textContent="儲存失敗："+(e.code||e.message); }
  }
  function semPrint(){
    const s=semActiveStudent(); if(!s)return;
    const resp={...semResponses};
    if(Object.keys(resp).length===0){ const t=$("semToast"); t.className="toast err"; t.textContent="目前沒有勾選任何場次，請先勾選再列印。"; return; }
    let rows="";
    for(let dow=1;dow<=6;dow++){
      const am=semVenueOf(dow,"am"), pm=semVenueOf(dow,"pm");
      if(am===null&&pm===null) continue;
      function cell(sess){ const v=semVenueOf(dow,sess); if(v===null) return '<td class="no">—</td>';
        return resp[dow+"_"+sess]==="yes" ? `<td class="mk"><b>✓ ${esc(v)}</b></td>` : '<td class="no">—</td>'; }
      rows+=`<tr><td class="dn">${SEM_WD[dow]}</td>${cell("am")}${cell("pm")}</tr>`;
    }
    const w=window.open("","_blank"); if(!w){ const t=$("semToast"); t.className="toast err"; t.textContent="瀏覽器擋住列印視窗，請允許彈出視窗。"; return; }
    w.document.write(`<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><title>${esc(s.name)} 學期訓練每週常規</title>
      <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;color:#0a2228;padding:24px;line-height:1.5}
      h1{font-size:20px;color:#0a4f5e;margin-bottom:4px}.info{font-size:13px;color:#3c6068;margin-bottom:4px}
      .sum{font-size:13px;margin:10px 0 16px;padding:9px 12px;background:#eef9fa;border-left:3px solid #13a3b8;border-radius:0 6px 6px 0}
      table{width:100%;border-collapse:collapse;max-width:480px}th,td{border:1px solid #e0eef0;padding:9px;text-align:center;font-size:13px}
      th{background:#f4fafb;color:#0a4f5e}td.dn{font-weight:700;background:#fafdfd}td.mk{background:#e4f6f2;color:#0a6b60;font-weight:700}td.no{color:#c2cdcf}
      .pbtn{margin:16px 0;padding:10px 22px;font-size:14px;font-weight:700;background:#0a4f5e;color:#fff;border:none;border-radius:10px;cursor:pointer}
      @media print{body{padding:0}.noprint{display:none}}</style></head><body>
      <button type="button" class="pbtn noprint" onclick="window.print()">🖨️ 列印 / 另存為 PDF</button>
      <h1>${esc(semSetup?semSetup.name:"學期訓練")} · 每週訓練常規</h1>
      <div class="info">學員：${esc(s.name)}${studentMeta(s)?" ｜ "+studentMeta(s):""}</div>
      <div class="info">學期期間：${esc(semSetup?semSetup.start:"")} ～ ${esc(semSetup?semSetup.end:"")}</div>
      <div class="sum">下表為「每週固定出席」的常規，整學期每週適用。實際特例請見備註。</div>
      <table><thead><tr><th>星期</th><th>晨訓</th><th>午訓</th></tr></thead><tbody>${rows}</tbody></table>
      ${s.semComment?`<div class="sum" style="margin-top:14px">備註：${esc(s.semComment)}</div>`:""}
      <script>window.onload=function(){setTimeout(function(){window.print();},400);};<\/script></body></html>`);
    w.document.close();
  }

  /* ----- 管理員：學期彙總 ----- */
  function semActiveAll(){ return allStudents.filter(s=>s.active!==false); }
  function semTally(resp){ return Object.values(resp||{}).filter(v=>v==="yes").length; }
  function renderSemSummary(){
    const list=semActiveAll();
    const filled=list.filter(s=>s.semResponses&&Object.keys(s.semResponses).length>0);
    let slots=0; list.forEach(s=>{ slots+=semTally(s.semResponses); });
    $("semStatRow").innerHTML=`
      <div class="stat"><div class="num">${list.length}</div><div class="lbl">在籍學員</div></div>
      <div class="stat"><div class="num">${filled.length}</div><div class="lbl">已填學期常規</div></div>
      <div class="stat" style="background:#fdeeea;border-color:#f4d2c8"><div class="num" style="color:#c0392b">${list.length-filled.length}</div><div class="lbl">尚未填寫</div></div>
      <div class="stat"><div class="num">${slots}</div><div class="lbl">固定出席場次總數</div></div>`;
    const unfilled=list.filter(s=>!(s.semResponses&&Object.keys(s.semResponses).length>0));
    const ub=$("semUnfilledBox");
    if(list.length===0){ ub.innerHTML=""; }
    else if(unfilled.length===0){ ub.innerHTML=`<div class="note" style="border-left-color:#0f9d8f;background:#e4f6f2">🎉 全部都填好學期常規了！</div>`; }
    else{ ub.innerHTML=`<div class="note" style="border-left-color:#e0764f;background:#fdeeea">⏳ 還有 <b>${unfilled.length}</b> 位尚未填：${unfilled.map(s=>esc(s.name)).join("、")}</div>`; }
    // 名單
    const rel=$("semRoster");
    if(list.length===0){ rel.innerHTML=`<div class="empty-state"><div class="big">🏊</div>名單是空的，請先在「暑期訓練 → 名單與家長綁定」匯入名單。</div>`; }
    else{
      rel.innerHTML=list.map(s=>{
        const n=semTally(s.semResponses); const filledY=s.semResponses&&Object.keys(s.semResponses).length>0;
        const cmt=s.semComment?`<div class="cmt">💬 ${esc(s.semComment)}</div>`:"";
        return `<div class="person"><div class="avatar">${s.order}</div>
          <div class="info"><div class="nm">${esc(s.name)} <small style="font-weight:500;color:var(--ink-soft)">${studentMeta(s)}</small></div>
            <div class="tm">${filledY?`每週固定 ${n} 場`:"<span style='color:#c47'>尚未填寫</span>"}</div></div>
          ${cmt}</div>`;
      }).join("");
    }
    // 每週人數表
    const wel=$("semWeekly");
    if(!semSetup){ wel.innerHTML=`<div class="empty-state">尚未設定學期</div>`; }
    else{
      const tally={}; list.forEach(s=>Object.entries(s.semResponses||{}).forEach(([k,v])=>{ if(v==="yes")tally[k]=(tally[k]||0)+1; }));
      let html=`<table><thead><tr><th class="d">星期</th><th>晨訓 🌅</th><th>午訓 🌇</th></tr></thead><tbody>`;
      for(let dow=1;dow<=6;dow++){
        const am=semVenueOf(dow,"am"), pm=semVenueOf(dow,"pm");
        if(am===null&&pm===null) continue;
        function cell(sess){ const v=semVenueOf(dow,sess); if(v===null) return `<td>—</td>`;
          const c=tally[dow+"_"+sess]||0; return `<td><span class="mini ${c?'has':'zero'}">${c}</span><span class="vbadge ${venueClass(v)}">${esc(v)}</span></td>`; }
        html+=`<tr><td class="d">${SEM_WD[dow]}</td>${cell("am")}${cell("pm")}</tr>`;
      }
      html+=`</tbody></table>`; wel.innerHTML=html;
    }
  }
  // CSV 下載（含 UTF-8 BOM,Excel 開中文不亂碼）
  function csvEscape(v){ v=String(v==null?"":v); return /[",\n\r]/.test(v) ? '"'+v.replace(/"/g,'""')+'"' : v; }
  function download(filename, rows){
    const csv="\uFEFF"+rows.map(r=>r.map(csvEscape).join(",")).join("\r\n");
    const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url; a.download=filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function semExportDetail(){
    const list=semActiveAll(); if(list.length===0){ alert("名單是空的。"); return; }
    const rows=[["序號","姓名","座號","年級","家長信箱1","家長信箱2","星期","場次","地點","備註"]];
    list.forEach(s=>{ let first=true;
      Object.keys(s.semResponses||{}).forEach(k=>{ if(s.semResponses[k]!=="yes")return;
        const [dow,sess]=k.split("_"); const v=semVenueOf(+dow,sess)||"";
        rows.push([s.order,s.name,s.seat,s.grade,s.parentEmail||"",s.parentEmail2||"",SEM_WD[+dow],SESS_LABEL[sess],v,first?(s.semComment||""):""]); first=false; }); });
    download(`龍門學期常規_明細_${stamp()}.csv`,rows);
  }
  function semExportWeekly(){
    const list=semActiveAll(); if(list.length===0){ alert("名單是空的。"); return; }
    if(!semSetup){ alert("尚未設定學期。"); return; }
    const tally={}; list.forEach(s=>Object.entries(s.semResponses||{}).forEach(([k,v])=>{ if(v==="yes")tally[k]=(tally[k]||0)+1; }));
    const rows=[["星期","場次","地點","固定出席人數"]];
    for(let dow=1;dow<=6;dow++){ ["am","pm"].forEach(sess=>{ const v=semVenueOf(dow,sess); if(v===null)return;
      rows.push([SEM_WD[dow],SESS_LABEL[sess],v,tally[dow+"_"+sess]||0]); }); }
    download(`龍門學期常規_每週彙總_${stamp()}.csv`,rows);
  }
  function semExportMatrix(){
    // 打勾表：一人一列,欄位依 星期×場次 排列（只列有訓練的場次）
    const list=semActiveAll(); if(list.length===0){ alert("名單是空的。"); return; }
    if(!semSetup){ alert("尚未設定學期。"); return; }
    // 建欄位清單（週一晨 → 週六午,只含有開訓的場次）
    const cols=[];
    for(let dow=1;dow<=6;dow++){ ["am","pm"].forEach(sess=>{ const v=semVenueOf(dow,sess);
      if(v!==null) cols.push({ key:dow+"_"+sess, label:`${SEM_WD[dow]}${SESS_LABEL[sess]}(${v})` }); }); }
    const header=["序號","姓名","座號","年級",...cols.map(c=>c.label),"固定場次數","備註"];
    const rows=[header];
    list.forEach(s=>{
      const r=s.semResponses||{};
      const marks=cols.map(c=> r[c.key]==="yes" ? "✓" : "" );
      const cnt=marks.filter(x=>x).length;
      rows.push([s.order,s.name,s.seat||"",s.grade||"",...marks,cnt,s.semComment||""]);
    });
    // 底部加每場次合計列
    const totals=cols.map(c=> list.filter(s=>(s.semResponses||{})[c.key]==="yes").length );
    rows.push(["","合計","","",...totals,"",""]);
    download(`龍門學期常規_打勾表_${stamp()}.csv`,rows);
  }

  /* ════════════════ 寒假版（逐日勾選，比照暑期） ════════════════ */
  // config/winter：{ name, start, end, days:{ "YYYY-MM-DD":{ am:{on,venue}, pm:{on,venue}, note } } }
  // 學生欄位：winterResponses（key = "2027-01-21_am"）、winterComment、winterUpdatedAt；特例 unlockWinter；開關 config/locks.winterOpen
  const WIN_DEFAULT={ name:"2027 寒假訓練", start:"2027-01-21", end:"2027-02-10",
    off:{ "2027-02-05":"春節停練","2027-02-06":"春節停練","2027-02-07":"春節停練","2027-02-08":"春節停練","2027-02-09":"春節停練" } };
  const MONTH_CN=["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"];
  const MONTH_EN=["January","February","March","April","May","June","July","August","September","October","November","December"];
  let winSetup=null;            // 讀自 Firestore
  let winDraft=null;            // 管理員設定畫面的草稿（days）
  let winActiveId=null, winResponses={};

  const parseDK=dk=>{ const p=dk.split("-"); return new Date(+p[0],+p[1]-1,+p[2]); };
  const toDK=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const mdOf=dk=>{ const d=parseDK(dk); return `${d.getMonth()+1}/${d.getDate()}`; };
  function winDatesBetween(start,end){
    const out=[]; if(!start||!end||start>end) return out;
    const d=parseDK(start), e=parseDK(end); let guard=0;
    while(d<=e && guard<400){ out.push(toDK(d)); d.setDate(d.getDate()+1); guard++; }
    return out;
  }
  // 新日期的預設：依學期每週模板（沒設定就用預設模板），週日休息，春節日期停練
  function winDefaultDay(dk){
    const dow=parseDK(dk).getDay();
    const wk=(semSetup&&semSetup.week)?semSetup.week:DEFAULT_WEEK_TPL;
    const t=wk[dow]||{am:{on:false,venue:""},pm:{on:false,venue:""}};
    const offNote=WIN_DEFAULT.off[dk];
    const mk=s=>({ on: !offNote && !!(t[s]&&t[s].on), venue: (t[s]&&t[s].venue)||"龍門" });
    return { am:mk("am"), pm:mk("pm"), note: offNote || (dow===0?"休息":"") };
  }
  function winBuildDays(start,end,existing){
    const days={};
    winDatesBetween(start,end).forEach(dk=>{ days[dk]=(existing&&existing[dk])?JSON.parse(JSON.stringify(existing[dk])):winDefaultDay(dk); });
    return days;
  }
  function winDays(){ return (winSetup&&winSetup.days)||{}; }
  function winDayKeys(){ return Object.keys(winDays()).sort(); }
  function winVenueOf(dk,sess){ const d=winDays()[dk]; const s=d&&d[sess]; return (s&&s.on)?(s.venue||"龍門"):null; }   // null = 該場停練
  function winVenueOfKey(key){ const i=key.indexOf("_"); return winVenueOf(key.slice(0,i), key.slice(i+1)); }
  function winIsTrainingDay(dk){ return winVenueOf(dk,"am")!==null || winVenueOf(dk,"pm")!==null; }
  function winSessionKeys(){ const out=[]; winDayKeys().forEach(dk=>["am","pm"].forEach(s=>{ if(winVenueOf(dk,s)!==null) out.push(dk+"_"+s); })); return out; }
  function winMonths(){ const out=[], seen={};
    winDayKeys().forEach(dk=>{ const d=parseDK(dk), k=d.getFullYear()+"-"+d.getMonth(); if(!seen[k]){ seen[k]=1; out.push({y:d.getFullYear(), m:d.getMonth()}); } });
    return out; }
  function winVenues(){ const set=[]; winSessionKeys().forEach(k=>{ const v=winVenueOfKey(k); if(!set.includes(v)) set.push(v); });
    return set.sort((a,b)=>a==="龍門"?-1:b==="龍門"?1:a.localeCompare(b)); }
  // 只計「目前開訓」的場次：管理員事後停練的場次自動不算，恢復後自動回來
  function winTally(resp){
    const t={total:0, am:0, pm:0, byMonth:{}, byVenue:{}};
    Object.keys(resp||{}).forEach(k=>{ if(resp[k]!=="yes") return; const v=winVenueOfKey(k); if(v===null) return;
      t.total++; const i=k.indexOf("_"); t[k.slice(i+1)]++;
      const mm=+k.split("-")[1]; t.byMonth[mm]=(t.byMonth[mm]||0)+1; t.byVenue[v]=(t.byVenue[v]||0)+1; });
    return t;
  }
  function winFilled(s){ return !!s.winterUpdatedAt || Object.keys(s.winterResponses||{}).length>0; }
  // 停練摘要（連續同原因合併），例：春節停練 2/5～2/9
  function winOffSummary(){
    const keys=winDayKeys(), groups=[];
    keys.forEach(dk=>{ if(winIsTrainingDay(dk)) return; const note=(winDays()[dk].note||"").trim();
      if(note==="休息") return;
      const label=note||"停練"; const last=groups[groups.length-1];
      const prev=new Date(parseDK(dk)); prev.setDate(prev.getDate()-1);
      if(last && last.label===label && last.end===toDK(prev)){ last.end=dk; } else groups.push({label,start:dk,end:dk}); });
    return groups.map(g=>`${esc(g.label)} ${mdOf(g.start)}${g.end!==g.start?"～"+mdOf(g.end):""}`).join("、");
  }
  // 依週切出月曆格子（只保留含寒假日期的週）
  function winMonthWeeks(y,m){
    const days=winDays(), cells=[], first=new Date(y,m,1).getDay(), total=new Date(y,m+1,0).getDate();
    for(let i=0;i<first;i++) cells.push(null);
    for(let d=1;d<=total;d++) cells.push(`${y}-${pad(m+1)}-${pad(d)}`);
    while(cells.length%7) cells.push(null);
    const weeks=[];
    for(let i=0;i<cells.length;i+=7){ const wk=cells.slice(i,i+7); if(wk.some(dk=>dk&&days[dk])) weeks.push(wk); }
    return weeks;
  }
  // 螢幕月曆（家長填寫與代改出席共用）
  function winCalendarHtml(keyAttr, withQuick){
    const days=winDays(); let out="";
    winMonths().forEach(({y,m})=>{
      out+=`<div class="month"><div class="month-h">${MONTH_CN[m]} <em>${MONTH_EN[m]} ${y}</em>${withQuick?`<span class="mq"><button type="button" class="qbtn mini-q yes-q" data-wq-month="${y}-${pad(m+1)}">本月全部出席</button></span>`:""}</div>`;
      out+=`<div class="dow">`+DOW.map((d,i)=>`<div class="${i===0?'sun-h':''}">${d}</div>`).join("")+`</div><div class="grid">`;
      winMonthWeeks(y,m).forEach(wk=>wk.forEach(dk=>{
        if(!dk){ out+=`<div class="cell empty"></div>`; return; }
        const dd=parseDK(dk), dow=dd.getDay(), info=days[dk];
        const dh=`<div class="date">${dd.getDate()}<span class="wd">${WD[dow]}</span></div>`;
        if(!info){ out+=`<div class="cell out">${dh}</div>`; return; }
        if(!winIsTrainingDay(dk)){ out+=`<div class="cell rest">${dh}<div class="rest-tag">${esc(info.note||(dow===0?"休息":"停練"))}</div></div>`; return; }
        let pills="";
        ["am","pm"].forEach(sess=>{ const v=winVenueOf(dk,sess);
          if(v===null){ pills+=`<div class="pill-off">${SESS_SHORT[sess]} 停</div>`; return; }
          pills+=`<button class="pill" ${keyAttr}="${dk}_${sess}" type="button"><span class="top"><span class="ic"></span>${SESS_SHORT[sess]}</span><span class="venue ${venueClass(v)}">${esc(v)}</span></button>`; });
        out+=`<div class="cell">${dh}<div class="sess">${pills}</div></div>`;
      }));
      out+=`</div></div>`;
    });
    return out;
  }
  // 列印用月曆表格（cellFn 回傳每個寒假日期格的內容）
  function winPrintTables(cellFn){
    const days=winDays(); let out="";
    winMonths().forEach(({y,m})=>{
      const rows=winMonthWeeks(y,m).map(wk=>"<tr>"+wk.map(dk=>{
        if(!dk) return `<td class="empty"></td>`;
        const dd=parseDK(dk);
        if(!days[dk]) return `<td class="out"><div class="dn">${dd.getDate()}</div></td>`;
        return `<td>${cellFn(dk,days[dk],dd)}</td>`; }).join("")+"</tr>").join("");
      out+=`<h2>${MONTH_CN[m]} ${y}</h2><table class="cal"><thead><tr>${DOW.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>`;
    });
    return out;
  }
  const WIN_PRINT_CSS=`*{box-sizing:border-box;margin:0;padding:0}
    body{font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;color:#0a2228;padding:24px;line-height:1.5}
    h1{font-size:21px;color:#0a4f5e;margin-bottom:4px}.info,.sub{font-size:13px;color:#3c6068;margin-bottom:6px}
    .sum{font-size:13px;margin:10px 0 16px;padding:9px 12px;background:#eef9fa;border-left:3px solid #13a3b8;border-radius:0 6px 6px 0}
    h2{font-size:16px;color:#0a4f5e;margin:18px 0 6px;border-bottom:1.5px solid #cfe6e9;padding-bottom:4px}
    table.cal{width:100%;border-collapse:collapse;table-layout:fixed;margin-bottom:8px}
    .cal th{font-size:11px;color:#3c6068;padding:4px;border:1px solid #e0eef0;background:#f4fafb}
    .cal td{border:1px solid #e0eef0;vertical-align:top;height:64px;padding:3px;font-size:11px}
    .cal td.empty{background:#fafdfd;border:none}.cal td.out{background:#fafdfd;color:#c8d2d4}
    .dn{font-weight:700;font-size:12px;margin-bottom:2px}
    .mk{font-size:10px;font-weight:700;color:#0a6b60;background:#e4f6f2;border-radius:3px;padding:1px 3px;margin-top:2px}
    .ct{font-size:11px;font-weight:700;color:#0a4f5e;display:flex;align-items:center;gap:4px;margin-top:1px}
    .ct .v{font-size:9px;font-weight:700;padding:0 4px;border-radius:3px;color:#fff}.v.vl{background:#2f6fb0}.v.vy{background:#e0764f}
    .no{color:#c2cdcf;font-size:11px}.rt{color:#aab;font-size:10px;font-weight:700;margin-top:6px}
    .foot{margin-top:16px;font-size:11px;color:#8aa}
    .pbtn{margin:14px 0;padding:10px 22px;font-size:14px;font-weight:700;background:#0a4f5e;color:#fff;border:none;border-radius:10px;cursor:pointer}
    @media print{body{padding:0}.noprint{display:none}}`;
  function winStatCards(t){
    let h=`<div class="mystat"><div class="num">${t.total}</div><div class="lbl">寒假出席場次</div></div>`;
    winMonths().forEach(({m})=>{ h+=`<div class="mystat"><div class="num">${t.byMonth[m+1]||0}</div><div class="lbl">${MONTH_CN[m]}場次</div></div>`; });
    winVenues().forEach(v=>{ h+=`<div class="mystat ${v==="龍門"?"long":"yong"}"><div class="num">${t.byVenue[v]||0}</div><div class="lbl">在${esc(v)}場次</div></div>`; });
    return h;
  }

  /* ----- 載入與模式切換 ----- */
  async function loadWinSetup(){
    winSetup=null;
    try{ const snap=await getDoc(doc(db,"config","winter")); if(snap.exists()) winSetup=snap.data(); }catch(e){}
  }
  async function refreshWinter(){
    if(!semSetup) await loadSemSetup();      // 新日期的預設地點沿用學期每週模板
    await loadWinSetup();
    if(isAdmin){ renderWinSetupUI(); renderLockUI(); }
    if(isAdmin||isViewer){ renderWinSummary(); }
    loadWinForParent();
    $("wsubSetup").style.display=isAdmin?"inline-block":"none";
    if(!isAdmin){
      $("wsub-setup").classList.remove("show"); $("wsubSetup").classList.remove("active");
      $("wsubSummary").classList.add("active"); $("wsub-summary").classList.add("show");
    }
  }

  /* ----- 管理員：寒假設定（逐日） ----- */
  function renderWinSetupUI(){
    if(!isAdmin) return;
    const base=winSetup||{ name:WIN_DEFAULT.name, start:WIN_DEFAULT.start, end:WIN_DEFAULT.end, days:null };
    $("winName").value=base.name||""; $("winStart").value=base.start||""; $("winEnd").value=base.end||"";
    winDraft=winBuildDays(base.start, base.end, base.days);
    $("winSetupStatus").innerHTML=winSetup?"":`<div class="note" style="border-left-color:#e0764f;background:#fdeeea;margin:0 0 14px">尚未儲存：下方已依 ${mdOf(WIN_DEFAULT.start)}～${mdOf(WIN_DEFAULT.end)}、春節 2/5～2/9 停練預先排好，確認無誤後按「儲存寒假設定」，家長才能開始填寫。</div>`;
    renderWinDayRows();
  }
  function updateWinCount(){
    const keys=Object.keys(winDraft||{}); let days=0, am=0, pm=0;
    keys.forEach(dk=>{ const d=winDraft[dk]; if(d.am.on) am++; if(d.pm.on) pm++; if(d.am.on||d.pm.on) days++; });
    $("winSetupCount").textContent=keys.length?`共 ${keys.length} 天：開訓 ${days} 天、${am+pm} 場（晨 ${am}、午 ${pm}）；休息／停練 ${keys.length-days} 天`:"";
  }
  function renderWinDayRows(){
    const el=$("winDayRows"); const keys=Object.keys(winDraft||{}).sort();
    if(keys.length===0){ el.innerHTML=`<div class="q-empty">請先填寫起訖日，再按「依起訖日更新天數」。</div>`; updateWinCount(); return; }
    el.innerHTML=keys.map(dk=>{ const d=winDraft[dk], dt=parseDK(dk), allOff=!d.am.on&&!d.pm.on;
      const seg=(sess,label)=>`<span class="tpl-seg">
          <input type="checkbox" data-wd-on="${dk}_${sess}" ${d[sess].on?"checked":""}>
          <label>${label}</label>
          <input type="text" data-wd-ven="${dk}_${sess}" placeholder="地點" value="${esc(d[sess].venue||"")}" ${d[sess].on?"":"disabled"} style="${d[sess].on?"":"opacity:.4"}">
        </span>`;
      return `<div class="tpl-row${allOff?" off":""}">
        <span class="tpl-day">${dt.getMonth()+1}/${dt.getDate()}<small>${WD[dt.getDay()]}</small></span>
        ${seg("am","晨訓")}${seg("pm","午訓")}
        <input type="text" class="wd-note" data-wd-note="${dk}" placeholder="停練原因（選填）" value="${esc(d.note||"")}">
        <button type="button" class="iconbtn toggle" data-wd-allday="${dk}">${allOff?"恢復開訓":"整天停練"}</button>
      </div>`; }).join("");
    el.querySelectorAll("[data-wd-on]").forEach(cb=>cb.addEventListener("change",()=>{
      const i=cb.dataset.wdOn.indexOf("_"), dk=cb.dataset.wdOn.slice(0,i), sess=cb.dataset.wdOn.slice(i+1);
      winDraft[dk][sess].on=cb.checked;
      if(cb.checked && !winDraft[dk][sess].venue) winDraft[dk][sess].venue="龍門";
      renderWinDayRows(); }));
    el.querySelectorAll("[data-wd-ven]").forEach(inp=>inp.addEventListener("input",()=>{
      const i=inp.dataset.wdVen.indexOf("_"); winDraft[inp.dataset.wdVen.slice(0,i)][inp.dataset.wdVen.slice(i+1)].venue=inp.value; }));
    el.querySelectorAll("[data-wd-note]").forEach(inp=>inp.addEventListener("input",()=>{ winDraft[inp.dataset.wdNote].note=inp.value; }));
    el.querySelectorAll("[data-wd-allday]").forEach(b=>b.addEventListener("click",()=>{
      const d=winDraft[b.dataset.wdAllday];
      if(!d.am.on&&!d.pm.on){ d.am.on=true; d.pm.on=true; d.am.venue=d.am.venue||"龍門"; d.pm.venue=d.pm.venue||"龍門"; d.note=""; }
      else { d.am.on=false; d.pm.on=false; }
      renderWinDayRows(); }));
    updateWinCount();
  }
  function winRegen(){
    const t=$("winSetupToast"), start=$("winStart").value, end=$("winEnd").value;
    if(!start||!end){ t.className="toast err"; t.textContent="請先填開始與結束日期。"; return; }
    if(start>end){ t.className="toast err"; t.textContent="結束日期不能早於開始日期。"; return; }
    if(winDatesBetween(start,end).length>62){ t.className="toast err"; t.textContent="寒假區間最多 62 天。"; return; }
    winDraft=winBuildDays(start,end,winDraft);   // 已調整過的日期保留，新日期套預設
    t.className="toast"; t.textContent="";
    renderWinDayRows();
  }
  async function saveWinSetup(){
    const t=$("winSetupToast");
    if(!isAdmin){ t.className="toast err"; t.textContent="只有最高管理員能修改寒假設定。"; return; }
    const name=$("winName").value.trim(), start=$("winStart").value, end=$("winEnd").value;
    if(!name){ t.className="toast err"; t.textContent="請填寒假名稱。"; return; }
    if(!start||!end){ t.className="toast err"; t.textContent="請填開始與結束日期。"; return; }
    if(start>end){ t.className="toast err"; t.textContent="結束日期不能早於開始日期。"; return; }
    if(winDatesBetween(start,end).length>62){ t.className="toast err"; t.textContent="寒假區間最多 62 天。"; return; }
    winDraft=winBuildDays(start,end,winDraft);   // 起訖日改過但沒按更新時，自動對齊
    const days={};
    Object.keys(winDraft).sort().forEach(dk=>{ const d=winDraft[dk];
      days[dk]={ am:{on:!!d.am.on, venue:String(d.am.venue||"").trim()||"龍門"},
                 pm:{on:!!d.pm.on, venue:String(d.pm.venue||"").trim()||"龍門"},
                 note:String(d.note||"").trim() }; });
    try{
      await setDoc(doc(db,"config","winter"), { name, start, end, days, updatedAt:serverTimestamp() });
      winSetup={name,start,end,days}; winDraft=JSON.parse(JSON.stringify(days));
      $("winSetupStatus").innerHTML="";
      t.className="toast ok"; t.textContent="寒假設定已儲存，家長現在可以填寫了。";
      renderWinDayRows(); renderWinSummary(); loadWinForParent();
    }catch(e){ t.className="toast err"; t.textContent="儲存失敗："+(e.code||e.message); }
  }

  /* ----- 家長：寒假逐日填寫 ----- */
  function winActiveStudent(){ return myStudents.find(s=>s.id===winActiveId); }
  function loadWinForParent(){
    if(!winSetup){ $("winNoSetup").style.display="block"; $("winNoChild").style.display="none"; $("winFillArea").style.display="none"; return; }
    $("winNoSetup").style.display="none";
    if(!myStudents || myStudents.length===0){ $("winNoChild").style.display="block"; $("winFillArea").style.display="none"; return; }
    $("winNoChild").style.display="none"; $("winFillArea").style.display="block";
    if(!winActiveId || !myStudents.find(s=>s.id===winActiveId)) winActiveId=myStudents[0].id;
    const off=winOffSummary();
    $("winPeriodNote").innerHTML=`📅 <b>${esc(winSetup.name||"寒假訓練")}</b>：${mdOf(winSetup.start)} ～ ${mdOf(winSetup.end)}${off?`（${off}）`:""}`;
    renderWinStudentChips(); buildWinCalendars(); loadWinActiveIntoForm();
  }
  function renderWinStudentChips(){
    $("winStudents").innerHTML=myStudents.map(s=>
      `<button class="stud-chip ${s.id===winActiveId?'active':''}" data-wid="${s.id}" type="button">${esc(s.name)} <small>${studentMeta(s)}</small></button>`
    ).join("");
    $("winStudents").querySelectorAll(".stud-chip").forEach(b=> b.addEventListener("click",()=>switchWinStudent(b.dataset.wid)));
  }
  function buildWinCalendars(){
    const root=$("winCalendars"); root.innerHTML=winCalendarHtml("data-wkey",true);
    root.querySelectorAll(".pill").forEach(p=>p.addEventListener("click",()=>winToggle(p)));
    root.querySelectorAll("[data-wq-month]").forEach(b=>b.addEventListener("click",()=>winQuick("yes",b.dataset.wqMonth)));
  }
  function winPaint(p){ const on=winResponses[p.dataset.wkey]==="yes"; const ic=p.querySelector(".ic");
    if(on){ p.setAttribute("data-on","1"); ic.textContent="✓"; } else { p.removeAttribute("data-on"); ic.textContent=""; } }
  function winToggle(p){ const k=p.dataset.wkey; if(winResponses[k]==="yes")delete winResponses[k]; else winResponses[k]="yes"; winPaint(p); updateWinMyStats(); }
  function winRepaint(){ document.querySelectorAll("#winCalendars .pill").forEach(winPaint); }
  function winQuick(action, ym){
    if(action==="clear"){ winResponses={}; }
    else document.querySelectorAll("#winCalendars .pill").forEach(p=>{ const k=p.dataset.wkey; if(ym && !k.startsWith(ym)) return; winResponses[k]="yes"; });
    winRepaint(); updateWinMyStats();
  }
  function updateWinMyStats(){ $("winMyStats").innerHTML=winStatCards(winTally(winResponses)); }
  function loadWinActiveIntoForm(){
    const s=winActiveStudent(); if(!s) return;
    winResponses=s.winterResponses?{...s.winterResponses}:{};
    $("winWhoNow").innerHTML=`正在填寫：${esc(s.name)}<small>${studentMeta(s)}</small>`;
    $("winComment").value=s.winterComment||"";
    $("winToast").className="toast"; $("winToast").textContent="";
    winRepaint(); updateWinMyStats();
    applyWinLock(s);
  }
  function applyWinLock(s){
    const editable=canParentEdit(s,"winter");
    document.querySelectorAll("#winCalendars .pill, #winCalendars .mini-q").forEach(p=>{ p.style.pointerEvents=editable?"":"none"; p.style.opacity=editable?"":".55"; });
    $("winSubmitBtn").disabled=!editable; $("winSubmitBtn").style.opacity=editable?"":".5";
    $("winAllYes").style.display=editable?"":"none"; $("winClear").style.display=editable?"":"none";
    $("winComment").disabled=!editable;
    $("winLockBanner").style.display=editable?"none":"block";
  }
  function switchWinStudent(id){
    if(id===winActiveId) return;
    const s=winActiveStudent(); if(s){ s.winterResponses={...winResponses}; s.winterComment=$("winComment").value.trim(); }
    winActiveId=id; renderWinStudentChips(); loadWinActiveIntoForm();
  }
  async function winSubmit(){
    const t=$("winToast"); const s=winActiveStudent(); if(!s) return;
    const valid=new Set(winSessionKeys()), clean={};
    Object.keys(winResponses).forEach(k=>{ if(winResponses[k]==="yes" && valid.has(k)) clean[k]="yes"; });
    const comment=$("winComment").value.trim();
    if(Object.keys(clean).length===0 && !confirm(`「${s.name}」目前沒有勾選任何場次。\n\n確定整個寒假都不參加嗎？按「確定」會照樣儲存。`)) return;
    try{
      await updateDoc(doc(db,"students",s.id), { winterResponses:clean, winterComment:comment, winterUpdatedAt:serverTimestamp() });
      winResponses={...clean}; s.winterResponses={...clean}; s.winterComment=comment; s.winterUpdatedAt=Date.now();
      const a=allStudents.find(x=>x.id===s.id); if(a){ a.winterResponses={...clean}; a.winterComment=comment; a.winterUpdatedAt=Date.now(); renderWinSummary(); }
      const tt=winTally(clean);
      t.className="toast ok"; t.textContent=tt.total>0?`已儲存「${s.name}」：寒假共 ${tt.total} 場（晨 ${tt.am}、午 ${tt.pm}）。`:`已儲存「${s.name}」：寒假不參加。`;
    }catch(e){ t.className="toast err"; t.textContent="儲存失敗："+(e.code||e.message); }
  }
  function winPrint(){
    const s=winActiveStudent(); if(!s) return;
    const resp={...winResponses}, t=winTally(resp);
    if(t.total===0){ const tt=$("winToast"); tt.className="toast err"; tt.textContent="這位學員目前沒有勾選任何出席場次，請先勾選再列印。"; return; }
    const tables=winPrintTables((dk,info,dd)=>{
      if(!winIsTrainingDay(dk)) return `<div class="dn">${dd.getDate()}</div><div class="rt">${esc(info.note||(dd.getDay()===0?"休息":"停練"))}</div>`;
      let marks=""; ["am","pm"].forEach(sess=>{ const v=winVenueOf(dk,sess); if(v!==null && resp[dk+"_"+sess]==="yes") marks+=`<div class="mk">✓ ${SESS_SHORT[sess]} ${esc(v)}</div>`; });
      return `<div class="dn">${dd.getDate()}</div>${marks||'<div class="no">—</div>'}`; });
    const venues=winVenues().map(v=>`${esc(v)} ${t.byVenue[v]||0} 場`).join("、");
    const w=window.open("","_blank");
    if(!w){ const tt=$("winToast"); tt.className="toast err"; tt.textContent="瀏覽器擋住了列印視窗，請允許彈出視窗後再試。"; return; }
    w.document.write(`<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><title>${esc(s.name)} 寒假訓練出席表</title><style>${WIN_PRINT_CSS}</style></head><body>
      <button type="button" class="pbtn noprint" onclick="window.print()">🖨️ 列印 / 另存為 PDF</button>
      <h1>${esc(winSetup.name||"寒假訓練")} · 出席表</h1>
      <div class="info">學員：${esc(s.name)}${studentMeta(s)?" ｜ "+studentMeta(s):""}</div>
      <div class="sum">出席合計 <b>${t.total}</b> 場（晨 ${t.am}、午 ${t.pm}）｜ ${venues}</div>
      ${tables}
      ${$("winComment").value.trim()?`<div class="sum">其他意見：${esc($("winComment").value.trim())}</div>`:""}
      <div class="foot">綠底打勾為填報「會出席」的場次，每格標示晨/午與地點；灰字為休息或停練日。</div>
      <script>window.onload=function(){setTimeout(function(){window.print();},400);};<\/script></body></html>`);
    w.document.close();
  }

  /* ----- 管理員／檢視者：寒假彙總 ----- */
  function renderWinSummary(){
    if(!(isAdmin||isViewer)) return;
    const list=activeAll();
    if(!winSetup){
      $("winStatRow").innerHTML="";
      $("winUnfilledBox").innerHTML=`<div class="note">尚未設定寒假日期${isAdmin?"，請先到「⚙️ 寒假設定」按儲存":""}。</div>`;
      $("winRoster").innerHTML=""; $("winDaily").innerHTML=""; $("winQPersonSel").innerHTML=""; return;
    }
    const filled=list.filter(winFilled), unfilled=list.filter(s=>!winFilled(s));
    let attend=0; list.forEach(s=>{ attend+=winTally(s.winterResponses).total; });
    $("winStatRow").innerHTML=`
      <div class="stat"><div class="num">${list.length}</div><div class="lbl">在籍學員</div></div>
      <div class="stat"><div class="num">${filled.length}</div><div class="lbl">已填寫</div></div>
      <div class="stat" style="background:#fdeeea;border-color:#f4d2c8"><div class="num" style="color:#c0392b">${unfilled.length}</div><div class="lbl">尚未填寫</div></div>
      <div class="stat"><div class="num">${attend}</div><div class="lbl">出席場次總數</div></div>`;
    const ue=$("winUnfilledBox");
    if(list.length===0){ ue.innerHTML=""; }
    else if(unfilled.length===0){ ue.innerHTML=`<div class="note" style="border-left-color:#0f9d8f;background:#e4f6f2">🎉 全部 ${list.length} 位都已填寫寒假意願！</div>`; }
    else{ ue.innerHTML=`<div class="note" style="border-left-color:#e0764f;background:#fdeeea">⏳ 還有 <b>${unfilled.length}</b> 位尚未填寫：${unfilled.map(s=>{
        const em=[s.parentEmail,s.parentEmail2].filter(e=>e&&e.trim());
        return `${esc(s.name)}${em.length?`（${esc(em.join("、"))}）`:`（未綁定家長）`}`; }).join("、")}</div>`; }
    // 名單
    const rel=$("winRoster");
    if(list.length===0){ rel.innerHTML=`<div class="empty-state"><div class="big">🏊</div>名單是空的，請先在「暑期訓練 → 名單與家長綁定」建立名單。</div>`; }
    else{
      rel.innerHTML=list.map(s=>{
        const t=winTally(s.winterResponses), f=winFilled(s);
        const emails=[s.parentEmail,s.parentEmail2].filter(e=>e&&e.trim());
        const bind=emails.length?esc(emails.join("、")):'<span style="color:#c47">未綁定家長</span>';
        const status=!f?" · <span style='color:#c47'>尚未填寫</span>":(t.total===0?" · <span style='color:#a8730f'>寒假不參加</span>":"");
        const tags=winMonths().map(({m})=>`<span class="tag ${m===0?"jul":"aug"}">${MONTH_CN[m]} ${t.byMonth[m+1]||0}</span>`).join("")+
          winVenues().map(v=>`<span class="tag ${venueClass(v)}">${esc(v)} ${t.byVenue[v]||0}</span>`).join("");
        const cmt=s.winterComment?`<div class="cmt">💬 ${esc(s.winterComment)}</div>`:"";
        return `<div class="person"><div class="avatar">${s.order}</div>
          <div class="info"><div class="nm">${esc(s.name)} <small style="font-weight:500;color:var(--ink-soft)">${studentMeta(s)}</small></div>
            <div class="tm">家長：${bind}${status}</div></div>
          <div class="tally">${tags}</div>${cmt}</div>`;
      }).join("");
    }
    // 每日人數
    const tally={}; list.forEach(s=>Object.entries(s.winterResponses||{}).forEach(([k,v])=>{ if(v==="yes")tally[k]=(tally[k]||0)+1; }));
    let html=`<table><thead><tr><th class="d">日期</th><th>星期</th><th>晨訓 🌅</th><th>午訓 🌇</th></tr></thead><tbody>`;
    let lastM=-1;
    winDayKeys().forEach(dk=>{ if(!winIsTrainingDay(dk)) return;
      const dd=parseDK(dk);
      if(dd.getMonth()!==lastM){ lastM=dd.getMonth(); html+=`<tr class="wk-divider"><td colspan="4">${MONTH_CN[lastM]}</td></tr>`; }
      const cell=sess=>{ const v=winVenueOf(dk,sess); if(v===null) return `<td><span class="mini zero">停</span></td>`;
        const c=tally[dk+"_"+sess]||0; return `<td><span class="mini ${c?'has':'zero'}">${c}</span><span class="vbadge ${venueClass(v)}">${esc(v)}</span></td>`; };
      html+=`<tr><td class="d">${mdOf(dk)}</td><td>${WD[dd.getDay()]}</td>${cell("am")}${cell("pm")}</tr>`; });
    html+=`</tbody></table>`; $("winDaily").innerHTML=html;
    // 查詢
    const sel=$("winQPersonSel");
    sel.innerHTML=`<option value="">— 請選擇 —</option>`+list.map(s=>`<option value="${s.id}">${esc(s.name)}（${studentMeta(s)}）</option>`).join("");
    $("winQPersonResult").innerHTML="";
    $("winQDayDate").min=winSetup.start; $("winQDayDate").max=winSetup.end;
  }
  function showWinPersonResult(id){
    const s=activeAll().find(x=>x.id===id); const el=$("winQPersonResult");
    if(!s){ el.innerHTML=""; return; }
    const resp=s.winterResponses||{};
    const keys=Object.keys(resp).filter(k=>resp[k]==="yes" && winVenueOfKey(k)!==null).sort();
    if(keys.length===0){ el.innerHTML=`<div class="q-empty">${esc(s.name)} ${winFilled(s)?"已填寫：寒假不參加。":"寒假尚未填寫。"}</div>`; return; }
    const t=winTally(resp);
    const rows=keys.map(k=>{ const i=k.indexOf("_"), dk=k.slice(0,i), sess=k.slice(i+1), v=winVenueOfKey(k);
      return `<tr><td class="d">${mdOf(dk)}</td><td>${WD[parseDK(dk).getDay()]}</td><td>${SESS_LABEL[sess]}</td><td><span class="vbadge ${venueClass(v)}">${esc(v)}</span></td></tr>`; }).join("");
    el.innerHTML=`<div class="note" style="margin-bottom:10px">${esc(s.name)}：寒假共 <b>${t.total}</b> 場（晨 ${t.am}、午 ${t.pm}；${winVenues().map(v=>`${esc(v)} ${t.byVenue[v]||0}`).join("、")}）</div>
      <div class="daily"><table><thead><tr><th class="d">日期</th><th>星期</th><th>場次</th><th>地點</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function showWinDayResult(){
    const date=$("winQDayDate").value, sess=$("winQDaySess").value, el=$("winQDayResult");
    if(!date){ el.innerHTML=`<div class="q-empty">請先選擇日期。</div>`; return; }
    if(!winDays()[date]){ el.innerHTML=`<div class="q-empty">這天不在寒假訓練期間。</div>`; return; }
    const v=winVenueOf(date,sess);
    if(v===null){ const n=winDays()[date].note; el.innerHTML=`<div class="q-empty">這個場次停練${n?`（${esc(n)}）`:""}。</div>`; return; }
    const key=date+"_"+sess;
    const names=activeAll().filter(s=>(s.winterResponses||{})[key]==="yes").map(s=>s.name);
    el.innerHTML=`<div class="q-sess-block"><div class="q-sess-h">${mdOf(date)} ${SESS_LABEL[sess]} <span class="vbadge ${venueClass(v)}">${esc(v)}</span> <span class="q-cnt">${names.length} 人</span></div>`+
      (names.length?`<div class="q-namelist">${names.map(n=>`<span class="q-name">${esc(n)}</span>`).join("")}</div>`:`<div class="q-empty">這個場次目前沒有人勾選出席。</div>`)+`</div>`;
  }

  /* ----- 寒假匯出 ----- */
  function winExportCalendar(){
    if(!winSetup){ alert("尚未設定寒假。"); return; }
    const list=activeAll(); if(list.length===0){ alert("名單是空的。"); return; }
    const tally={}; list.forEach(s=>Object.entries(s.winterResponses||{}).forEach(([k,v])=>{ if(v==="yes")tally[k]=(tally[k]||0)+1; }));
    const tables=winPrintTables((dk,info,dd)=>{
      if(!winIsTrainingDay(dk)) return `<div class="dn">${dd.getDate()}</div><div class="rt">${esc(info.note||(dd.getDay()===0?"休息":"停練"))}</div>`;
      let inner=`<div class="dn">${dd.getDate()}</div>`;
      ["am","pm"].forEach(sess=>{ const v=winVenueOf(dk,sess);
        inner+= v===null ? `<div class="ct" style="color:#b6c4c7">${SESS_SHORT[sess]} 停</div>`
                         : `<div class="ct"><span class="v ${venueClass(v)}">${SESS_SHORT[sess]}</span>${tally[dk+"_"+sess]||0}</div>`; });
      return inner; });
    const w=window.open("","_blank");
    if(!w){ alert("瀏覽器擋住了列印視窗，請允許彈出視窗後再試。"); return; }
    w.document.write(`<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><title>龍門寒訓出席月曆</title><style>${WIN_PRINT_CSS}</style></head><body>
      <button type="button" class="pbtn noprint" onclick="window.print()">🖨️ 列印 / 另存為 PDF</button>
      <h1>${esc(winSetup.name||"寒假訓練")} · 出席月曆</h1>
      <div class="sub">每格數字為「會出席」人數；晨＝晨訓、午＝午訓；<span style="color:#2f6fb0">藍</span>＝龍門、<span style="color:#e0764f">橘</span>＝其他場地。</div>
      ${tables}
      <script>window.onload=function(){setTimeout(function(){window.print();},400);};<\/script></body></html>`);
    w.document.close();
  }
  async function winExportGrid(){
    if(!winSetup){ alert("尚未設定寒假。"); return; }
    const list=activeAll(); if(list.length===0){ alert("名單是空的。"); return; }
    const XLSX=await ensureXLSX();
    const months=winMonths();
    const base=["序號","姓名","年級","班級","座號","家長信箱1","家長信箱2",...months.map(x=>MONTH_CN[x.m]),"合計"];
    const head1=[...base], head2=base.map(()=>""), merges=[], sessCols=[];
    winDayKeys().filter(winIsTrainingDay).forEach(dk=>{
      const dd=parseDK(dk), ss=["am","pm"].filter(s=>winVenueOf(dk,s)!==null), c0=head1.length;
      ss.forEach((s,i)=>{ head1.push(i===0?`${dd.getMonth()+1}/${dd.getDate()}(${DOW[dd.getDay()]})`:""); head2.push(SESS_SHORT[s]); sessCols.push(dk+"_"+s); });
      if(ss.length>1) merges.push({s:{r:0,c:c0},e:{r:0,c:c0+ss.length-1}});
    });
    const cmtCol=head1.length; head1.push("其他意見"); head2.push("");
    base.forEach((_,ci)=>merges.push({s:{r:0,c:ci},e:{r:1,c:ci}}));
    merges.push({s:{r:0,c:cmtCol},e:{r:1,c:cmtCol}});
    const aoa=[head1,head2];
    list.forEach(s=>{ const r=s.winterResponses||{}, t=winTally(r);
      aoa.push([s.order,s.name,s.grade,s.cls,s.seat,s.parentEmail||"",s.parentEmail2||"",...months.map(x=>t.byMonth[x.m+1]||0),t.total,
        ...sessCols.map(k=>r[k]==="yes"?"✓":""), s.winterComment||""]); });
    const lastDataRow=aoa.length-1;
    aoa.push(["","合計","","","","","",...months.map(()=>""),"",...sessCols.map(k=>list.filter(s=>(s.winterResponses||{})[k]==="yes").length),""]);
    const ws=XLSX.utils.aoa_to_sheet(aoa);
    ws["!merges"]=merges;
    ws["!views"]=[{state:"frozen",xSplit:2,ySplit:2}];
    ws["!cols"]=[{wch:5},{wch:9},{wch:7},{wch:6},{wch:5},{wch:22},{wch:22},...months.map(()=>({wch:5})),{wch:6},...sessCols.map(()=>({wch:4})),{wch:30}];
    ws["!autofilter"]={ref:XLSX.utils.encode_range({s:{r:1,c:0},e:{r:lastDataRow,c:head1.length-1}})};
    const wb=XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb,ws,"寒假出席匯總");
    XLSX.writeFile(wb,`龍門寒訓出席_匯總_${stamp()}.xlsx`);
  }
  async function winExportStats(){
    if(!winSetup){ alert("尚未設定寒假。"); return; }
    const list=activeAll(); if(list.length===0){ alert("名單是空的。"); return; }
    const XLSX=await ensureXLSX();
    const months=winMonths(), venues=winVenues();
    const head=["序號","姓名","年級","班級","座號","家長信箱1","家長信箱2",...months.map(x=>MONTH_CN[x.m]+"場次"),"合計","晨訓","午訓",...venues.map(v=>v+"場次"),"填寫狀態","其他意見"];
    const aoa=[head];
    list.forEach(s=>{ const t=winTally(s.winterResponses), f=winFilled(s);
      aoa.push([s.order,s.name,s.grade,s.cls,s.seat,s.parentEmail||"",s.parentEmail2||"",...months.map(x=>t.byMonth[x.m+1]||0),t.total,t.am,t.pm,
        ...venues.map(v=>t.byVenue[v]||0), !f?"未填":(t.total===0?"寒假不參加":"已填"), s.winterComment||""]); });
    const ws=XLSX.utils.aoa_to_sheet(aoa);
    ws["!cols"]=head.map((h,i)=>({wch: i===1?9 : (i===5||i===6)?22 : i===head.length-1?30 : Math.max(5,h.length*2)}));
    ws["!views"]=[{state:"frozen",xSplit:2,ySplit:1}];
    ws["!autofilter"]={ref:XLSX.utils.encode_range({s:{r:0,c:0},e:{r:aoa.length-1,c:head.length-1}})};
    const wb=XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb,ws,"寒假個人統計");
    XLSX.writeFile(wb,`龍門寒訓出席_個人統計_${stamp()}.xlsx`);
  }

  /* ---------- 綁定事件 ---------- */
  // 目前在哪個分頁（fill / admin），切換模式時沿用
  let curTab="fill";
  function showPanels(){
    // 先全部隱藏
    ["panel-fill","panel-admin","panel-sem-fill","panel-sem-admin","panel-win-fill","panel-win-admin"].forEach(id=>{ const e=$(id); if(e)e.classList.remove("show"); });
    if(mode==="summer"){ $("panel-"+curTab).classList.add("show"); }
    else if(mode==="winter"){ $("panel-win-"+curTab).classList.add("show"); }
    else { $("panel-sem-"+curTab).classList.add("show"); }
  }
  document.querySelectorAll(".mode-btn").forEach(b=> b.addEventListener("click",()=>{
    document.querySelectorAll(".mode-btn").forEach(x=>x.classList.remove("active"));
    b.classList.add("active"); mode=b.dataset.mode;
    showPanels();
    if(mode==="semester"){ refreshSemester(); }
    if(mode==="winter"){ refreshWinter(); }
  }));
  document.querySelectorAll(".tab").forEach(t=> t.addEventListener("click",()=>{
    document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
    t.classList.add("active"); curTab=t.dataset.tab;
    showPanels();
  }));
  // 暑期管理員子分頁
  document.querySelectorAll('#panel-admin .subtab').forEach(t=> t.addEventListener("click",()=>{
    document.querySelectorAll('#panel-admin .subtab').forEach(x=>x.classList.remove("active"));
    document.querySelectorAll('#panel-admin .subpanel').forEach(x=>x.classList.remove("show"));
    t.classList.add("active"); $("sub-"+t.dataset.sub).classList.add("show");
  }));
  // 寒假管理員子分頁
  document.querySelectorAll('#panel-win-admin .subtab').forEach(t=> t.addEventListener("click",()=>{
    document.querySelectorAll('#panel-win-admin .subtab').forEach(x=>x.classList.remove("active"));
    document.querySelectorAll('#panel-win-admin .subpanel').forEach(x=>x.classList.remove("show"));
    t.classList.add("active"); $("wsub-"+t.dataset.wsub).classList.add("show");
  }));
  // 學期管理員子分頁
  document.querySelectorAll('#panel-sem-admin .subtab').forEach(t=> t.addEventListener("click",()=>{
    document.querySelectorAll('#panel-sem-admin .subtab').forEach(x=>x.classList.remove("active"));
    document.querySelectorAll('#panel-sem-admin .subpanel').forEach(x=>x.classList.remove("show"));
    t.classList.add("active"); $("ssub-"+t.dataset.ssub).classList.add("show");
  }));
  $("clearBtn").addEventListener("click",()=>quick("clear"));
  $("submitBtn").addEventListener("click",submit);
  $("printBtn").addEventListener("click",printMyStudent);
  $("addStuBtn").addEventListener("click",addStudent);
  $("reloadRosterBtn").addEventListener("click",async()=>{ await loadAllStudents(); renderBindUI(); renderSummary(); });
  $("addViewerBtn").addEventListener("click",addViewer);
  $("seedViewerBtn").addEventListener("click",seedViewers);
  $("exportCalBtn").addEventListener("click",exportCalendar);
  $("exportGridBtn").addEventListener("click",exportGrid);
  $("exportMonthBtn").addEventListener("click",exportMonthly);
  // 快速查詢
  $("qPersonSel").addEventListener("change",e=>showPersonResult(e.target.value));
  $("qDayDate").addEventListener("change",showDayResult);
  $("qDaySess").addEventListener("change",showDayResult);
  // 學期事件
  $("semSaveSetup").addEventListener("click",saveSemSetup);
  $("semSubmitBtn").addEventListener("click",semSubmit);
  $("semPrintBtn").addEventListener("click",semPrint);
  $("semAllYes").addEventListener("click",()=>semQuick("yes"));
  $("semClear").addEventListener("click",()=>semQuick("clear"));
  $("semExportBtn").addEventListener("click",semExportDetail);
  $("semExportWeekBtn").addEventListener("click",semExportWeekly);
  $("semExportMatrixBtn").addEventListener("click",semExportMatrix);
  $("summerLockBtn").addEventListener("click",()=>setLock("summerOpen", !locks.summerOpen));
  $("semLockBtn").addEventListener("click",()=>setLock("semesterOpen", !locks.semesterOpen));
  // 寒假事件
  $("winSaveSetup").addEventListener("click",saveWinSetup);
  $("winRegenBtn").addEventListener("click",winRegen);
  $("winSubmitBtn").addEventListener("click",winSubmit);
  $("winPrintBtn").addEventListener("click",winPrint);
  $("winAllYes").addEventListener("click",()=>winQuick("yes"));
  $("winClear").addEventListener("click",()=>winQuick("clear"));
  $("winLockBtn").addEventListener("click",()=>setLock("winterOpen", !locks.winterOpen));
  $("winExportCalBtn").addEventListener("click",winExportCalendar);
  $("winExportGridBtn").addEventListener("click",winExportGrid);
  $("winExportStatBtn").addEventListener("click",winExportStats);
  $("winQPersonSel").addEventListener("change",e=>showWinPersonResult(e.target.value));
  $("winQDayDate").addEventListener("change",showWinDayResult);
  $("winQDaySess").addEventListener("change",showWinDayResult);
  // 代改出席 modal
  $("attClose").addEventListener("click",closeAttEditor);
  $("attModal").addEventListener("click",(e)=>{ if(e.target===$("attModal")) closeAttEditor(); });
  $("attTabSummer").addEventListener("click",()=>{ attMode="summer"; setAttTabActive("summer"); renderAttBody(); });
  $("attTabSemester").addEventListener("click",()=>{ attMode="semester"; setAttTabActive("semester"); renderAttBody(); });
  $("attTabWinter").addEventListener("click",()=>{ attMode="winter"; setAttTabActive("winter"); renderAttBody(); });
  $("attClearAll").addEventListener("click",()=>{ if(attMode==="summer")attSummer={}; else if(attMode==="winter"){ attWinter={}; attWinterTouched=true; } else attSem={}; renderAttBody(); });
  $("attSave").addEventListener("click",saveAttEditor);

  buildCalendars();
</script>
</body>
</html>
