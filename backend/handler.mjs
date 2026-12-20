import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, ScanCommand } from '@aws-sdk/lib-dynamodb';

const db = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TABLE = process.env.TABLE_NAME;
const KEY_RE = /^(en|lg|ps|ai)-\d{1,2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY = 200 * 1024;

// Answer key (server-side only, never shipped to the browser).
// Items without an entry are not graded: Personality, AI Self-Efficacy, and the
// questions marked "not graded" below.
const KEY = {
  // English Part I
  'en-1': 'is studying', 'en-2': 'open', 'en-3': 'as good as', 'en-4': 'climbing mountains', 'en-5': 'send',
  'en-6': 'taller', 'en-7': 'in', 'en-8': 'few', 'en-9': 'has trained', 'en-10': 'is', 'en-11': 'its',
  'en-12': 'but', 'en-13': 'supposed to call', 'en-14': 'will have been', 'en-15': 'would',
  // English Part II (incorrect part)
  'en-16': 'to', 'en-17': 'swimmed', 'en-18': 'our vacation', 'en-19': 'critical', 'en-20': 'to other',
  'en-21': 'a', 'en-22': 'a', 'en-23': 'him', 'en-24': 'to starting', 'en-25': 'run', 'en-26': 'goes never',
  'en-27': 'who', 'en-28': 'nor', 'en-29': 'interesting', 'en-30': 'used work',
  // English Part III
  'en-31': 'inflation', 'en-32': 'frequently', 'en-33': 'know', 'en-34': 'laughing', 'en-35': 'appoint',
  'en-36': 'performance', 'en-37': 'accept', 'en-38': 'fast', 'en-39': 'extensive', 'en-40': 'rite',
  // English Part IV
  'en-41': '33 Maple Drive', 'en-42': 'The traffic light', 'en-43': 'the monthly sales figures',
  'en-44': 'Megan Fallerman', 'en-45': 'Cornwall', 'en-46': 'Only a limited number',
  'en-47': 'It is a good place to relax and see historic sites', 'en-48': 'To announce that Ms. Szewczyk won an award',
  'en-49': 'to be closely identified with', 'en-50': 'Editor at a newspaper',
  // Logical & Numerical (lg-4, lg-19, lg-20 not graded: source answer unknown)
  'lg-1': 'C', 'lg-2': ['D', 'E'], 'lg-3': ['B', 'C', 'D'], 'lg-5': 'B', 'lg-6': 'B', 'lg-7': 'D',
  'lg-8': '374', 'lg-9': '-96', 'lg-10': '80', 'lg-11': '5', 'lg-12': '45', 'lg-13': '0.07', 'lg-14': '64',
  'lg-15': '32', 'lg-16': '44', 'lg-17': '17', 'lg-18': '27',
  'lg-21': ['15', '19'], 'lg-22': ['6', '13'],
  'lg-23': '65 miles', 'lg-24': '$1.26', 'lg-25': '213.9',
  'lg-26': 'March', 'lg-27': '$13', 'lg-28': '56', 'lg-29': 'ZXC63', 'lg-30': 'April',
  'lg-31': 'approx. 36%', 'lg-32': '$27,456',
};

const same = (a, b) =>
  Array.isArray(a) && Array.isArray(b) ? a.length === b.length && a.every((x) => b.includes(x)) : a === b;

function grade(answers) {
  const graded = {};
  const score = { english: { correct: 0, total: 0 }, logic: { correct: 0, total: 0 } };
  for (const [id, expected] of Object.entries(KEY)) {
    const bucket = id.startsWith('en-') ? score.english : score.logic;
    const ok = id in answers && same(answers[id], expected);
    graded[id] = ok;
    bucket.total += 1;
    if (ok) bucket.correct += 1;
  }
  return { graded, score };
}

const reply = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

const str = (v, max) => typeof v === 'string' && v.length <= max;

function validAnswer(v) {
  if (typeof v === 'string') return v.length <= 5000;
  if (typeof v === 'number') return Number.isInteger(v) && v >= 1 && v <= 5;
  if (Array.isArray(v)) return v.length <= 6 && v.every((x) => str(x, 200));
  return false;
}

const digest = (v) => createHash('sha256').update(String(v)).digest();

function isAdmin(event) {
  const token = process.env.ADMIN_TOKEN;
  if (!token || token.length < 12) return false; // refuse to run with a weak or missing token
  const h = event.headers || {};
  const given = (h.authorization || h.Authorization || '').replace(/^Bearer\s+/i, '');
  return timingSafeEqual(digest(given), digest(token));
}

async function listResults() {
  const items = [];
  let key;
  do {
    const out = await db.send(new ScanCommand({ TableName: TABLE, ExclusiveStartKey: key }));
    items.push(...(out.Items || []));
    key = out.LastEvaluatedKey;
  } while (key);
  return items.sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
}

export const handler = async (event) => {
  if ((event.requestContext?.http?.method || '').toUpperCase() === 'GET') {
    if (!isAdmin(event)) return reply(401, { error: 'unauthorized' });
    try {
      return reply(200, { items: await listResults() });
    } catch (e) {
      console.error('scan failed', e.name);
      return reply(500, { error: 'server error' });
    }
  }
  const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : event.body || '';
  if (raw.length > MAX_BODY) return reply(413, { error: 'too large' });

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return reply(400, { error: 'invalid json' });
  }

  const { candidate, answers, position } = data || {};
  if (!candidate || !str(candidate.name, 100) || candidate.name.trim().length < 2) return reply(400, { error: 'invalid name' });
  if (!str(candidate.email, 120) || !EMAIL_RE.test(candidate.email.trim())) return reply(400, { error: 'invalid email' });
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return reply(400, { error: 'invalid answers' });
  const keys = Object.keys(answers);
  if (keys.length > 200 || !keys.every((k) => KEY_RE.test(k) && validAnswer(answers[k]))) return reply(400, { error: 'invalid answers' });

  try {
    await db.send(
      new PutCommand({
        TableName: TABLE,
        Item: {
          email: candidate.email.trim().toLowerCase(),
          id: randomUUID(),
          name: candidate.name.trim(),
          position: str(position, 100) ? position : '',
          submittedAt: new Date().toISOString(),
          answers,
          ...grade(answers),
        },
        ConditionExpression: 'attribute_not_exists(email)', // one submission per email
      })
    );
    return reply(200, { ok: true });
  } catch (e) {
    if (e.name === 'ConditionalCheckFailedException') return reply(409, { error: 'already submitted' });
    console.error('put failed', e.name);
    return reply(500, { error: 'server error' });
  }
};
