import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { FORM_HREF, SITE } from "./site";

describe("Contato pelo WhatsApp", () => {
  test("os botões direcionam para +55 19 99643-6481", () => {
    const destination = new URL(FORM_HREF);
    assert.equal(SITE.phoneE164, "+5519996436481");
    assert.equal(destination.origin, "https://wa.me");
    assert.equal(destination.pathname, "/5519996436481");
  });
});