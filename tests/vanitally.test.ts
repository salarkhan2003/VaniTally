import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import {
  computeLedgerMath,
  computeLedgerTotals,
  SPEECH_LANGUAGES,
} from '../shared/ledgerTypes.ts';
import {
  createEmptyDraft,
  formatSpokenConfirmation,
  formatWhatsAppPatti,
  parseMandiUtterance,
} from '../src/utils/mandiParser.ts';
import { buildLedgerCsv } from '../src/utils/csvExport.ts';
import {
  formatLocalizedClarification,
  getUiCopy,
  UI_TRANSLATIONS,
} from '../src/utils/i18n.ts';

test('Parses Hinglish (hi-IN) full deal accurately', () => {
  const input =
    'Suresh kisan, 18 bora pyaz, 1100 ka bhav, 4% commission kaat ke 5000 cash diya, baaki udhaar';
  const result = parseMandiUtterance(input, 'hi-IN', createEmptyDraft('hi-IN'));

  assert.equal(result.draft.partyName, 'Suresh');
  assert.equal(result.draft.role, 'Kisan');
  assert.equal(result.draft.quantity, 18);
  assert.equal(result.draft.unit, 'bora');
  assert.equal(result.draft.commodity, 'pyaz');
  assert.equal(result.draft.rate, 1100);
  assert.equal(result.draft.commissionPct, 4);
  assert.equal(result.draft.cashPaid, 5000);
  assert.deepEqual(result.missingFields, []);

  const math = computeLedgerMath(
    result.draft.quantity,
    result.draft.rate,
    result.draft.commissionPct,
    result.draft.cashPaid,
  );
  assert.equal(math.grossAmount, 19800);
  assert.equal(math.commissionAmount, 792);
  assert.equal(math.netPayable, 19008);
  assert.equal(math.udhaar, 14008);
});

test('Parses Telugu-English (te-IN) full deal accurately', () => {
  const input =
    'Lakshmi rythu, 22 basta mirchi, 4500 rate, 3% commission, 30000 cash ichanu, baki udhaar';
  const result = parseMandiUtterance(input, 'te-IN', createEmptyDraft('te-IN'));

  assert.equal(result.draft.partyName, 'Lakshmi');
  assert.equal(result.draft.role, 'Kisan');
  assert.equal(result.draft.quantity, 22);
  assert.equal(result.draft.unit, 'basta');
  assert.equal(result.draft.commodity, 'mirchi');
  assert.equal(result.draft.rate, 4500);
  assert.equal(result.draft.commissionPct, 3);
  assert.equal(result.draft.cashPaid, 30000);
  assert.deepEqual(result.missingFields, []);

  const math = computeLedgerMath(
    result.draft.quantity,
    result.draft.rate,
    result.draft.commissionPct,
    result.draft.cashPaid,
  );
  assert.equal(math.grossAmount, 99000);
  assert.equal(math.commissionAmount, 2970);
  assert.equal(math.netPayable, 96030);
  assert.equal(math.udhaar, 66030);
});

test('Parses Kannada (kn-IN), Tamil (ta-IN), Malayalam (ml-IN), Gujarati (gu-IN), Marathi (mr-IN), and English (en-IN)', () => {
  const kn = parseMandiUtterance(
    'Basavaraj raitha, 20 cheela eerulli, 1250 bele, 3% commission, 10000 nagadu kotte, baki saala',
    'kn-IN',
    createEmptyDraft('kn-IN'),
  );
  assert.equal(kn.draft.partyName, 'Basavaraj');
  assert.equal(kn.draft.role, 'Kisan');
  assert.equal(kn.draft.quantity, 20);
  assert.equal(kn.draft.unit, 'bora');
  assert.equal(kn.draft.commodity, 'pyaz');
  assert.equal(kn.draft.rate, 1250);
  assert.equal(kn.draft.cashPaid, 10000);
  assert.deepEqual(kn.missingFields, []);

  const ta = parseMandiUtterance(
    'Murugan vivasayi, 16 mootai vengayam, 1400 vilai, 2% commission, 8000 rokkam kuduthen, baaki kadan',
    'ta-IN',
    createEmptyDraft('ta-IN'),
  );
  assert.equal(ta.draft.partyName, 'Murugan');
  assert.equal(ta.draft.quantity, 16);
  assert.equal(ta.draft.unit, 'bora');
  assert.equal(ta.draft.commodity, 'pyaz');
  assert.equal(ta.draft.rate, 1400);
  assert.equal(ta.draft.cashPaid, 8000);
  assert.deepEqual(ta.missingFields, []);

  const ml = parseMandiUtterance(
    'Thomas karshakan, 12 chaakku mulaku, 4200 vila, 3% commission, 20000 panam thannu, baaki',
    'ml-IN',
    createEmptyDraft('ml-IN'),
  );
  assert.equal(ml.draft.partyName, 'Thomas');
  assert.equal(ml.draft.quantity, 12);
  assert.equal(ml.draft.unit, 'bora');
  assert.equal(ml.draft.commodity, 'mirchi');
  assert.equal(ml.draft.rate, 4200);
  assert.equal(ml.draft.cashPaid, 20000);
  assert.deepEqual(ml.missingFields, []);

  const gu = parseMandiUtterance(
    'Patel khedut, 25 guni dungri, 950 bhav, 4% commission, 12000 rokda aapya, baki udhaar',
    'gu-IN',
    createEmptyDraft('gu-IN'),
  );
  assert.equal(gu.draft.partyName, 'Patel');
  assert.equal(gu.draft.quantity, 25);
  assert.equal(gu.draft.unit, 'bora');
  assert.equal(gu.draft.commodity, 'pyaz');
  assert.equal(gu.draft.rate, 950);
  assert.equal(gu.draft.cashPaid, 12000);
  assert.deepEqual(gu.missingFields, []);

  const mr = parseMandiUtterance(
    'Ganesh shetkari, 30 goni kanda, 1300 dar, 4% dalali, 15000 rokh dile, baaki udhaar',
    'mr-IN',
    createEmptyDraft('mr-IN'),
  );
  assert.equal(mr.draft.partyName, 'Ganesh');
  assert.equal(mr.draft.quantity, 30);
  assert.equal(mr.draft.unit, 'bora');
  assert.equal(mr.draft.commodity, 'pyaz');
  assert.equal(mr.draft.rate, 1300);
  assert.equal(mr.draft.commissionPct, 4);
  assert.equal(mr.draft.cashPaid, 15000);
  assert.deepEqual(mr.missingFields, []);

  const en = parseMandiUtterance(
    'Mahadev buyer, 10 quintal haldi, 7200 rate, 2% commission, 40000 cash paid',
    'en-IN',
    createEmptyDraft('en-IN'),
  );
  assert.equal(en.draft.partyName, 'Mahadev');
  assert.equal(en.draft.role, 'Buyer');
  assert.equal(en.draft.quantity, 10);
  assert.equal(en.draft.unit, 'quintal');
  assert.equal(en.draft.commodity, 'haldi');
  assert.equal(en.draft.rate, 7200);
  assert.equal(en.draft.cashPaid, 40000);
  assert.deepEqual(en.missingFields, []);
});

test('Parses native Unicode scripts and regional digits across languages', () => {
  // Hindi / Marathi Devanagari with Devanagari digits
  const hiNative = parseMandiUtterance(
    'सुरेश किसान, १८ बोरा प्याज, ११०० भाव, ४% कमीशन, ५००० नगद दिया',
    'hi-IN',
    createEmptyDraft('hi-IN'),
  );
  assert.equal(hiNative.draft.partyName, 'सुरेश');
  assert.equal(hiNative.draft.quantity, 18);
  assert.equal(hiNative.draft.commodity, 'pyaz');
  assert.equal(hiNative.draft.rate, 1100);
  assert.equal(hiNative.draft.commissionPct, 4);
  assert.equal(hiNative.draft.cashPaid, 5000);

  // Kannada Unicode script & digits
  const knNative = parseMandiUtterance(
    'ರಮೇಶ್ ರೈತ, ೨೦ ಚೀಲ ಈರುಳ್ಳಿ, ೧೨೦೦ ಬೆಲೆ, ೩% ಕಮಿಷನ್, ೫೦೦೦ ನಗದು ಕೊಟ್ಟೆ',
    'kn-IN',
    createEmptyDraft('kn-IN'),
  );
  assert.equal(knNative.draft.partyName, 'ರಮೇಶ್');
  assert.equal(knNative.draft.quantity, 20);
  assert.equal(knNative.draft.commodity, 'pyaz');
  assert.equal(knNative.draft.rate, 1200);
  assert.equal(knNative.draft.cashPaid, 5000);

  // Tamil Unicode script
  const taNative = parseMandiUtterance(
    'முருகன் விவசாயி, 15 மூட்டை வெங்காயம், 1300 விலை, 2% கமிஷன், 6000 ரொக்கம் கொடுத்தேன்',
    'ta-IN',
    createEmptyDraft('ta-IN'),
  );
  assert.equal(taNative.draft.partyName, 'முருகன்');
  assert.equal(taNative.draft.quantity, 15);
  assert.equal(taNative.draft.commodity, 'pyaz');
  assert.equal(taNative.draft.rate, 1300);
  assert.equal(taNative.draft.cashPaid, 6000);

  // Gujarati Unicode script & digits
  const guNative = parseMandiUtterance(
    'પટેલ ખેડૂત, ૨૫ ગૂણી ડુંગળી, ૯૫૦ ભાવ, ૪% કમિશન, ૧૦૦૦૦ રોકડા આપ્યા',
    'gu-IN',
    createEmptyDraft('gu-IN'),
  );
  assert.equal(guNative.draft.partyName, 'પટેલ');
  assert.equal(guNative.draft.quantity, 25);
  assert.equal(guNative.draft.commodity, 'pyaz');
  assert.equal(guNative.draft.rate, 950);
  assert.equal(guNative.draft.cashPaid, 10000);
});

test('Handles missing critical fields guardrail and inline voice edits without wiping state', () => {
  const missing = parseMandiUtterance(
    'Rajesh kisan, 15 crate tamatar, 3000 cash diya',
    'hi-IN',
    createEmptyDraft('hi-IN'),
  );
  assert.equal(missing.draft.partyName, 'Rajesh');
  assert.equal(missing.draft.quantity, 15);
  assert.equal(missing.draft.unit, 'crate');
  assert.equal(missing.draft.commodity, 'tamatar');
  assert.equal(missing.draft.rate, null);
  assert.deepEqual(missing.missingFields, ['rate']);
  assert.ok(missing.clarificationPrompt?.includes('Rate per crate'));

  // Inline correction preserves party, qty, commodity, cashPaid
  const edited = parseMandiUtterance('Rate 1150 kar do', 'hi-IN', missing.draft);
  assert.equal(edited.isInlineEdit, true);
  assert.equal(edited.draft.partyName, 'Rajesh');
  assert.equal(edited.draft.quantity, 15);
  assert.equal(edited.draft.commodity, 'tamatar');
  assert.equal(edited.draft.cashPaid, 3000);
  assert.equal(edited.draft.rate, 1150);
  assert.deepEqual(edited.missingFields, []);

  // Bare number reply resolves missing rate
  const bareResolved = parseMandiUtterance('850', 'hi-IN', missing.draft);
  assert.equal(bareResolved.isInlineEdit, true);
  assert.equal(bareResolved.draft.rate, 850);
  assert.deepEqual(bareResolved.missingFields, []);
});

test('Formats WhatsApp Patti and localized spoken confirmations for all 8 languages', () => {
  const draft = parseMandiUtterance(
    'Suresh kisan, 18 bora pyaz, 1100 ka bhav, 4% commission, 5000 cash diya',
    'hi-IN',
    createEmptyDraft('hi-IN'),
  ).draft;

  const patti = formatWhatsAppPatti({ ...draft, receiptNo: 'VT-199' });
  assert.ok(patti.includes('*VANITALLY MANDI PATTI*'));
  assert.ok(patti.includes('VT-199'));
  assert.ok(patti.includes('18 bora'));
  assert.ok(patti.includes('19,008'));
  assert.ok(patti.includes('14,008'));

  for (const lang of ['hi-IN', 'te-IN', 'kn-IN', 'ta-IN', 'ml-IN', 'gu-IN', 'mr-IN', 'en-IN'] as const) {
    const spoken = formatSpokenConfirmation({ ...draft, language: lang }, []);
    assert.ok(spoken.includes('Suresh'));
    assert.ok(spoken.includes('19008'));
  }
});

test('Clamps negative math and aggregates ledger totals accurately', () => {
  const overpaid = computeLedgerMath(10, 500, 5, 10000);
  assert.equal(overpaid.grossAmount, 5000);
  assert.equal(overpaid.commissionAmount, 250);
  assert.equal(overpaid.netPayable, 4750);
  assert.equal(overpaid.udhaar, 0);

  const totals = computeLedgerTotals([
    {
      id: '1',
      receiptNo: 'VT-1',
      partyName: 'A',
      role: 'Kisan',
      quantity: 10,
      unit: 'bora',
      commodity: 'pyaz',
      rate: 1000,
      commissionPct: 4,
      cashPaid: 5000,
      rawUtterance: '',
      language: 'hi-IN',
      createdAt: new Date().toISOString(),
      grossAmount: 10000,
      commissionAmount: 400,
      netPayable: 9600,
      udhaar: 4600,
    },
  ]);
  assert.equal(totals.totalVolume, 10000);
  assert.equal(totals.cashCollected, 5000);
  assert.equal(totals.pendingUdhaar, 4600);
  assert.equal(totals.totalCommission, 400);
  assert.equal(totals.entryCount, 1);
});

test('End-to-end Express server API persistence, validation, settlement, and reset', async () => {
  const tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vanitally-e2e-'));
  const port = 3456;
  const serverProc = spawn('node', ['server.ts'], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      NODE_ENV: 'production',
      PORT: String(port),
      DATA_DIR: tempDataDir,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  try {
    // Wait until server answers health check
    let healthy = false;
    for (let i = 0; i < 30; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${port}/api/health`);
        if (res.ok) {
          healthy = true;
          break;
        }
      } catch {
        // Retry shortly
      }
      await new Promise((r) => setTimeout(r, 150));
    }
    assert.equal(healthy, true, 'Express server did not start in time');

    const initialRes = await fetch(`http://127.0.0.1:${port}/api/ledger`);
    assert.equal(initialRes.status, 200);
    assert.equal(initialRes.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(initialRes.headers.get('x-powered-by'), null);
    const initial = await initialRes.json();
    assert.equal(initial.entries.length, 3);
    assert.equal('dataPath' in initial, false);
    assert.ok(fs.existsSync(path.join(tempDataDir, 'ledger.json')));

    // Unknown API route returns JSON 404
    const notFoundRes = await fetch(`http://127.0.0.1:${port}/api/nonexistent`);
    assert.equal(notFoundRes.status, 404);
    const notFoundBody = await notFoundRes.json();
    assert.ok(typeof notFoundBody.error === 'string');

    // Malformed JSON returns JSON 400
    const malformedRes = await fetch(`http://127.0.0.1:${port}/api/ledger`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid-json',
    });
    assert.equal(malformedRes.status, 400);
    const malformedBody = await malformedRes.json();
    assert.ok(typeof malformedBody.error === 'string');

    // TTS endpoint validates empty and overly long payloads
    const emptyTtsRes = await fetch(`http://127.0.0.1:${port}/api/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: '   ', language: 'hi-IN' }),
    });
    assert.equal(emptyTtsRes.status, 400);

    const longTtsRes = await fetch(`http://127.0.0.1:${port}/api/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'a'.repeat(650), language: 'hi-IN' }),
    });
    assert.equal(longTtsRes.status, 400);

    // Reject incomplete entry (missing rate)
    const badRes = await fetch(`http://127.0.0.1:${port}/api/ledger`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        partyName: 'Rajesh',
        role: 'Kisan',
        quantity: 15,
        unit: 'crate',
        commodity: 'tamatar',
        rate: null,
        commissionPct: 0,
        cashPaid: 3000,
      }),
    });
    assert.equal(badRes.status, 400);

    // Create Kannada entry
    const createRes = await fetch(`http://127.0.0.1:${port}/api/ledger`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        partyName: 'Basavaraj',
        role: 'Kisan',
        quantity: 20,
        unit: 'bora',
        commodity: 'pyaz',
        rate: 1250,
        commissionPct: 3,
        cashPaid: 10000,
        language: 'kn-IN',
      }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.entry.receiptNo, 'VT-104');
    assert.equal(created.entry.grossAmount, 25000);
    assert.equal(created.entry.commissionAmount, 750);
    assert.equal(created.entry.netPayable, 24250);
    assert.equal(created.entry.udhaar, 14250);
    assert.equal(created.entry.language, 'kn-IN');
    assert.equal(created.entries.length, 4);

    // Settle Udhaar via PATCH
    const patchRes = await fetch(
      `http://127.0.0.1:${port}/api/ledger/${encodeURIComponent(created.entry.id)}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cashPaid: 24250 }),
      },
    );
    assert.equal(patchRes.status, 200);
    const patched = await patchRes.json();
    assert.equal(patched.entry.udhaar, 0);

    // Delete entry
    const delRes = await fetch(
      `http://127.0.0.1:${port}/api/ledger/${encodeURIComponent(created.entry.id)}`,
      { method: 'DELETE' },
    );
    assert.equal(delRes.status, 200);
    const deleted = await delRes.json();
    assert.equal(deleted.entries.length, 3);

    // Reset demo
    const resetRes = await fetch(`http://127.0.0.1:${port}/api/ledger/reset`, {
      method: 'POST',
    });
    assert.equal(resetRes.status, 200);
    const reset = await resetRes.json();
    assert.equal(reset.entries.length, 3);
  } finally {
    serverProc.kill('SIGTERM');
    fs.rmSync(tempDataDir, { recursive: true, force: true });
  }
});

test('Exports RFC-4180 CSV with formula-injection protection', () => {
  const csv = buildLedgerCsv([
    {
      id: 'csv-1',
      receiptNo: 'VT-200',
      partyName: '=SUM(A1)',
      role: 'Kisan',
      quantity: 10,
      unit: 'bora',
      commodity: 'pyaz, red',
      rate: 1000,
      commissionPct: 4,
      cashPaid: 5000,
      rawUtterance: '',
      language: 'hi-IN',
      createdAt: '2026-11-27T10:00:00.000Z',
      grossAmount: 10000,
      commissionAmount: 400,
      netPayable: 9600,
      udhaar: 4600,
    },
  ]);

  assert.ok(csv.includes('"Slip No","Date","Party Name"'));
  assert.ok(csv.includes('"\'=SUM(A1)"'));
  assert.ok(csv.includes('"pyaz, red"'));
  assert.ok(csv.includes('"9600"'));
});

test('Provides complete UI translations and localized clarification prompts for all 8 languages', () => {
  assert.equal(SPEECH_LANGUAGES.length, 8);
  const referenceKeys = Object.keys(UI_TRANSLATIONS['en-IN']).sort();

  for (const langConfig of SPEECH_LANGUAGES) {
    const copy = UI_TRANSLATIONS[langConfig.code];
    assert.ok(copy, `Missing UI translation pack for ${langConfig.code}`);
    assert.deepEqual(
      Object.keys(copy).sort(),
      referenceKeys,
      `Key mismatch in UI translation pack for ${langConfig.code}`,
    );

    for (const [key, value] of Object.entries(copy)) {
      if (typeof value === 'string') {
        assert.ok(
          value.trim().length > 0,
          `Empty string for ${langConfig.code}.${key}`,
        );
      } else if (Array.isArray(value)) {
        assert.ok(value.length > 0, `Empty array for ${langConfig.code}.${key}`);
        for (const item of value) {
          if (typeof item === 'string') {
            assert.ok(
              item.trim().length > 0,
              `Empty array item in ${langConfig.code}.${key}`,
            );
          } else if (item && typeof item === 'object') {
            for (const fieldVal of Object.values(item)) {
              assert.ok(
                typeof fieldVal === 'string' && fieldVal.trim().length > 0,
                `Empty object field in ${langConfig.code}.${key}`,
              );
            }
          }
        }
      }
    }

    assert.equal(getUiCopy(langConfig.code), copy);

    const draft = {
      ...createEmptyDraft(langConfig.code),
      partyName: 'Suresh',
      quantity: 12,
      unit: 'crate' as const,
      commodity: 'tamatar' as const,
      rate: null,
    };
    const prompt = formatLocalizedClarification(['rate'], draft, langConfig.code);
    assert.ok(prompt && prompt.trim().length > 0);
    assert.equal(formatLocalizedClarification([], draft, langConfig.code), null);
  }
});


