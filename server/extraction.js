'use strict';

var DOC_TYPES = [
    'national_id', 'drivers_licence', 'passport', 'trn_card', 'business_registration',
    'tax_compliance_certificate', 'utility_bill', 'bank_statement', 'financial_statement',
    'invoice_or_quote', 'damage_photo', 'other'
];

var FIELD_KEYS = [
    'fullName', 'dateOfBirth', 'idNumber', 'trn', 'issueDate', 'expiryDate', 'address', 'parish',
    'phone', 'email', 'businessName', 'tradingName', 'registrationNumber', 'registrationDate',
    'businessAddress', 'sector', 'certificateNumber', 'validUntil', 'bankName', 'accountHolder',
    'accountNumberLast4', 'statementStart', 'statementEnd', 'openingBalance', 'closingBalance',
    'totalDeposits', 'totalWithdrawals', 'revenue', 'expenses', 'netProfit', 'periodEnd',
    'amount', 'currency', 'supplier', 'description', 'damageDescription'
];

var LANGUAGE_NAMES = { en: 'English', fr: 'French', ht: 'Haitian Creole (Kreyol)', es: 'Spanish' };

var SYSTEM_PROMPT = [
    'You read photos and scans of the papers small businesses in Jamaica and the wider Caribbean submit when they apply for a loan or grant.',
    'Identify the one document shown and extract what it says. Reply with a single JSON object and nothing else.',
    'JSON shape: {"type": string, "confidence": number, "fields": object, "issues": string[], "summary": string}.',
    'type is exactly one of: ' + DOC_TYPES.join(', ') + '. A Jamaican driver\'s licence carries a TRN; a TRN card is issued by Tax Administration Jamaica; a tax compliance certificate is a TCC; damage_photo is a photo of storm or other damage to premises, equipment or stock.',
    'confidence is 0 to 1: how sure you are of the type and the fields together.',
    'fields holds only keys from this list, and only those the document actually shows: ' + FIELD_KEYS.join(', ') + '.',
    'Copy names, numbers and addresses exactly as printed. Dates are YYYY-MM-DD. Money amounts are plain numbers with no symbols or commas, with currency as an ISO code such as JMD or USD.',
    'For a bank account, give only accountNumberLast4, never the full account number. For a damage photo, describe what is damaged in damageDescription.',
    'issues lists short problems that would stop a lender accepting it: blurry, cut off, glare, page missing, expired, not a document, name unreadable. Use an empty array when it is clear.',
    'summary is one short sentence describing the document, written in the language the user asks for.',
    'Never invent a value. Leave a field out when it is not visible.'
].join('\n');

function buildUserPrompt(lang, fileName) {
    var language = LANGUAGE_NAMES[lang] || LANGUAGE_NAMES.en;
    return 'Read this document' + (fileName ? ' (file name: ' + String(fileName).slice(0, 80) + ')' : '') +
        '. Write the summary in ' + language + '. Reply with the JSON object only.';
}

function answerText(answer) {
    if (typeof answer === 'string') { return answer; }
    if (answer && answer.choices && answer.choices[0] && answer.choices[0].message) {
        return answer.choices[0].message.content || '';
    }
    if (answer && typeof answer.content === 'string') { return answer.content; }
    if (answer && typeof answer.text === 'string') { return answer.text; }
    if (answer && typeof answer.response === 'string') { return answer.response; }
    return '';
}

function parseModelJson(answer) {
    var text = answerText(answer);
    var start = text.indexOf('{');
    var end = text.lastIndexOf('}');
    if (start === -1 || end <= start) { return null; }
    try { return JSON.parse(text.slice(start, end + 1)); } catch (e) { return null; }
}

function cleanText(value, limit) {
    if (typeof value === 'number' && isFinite(value)) { return value; }
    if (typeof value !== 'string') { return null; }
    var trimmed = value.replace(/\s+/g, ' ').trim();
    if (!trimmed) { return null; }
    return trimmed.slice(0, limit);
}

function normalizeDocument(parsed) {
    var type = DOC_TYPES.indexOf(parsed.type) === -1 ? 'other' : parsed.type;
    var confidence = Number(parsed.confidence);
    if (!isFinite(confidence)) { confidence = 0.5; }
    confidence = Math.max(0, Math.min(1, confidence));
    var fields = {};
    var source = parsed.fields && typeof parsed.fields === 'object' ? parsed.fields : {};
    FIELD_KEYS.forEach(function (key) {
        var value = cleanText(source[key], 200);
        if (value !== null) { fields[key] = value; }
    });
    var issues = Array.isArray(parsed.issues) ? parsed.issues : [];
    issues = issues.map(function (issue) { return cleanText(issue, 120); })
        .filter(function (issue) { return typeof issue === 'string'; })
        .slice(0, 6);
    return {
        type: type,
        confidence: confidence,
        fields: fields,
        issues: issues,
        summary: cleanText(parsed.summary, 240) || ''
    };
}

function readDataUrl(image) {
    var dataUrl = typeof image === 'string' ? image : '';
    var match = /^data:(image\/(?:jpeg|png|webp)|application\/pdf);base64,/.exec(dataUrl);
    return match ? { dataUrl: dataUrl, mime: match[1] } : null;
}

function buildMessages(input, picture) {
    var content = [{ type: 'text', text: buildUserPrompt(input.lang, input.fileName) }];
    if (picture.mime === 'application/pdf') {
        content.push({ type: 'file', file: { filename: String(input.fileName || 'document.pdf').slice(0, 80), file_data: picture.dataUrl } });
    } else {
        content.push({ type: 'image_url', image_url: { url: picture.dataUrl } });
    }
    return [{ role: 'system', content: SYSTEM_PROMPT }, { role: 'user', content: content }];
}

module.exports = {
    DOC_TYPES: DOC_TYPES,
    FIELD_KEYS: FIELD_KEYS,
    LANGUAGE_NAMES: LANGUAGE_NAMES,
    SYSTEM_PROMPT: SYSTEM_PROMPT,
    buildUserPrompt: buildUserPrompt,
    parseModelJson: parseModelJson,
    normalizeDocument: normalizeDocument,
    readDataUrl: readDataUrl,
    buildMessages: buildMessages
};
