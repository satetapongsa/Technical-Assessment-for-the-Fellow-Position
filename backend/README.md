# Result collector (Lambda + API Gateway + DynamoDB)

1. DynamoDB: create table `assessment-results`, partition key `email` (String), on-demand capacity.
2. Lambda: Node.js 20.x, name `assessment-submit`, upload `handler.mjs` (handler `handler.handler`),
   environment variable `TABLE_NAME=assessment-results`, timeout 10s, memory 128 MB.
   Execution role: only `dynamodb:PutItem` on that table (plus basic logging).
3. API Gateway: create an HTTP API, route `POST /submit` -> the Lambda.
   - CORS: allow origin = your Amplify domain, methods `POST,OPTIONS`, header `content-type`.
   - Stage throttling: rate 5, burst 10.
4. Amplify env var: `VITE_SUBMIT_URL = https://<api-id>.execute-api.<region>.amazonaws.com/submit`, then redeploy.
