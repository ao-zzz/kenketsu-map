// 外国語のページのテスト。日本語のページと同じ決まり（非公式・在庫ではない・強い言葉なし・<script> なし）を、どの言語でも守れているか。
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { BLOCKS } from "../reader/blocks.mjs";
import { LANGS, langAlternates, langLinks, langPage, readAtText } from "../build/lang-pages.mjs";
import { PREFS } from "../build/pages.mjs";

const config = { siteUrl: "https://example.pages.dev/", indexable: true, operator: "ao-zzz", contactUrl: "" };
const data = { status: "ok", checkedAt: "2026-11-14T22:00:00.000Z", blocks: BLOCKS.map((b) => ({ id: b.id, dateText: "<script>x</script>", values: { 400: [0, 25, 50, 100], 200: [100, 100, 100, 100], plasma: [0, 0, 0, 0] } })) };
const stopped = { status: "stopped", checkedAt: "2026-11-14T22:00:00.000Z" };

describe("外国語のページ", () => {
  test("住所が重ならず、都道府県のページともぶつからない", () => {
    const slugs = LANGS.map((l) => l.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    assert.equal(slugs.some((s) => PREFS.some((p) => p.slug === s)), false);
  });

  for (const l of LANGS) {
    test(`${l.slug}：項目がそろい、7ブロックの名前がある`, () => {
      for (const k of ["title", "desc", "notice", "h1", "lead", "tableTitle", "region", "ask", "ok", "stopped", "tableNote", "faqTitle", "source", "linksTitle", "book", "english", "terms", "map", "prefs", "others", "fine"]) assert.ok(l[k], k);
      for (const b of BLOCKS) assert.ok(l.blocks[b.id], b.id);
      assert.equal(l.faq.length, 4);
      for (const [, , url] of l.faq) assert.match(url, /^https:\/\/www\.jrc\.or\.jp\//);
    });
    test(`${l.slug}：4つの型を2つの言葉だけで出し、日赤の強い言葉・<script>・日付の生の文字を出さない`, () => {
      const html = langPage(l, data, config);
      assert.equal(html.split(`<td>${l.ask}</td>`).length - 1, 21);
      assert.equal(html.split(`<td>${l.ok}</td>`).length - 1, 7);
      assert.equal(/<script|非常に困ってます|困っています|心配です|不足|危機/i.test(html), false);
      assert.match(html, new RegExp(`<html lang="${l.lang}" itemscope`));
      assert.match(html, new RegExp(`<link rel="canonical" href="https://example\\.pages\\.dev/${l.slug}/">`));
      assert.match(html, new RegExp(`<meta itemprop="inLanguage" content="${l.lang}">`));
    });
    test(`${l.slug}：止まった日は、表も読み取った日時も出さない`, () => {
      const html = langPage(l, stopped, config);
      assert.equal(readAtText(l, stopped), null);
      assert.ok(html.includes(l.stopped));
      assert.equal(/<table|dateModified/.test(html), false);
      assert.equal(langPage(l, data, config).includes(l.stopped), false);
    });
  }

  test("日時は日本の時刻で出る", () => {
    assert.match(readAtText(LANGS[0], data), /November 15, 2026.*07:00.*Japan time/);
  });
  test("言語どうしのつながり（hreflang）に、日本語と全部の言語が入る", () => {
    const alt = langAlternates(config);
    assert.equal(alt.match(/hreflang=/g).length, LANGS.length + 2);
    assert.equal(langAlternates({ ...config, siteUrl: "" }), "");
    assert.equal(langLinks().match(/<a /g).length, LANGS.length);
    assert.equal(langLinks("en").match(/<a /g).length, LANGS.length);
  });
});
