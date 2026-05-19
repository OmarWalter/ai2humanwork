(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [4884],
  {
    39497: function (e, a, n) {
      Promise.resolve().then(n.bind(n, 8101));
    },
    82675: function (e, a, n) {
      "use strict";
      n.d(a, {
        V: function () {
          return r;
        },
      });
      var t = n(72797);
      let i = [
        {
          id: "planner_agent",
          title: "Planner Agent",
          kind: "agent",
          description:
            "Owns route selection, turns the request into an execution plan, and decides whether the task stays autonomous or escalates.",
        },
        {
          id: "onchainos_precheck",
          title: "Precheck Agent",
          kind: "infra",
          description:
            "Runs wallet, market, and trade checks before the planner decides whether to stay autonomous or escalate.",
        },
        {
          id: "dispatcher_agent",
          title: "Dispatcher Agent",
          kind: "agent",
          description:
            "Matches blocked work to a payout-ready operator and writes the execution brief, proof rules, and payout target.",
        },
        {
          id: "human_operator",
          title: "Human Operator",
          kind: "human",
          description:
            "Executes the real-world step and returns structured proof.",
        },
        {
          id: "verifier_agent",
          title: "Verifier Agent",
          kind: "agent",
          description:
            "Checks proof structure, field integrity, and duplicate submissions before payout can move.",
        },
        {
          id: "settlement_agent",
          title: "Settlement Agent",
          kind: "agent",
          description:
            "Releases payout only after the verifier marks the task payable.",
        },
        {
          id: "x402_gate_agent",
          title: "x402 Gate Agent",
          kind: "agent",
          description:
            "Archived payment-gated proof bundle flow kept as a secondary capability.",
        },
      ];
      function s(e, a) {
        return (
          !!Array.isArray(null == e ? void 0 : e.evidence) &&
          e.evidence.some((e) =>
            String((null == e ? void 0 : e.content) || "").startsWith(a)
          )
        );
      }
      function r(e) {
        let a = (function (e) {
          let a = Array.isArray(null == e ? void 0 : e.evidence)
              ? e.evidence
              : [],
            n = new Map();
          for (let e of a) {
            let a = String((null == e ? void 0 : e.content) || "")
              .trim()
              .match(/^agent_event:\s*([a-z0-9_]+)\s*\|\s*(.+)$/i);
            a &&
              n.set(a[1].toLowerCase(), {
                createdAt: e.createdAt,
                content: a[2].trim(),
              });
          }
          return n;
        })(e);
        return i.map((n) => {
          let i = a.get(n.id);
          return {
            ...n,
            state: (function (e, a) {
              let n = null == e ? void 0 : e.status,
                t = s(e, "x402_bundle_paid:");
              switch (a) {
                case "planner_agent":
                  if ("ai_running" === n) return "active";
                  if (
                    [
                      "ai_failed",
                      "ai_done",
                      "human_assigned",
                      "human_done",
                      "verified",
                      "paid",
                    ].includes(n)
                  )
                    return "done";
                  return "waiting";
                case "onchainos_precheck":
                  if ("ai_running" === n) return "active";
                  if ("ai_done" === n) return "done";
                  if (
                    [
                      "ai_failed",
                      "human_assigned",
                      "human_done",
                      "verified",
                      "paid",
                    ].includes(n)
                  )
                    return "blocked";
                  return "waiting";
                case "dispatcher_agent":
                  if ("ai_failed" === n) return "active";
                  if (
                    [
                      "human_assigned",
                      "human_done",
                      "verified",
                      "paid",
                    ].includes(n)
                  )
                    return "done";
                  return "waiting";
                case "human_operator":
                  if ("human_assigned" === n) return "active";
                  if (["human_done", "verified", "paid"].includes(n))
                    return "done";
                  return "waiting";
                case "verifier_agent":
                  if ("human_done" === n) return "active";
                  if (["verified", "paid"].includes(n)) return "done";
                  return "waiting";
                case "settlement_agent":
                  if ("verified" === n) return "active";
                  if ("paid" === n) return "done";
                  return "waiting";
                case "x402_gate_agent":
                  if (t) return "done";
                  if (["human_done", "verified", "paid"].includes(n))
                    return "ready";
                  return "waiting";
                default:
                  return "waiting";
              }
            })(e, n.id),
            message:
              (null == i ? void 0 : i.content) ||
              (function (e, a) {
                switch (a) {
                  case "planner_agent":
                    if (
                      [
                        "ai_failed",
                        "human_assigned",
                        "human_done",
                        "verified",
                        "paid",
                      ].includes(null == e ? void 0 : e.status)
                    )
                      return "Completed route selection and handed the blocked task to dispatcher-led fallback.";
                    if ((null == e ? void 0 : e.status) === "ai_done")
                      return "Finished route selection and kept the task on the autonomous onchain path.";
                    return "Waiting to inspect the task.";
                  case "onchainos_precheck":
                    if ((null == e ? void 0 : e.status) === "ai_running")
                      return "Checking wallet, market, and trade routes before escalation.";
                    if ((null == e ? void 0 : e.status) === "ai_done")
                      return "Cleared the task for autonomous execution after the precheck passed.";
                    if (
                      [
                        "ai_failed",
                        "human_assigned",
                        "human_done",
                        "verified",
                        "paid",
                      ].includes(null == e ? void 0 : e.status)
                    )
                      return t.Wj;
                    return "Waiting for planner input.";
                  case "dispatcher_agent":
                    if ((null == e ? void 0 : e.status) === "ai_failed")
                      return "Searching for a payout-ready operator.";
                    if (
                      [
                        "human_assigned",
                        "human_done",
                        "verified",
                        "paid",
                      ].includes(null == e ? void 0 : e.status)
                    )
                      return "Accepted the planner handoff and routed the task to a human executor.";
                    return "Idle until the planner escalates.";
                  case "human_operator":
                    if ((null == e ? void 0 : e.status) === "human_assigned")
                      return "Completing the assigned action and collecting structured proof.";
                    if (
                      ["human_done", "verified", "paid"].includes(
                        null == e ? void 0 : e.status
                      )
                    )
                      return "Submitted structured evidence for review.";
                    return "Waiting for assignment.";
                  case "verifier_agent":
                    if ((null == e ? void 0 : e.status) === "human_done")
                      return "Reviewing proof completeness and integrity.";
                    if (
                      ["verified", "paid"].includes(
                        null == e ? void 0 : e.status
                      )
                    )
                      return "Proof passed verification.";
                    return "Waiting for human evidence.";
                  case "settlement_agent":
                    if ((null == e ? void 0 : e.status) === "verified")
                      return "Ready to release payment on the selected settlement rail.";
                    if ((null == e ? void 0 : e.status) === "paid")
                      return "Recorded the settlement receipt.";
                    return "Locked until verification passes.";
                  case "x402_gate_agent":
                    if (s(e, "x402_bundle_paid:"))
                      return "Unlocked the verification bundle with an onchain payment.";
                    if (
                      ["human_done", "verified", "paid"].includes(
                        null == e ? void 0 : e.status
                      )
                    )
                      return "Archived proof bundle can still be unlocked via x402 if needed.";
                    return "Hidden until there is proof to unlock.";
                  default:
                    return "";
                }
              })(e, n.id),
            updatedAt:
              (null == i ? void 0 : i.createdAt) ||
              (null == e ? void 0 : e.updatedAt) ||
              (null == e ? void 0 : e.createdAt) ||
              null,
          };
        });
      }
    },
    72797: function (e, a, n) {
      "use strict";
      n.d(a, {
        Wj: function () {
          return i;
        },
        p1: function () {
          return s;
        },
      });
      let t = [
          {
            id: "wallet_api",
            label: "Wallet API",
            summary:
              "Checks signer control, payout readiness, and whether the agent can complete the task from a connected execution wallet.",
          },
          {
            id: "market_api",
            label: "Market API",
            summary:
              "Checks whether a quoted onchain or market route can satisfy the request without leaving the agent workflow.",
          },
          {
            id: "trade_api",
            label: "Trade API",
            summary:
              "Checks whether asset movement and settlement can stay autonomous on the configured onchain rail.",
          },
        ],
        i =
          "Human fallback is the last-resort execution layer when onchain agents hit real-world constraints or compliance gates.";
      function s(e) {
        let a =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : "fail",
          n = "success" === a ? "autonomous_onchain" : "human_fallback",
          s = t.map((e) => e.label).join(", "),
          r = (function (e) {
            var a, n;
            let t =
                null == e
                  ? void 0
                  : null === (a = e.campaign) || void 0 === a
                  ? void 0
                  : a.platform,
              i =
                null == e
                  ? void 0
                  : null === (n = e.campaign) || void 0 === n
                  ? void 0
                  : n.action;
            return "x" === t
              ? "repost" === i || "reply" === i || "quote" === i || "post" === i
                ? "a human-owned X identity, anti-bot checks, and a live public post are still required"
                : "the task still depends on an off-agent identity or compliance gate"
              : "the task still depends on an on-site check, signature, pickup, or physical proof collection";
          })(e);
        return "autonomous_onchain" === n
          ? {
              route: n,
              apis: t,
              heading: "Planner kept the task on the autonomous onchain path.",
              precheckMessage: "Queried ".concat(
                s,
                " and cleared the task for autonomous execution."
              ),
              plannerMessage:
                "Kept the task on the autonomous onchain path after wallet, market, and trade checks cleared.",
              handoffMessage: "No human fallback required.",
            }
          : {
              route: n,
              apis: t,
              heading: "Planner escalated to last-resort human fallback.",
              precheckMessage: "Queried ".concat(s, ", but ").concat(r, "."),
              plannerMessage:
                "Escalated to the dispatcher after wallet, market, and trade checks still hit a real-world or compliance blocker.",
              handoffMessage: i,
            };
      }
    },
    8101: function (e, a, n) {
      "use strict";
      n.r(a),
        n.d(a, {
          default: function () {
            return y;
          },
        });
      var t = n(57437),
        i = n(2265),
        s = n(41839),
        r = n(82675),
        l = n(72797),
        c = n(590),
        d = n(25566);
      let o = {
          created: "Created",
          ai_running: "AI Running",
          ai_failed: "AI Failed",
          ai_done: "AI Done",
          human_assigned: "Human Assigned",
          human_done: "Human Done",
          verified: "Verified",
          paid: "Paid",
        },
        u = ["Task", "Precheck", "Planner", "Human", "Verify", "Settle"],
        h = (e) => {
          switch (e) {
            case "created":
            default:
              return 0;
            case "ai_running":
              return 1;
            case "ai_done":
            case "ai_failed":
              return 2;
            case "human_assigned":
            case "human_done":
              return 3;
            case "verified":
              return 4;
            case "paid":
              return 5;
          }
        },
        m = (e) => {
          let a = e.replace(/[^0-9.]/g, "");
          return a ? Number(a) : null;
        },
        p = (e, a) => e[a % e.length],
        v = ["Campaign", "Social", "Launch", "Growth", "Community", "Review"],
        f = ["Quote Post", "Reply", "Repost", "Standalone Post"],
        g = ["Urgent", "High", "Normal"],
        x = d.env.NEXT_PUBLIC_DEMO_ADMIN_TOKEN || "",
        j = "0x81009cc711e5e0285dd8f703aab1af69fa4a4390",
        k = d.env.NEXT_PUBLIC_SOLANA_DEMO_OPERATOR_WALLET || "",
        N = {
          waiting: "status-created",
          active: "status-ai_running",
          blocked: "status-ai_failed",
          ready: "status-human_done",
          done: "status-verified",
        };
      function y() {
        var e, a, n, d, y, _, b, w, A;
        let [S, T] = (0, i.useState)([]),
          [P, C] = (0, i.useState)(!1),
          [M, O] = (0, i.useState)(null),
          [E, q] = (0, i.useState)(null),
          [L, R] = (0, i.useState)(""),
          [H, I] = (0, i.useState)(""),
          [W, D] = (0, i.useState)("Idle"),
          [U, B] = (0, i.useState)("base"),
          F = (0, i.useMemo)(
            () => ({
              total: S.length,
              paid: S.filter((e) => "paid" === e.status).length,
              running: S.filter((e) =>
                ["ai_running", "human_assigned"].includes(e.status)
              ).length,
            }),
            [S]
          ),
          V = async () => {
            let e = await fetch("https://ai2human.work/api/tasks", { cache: "no-store" });
            T(
              (await e.json()).filter(
                (e) =>
                  !/[\u4e00-\u9fff]/.test(
                    "".concat(e.title, " ").concat(e.acceptance)
                  )
              )
            );
          },
          $ = async () => {
            if (!P) {
              C(!0);
              try {
                await fetch("https://ai2human.work/api/tasks/seed", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ count: 12, mode: "created_only" }),
                }),
                  await V();
              } finally {
                C(!1);
              }
            }
          };
        (0, i.useEffect)(() => {
          R(window.localStorage.getItem("demo_admin_token") || x), V();
        }, []),
          (0, i.useEffect)(() => {
            window.localStorage.setItem("demo_admin_token", L);
          }, [L]),
          (0, i.useEffect)(() => {
            if (!S.length && !P) {
              $();
              return;
            }
            if (!S.length) return;
            if (!S.some((e) => "created" === e.status) && !P) {
              let e = setTimeout(() => $(), 2400);
              return () => clearTimeout(e);
            }
            if (M) return;
            let e = S.find((e) => "created" === e.status);
            if (!e) return;
            let a = setTimeout(() => {
              q(e.id), G(e);
            }, 1200);
            return () => clearTimeout(a);
          }, [S, M, P]),
          (0, i.useEffect)(() => {
            if (!S.length) {
              q(null);
              return;
            }
            (E && S.some((e) => e.id === E)) || q(S[0].id);
          }, [S, E]);
        let X = async (e, a) => {
            let n = await fetch("https://ai2human.work/api/tasks/".concat(e, "/ai"), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ outcome: a, note: "Auto run" }),
            });
            if (!n.ok)
              throw Error(
                (await n.json().catch(() => ({}))).error || "AI action failed"
              );
            await V();
          },
          J = () => {
            let e = { "Content-Type": "application/json" };
            return L.trim() && (e["x-admin-token"] = L.trim()), e;
          },
          K = async function (e) {
            let a =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : "Fallback Operator",
              n = "base" === U ? j : k,
              t = await fetch("https://ai2human.work/api/tasks/".concat(e, "/human"), {
                method: "POST",
                headers: J(),
                body: JSON.stringify({ name: a, walletAddress: n || void 0 }),
              });
            if (!t.ok)
              throw Error(
                (await t.json().catch(() => ({}))).error ||
                  "Assign human failed"
              );
            await V();
          },
          Q = async (e) => {
            var a, n, t, i, r, l;
            let c = (0, s.MN)(e),
              d = "@demooperator".concat(e.id.replace(/-/g, "").slice(0, 4)),
              o = "https://x.com/"
                .concat(d.slice(1), "/status/")
                .concat(e.id.replace(/-/g, "").slice(0, 18)),
              u = "https://x.com/".concat(d.slice(1)),
              h = c.includes("locationNote")
                ? [
                    "/freelance-hero.jpg",
                    "/freelance-desk.jpg",
                    "/freelance-team.jpg",
                  ][e.id.charCodeAt(0) % 3]
                : "/brand/ai2human-social-".concat(
                    (e.id.charCodeAt(0) % 3) + 1,
                    ".png"
                  ),
              m = [
                "Front entrance verified on Market Street",
                "Product shelf checked near refrigerated aisle",
                "Pickup desk verified in the lobby",
                "Menu board checked at the main counter",
                "Queue observed at the south entrance",
              ][e.id.charCodeAt(1) % 5],
              p = "Checked at ".concat(
                new Date().toLocaleString("en-US", { hour12: !1 })
              ),
              v =
                (null === (a = e.campaign) || void 0 === a
                  ? void 0
                  : a.platform) === "real_world"
                  ? "Completed the ".concat(
                      (null === (n = e.campaign) || void 0 === n
                        ? void 0
                        : n.label) || "field",
                      " task on site and returned the requested proof package for review."
                    )
                  : (null === (t = e.campaign) || void 0 === t
                      ? void 0
                      : t.action) === "repost"
                  ? "Reposted the official campaign update from ".concat(
                      e.campaign.requesterHandle || "@official",
                      " and kept it visible on profile."
                    )
                  : "Completed "
                      .concat(
                        (null === (i = e.campaign) || void 0 === i
                          ? void 0
                          : i.action) || "campaign",
                        " task for "
                      )
                      .concat(
                        (null === (r = e.campaign) || void 0 === r
                          ? void 0
                          : r.requesterHandle) || "@official",
                        " and kept the result live for review."
                      ),
              f = await fetch("https://ai2human.work/api/tasks/".concat(e.id, "/evidence"), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  by: "human",
                  executorHandle: c.includes("executorHandle") ? d : void 0,
                  postUrl: c.includes("postUrl") ? o : "",
                  profileUrl: c.includes("profileUrl") ? u : "",
                  proofPhrase:
                    (c.includes("proofPhrase") &&
                      (null === (l = e.campaign) || void 0 === l
                        ? void 0
                        : l.proofPhrase)) ||
                    "",
                  locationNote: c.includes("locationNote") ? m : "",
                  timestampNote: c.includes("timestampNote") ? p : "",
                  summary: v,
                  screenshotUrl: c.includes("photo") ? h : "",
                }),
              });
            if (!f.ok)
              throw Error(
                (await f.json().catch(() => ({}))).error ||
                  "Evidence submission failed"
              );
            let g = await f.json().catch(() => ({}));
            return await V(), g;
          },
          G = async (e) => {
            if (!M) {
              O(e.id), I("");
              try {
                var a, n, t, i, s;
                D("Planner started Wallet / Market / Trade precheck"),
                  await X(e.id, "fail"),
                  D(
                    "Precheck blocked the autonomous path, handing off to dispatcher"
                  ),
                  await K(e.id),
                  D("Dispatcher assigned a fallback operator"),
                  D("Structured proof submitted, verifier reviewing");
                let r = await Q(e);
                D(
                  (null == r
                    ? void 0
                    : null === (a = r.payment) || void 0 === a
                    ? void 0
                    : a.method) === "solana_native"
                    ? "Settled on archived Solana rail"
                    : (null == r
                        ? void 0
                        : null === (n = r.payment) || void 0 === n
                        ? void 0
                        : n.method) === "base_erc20"
                    ? "Settled on Base"
                    : (null == r
                        ? void 0
                        : null === (t = r.payment) || void 0 === t
                        ? void 0
                        : t.method) === "bnb_erc20"
                    ? "Settled on archived BNB rail"
                    : (null == r
                        ? void 0
                        : null === (i = r.payment) || void 0 === i
                        ? void 0
                        : i.method) === "xlayer_erc20"
                    ? "Settled on archived X Layer rail"
                    : (
                        null == r
                          ? void 0
                          : null === (s = r.verification) || void 0 === s
                          ? void 0
                          : s.ok
                      )
                    ? "Verified and settled in demo mode"
                    : "Structured proof submitted"
                );
              } catch (a) {
                let e = a instanceof Error ? a.message : "Demo run failed";
                I(e), D("Failed: ".concat(e));
              } finally {
                O(null);
              }
            }
          },
          z = (0, i.useMemo)(
            () =>
              S.map((e, a) => {
                var n, t;
                let i = null !== (t = m(e.budget)) && void 0 !== t ? t : 0;
                return {
                  ...e,
                  budgetValue: i,
                  location:
                    (null === (n = e.campaign) || void 0 === n
                      ? void 0
                      : n.requesterHandle) || p(v, a),
                  type: e.campaign ? "X ".concat(e.campaign.action) : p(f, a),
                  urgency: p(g, a),
                  avatarSeed: (a % 6) + 1,
                };
              }),
            [S]
          ),
          Z = (0, i.useMemo)(() => z.slice(0, 12), [z]),
          Y = (0, i.useMemo)(
            () => [
              {
                name: "Alex Chen",
                location: "Austin",
                rate: "$55/hr",
                tags: ["verification", "pickup", "photo"],
                available: !0,
              },
              {
                name: "Maya Li",
                location: "Shanghai",
                rate: "$42/hr",
                tags: ["onsite", "timestamp", "delivery"],
                available: !0,
              },
              {
                name: "Ryo Tanaka",
                location: "Tokyo",
                rate: "$68/hr",
                tags: ["research", "interview", "report"],
                available: !1,
              },
              {
                name: "Samira K",
                location: "Dubai",
                rate: "$75/hr",
                tags: ["signing", "verification", "rush"],
                available: !0,
              },
              {
                name: "Ben Hart",
                location: "Berlin",
                rate: "$48/hr",
                tags: ["pickup", "errands", "proof"],
                available: !0,
              },
              {
                name: "Nina Zhou",
                location: "Singapore",
                rate: "$62/hr",
                tags: ["photo", "retail", "audit"],
                available: !0,
              },
            ],
            []
          ),
          ee = S.find((e) => e.id === E) || null,
          ea = (0, i.useMemo)(
            () => (ee ? (0, s.pK)(ee) : { ok: !0, checks: [], missing: [] }),
            [ee]
          ),
          en = (0, i.useMemo)(
            () =>
              ee ? (0, r.V)(ee).filter((e) => "x402_gate_agent" !== e.id) : [],
            [ee]
          ),
          et = (0, i.useMemo)(() => {
            if (!ee) return null;
            let e = "ai_done" === ee.status ? "success" : "fail";
            return (0, l.p1)(ee, e);
          }, [ee]),
          ei = ee ? h(ee.status) : 0,
          es = "Base";
        return (0, t.jsxs)("div", {
          className: "page mvp live-demo",
          children: [
            (0, t.jsxs)("header", {
              className: "market-hero",
              children: [
                (0, t.jsxs)("div", {
                  children: [
                    (0, t.jsxs)("div", {
                      className: "auto-banner",
                      children: [
                        (0, t.jsxs)("span", {
                          className: "auto-pill",
                          children: [
                            (0, t.jsx)("span", {
                              className: "auto-dot",
                              "aria-hidden": !0,
                            }),
                            "AUTO-RUNNING DEMO",
                          ],
                        }),
                        (0, t.jsx)("span", {
                          className: "auto-tag",
                          children: "judge walkthrough",
                        }),
                      ],
                    }),
                    (0, t.jsx)("p", {
                      className: "eyebrow",
                      children: "Base Agent Demo",
                    }),
                    (0, t.jsx)("h1", {
                      children:
                        "Planner precheck → human fallback → proof → verify → settle on ".concat(
                          es
                        ),
                    }),
                    (0, t.jsxs)("p", {
                      className: "mvp-lead",
                      children: [
                        "Single-scenario playback for judges. The planner queries Wallet API, Market API, and Trade API first. If the task is still blocked by real-world constraints or compliance gates, ai2human dispatches a local operator, verifies proof, and releases settlement on ",
                        es,
                        ".",
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className: "mvp-steps",
                      children: u.map((e, a) =>
                        (0, t.jsxs)(
                          "div",
                          {
                            className: "step-card",
                            children: [
                              (0, t.jsx)("span", { children: a + 1 }),
                              (0, t.jsx)("p", { children: e }),
                            ],
                          },
                          e
                        )
                      ),
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "market-kpis",
                  children: [
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("span", { children: "Loop stages" }),
                        (0, t.jsx)("strong", { children: "6" }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("span", { children: "Paid tasks" }),
                        (0, t.jsx)("strong", { children: F.paid }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("span", { children: "Fallback rule" }),
                        (0, t.jsx)("strong", { children: "Last resort" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsxs)("section", {
              className: "market-grid",
              children: [
                (0, t.jsxs)("div", {
                  className: "market-card",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "block-header",
                      children: [
                        (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsx)("h2", { children: "Auto loop status" }),
                            (0, t.jsx)("p", {
                              className: "mvp-muted",
                              children:
                                "Continuous judge walkthrough. Planner precheck happens before human fallback.",
                            }),
                          ],
                        }),
                        (0, t.jsx)("span", {
                          className: "status-pill ".concat(
                            M ? "status-ai_running" : "status-ai_done"
                          ),
                          children: M ? "Running" : P ? "Seeding" : "Idle",
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className: "auto-progress",
                      "aria-hidden": !0,
                      children: (0, t.jsx)("span", {
                        style: {
                          width: "".concat(
                            Math.min(100, Math.round((ei / 5) * 100)),
                            "%"
                          ),
                        },
                      }),
                    }),
                    (0, t.jsxs)("div", {
                      className: "auto-status",
                      children: [
                        (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsx)("span", { children: "Mode" }),
                            (0, t.jsx)("strong", { children: "Submission" }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsx)("span", { children: "Cycle" }),
                            (0, t.jsx)("strong", { children: "~12s" }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsx)("span", { children: "Planner gate" }),
                            (0, t.jsx)("strong", {
                              children: "Wallet + Market + Trade",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsx)("span", { children: "Fallback policy" }),
                            (0, t.jsx)("strong", {
                              children: j ? "Payout-ready" : "Demo fallback",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("p", {
                      className: "mvp-muted",
                      children: ["Last event: ", W],
                    }),
                    (0, t.jsxs)("div", {
                      className: "demo-auth",
                      children: [
                        (0, t.jsx)("label", {
                          htmlFor: "demo-admin-token",
                          children: "Demo admin token",
                        }),
                        (0, t.jsx)("input", {
                          id: "demo-admin-token",
                          className: "mvp-input",
                          type: "password",
                          placeholder:
                            "Optional in dev, required in protected environments",
                          value: L,
                          onChange: (e) => R(e.target.value),
                        }),
                        (0, t.jsx)("label", {
                          htmlFor: "demo-settlement-rail",
                          children: "Settlement rail",
                        }),
                        (0, t.jsx)("select", {
                          id: "demo-settlement-rail",
                          className: "mvp-input",
                          value: U,
                          disabled: !0,
                          onChange: () => B("base"),
                          children: (0, t.jsx)("option", {
                            value: "base",
                            children: "Base",
                          }),
                        }),
                        (0, t.jsx)("p", {
                          className: "mvp-muted",
                          children:
                            "Demo payouts will target Base. Operator wallet: ".concat(
                              j || "not configured"
                            ),
                        }),
                      ],
                    }),
                    H &&
                      (0, t.jsxs)("p", {
                        className: "demo-error",
                        children: ["Loop paused: ", H],
                      }),
                    (0, t.jsxs)("div", {
                      className: "auto-highlight",
                      children: [
                        (0, t.jsx)("p", {
                          className: "mvp-muted",
                          children: "Now running",
                        }),
                        (0, t.jsx)("strong", {
                          children: ee ? ee.title : "Seeding tasks...",
                        }),
                        ee &&
                          (0, t.jsx)("span", {
                            className: "status-pill status-".concat(ee.status),
                            children: o[ee.status],
                          }),
                        (null == ee
                          ? void 0
                          : null === (e = ee.assignee) || void 0 === e
                          ? void 0
                          : e.walletAddress) &&
                          (0, t.jsx)("span", {
                            className: "mvp-muted",
                            children: ee.assignee.walletAddress,
                          }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className: "auto-timeline",
                      children: [
                        "Task posted",
                        "OnchainOS precheck",
                        "Planner handoff",
                        "Human fallback",
                        "Proof verified",
                        "Settled",
                      ].map((e, a) =>
                        (0, t.jsxs)(
                          "div",
                          {
                            className: "auto-step "
                              .concat(a <= ei ? "done" : "", " ")
                              .concat(a === ei ? "active" : ""),
                            children: [
                              (0, t.jsx)("span", {
                                className: "auto-index",
                                children: a + 1,
                              }),
                              (0, t.jsx)("span", { children: e }),
                            ],
                          },
                          e
                        )
                      ),
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "market-card feed",
                  children: [
                    (0, t.jsx)("div", {
                      id: "market",
                      className: "block-header",
                      children: (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsx)("h2", {
                            children: "Fallback execution queue",
                          }),
                          (0, t.jsx)("p", {
                            className: "mvp-muted",
                            children:
                              "Planner-led OnchainOS prechecks decide whether the task stays autonomous or moves into fallback.",
                          }),
                        ],
                      }),
                    }),
                    0 === Z.length &&
                      (0, t.jsx)("div", {
                        className: "market-empty",
                        children: "Seeding tasks...",
                      }),
                    (0, t.jsx)("div", {
                      className: "feed-grid compact",
                      children: Z.map((e) => {
                        var a;
                        let n = e.id === E;
                        return (0, t.jsxs)(
                          "article",
                          {
                            className: "task-card ".concat(n ? "selected" : ""),
                            children: [
                              (0, t.jsxs)("div", {
                                className: "task-head",
                                children: [
                                  (0, t.jsxs)("div", {
                                    children: [
                                      (0, t.jsx)("h3", { children: e.title }),
                                      (0, t.jsxs)("p", {
                                        children: [
                                          (0, c.iW)(e.budget),
                                          " \xb7 ",
                                          e.deadline,
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)("span", {
                                    className: "status-pill status-".concat(
                                      e.status
                                    ),
                                    children: o[e.status],
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className: "task-tags",
                                children: [
                                  (0, t.jsx)("span", {
                                    className: "tag-pill",
                                    children: e.type,
                                  }),
                                  (0, t.jsx)("span", {
                                    className: "tag-pill",
                                    children: e.location,
                                  }),
                                  (0, t.jsx)("span", {
                                    className: "tag-pill ghost",
                                    children: e.urgency,
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className: "task-meta",
                                children: [
                                  (0, t.jsxs)("span", {
                                    children: ["Acceptance: ", e.acceptance],
                                  }),
                                  (null === (a = e.campaign) || void 0 === a
                                    ? void 0
                                    : a.requesterHandle) &&
                                    (0, t.jsxs)("span", {
                                      children: [
                                        "Requester: ",
                                        e.campaign.requesterHandle,
                                      ],
                                    }),
                                  e.assignee &&
                                    (0, t.jsxs)("span", {
                                      children: [
                                        "Assignee: ",
                                        e.assignee.name,
                                        " (",
                                        e.assignee.type,
                                        ")",
                                      ],
                                    }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className: "task-footer",
                                children: [
                                  (0, t.jsx)("div", {
                                    className: "avatar badge-".concat(
                                      e.avatarSeed
                                    ),
                                  }),
                                  (0, t.jsx)("span", { children: o[e.status] }),
                                ],
                              }),
                            ],
                          },
                          e.id
                        );
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsx)("section", {
              className: "market-detail",
              children: (0, t.jsxs)("div", {
                className: "market-card detail",
                children: [
                  (0, t.jsx)("div", {
                    className: "block-header",
                    children: (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("h2", { children: "Task detail" }),
                        (0, t.jsx)("p", {
                          className: "mvp-muted",
                          children:
                            "Planner queries wallet, market, and trade routes first. Human fallback only appears when the onchain path stays blocked.",
                        }),
                      ],
                    }),
                  }),
                  !ee &&
                    (0, t.jsx)("div", {
                      className: "market-empty",
                      children: "Waiting for tasks...",
                    }),
                  ee &&
                    (0, t.jsxs)("div", {
                      className: "detail-body",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "detail-head",
                          children: [
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsx)("h3", { children: ee.title }),
                                (0, t.jsxs)("p", {
                                  children: [ee.budget, " \xb7 ", ee.deadline],
                                }),
                              ],
                            }),
                            (0, t.jsx)("span", {
                              className: "status-pill status-".concat(
                                ee.status
                              ),
                              children: o[ee.status],
                            }),
                          ],
                        }),
                        (0, t.jsx)("div", {
                          className: "mvp-stepper",
                          children: u.map((e, a) =>
                            (0, t.jsxs)(
                              "div",
                              {
                                className: "step "
                                  .concat(a <= h(ee.status) ? "done" : "", " ")
                                  .concat(a === h(ee.status) ? "active" : ""),
                                children: [
                                  (0, t.jsx)("span", { children: a + 1 }),
                                  (0, t.jsx)("p", { children: e }),
                                ],
                              },
                              e
                            )
                          ),
                        }),
                        (0, t.jsxs)("div", {
                          className: "mvp-evidence",
                          children: [
                            (0, t.jsx)("h4", {
                              children: "OnchainOS precheck",
                            }),
                            et &&
                              (0, t.jsxs)(t.Fragment, {
                                children: [
                                  (0, t.jsxs)("div", {
                                    className: "mvp-evidence-item",
                                    children: [
                                      (0, t.jsxs)("div", {
                                        className: "evidence-meta",
                                        children: [
                                          (0, t.jsx)("span", {
                                            children: "main path",
                                          }),
                                          (0, t.jsx)("span", {
                                            children:
                                              "autonomous_onchain" === et.route
                                                ? "autonomous"
                                                : "human fallback",
                                          }),
                                        ],
                                      }),
                                      (0, t.jsx)("p", {
                                        children: et.precheckMessage,
                                      }),
                                      (0, t.jsx)("p", {
                                        className: "mvp-muted",
                                        children: et.handoffMessage,
                                      }),
                                    ],
                                  }),
                                  et.apis.map((e) =>
                                    (0, t.jsxs)(
                                      "div",
                                      {
                                        className: "mvp-evidence-item",
                                        children: [
                                          (0, t.jsxs)("div", {
                                            className: "evidence-meta",
                                            children: [
                                              (0, t.jsx)("span", {
                                                children: "api",
                                              }),
                                              (0, t.jsx)("span", {
                                                children: e.label,
                                              }),
                                            ],
                                          }),
                                          (0, t.jsx)("p", {
                                            children: e.summary,
                                          }),
                                        ],
                                      },
                                      e.id
                                    )
                                  ),
                                ],
                              }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "mvp-evidence",
                          children: [
                            (0, t.jsx)("h4", {
                              children: "Multi-agent architecture",
                            }),
                            (0, t.jsx)("div", {
                              className: "reviewer-metric-grid",
                              children: en.map((e) =>
                                (0, t.jsxs)(
                                  "div",
                                  {
                                    children: [
                                      (0, t.jsx)("span", { children: e.kind }),
                                      (0, t.jsx)("strong", {
                                        children: e.title,
                                      }),
                                      (0, t.jsx)("span", {
                                        className: "status-pill ".concat(
                                          N[e.state] || "status-created"
                                        ),
                                        children: e.state,
                                      }),
                                      (0, t.jsx)("p", {
                                        className: "mvp-muted",
                                        children: e.description,
                                      }),
                                      (0, t.jsx)("p", {
                                        className: "mvp-muted",
                                        children: e.message,
                                      }),
                                    ],
                                  },
                                  e.id
                                )
                              ),
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "detail-meta",
                          children: [
                            (0, t.jsxs)("span", {
                              children: ["Acceptance: ", ee.acceptance],
                            }),
                            (null === (a = ee.campaign) || void 0 === a
                              ? void 0
                              : a.requesterName) &&
                              (0, t.jsxs)("span", {
                                children: [
                                  "Requester: ",
                                  ee.campaign.requesterName,
                                  ee.campaign.requesterHandle
                                    ? " (".concat(
                                        ee.campaign.requesterHandle,
                                        ")"
                                      )
                                    : "",
                                ],
                              }),
                            (null === (n = ee.campaign) || void 0 === n
                              ? void 0
                              : n.targetUrl) &&
                              (0, t.jsxs)("span", {
                                children: [
                                  "x" === ee.campaign.platform
                                    ? "Target"
                                    : ee.campaign.targetLabel || "Reference",
                                  ": ",
                                  ee.campaign.targetUrl,
                                ],
                              }),
                            ee.assignee &&
                              (0, t.jsxs)("span", {
                                children: [
                                  "Executor: ",
                                  ee.assignee.name,
                                  " (",
                                  ee.assignee.type,
                                  ")",
                                ],
                              }),
                            (null === (d = ee.assignee) || void 0 === d
                              ? void 0
                              : d.walletAddress) &&
                              (0, t.jsxs)("span", {
                                children: [
                                  "Wallet: ",
                                  ee.assignee.walletAddress,
                                ],
                              }),
                          ],
                        }),
                        (null === (y = ee.campaign) || void 0 === y
                          ? void 0
                          : y.brief) &&
                          (0, t.jsxs)("div", {
                            className: "mvp-evidence",
                            children: [
                              (0, t.jsx)("h4", { children: "Campaign brief" }),
                              (0, t.jsxs)("div", {
                                className: "mvp-evidence-item",
                                children: [
                                  (0, t.jsx)("p", {
                                    children: ee.campaign.brief,
                                  }),
                                  (0, t.jsx)("p", {
                                    className: "mvp-muted",
                                    children: l.Wj,
                                  }),
                                  ee.campaign.proofPhrase &&
                                    (0, t.jsxs)("p", {
                                      className: "mvp-muted",
                                      children: [
                                        "Required phrase: ",
                                        (0, t.jsx)("strong", {
                                          children: ee.campaign.proofPhrase,
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                            ],
                          }),
                        (
                          null === (b = ee.campaign) || void 0 === b
                            ? void 0
                            : null === (_ = b.proofRequirements) || void 0 === _
                            ? void 0
                            : _.length
                        )
                          ? (0, t.jsxs)("div", {
                              className: "mvp-evidence",
                              children: [
                                (0, t.jsx)("h4", {
                                  children: "Proof requirements",
                                }),
                                ee.campaign.proofRequirements.map((e) =>
                                  (0, t.jsx)(
                                    "div",
                                    {
                                      className: "mvp-evidence-item",
                                      children: (0, t.jsx)("p", {
                                        children: e,
                                      }),
                                    },
                                    e
                                  )
                                ),
                              ],
                            })
                          : null,
                        (
                          null === (A = ee.campaign) || void 0 === A
                            ? void 0
                            : null === (w = A.verificationChecks) ||
                              void 0 === w
                            ? void 0
                            : w.length
                        )
                          ? (0, t.jsxs)("div", {
                              className: "mvp-evidence",
                              children: [
                                (0, t.jsx)("h4", {
                                  children: "Verification checklist",
                                }),
                                ee.campaign.verificationChecks.map((e) => {
                                  let a = ea.checks.find((a) => a.label === e);
                                  return (0, t.jsxs)(
                                    "div",
                                    {
                                      className: "mvp-evidence-item",
                                      children: [
                                        (0, t.jsxs)("div", {
                                          className: "evidence-meta",
                                          children: [
                                            (0, t.jsx)("span", {
                                              children: "check",
                                            }),
                                            (0, t.jsx)("span", {
                                              children: (
                                                null == a ? void 0 : a.passed
                                              )
                                                ? "passed"
                                                : "waiting",
                                            }),
                                          ],
                                        }),
                                        (0, t.jsx)("p", { children: e }),
                                      ],
                                    },
                                    e
                                  );
                                }),
                              ],
                            })
                          : null,
                        (0, t.jsxs)("div", {
                          className: "mvp-evidence",
                          children: [
                            (0, t.jsx)("h4", { children: "Evidence / Logs" }),
                            0 === ee.evidence.length &&
                              (0, t.jsx)("p", {
                                className: "mvp-muted",
                                children: "No evidence yet.",
                              }),
                            ee.evidence.map((e) =>
                              (0, t.jsxs)(
                                "div",
                                {
                                  className: "mvp-evidence-item",
                                  children: [
                                    (0, t.jsxs)("div", {
                                      className: "evidence-meta",
                                      children: [
                                        (0, t.jsx)("span", { children: e.by }),
                                        (0, t.jsx)("span", {
                                          children: e.type,
                                        }),
                                        (0, t.jsx)("span", {
                                          children: new Date(
                                            e.createdAt
                                          ).toLocaleString(),
                                        }),
                                      ],
                                    }),
                                    (0, t.jsx)("p", { children: e.content }),
                                    "photo" === e.type &&
                                      (e.content.startsWith("http") ||
                                        e.content.startsWith("/")) &&
                                      (0, t.jsx)("img", {
                                        className: "evidence-photo",
                                        src: e.content,
                                        alt: "evidence",
                                      }),
                                  ],
                                },
                                e.id
                              )
                            ),
                          ],
                        }),
                      ],
                    }),
                ],
              }),
            }),
            (0, t.jsx)("section", {
              className: "market-human",
              children: (0, t.jsxs)("div", {
                className: "market-card",
                children: [
                  (0, t.jsx)("div", {
                    className: "block-header",
                    children: (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("h2", { children: "Human pool" }),
                        (0, t.jsx)("p", {
                          className: "mvp-muted",
                          children:
                            "Pre-screened fallback operators for community growth, merchant ops, and proof collection.",
                        }),
                      ],
                    }),
                  }),
                  (0, t.jsx)("div", {
                    className: "human-grid",
                    children: Y.map((e) =>
                      (0, t.jsxs)(
                        "div",
                        {
                          className: "human-card",
                          children: [
                            (0, t.jsxs)("div", {
                              className: "human-head",
                              children: [
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsx)("h3", { children: e.name }),
                                    (0, t.jsxs)("p", {
                                      children: [e.location, " \xb7 ", e.rate],
                                    }),
                                  ],
                                }),
                                (0, t.jsx)("span", {
                                  className: "status-pill ".concat(
                                    e.available
                                      ? "status-ai_running"
                                      : "status-ai_failed"
                                  ),
                                  children: e.available ? "Available" : "Busy",
                                }),
                              ],
                            }),
                            (0, t.jsx)("div", {
                              className: "task-tags",
                              children: e.tags.map((e) =>
                                (0, t.jsx)(
                                  "span",
                                  { className: "tag-pill", children: e },
                                  e
                                )
                              ),
                            }),
                            (0, t.jsx)("span", {
                              className: "mvp-muted",
                              children: "Auto-dispatch enabled",
                            }),
                          ],
                        },
                        e.name
                      )
                    ),
                  }),
                ],
              }),
            }),
          ],
        });
      }
    },
    25566: function (e) {
      var a,
        n,
        t,
        i = (e.exports = {});
      function s() {
        throw Error("setTimeout has not been defined");
      }
      function r() {
        throw Error("clearTimeout has not been defined");
      }
      function l(e) {
        if (a === setTimeout) return setTimeout(e, 0);
        if ((a === s || !a) && setTimeout)
          return (a = setTimeout), setTimeout(e, 0);
        try {
          return a(e, 0);
        } catch (n) {
          try {
            return a.call(null, e, 0);
          } catch (n) {
            return a.call(this, e, 0);
          }
        }
      }
      !(function () {
        try {
          a = "function" == typeof setTimeout ? setTimeout : s;
        } catch (e) {
          a = s;
        }
        try {
          n = "function" == typeof clearTimeout ? clearTimeout : r;
        } catch (e) {
          n = r;
        }
      })();
      var c = [],
        d = !1,
        o = -1;
      function u() {
        d &&
          t &&
          ((d = !1), t.length ? (c = t.concat(c)) : (o = -1), c.length && h());
      }
      function h() {
        if (!d) {
          var e = l(u);
          d = !0;
          for (var a = c.length; a; ) {
            for (t = c, c = []; ++o < a; ) t && t[o].run();
            (o = -1), (a = c.length);
          }
          (t = null),
            (d = !1),
            (function (e) {
              if (n === clearTimeout) return clearTimeout(e);
              if ((n === r || !n) && clearTimeout)
                return (n = clearTimeout), clearTimeout(e);
              try {
                n(e);
              } catch (a) {
                try {
                  return n.call(null, e);
                } catch (a) {
                  return n.call(this, e);
                }
              }
            })(e);
        }
      }
      function m(e, a) {
        (this.fun = e), (this.array = a);
      }
      function p() {}
      (i.nextTick = function (e) {
        var a = Array(arguments.length - 1);
        if (arguments.length > 1)
          for (var n = 1; n < arguments.length; n++) a[n - 1] = arguments[n];
        c.push(new m(e, a)), 1 !== c.length || d || l(h);
      }),
        (m.prototype.run = function () {
          this.fun.apply(null, this.array);
        }),
        (i.title = "browser"),
        (i.browser = !0),
        (i.env = {}),
        (i.argv = []),
        (i.version = ""),
        (i.versions = {}),
        (i.on = p),
        (i.addListener = p),
        (i.once = p),
        (i.off = p),
        (i.removeListener = p),
        (i.removeAllListeners = p),
        (i.emit = p),
        (i.prependListener = p),
        (i.prependOnceListener = p),
        (i.listeners = function (e) {
          return [];
        }),
        (i.binding = function (e) {
          throw Error("process.binding is not supported");
        }),
        (i.cwd = function () {
          return "/";
        }),
        (i.chdir = function (e) {
          throw Error("process.chdir is not supported");
        }),
        (i.umask = function () {
          return 0;
        });
    },
  },
  function (e) {
    e.O(0, [1839, 2971, 2117, 1744], function () {
      return e((e.s = 39497));
    }),
      (_N_E = e.O());
  },
]);
