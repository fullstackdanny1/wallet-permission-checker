// Risk levels and explanations, with the rules of docs/product-spec.md,
// sections 4 and 5. Plain functions, no Vue: the views call them.
// Never describe a permission or a wallet as "safe", in any wording.

// The order used for the summary and the badges.
export const LEVEL_ORDER = ["reported_malicious", "high_risk", "unknown", "recognized_app"]

// Whole class names only: Tailwind does not see names built from pieces.
export const LEVELS = {
  reported_malicious: {
    label: "Raportat ca periculos",
    summary: "raportat ca periculos",
    icon: "bi-x-octagon-fill",
    classes: "border-red-300 bg-red-100 text-red-900",
  },
  high_risk: {
    label: "Risc ridicat",
    summary: "cu risc ridicat",
    icon: "bi-exclamation-triangle-fill",
    classes: "border-orange-300 bg-orange-100 text-orange-900",
  },
  unknown: {
    label: "Necunoscut",
    summary: "necunoscut",
    icon: "bi-question-circle-fill",
    classes: "border-gray-300 bg-gray-100 text-gray-900",
  },
  recognized_app: {
    label: "Aplicație recunoscută",
    summary: "aplicație recunoscută",
    icon: "bi-info-circle-fill",
    classes: "border-blue-300 bg-blue-100 text-blue-900",
  },
}

const levelText = function (level, appName) {
  if (level === "reported_malicious") {
    return "Această adresă a fost raportată pentru furt de tokenuri. Anulează permisiunea."
  }
  if (level === "high_risk") {
    return "Am găsit semne de avertizare. Citește motivele de mai jos."
  }
  if (level === "recognized_app") {
    return "Această adresă aparține aplicației " + appName + ". Anulează permisiunea dacă nu o mai folosești."
  }
  return "Nu cunoaștem această adresă. Anulează permisiunea dacă nu o recunoști."
}

export const isUnlimited = function (amount, token) {
  return amount > token.totalSupply
}

// Section 5.1: the first matching rule wins. Section 5.2: the signal points.
export const assess = function (permission, spender, token) {
  if (spender.malicious && spender.recognizedApp) {
    return {
      level: "high_risk",
      reasons: [{
        code: "sources_conflict",
        text: "Adresa apare și pe lista adreselor periculoase, și pe cea a aplicațiilor recunoscute.",
      }],
    }
  }
  if (spender.malicious) {
    return { level: "reported_malicious", reasons: [] }
  }
  if (spender.recognizedApp) {
    return { level: "recognized_app", reasons: [] }
  }

  const reasons = []
  let points = 0
  if (spender.kind === "account") {
    // A personal account has no source code or contract age to score.
    points = points + 3
    reasons.push({
      code: "personal_account",
      text: "Aplicațiile folosesc de obicei contracte. Permisiunea aceasta aparține unui cont personal.",
    })
  } else {
    if (!spender.sourcePublished) {
      points = points + 2
      reasons.push({ code: "source_not_published", text: "Nimeni nu poate verifica ușor ce face acest contract." })
    }
    if (spender.ageDays < 30) {
      points = points + 1
      reasons.push({ code: "new_contract", text: "Contractul avea " + spender.ageDays + " zile când l-ai aprobat." })
    }
  }
  if (isUnlimited(permission.amount, token)) {
    points = points + 1
    reasons.push({
      code: "unlimited",
      text: "Suma permisă e mai mare decât toți " + token.symbol + " existenți.",
    })
  }
  return { level: points >= 3 ? "high_risk" : "unknown", reasons: reasons }
}

export const formatDate = function (isoDate) {
  return new Date(isoDate + "T00:00:00").toLocaleDateString("ro-RO", {
    day: "numeric", month: "long", year: "numeric",
  })
}

// Everything a screen needs to show one permission: level, reasons and the
// texts from the templates in section 4.
export const describePermission = function (permission, spender, token) {
  const result = assess(permission, spender, token)
  const unlimited = isUnlimited(permission.amount, token)
  const amountText = unlimited ? "fără limită" : permission.amount.toLocaleString("ro-RO")
  const dateText = formatDate(permission.approvedAt)
  return {
    id: permission.id,
    token: token.symbol,
    spender: permission.spender,
    amountText: amountText,
    dateText: dateText,
    level: result.level,
    reasons: result.reasons,
    levelText: levelText(result.level, spender.recognizedApp),
    title: unlimited
      ? "Această adresă îți poate lua toate tokenurile " + token.symbol + "."
      : "Această adresă îți poate lua cel mult " + amountText + " " + token.symbol + ".",
    detail: unlimited
      ? "I-ai dat permisiunea pe " + dateText + ", fără o limită reală. Le poate muta oricând, fără să te mai întrebe."
      : "I-ai dat permisiunea pe " + dateText + ". Le poate muta oricând, fără să te mai întrebe.",
  }
}
