import assert from "node:assert/strict";
import test from "node:test";

const title = /<title>TYPE MATCH 16 \| MBTI 맞춤 이상형 테스트<\/title>/i;
const description =
  /<meta(?=[^>]*\bname=["']description["'])(?=[^>]*\bcontent=["']내 MBTI와 7가지 연애 상황을 분석해 16개 유형 중 맞춤 이상형을 추천합니다\.["'])[^>]*>/i;

test("renders the TYPE MATCH 16 landing page", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  const html = await response.text();
  assert.match(html, title);
  assert.match(html, description);
  assert.match(html, /MBTI LOVE PROFILING/);
});
