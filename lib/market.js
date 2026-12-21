import {tournamentPromos} from "./tournamentPromos.js";

// 大会プロモ5枚：SOLD単価は検証リンク付きの資料のみ。未確認カードには金額を作らない。
const tournamentMarketUpdates=Object.fromEntries(
 tournamentPromos.filter(p=>p.marketCheckedAt).map(p=>[p.id,{
  soldCount:p.sales?.length||0,
  market:p.marketSummary,
  confidence:p.sales?.length?"個別SOLD表示確認済み（状態混在）":"同番号SOLD未確認",
  checkedAt:p.marketCheckedAt+" JST"
 }])
);

// Public-safe market snapshot. Raw research notes and item URLs remain private.
export const marketData={
 ...tournamentMarketUpdates,
 "忍-204": {
  "soldCount": 7,
  "market": "単品SOLD 7標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-05 04:26 JST"
 },
 "忍-203": {
  "soldCount": 9,
  "market": "単品SOLD 9件の中央値 ¥7,729（幅 ¥5,500〜42,500）。全てヤフオク落札で状態により大きく割れる（傷あり帯 ¥5,500〜9,350、目立った傷なし ¥10,749／¥42,500）。¥42,500は高値側。鑑定品の期間内成約はなし。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-07 JST"
 },
 "忍-372": {
  "soldCount": 28,
  "market": "単品SOLD 28件の中央値 ¥22,250（幅 ¥8,277〜55,000）。赤箔／青箔／SRの仕様差を分離できていない混合中央値で、赤箔・SRが高値側。新規1件は2026-12-01フリマ成約 ¥16,000（やや傷あり）。鑑定品（ARS9 ¥55,000・PCG ¥35,500）は別枠。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定・仕様混合）",
  "checkedAt": "2026-12-14 JST"
 },
 "PR術-2": {
  "soldCount": 7,
  "market": "単品SOLD 7標本を確認。高額な不確実標本は別枠とし、混合集計していません。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 23:44 JST"
 },
 "忍-1": {
  "soldCount": 11,
  "market": "単品SOLD 11標本を確認。8,000円台〜40,000円の成約例があり、状態差による価格幅が大きい。直近確認SOLDは18,200円（2026年9月29日）。状態別の実売を継続追跡中。",
  "confidence": "複数SOLD確認済み",
  "checkedAt": "2026-10-05 21:12 JST"
 },
 "忍-2": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 12:02 JST"
 },
 "忍-3": {
  "soldCount": 36,
  "market": "単品SOLD 36件の中央値 ¥6,550（幅 ¥630〜35,000、前回34件から+2件で中央値は同値）。価格幅が非常に大きく、両端は外れ値候補。PR忍-3／OP忍-3は別型番として除外。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-14 JST"
 },
 "忍-136": {
  "soldCount": 3,
  "market": "単品SOLD 3標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-137": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-144": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-145": {
  "soldCount": 21,
  "market": "単品SOLD 21件の中央値 ¥1,800（幅 ¥300〜11,000）。忍-295とは別カード。鑑定品（グレード9.5・$179・1件）は別枠。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-26 JST"
 },
 "忍-146": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-151": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-152": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-153": {
  "soldCount": 3,
  "market": "単品SOLD 3標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-154": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-186": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-189": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-191": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-192": {
  "soldCount": 3,
  "market": "単品SOLD 3標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-205": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-206": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-212": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-217": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-218": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-219": {
  "soldCount": 3,
  "market": "単品SOLD 3標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-220": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-221": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-222": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-255": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-256": {
  "soldCount": 3,
  "market": "単品SOLD 3標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-257": {
  "soldCount": 3,
  "market": "単品SOLD 3標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-258": {
  "soldCount": 2,
  "market": "単品SOLD 2標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-259": {
  "soldCount": 7,
  "market": "2026年11月12日以降の再蓄積で単品SOLD 7件を確認し、中央値 ¥20,500（幅 ¥10,000〜147,000）。¥147,000の1件は他成約より桁違いに高い高値側の外れ値候補。状態差が大きく美品側が高値側。2026年10月確認の4件とは期間の異なる別標本のため合算していない。鑑定品の期間内成約はなし。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定・再蓄積分）",
  "checkedAt": "2026-12-07 JST"
 },
 "忍-262": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 11:59 JST"
 },
 "忍-11": {
  "soldCount": 1,
  "market": "2026年11月12日以降の再調査で単品SOLD 1標本（¥2,350・やや傷や汚れあり、メルカリ）を確認。標本が1件のため中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み（再蓄積分）",
  "checkedAt": "2026-12-07 JST"
 },
 "忍-16": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 12:02 JST"
 },
 "忍-17": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 12:02 JST"
 },
 "忍-18": {
  "soldCount": 4,
  "market": "単品SOLD 4件の中央値 ¥802（幅 ¥500〜1,900）。メルカリ3件（¥500〜999）に、2026-12-06ヤフオク落札 ¥1,900（入札14件）が加わり従来レンジの上限を更新。標本が少ないため暫定値。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定・暫定）",
  "checkedAt": "2026-12-14 JST"
 },
 "忍-19": {
  "soldCount": 2,
  "market": "2026年12月1日以降の再蓄積で単品SOLD 2件を確認（¥29,500／¥33,300、幅 ¥29,500〜33,300）。標本2件のため中央値は保留。状態差あり（¥29,500は傷や汚れあり、¥33,300は目立った傷や汚れなし）。2026年10月確認の1標本とは期間の異なる別標本のため合算していない。鑑定品の期間内成約はなし。",
  "confidence": "複数SOLD確認済み（週次集計・再蓄積分、中央値保留）",
  "checkedAt": "2026-12-21 JST"
 },
 "忍-20": {
  "soldCount": 10,
  "market": "UR・キラ・ホロ表記の単品SOLD表示候補10件（2,999〜103,000円）。加工・状態の厳密一致が未確認のため同仕様中央値は算出保留。",
  "confidence": "番号・UR等表記一致のSOLD表示候補10件。厳密同仕様未照合",
  "checkedAt": "2026-10-24 JST"
 },
 "忍-21": {
  "soldCount": 1,
  "market": "2026年11月12日以降の再調査で単品SOLD 1標本（¥7,760・やや傷や汚れあり、2026-11-15ヤフオク落札）を確認。標本が1件のため中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み（再蓄積分）",
  "checkedAt": "2026-12-07 JST"
 },
 "忍-22": {
  "soldCount": 2,
  "market": "2026年11月12日以降の再調査で単品SOLD 2標本（¥3,500・目立った傷や汚れなし／¥1,300・傷や汚れあり）を確認。状態差が大きく標本も少ないため中央値・単一相場は保留。従来標本とは合算していない。",
  "confidence": "個別SOLD確認済み（再蓄積分）",
  "checkedAt": "2026-12-07 JST"
 },
 "忍-23": {
  "soldCount": 21,
  "market": "単品SOLD 21件の中央値 ¥4,500（幅 ¥926〜17,000）。¥13,000の1件は鑑定品か未確認で、除外しても中央値 ¥4,400 とほぼ同水準。新規1件は2026-12-06ヤフオク落札 ¥6,000（入札40件）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-14 JST"
 },
 "忍-24": {
  "soldCount": 17,
  "market": "単品SOLD 17件の中央値 ¥1,600（幅 ¥400〜3,100）。販路はメルカリ中心。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-26 JST"
 },
 "忍-25": {
  "soldCount": 7,
  "market": "単品SOLD 7件の中央値 ¥1,200（幅 ¥760〜2,000）。確認単品はBANDAI 2003／2004表記で、2002表記の単品は未確認。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-26 JST"
 },
 "忍-26": {
  "soldCount": 5,
  "market": "単品SOLD 5件の中央値 ¥1,000（幅 ¥300〜2,900）。フリマ¥1,000の1件は2004年製表記で年式差の可能性あり。鑑定品（ACG 6.5・$79・1件）は別枠。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-30 JST"
 },
 "忍-27": {
  "soldCount": 7,
  "market": "単品SOLD 7件の中央値 ¥400（幅 ¥11〜4,700）。¥11は異常安値で要確認（除外時の中央値 ¥475）。一部に2004年製表記の年式差の可能性あり。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-30 JST"
 },
 "忍-30": {
  "soldCount": 8,
  "market": "単品SOLD 8件の中央値 ¥3,340（幅 ¥300〜8,888）。状態で大きく割れる（傷あり帯¥300〜450、美品〜未使用に近い帯¥3,800〜8,888）ため状態別の確認が必要。検証済み標本のみ集計。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-30 JST"
 },
 "忍-31": {
  "soldCount": 4,
  "market": "単品SOLD 4件の中央値 ¥950（幅 ¥600〜1,380）。標本が少なく流動性は低い。2件は専用出品で交渉価格の可能性あり。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-07 JST"
 },
 "忍-33": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 12:02 JST"
 },
 "忍-67": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 12:02 JST"
 },
 "忍-68": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 12:02 JST"
 },
 "忍-69": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-10-04 12:02 JST"
 },
 "忍-333": {
  "soldCount": 30,
  "market": "単品SOLD 30件の中央値 ¥3,000（幅 ¥450〜8,900、前回29件から+1件で中央値は同値）。安値側はダメージ有り等の状態差が目立つ。新規1件は2026-12-10フリマ成約 ¥2,750（やや傷あり）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-14 JST"
 },
 "忍-43": {
  "soldCount": 42,
  "market": "単品SOLD 42件の中央値 ¥3,417（幅 ¥400〜26,000）。ヤフオク ¥26,000 は高値外れ値で、除外しても ¥3,333。フリマは ¥8,000〜12,000 と高め。新規2件はいずれもヤフオク落札（2026-11-30 ¥7,750／2026-12-08 ¥7,650）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-14 JST"
 },
 "忍-129": {
  "soldCount": 36,
  "market": "国内単品SOLD 36件の中央値 ¥9,768（幅 ¥820〜33,000）。新規2件（2026-11-26フリマ ¥2,700／2026-12-08ヤフオク ¥820）はいずれも下限側で中央値を押し下げた。eBay日本版は大幅に安く別枠。自販機版（¥4,980・1件）は別カテゴリ。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定・国内標本）",
  "checkedAt": "2026-12-14 JST"
 },
 "忍-295": {
  "soldCount": 7,
  "market": "単品SOLD 7件の中央値 ¥1,000（幅 ¥850〜1,800）。メルカリのみに集中。鑑定品3件（グレード要検証）は別枠。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-26 JST"
 },
 "忍-223": {
  "soldCount": 12,
  "market": "単品SOLD 12件の中央値 ¥890（幅 ¥500〜2,980）。メルカリのみ。ヤフオク・eBay日本版の単品成約なし。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-26 JST"
 },
 "忍-4": {
  "soldCount": 8,
  "market": "単品SOLD 8件の中央値 ¥1,200（幅 ¥500〜2,300）。メルカリのみ。件数が少ないため暫定値。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定・暫定）",
  "checkedAt": "2026-11-30 JST"
 },
 "忍-7": {
  "soldCount": 7,
  "market": "単品SOLD 7件の中央値 ¥600（幅 ¥300〜777）。メルカリのみ。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-26 JST"
 },
 "忍-8": {
  "soldCount": 5,
  "market": "単品SOLD 5件の中央値 ¥600（幅 ¥400〜2,700）。新規1件は2026-12-06ヤフオク落札 ¥2,700（入札20件）で従来レンジ（¥400〜605）を大きく上回る高値側。うち2標本は成約日が特定できないため、中央値は暫定値。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定・暫定）",
  "checkedAt": "2026-12-14 JST"
 },
 "忍-13": {
  "soldCount": 1,
  "market": "単品SOLD 1標本（¥209・2026-11-15ヤフオク落札）を確認。標本が1件のため中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み（再蓄積分）",
  "checkedAt": "2026-12-07 JST"
 },
 "忍-12": {
  "soldCount": 8,
  "market": "単品SOLD 8件の中央値 ¥840（幅 ¥231〜1,000）。ヤフオク分は同一ストアの繰り返し出品。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-26 JST"
 },
 "忍-28": {
  "soldCount": 1,
  "market": "単品SOLD 1標本を確認。版・加工・状態を統一できるまで中央値・単一相場は保留。",
  "confidence": "個別SOLD確認済み",
  "checkedAt": "2026-11-30 JST"
 },
 "忍-37": {
  "soldCount": 7,
  "market": "単品SOLD 7件の中央値 ¥1,850（幅 ¥1,100〜2,200）。比較的レンジが狭い。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-30 JST"
 },
 "忍-46": {
  "soldCount": 6,
  "market": "単品SOLD 6件の中央値 ¥1,695（幅 ¥500〜2,480）。¥500（目立った傷なし）が下限で、状態だけでは説明しきれないばらつきあり。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-11-30 JST"
 },
 "忍-47": {
  "soldCount": 6,
  "market": "単品SOLD 6件の中央値 ¥1,650（幅 ¥400〜3,800）。標本が薄いため暫定値。フリマ2件（¥3,500／¥3,800）が高値側。新規1件（2026-12-02成約 ¥500、やや傷や汚れあり）が下限側。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定・暫定）",
  "checkedAt": "2026-12-21 JST"
 },
 "忍-47": {
  "soldCount": 6,
  "market": "単品SOLD 6件の中央値 ¥1,650（幅 ¥400〜3,800）。フリマ2件（¥3,500／¥3,800）が高値側、メルカリは¥400〜2,500。新規1件（2026-12-02成約 ¥500、やや傷や汚れあり）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-21 JST"
 },
 "PR忍伝-7": {
  "soldCount": 21,
  "market": "単品SOLD 21件の中央値 ¥40,000（幅 ¥5,500〜80,000、前週 ¥42,900 から -6.8%）。分布は二極化しており中央値は目安。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "PR忍伝-10": {
  "soldCount": 19,
  "market": "単品SOLD 19件の中央値 ¥11,000（幅 ¥3,000〜20,000、前週 ¥10,000 から +10.0%）。範囲のみの記録4件は含まない。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "PR忍伝-4": {
  "soldCount": 18,
  "market": "単品SOLD 18件の中央値 ¥6,900（幅 ¥1,100〜10,000、前週 ¥7,000 から -1.4%）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "PR忍伝-3": {
  "soldCount": 22,
  "market": "単品SOLD 22件の中央値 ¥5,650（幅 ¥1,100〜10,000、前週 ¥5,500 から +2.7%）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "PR忍伝-2": {
  "soldCount": 14,
  "market": "単品SOLD 14件の中央値 ¥4,240（幅 ¥1,100〜12,800、前週 ¥4,480 から -5.4%）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "PR忍伝-8": {
  "soldCount": 14,
  "market": "単品SOLD 14件の中央値 ¥17,500（幅 ¥4,500〜45,000、前週と同値）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "PR忍-14": {
  "soldCount": 39,
  "market": "単品SOLD 39件の中央値 ¥21,980（幅 ¥2,500〜45,500、前週 ¥22,151 から -0.8%）。新規分のうち ¥16,600×2 は同一出品者・同一写真で実物1枚の可能性、¥23,100 は既存一覧分と同一取引の可能性あり（感度 ¥21,040〜22,151）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "PR作-14": {
  "soldCount": 43,
  "market": "単品SOLD 43件の中央値 ¥3,100（幅 ¥660〜8,350、前週と同値）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "PR忍-12": {
  "soldCount": 55,
  "market": "単品SOLD 55件の中央値 ¥3,200（幅 ¥980〜17,999、前週 ¥3,500 から -8.6%）。新規3件はいずれも下限側。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "PR忍-11": {
  "soldCount": 15,
  "market": "単品SOLD 15件の中央値 ¥2,000（幅 ¥800〜3,200、前週と同値）。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "忍-127": {
  "soldCount": 11,
  "market": "単品SOLD 国内11件の中央値 ¥1,999（幅 ¥400〜2,800、前週と同値）。eBay通常品を含めた12件でも同値。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定）",
  "checkedAt": "2026-12-10 JST"
 },
 "忍-10": {
  "soldCount": 5,
  "market": "単品SOLD 5件の中央値 ¥231（幅 ¥220〜1,100）。標本が薄いため暫定値。",
  "confidence": "複数SOLD確認済み（週次集計で中央値確定・暫定）",
  "checkedAt": "2026-12-10 JST"
 }
};
export function getMarketData(id){return marketData[id]||null;}
export const marketDataCount=Object.keys(marketData).length;