// qFT8 Global Release and App Metadata Configuration
const LATEST_VERSION = "3.52";
const LATEST_DATE = "2026-12-26";
const LATEST_SIZE = "30.86MB";
const PC_SIZES = {"linux-32bits.tar.gz":"88.45MB","linux-64bits.tar.gz":"69.20MB","linux-arm64.tar.gz":"84.95MB","linux-armv7l.tar.gz":"79.63MB","macos-universal.dmg":"114.32MB","manual.zip":"86.85MB","windows-32bits.zip":"60.31MB","windows-64bits.zip":"52.64MB","windows-arm64.zip":"49.87MB"};
const JAR_SIZE = "70.06MB";
const BRIDGE_JAR_SIZE = "1.27MB";
const IPA_SIZE = "43.21MB";

// Supported application languages
const supportedLanguages = ['en', 'es', 'pt-br', 'pt-pt', 'fr', 'it', 'de', 'ru', 'zh', 'zh-hant', 'ja', 'eo', 'ro', 'hi', 'ar', 'ca', 'eu', 'gl', 'id', 'ko', 'bn', 'ur', 'vi', 'tr', 'nl', 'pl', 'ha', 'cs', 'uk', 'sv', 'fi', 'da', 'he', 'hu', 'no', 'sk', 'th', 'sr-latn', 'sr-cyrl', 'el', 'hr', 'bg', 'sl', 'lt', 'lv', 'et', 'fa', 'fil', 'mk', 'sq', 'bs', 'be', 'kk', 'ka', 'hy', 'is', 'ms', 'sw', 'ta', 'te', 'mr', 'ne', 'si', 'mn', 'af', 'ga', 'az', 'uz', 'ky', 'tg'];
const manualLanguages = ['es', 'pt-br', 'pt-pt', 'fr', 'it', 'de', 'ru', 'zh', 'zh-hant', 'ja', 'eo', 'ro', 'hi', 'ar', 'ca', 'eu', 'gl', 'id', 'ko', 'bn', 'ur', 'vi', 'tr', 'nl', 'pl', 'ha', 'cs', 'uk', 'sv', 'fi', 'da', 'he', 'hu', 'no', 'sk', 'th', 'sr-latn', 'sr-cyrl', 'el', 'hr', 'bg', 'sl', 'lt', 'lv', 'et', 'fa', 'fil', 'mk', 'sq', 'bs', 'be', 'kk', 'ka', 'hy', 'is', 'ms', 'sw', 'ta', 'te', 'mr', 'ne', 'si', 'mn', 'af', 'az', 'ga', 'uz', 'tg', 'ky'];

// PT-TWO-VARIANTS-1: the site's language code for a browser language tag ("de-AT" -> "de"). Portuguese is two
// languages here: Brazil, and a tag that names no country, read "pt-br"; Portugal and every other country "pt-pt".
// The old single code "pt" (old links, a stored choice, ?lang=pt) goes through the same rule.
// Chinese is two as well: Taiwan, Hong Kong, Macau and zh-Hant read "zh-hant", every other zh "zh". Serbian has two
// sites: Latin when the tag names it (or Montenegro), Cyrillic otherwise; older or alternative codes browsers send map to the site's (nb/nn, iw, in, tl).
function siteLanguageFor(tag) {
    const t = String(tag || '').toLowerCase().replace(/_/g, '-');
    const base = t.split('-')[0];
    if (base === 'pt') return (t === 'pt' || t === 'pt-br') ? 'pt-br' : 'pt-pt';
    if (base === 'zh') return /^zh-(tw|hk|mo|hant)\b/.test(t) ? 'zh-hant' : 'zh';
    if (base === 'sr') return /^sr-(latn|me)\b/.test(t) ? 'sr-latn' : 'sr-cyrl';   // two alphabets: Latin when named
    const alias = { nb: 'no', nn: 'no', iw: 'he', 'in': 'id', tl: 'fil' };
    return alias[base] || base;
}

function initPageMetadata() {
    const versionEl = document.getElementById('latest-version');
    if (versionEl && versionEl.textContent !== LATEST_VERSION) versionEl.textContent = LATEST_VERSION;

    const dateEl = document.getElementById('latest-date');
    if (dateEl && dateEl.textContent !== LATEST_DATE) dateEl.textContent = LATEST_DATE;

    const sizeEl = document.getElementById('latest-size');
    if (sizeEl && sizeEl.textContent !== LATEST_SIZE) sizeEl.textContent = LATEST_SIZE;

    const linkEl = document.getElementById('latest-download-link');
    const targetHref = `https://github.com/lquesada/qFT8/releases/download/v${LATEST_VERSION}/qFT8-v${LATEST_VERSION}.apk`;
    if (linkEl && linkEl.href !== targetHref) linkEl.href = targetHref;

    const filenameEl = document.getElementById('latest-download-filename');
    const targetFilename = `qFT8-v${LATEST_VERSION}.apk`;
    if (filenameEl && filenameEl.textContent !== targetFilename) filenameEl.textContent = targetFilename;

    applyCopyrightYears(document, (typeof window !== 'undefined' && window.FORCED_YEAR !== undefined) ? window.FORCED_YEAR : new Date().getFullYear());
}

// WEB-COPYRIGHT-YEARS (user 2026-12-12): every page's footer says "Copyright (c) 2026" in its HTML (also what a browser without
// JavaScript shows); from 2027 on this ONE shared script (data.js, loaded by every home, manual and privacy page) shows
// "2026-<this year>". tools/test_copyright_years.py checks it with a fake clock.
function copyrightYears(year) {
    return (year > 2026) ? `2026-${year}` : '2026';
}

function applyCopyrightYears(root, year) {
    const years = copyrightYears(year);
    let n = 0;
    root.querySelectorAll('.footer p, [data-i18n="FOOTER_COPYRIGHT"]').forEach(p => {
        if (p.innerHTML.includes('Luis Quesada Torres')) {
            const html = p.innerHTML.replace(/((?:&copy;|©)\s*)2026(-\d+)?/gi, `$1${years}`);   // any language's word for Copyright
            if (html !== p.innerHTML) p.innerHTML = html;
            n++;
        }
    });
    return n;
}

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initPageMetadata);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        LATEST_VERSION,
        LATEST_DATE,
        LATEST_SIZE,
        supportedLanguages,
        manualLanguages,
        siteLanguageFor,
        copyrightYears,
        applyCopyrightYears
    };
}
