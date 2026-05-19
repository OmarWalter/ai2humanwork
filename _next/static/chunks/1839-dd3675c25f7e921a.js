"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1839],
  {
    590: function (e, t, o) {
      o.d(t, {
        Go: function () {
          return r;
        },
        HZ: function () {
          return n;
        },
        bc: function () {
          return a;
        },
        iW: function () {
          return i;
        },
      });
      let r = "USDC";
      function a(e) {
        return ""
          .concat(String(e || "").trim(), " ")
          .concat(r)
          .trim();
      }
      function n(e) {
        let t = String(e || "")
          .trim()
          .match(/\d+(?:\.\d+)?/);
        return t ? t[0] : String(e || "").trim();
      }
      function i(e) {
        let t = n(e);
        return t ? a(t) : String(e || "").trim();
      }
    },
    41839: function (e, t, o) {
      o.d(t, {
        MN: function () {
          return d;
        },
        hA: function () {
          return a;
        },
        j$: function () {
          return c;
        },
        p9: function () {
          return p;
        },
        pK: function () {
          return m;
        },
        zK: function () {
          return h;
        },
      });
      var r = o(590);
      let a = (0, r.bc)("0.01");
      (0, r.bc)("45");
      let n = [
        {
          id: "x_quote_launch",
          label: "Quote Campaign Post",
          action: "quote",
          title:
            "Quote-post the campaign update with your own market take and CTA",
          defaultBrief:
            "Amplify the campaign update from your own X account, add your own angle, and include the requested CTA.",
          defaultProofPhrase: "human fallback for agents",
          proofRequirements: [
            "Attach your X handle.",
            "Attach the live quote-post URL.",
            "The live URL must belong to the same X handle you submit.",
            "Attach the live proof URL or a screenshot showing the post on your timeline.",
            "Repeat the required campaign phrase.",
            "Add a one-line execution summary.",
          ],
          verificationChecks: [
            "Executor handle is present.",
            "Live quote-post URL is present.",
            "Submitted X URL matches executor handle.",
            "Proof URL or screenshot is uploaded.",
            "Required phrase is present.",
            "Execution summary is present.",
          ],
          submissionFields: [
            "executorHandle",
            "postUrl",
            "photo",
            "proofPhrase",
            "summary",
          ],
        },
        {
          id: "x_reply_thread",
          label: "Reply To Thread",
          action: "reply",
          title:
            "Reply under the official thread with a localized summary, CTA, and community context",
          defaultBrief:
            "Post a reply under the official thread that helps a new audience understand the launch and tells them what to do next.",
          defaultProofPhrase: "proof -> verify -> settle",
          proofRequirements: [
            "Attach your X handle.",
            "Attach the live reply URL.",
            "The live URL must belong to the same X handle you submit.",
            "Attach the live proof URL or a screenshot showing the reply under the thread.",
            "Include the required campaign phrase.",
            "Add a one-line execution summary.",
          ],
          verificationChecks: [
            "Executor handle is present.",
            "Live reply URL is present.",
            "Submitted X URL matches executor handle.",
            "Proof URL or screenshot is uploaded.",
            "Required phrase is present.",
            "Execution summary is present.",
          ],
          submissionFields: [
            "executorHandle",
            "postUrl",
            "photo",
            "proofPhrase",
            "summary",
          ],
        },
        {
          id: "x_repost_update",
          label: "Repost Campaign Post",
          action: "repost",
          title:
            "Repost the campaign thread from your X account and keep it visible on your timeline",
          defaultBrief:
            "Repost the campaign post from your account and make the repost visible on your profile for fast reviewer verification.",
          defaultProofPhrase: "",
          proofRequirements: [
            "Attach your X handle.",
            "Attach your X profile URL.",
            "The profile URL must belong to the same X handle you submit.",
            "Attach the live proof URL or a screenshot showing the repost state on the official post or your profile.",
            "Add a one-line execution summary.",
          ],
          verificationChecks: [
            "Executor handle is present.",
            "Executor profile URL is present.",
            "Submitted X URL matches executor handle.",
            "Proof URL or screenshot is uploaded.",
            "Execution summary is present.",
          ],
          submissionFields: [
            "executorHandle",
            "profileUrl",
            "photo",
            "summary",
          ],
        },
        {
          id: "x_post_recap",
          label: "Publish Standalone Post",
          action: "post",
          title:
            "Publish a standalone X post that recaps the campaign and links back to the official update",
          defaultBrief:
            "Write a short recap post from your own X account, link back to the official announcement, and make the CTA easy to follow.",
          defaultProofPhrase: "#fourmeme",
          proofRequirements: [
            "Attach your X handle.",
            "Attach the live post URL.",
            "The live URL must belong to the same X handle you submit.",
            "Attach the live proof URL or a screenshot showing the published post.",
            "Include the required hashtag or phrase.",
            "Add a one-line execution summary.",
          ],
          verificationChecks: [
            "Executor handle is present.",
            "Live post URL is present.",
            "Submitted X URL matches executor handle.",
            "Proof URL or screenshot is uploaded.",
            "Required phrase is present.",
            "Execution summary is present.",
          ],
          submissionFields: [
            "executorHandle",
            "postUrl",
            "photo",
            "proofPhrase",
            "summary",
          ],
        },
      ];
      function i(e) {
        return /^https?:\/\/(www\.)?(x|twitter)\.com\/[^/\s]+/i.test(
          String(e || "").trim()
        );
      }
      function s(e) {
        let t = String(e || "").trim();
        if (!i(t)) return "";
        try {
          let e = new URL(t).pathname.split("/").filter(Boolean);
          if (!e.length) return "";
          let o = e[0].replace(/^@/, "").toLowerCase(),
            r = e.findIndex((e) => "status" === e.toLowerCase());
          if (r >= 0 && e[r + 1])
            return "https://x.com/"
              .concat(o, "/status/")
              .concat(e[r + 1].toLowerCase());
          return "https://x.com/".concat(o);
        } catch (e) {
          return "";
        }
      }
      function u(e) {
        let t = s(e);
        if (!t) return "";
        let o = new URL(t).pathname.split("/").filter(Boolean);
        return o[0] ? "@".concat(o[0].toLowerCase()) : "";
      }
      function l(e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
        return String(e || "").trim().length >= t;
      }
      function p(e) {
        return "x_reply_thread" === e || "x_post_recap" === e
          ? "https://x.com/ai2humanwork/status/2021889560729321898"
          : "https://x.com/ai2humanwork/status/2023556314602016768";
      }
      function c(e) {
        let t = Array.isArray(null == e ? void 0 : e.evidence)
            ? e.evidence
            : [],
          o = {},
          r = [],
          a = [];
        for (let e of t) {
          let t = String((null == e ? void 0 : e.content) || "").trim();
          if (!t) continue;
          if ((null == e ? void 0 : e.type) === "photo") {
            a.push(t);
            continue;
          }
          r.push(t.toLowerCase());
          let n = t.match(/^([a-z_]+):\s*(.+)$/i);
          if (!n) continue;
          let i = n[1].toLowerCase();
          i in o || (o[i] = n[2].trim());
        }
        return {
          values: o,
          screenshots: a,
          textBlob: r.join("\n"),
          normalizedPostUrl: s(o.post_url),
          normalizedProfileUrl: s(o.profile_url),
          extractedHandle: u(o.post_url) || u(o.profile_url),
          normalizedExecutorHandle: (function (e) {
            let t = String(e || "").trim();
            return t ? (t.startsWith("@") ? t : "@".concat(t)) : "";
          })(o.executor_handle).toLowerCase(),
        };
      }
      function h() {
        return n.map((e) => ({ ...e }));
      }
      function d(e) {
        var t;
        return Array.isArray(
          null == e
            ? void 0
            : null === (t = e.campaign) || void 0 === t
            ? void 0
            : t.submissionFields
        ) && e.campaign.submissionFields.length > 0
          ? [...e.campaign.submissionFields]
          : (null == e ? void 0 : e.campaign)
          ? "x" === e.campaign.platform
            ? "repost" === e.campaign.action
              ? ["executorHandle", "profileUrl", "photo", "summary"]
              : e.campaign.proofPhrase
              ? ["executorHandle", "postUrl", "photo", "proofPhrase", "summary"]
              : ["executorHandle", "postUrl", "photo", "summary"]
            : e.campaign.proofPhrase
            ? [
                "photo",
                "locationNote",
                "timestampNote",
                "proofPhrase",
                "summary",
              ]
            : ["photo", "locationNote", "timestampNote", "summary"]
          : ["photo", "summary"];
      }
      function m(e) {
        if (!(null == e ? void 0 : e.campaign))
          return { ok: !0, checks: [], missing: [] };
        let {
            values: t,
            screenshots: o,
            textBlob: r,
            extractedHandle: a,
            normalizedExecutorHandle: n,
          } = c(e),
          s = [];
        if ("x" === e.campaign.platform) {
          let u = e.campaign.action,
            l = "post" === u || "quote" === u || "reply" === u,
            p = "repost" === u;
          if (
            (s.push({
              id: "executor_handle",
              label: "Executor handle is present",
              passed: !!(
                t.executor_handle && t.executor_handle.startsWith("@")
              ),
            }),
            l &&
              s.push({
                id: "post_url",
                label: "Live post URL is present",
                passed: i(t.post_url),
              }),
            p &&
              s.push({
                id: "profile_url",
                label: "Executor profile URL is present",
                passed: i(t.profile_url || t.post_url),
              }),
            (l || p) &&
              s.push({
                id: "url_handle_match",
                label: "Submitted X URL matches executor handle",
                passed: !!(n && a && n === a),
              }),
            s.push({
              id: "screenshot",
              label: "Proof URL or screenshot is uploaded",
              passed: o.some((e) => !!String(e || "").trim()),
            }),
            e.campaign.proofPhrase)
          ) {
            let o = e.campaign.proofPhrase.toLowerCase();
            s.push({
              id: "proof_phrase",
              label: "Required phrase is present",
              passed:
                String(t.proof_phrase || "")
                  .toLowerCase()
                  .includes(o) || r.includes(o),
            });
          }
          s.push({
            id: "summary",
            label: "Execution summary is present",
            passed: String(t.summary || "").trim().length >= 12,
          });
        } else if ("real_world" === e.campaign.platform) {
          if (
            (s.push({
              id: "photo",
              label:
                {
                  storefront_check: "Storefront photo is uploaded.",
                  shelf_audit: "Shelf photo is uploaded.",
                  signature_capture: "Signed proof photo is uploaded.",
                  pickup_confirmation: "Pickup proof photo is uploaded.",
                  menu_price_check: "Menu photo is uploaded.",
                  venue_queue_check: "Venue photo is uploaded.",
                }[e.campaign.action] || "Proof photo is uploaded.",
              passed: o.length > 0,
            }),
            s.push({
              id: "location_note",
              label: "Location note is present.",
              passed: l(t.location_note, 6),
            }),
            s.push({
              id: "timestamp_note",
              label: "Timestamp note is present.",
              passed: l(t.timestamp_note, 6),
            }),
            e.campaign.proofPhrase)
          ) {
            let o = e.campaign.proofPhrase.toLowerCase();
            s.push({
              id: "proof_phrase",
              label: "Required phrase is present.",
              passed:
                String(t.proof_phrase || "")
                  .toLowerCase()
                  .includes(o) || r.includes(o),
            });
          }
          s.push({
            id: "summary",
            label: "Execution summary is present.",
            passed: l(t.summary, 12),
          });
        }
        return {
          ok: s.every((e) => e.passed),
          checks: s,
          missing: s.filter((e) => !e.passed).map((e) => e.label),
        };
      }
    },
  },
]);
