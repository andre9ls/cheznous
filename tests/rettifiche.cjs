const test = require('node:test');
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
const read = (a,b) => html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
const {saldo,mesi} = new Function(
    read('function saldoInCentesimi(', 'function renderVerificaSaldo(') +
    read('function rettificaDiSaldo(', 'function renderFinanzeUI(') +
    'return {saldo:saldoInCentesimi, mesi:raggruppaMovimentiPerMese}')();
test('Le rettifiche cambiano solo il saldo e rimangono nello storico', () => {
    const row = (desc, importo, tipo='accredito') => ({data:'01/01/2027', desc, importo, tipo});
    const rows = [row('Rettifica saldo', 100), row('[Revolut] Rettifica saldo', 15),
        row('Rettifica saldo', 20, 'spesa'), row('Spesa', 60, 'spesa'), row('Altro', 10, 'fuori')];
    const [gennaio] = mesi(rows);
    assert.equal(gennaio.accrediti, 0);
    assert.equal(gennaio.addebiti, 6000);
    assert.equal(gennaio.movimenti.length, rows.length);
    assert.equal(saldo(rows), 3500);
    assert.equal(mesi([...rows,row('Rimborso', 23)])[0].accrediti,2300);
});
