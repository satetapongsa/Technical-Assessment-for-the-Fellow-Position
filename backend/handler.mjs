import { randomUUID } from 'node:crypto';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

const db = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TABLE = process.env.TABLE_NAME;
const KEY_RE = /^(en|lg|ps|ai)-\d{1,2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY = 200 * 1024;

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

export const handler = async (event) => {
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
