// Eseguire con node --test tests/ultimo-widget.cjs. Nessun accesso alla rete.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = name => fs.readFileSync(require('node:path').join(__dirname, '..', name), 'utf8');
const html = read('index.html');
function section(start, end) {
    const from = html.indexOf(start);
    const to = html.indexOf(end, from);
    assert.ok(from >= 0 && to > from, start);
    return html.slice(from, to);
}
const items = ['lavatrice', 'lavastoviglie', 'acchiappacolore'];

test('La regola locale limita Ultimo al prodotto consumato e all’ora server', () => {
    const rule = read('firestore.rules').split('function consumoWidget()')[1].split('match /varie/')[0];
    for (const item of items) assert.ok(rule.includes("'" + item + "'"));
    assert.ok(rule.includes("newStats.diff(oldStats).affectedKeys().hasOnly(['consumed', 'lastUsed'])"));
    assert.ok(rule.includes("newStats.lastUsed.diff(oldLastUsed).affectedKeys().hasOnly([item])"));
    assert.ok(rule.includes("newStats.lastUsed[item] == request.time"));
});

test('Gli aggiornamenti Firestore simulati aggiornano Stats e Varie per ogni prodotto', () => {
    const nodes = {'stats-modal': {open:true}};
    const noop = () => {};
    let notify;
    const context = {
        document: {getElementById: key => nodes[key] ??= {value:''}},
        docRef: {onSnapshot: (_, callback) => { notify = callback; }},
        contatoriInAttesa:{}, contatoriConfermati:{}, noteTimeouts:{},
        mostraContatore: (key, n) => { context.varieState[key] = n; },
        renderStatsPiante:noop, renderStatsFinanze:noop, renderFinanzeUI:noop,
        setSyncStatus:noop, mostraSpesa:noop, avviaMonitoraggio:noop,
        CONTATORI_CERCA: items.map(key => {
            const row = html.split('\n').find(line => line.includes("key: '" + key + "'"));
            return {key, label:row.match(/label: '([^']+)'/)[1], sezione:row.match(/sezione: '([^']+)'/)[1]};
        })
    };
    vm.runInNewContext([
        section('let statsState =', 'function apriStats()'),
        section('function calcolaStats(', 'function renderStatsFinanze('),
        section('function renderStats()','// ---- Finanze State'),
        section('function updateUI(data)', '// Mantiene il testo semplice'),
        section('function ascoltaDati()', '// ---- Modifica un contatore'),
        'this.varieState = varieState; ascoltaDati();'
    ].join('\n'), context);
    const stats = {consumed:{}, lastUsed:{}};
    const data = {finanze_migrate:true, consumi_stats:stats};
    const emit = () => notify({data:()=>data, metadata:{}});
    for (const item of items) data[item] = 4;
    emit();
    const expected = {};
    for (const [i, item] of [...items, ...items].entries()) {
        const date = new Date(2027, 0, 1, 13, 10+i);
        data[item]--;
        stats.consumed[item] = 4-data[item];
        stats.lastUsed[item] = {toDate:()=>date};
        expected[item] = '01/01/2027, 13:' + (10+i);
        emit();
        for (const {key,label} of context.CONTATORI_CERCA) {
            const row = nodes['varie-stats-content'].innerHTML.split('<td>'+label+'</td>')[1];
            assert.ok(row.trim().replace(/\s+/g,' ').startsWith('<td>'+data[key]+'</td><td>'+(4-data[key])+'</td> <td>'+(expected[key] || '—')+'</td>'), key);
            assert.equal(nodes['ultimo-'+key].textContent, expected[key] ? 'Ultimo uso '+expected[key] : '');
        }
    }
});
