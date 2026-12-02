'use strict';

var http = require('http');
var fs = require('fs');
var path = require('path');
var extraction = require('./extraction');

var ROOT = path.resolve(__dirname, '..');
var PORT = Number(process.env.PORT || 8080);
var AI_BASE_URL = (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, '');
var AI_API_KEY = process.env.AI_API_KEY || '';
var AI_MODEL = process.env.AI_MODEL || 'gpt-4o-mini';
var MAX_BODY_BYTES = 12 * 1024 * 1024;

var STATIC_FILES = {
    '/app.css': { file: 'web/app.css', type: 'text/css; charset=utf-8' },
    '/app.js': { file: 'web/app.js', type: 'application/javascript; charset=utf-8' }
};

function readText(relativePath) {
    return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function renderPage() {
    return '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<title>Document Intake</title><link rel="stylesheet" href="/app.css"></head><body>' +
        readText('web/app.html') +
        '<script src="/app.js"></script></body></html>';
}

function send(res, status, type, body) {
    res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(body);
}

function sendJson(res, status, payload) {
    send(res, status, 'application/json; charset=utf-8', JSON.stringify(payload));
}

function refuse(code, message) {
    return { success: false, error_code: code, error: message };
}

function readBody(req) {
    return new Promise(function (resolve, reject) {
        var chunks = [];
        var size = 0;
        req.on('data', function (chunk) {
            size += chunk.length;
            if (size > MAX_BODY_BYTES) { reject(new Error('TOO_LARGE')); req.destroy(); return; }
            chunks.push(chunk);
        });
        req.on('end', function () { resolve(Buffer.concat(chunks).toString('utf8')); });
        req.on('error', reject);
    });
}

function listProgrammes() {
    var programmes = JSON.parse(readText('programmes.json'));
    return { success: true, data: { programmes: programmes } };
}

async function readDocument(input) {
    var picture = extraction.readDataUrl(input.image);
    if (!picture) { return refuse('BAD_INPUT', 'Send one photo (JPEG, PNG or WebP) or a PDF.'); }
    if (!AI_API_KEY) { return refuse('AI_UNAVAILABLE', 'Document reading is not set up on this server. Set AI_API_KEY and restart it.'); }
    var response = await fetch(AI_BASE_URL + '/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + AI_API_KEY },
        body: JSON.stringify({
            model: AI_MODEL,
            temperature: 0,
            max_tokens: 1400,
            response_format: { type: 'json_object' },
            messages: extraction.buildMessages(input, picture)
        })
    });
    if (!response.ok) {
        return refuse('AI_UNAVAILABLE', 'The document reader did not answer (' + response.status + '). Try again in a moment.');
    }
    var parsed = extraction.parseModelJson(await response.json());
    if (!parsed) { return refuse('UNREADABLE', 'That page could not be read. Try a clearer photo.'); }
    return { success: true, data: { document: extraction.normalizeDocument(parsed) } };
}

async function handleIntake(req, res) {
    var input;
    try {
        input = JSON.parse(await readBody(req));
    } catch (e) {
        sendJson(res, 400, refuse(e.message === 'TOO_LARGE' ? 'TOO_LARGE' : 'BAD_INPUT', 'The request could not be read.'));
        return;
    }
    if (input.action === 'programmes') { sendJson(res, 200, listProgrammes()); return; }
    if (input.action === 'read') {
        try {
            sendJson(res, 200, await readDocument(input));
        } catch (e) {
            sendJson(res, 200, refuse('AI_UNAVAILABLE', 'The document reader could not be reached. Try again in a moment.'));
        }
        return;
    }
    sendJson(res, 400, refuse('UNKNOWN_ACTION', 'Unknown action.'));
}

var server = http.createServer(function (req, res) {
    var url = req.url.split('?')[0];
    if (req.method === 'POST' && url === '/api/intake') { handleIntake(req, res); return; }
    if (req.method === 'GET' && url === '/') { send(res, 200, 'text/html; charset=utf-8', renderPage()); return; }
    if (req.method === 'GET' && STATIC_FILES[url]) {
        send(res, 200, STATIC_FILES[url].type, readText(STATIC_FILES[url].file));
        return;
    }
    send(res, 404, 'text/plain; charset=utf-8', 'Not found');
});

server.listen(PORT, function () {
    console.log('Document Intake running on http://localhost:' + PORT + (AI_API_KEY ? '' : ' (set AI_API_KEY to read documents)'));
});
