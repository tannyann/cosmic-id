/**
 * 生年月日と名前から、カード・深層チャプターが使う ctx(currentContext)を組み立てる。
 * 画面(ui.js)と支払い確認サーバー(workers/premium/)の両方が同じ結果を得るために共有する。
 * DOM や localStorage には触れない。ロケールは呼び出し側で先に決めておく。
 */
import {
  lifePath, personalYear, expressionProfile, sunSign, moonTrait, moonSign,
  chineseZodiac, sixtyJikkan, kyuseiHonmei, gogyou, animalUranai,
  mayaKin, tarotBirthCard, dailyTarot, celticTree,
  birthstone, birthflower, biorhythm, moonPhaseToday, lifeStage
} from './calculations.js';
import { getContent } from './i18n/index.js';

/**
 * @param {string} name
 * @param {string} nameRoman 日本語ロケールでのローマ字名(英語ロケールでは '')
 * @param {number} y
 * @param {number} m
 * @param {number} d
 */
export function buildContext(name, nameRoman, y, m, d) {
  const { TAROT_MEANINGS } = getContent();
  const currentYear = new Date().getFullYear();
  const tarotKeys = Object.keys(TAROT_MEANINGS);
  const expr = expressionProfile(name, nameRoman);
  const dtKey = dailyTarot(name, tarotKeys);

  return {
    name,
    nameRoman: nameRoman.trim(),
    y, m, d, currentYear,
    lp: lifePath(y, m, d),
    py: personalYear(m, d, currentYear),
    en: expr.native,
    expr,
    sun: sunSign(m, d),
    mt: moonTrait(y, m, d),
    ms: moonSign(y, m, d),
    cz: chineseZodiac(y, m, d),
    sj: sixtyJikkan(y, m, d),
    ks: kyuseiHonmei(y, m, d),
    gy: gogyou(y, m, d),
    an: animalUranai(y, m, d),
    my: mayaKin(y, m, d),
    tb: tarotBirthCard(y, m, d),
    ct: celticTree(m, d),
    dt: { name: dtKey, desc: TAROT_MEANINGS[dtKey] },
    bs: birthstone(m),
    bf: birthflower(m),
    bio: biorhythm(y, m, d),
    mp: moonPhaseToday(),
    ls: lifeStage(y, m, d)
  };
}
