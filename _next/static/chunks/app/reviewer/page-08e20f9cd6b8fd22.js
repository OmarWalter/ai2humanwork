(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [9331],
  {
    39998: function (e, a, t) {
      Promise.resolve().then(t.bind(t, 29037));
    },
    82675: function (e, a, t) {
      "use strict";
      t.d(a, {
        V: function () {
          return r;
        },
      });
      var n = t(72797);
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
            t = new Map();
          for (let e of a) {
            let a = String((null == e ? void 0 : e.content) || "")
              .trim()
              .match(/^agent_event:\s*([a-z0-9_]+)\s*\|\s*(.+)$/i);
            a &&
              t.set(a[1].toLowerCase(), {
                createdAt: e.createdAt,
                content: a[2].trim(),
              });
          }
          return t;
        })(e);
        return i.map((t) => {
          let i = a.get(t.id);
          return {
            ...t,
            state: (function (e, a) {
              let t = null == e ? void 0 : e.status,
                n = s(e, "x402_bundle_paid:");
              switch (a) {
                case "planner_agent":
                  if ("ai_running" === t) return "active";
                  if (
                    [
                      "ai_failed",
                      "ai_done",
                      "human_assigned",
                      "human_done",
                      "verified",
                      "paid",
                    ].includes(t)
                  )
                    return "done";
                  return "waiting";
                case "onchainos_precheck":
                  if ("ai_running" === t) return "active";
                  if ("ai_done" === t) return "done";
                  if (
                    [
                      "ai_failed",
                      "human_assigned",
                      "human_done",
                      "verified",
                      "paid",
                    ].includes(t)
                  )
                    return "blocked";
                  return "waiting";
                case "dispatcher_agent":
                  if ("ai_failed" === t) return "active";
                  if (
                    [
                      "human_assigned",
                      "human_done",
                      "verified",
                      "paid",
                    ].includes(t)
                  )
                    return "done";
                  return "waiting";
                case "human_operator":
                  if ("human_assigned" === t) return "active";
                  if (["human_done", "verified", "paid"].includes(t))
                    return "done";
                  return "waiting";
                case "verifier_agent":
                  if ("human_done" === t) return "active";
                  if (["verified", "paid"].includes(t)) return "done";
                  return "waiting";
                case "settlement_agent":
                  if ("verified" === t) return "active";
                  if ("paid" === t) return "done";
                  return "waiting";
                case "x402_gate_agent":
                  if (n) return "done";
                  if (["human_done", "verified", "paid"].includes(t))
                    return "ready";
                  return "waiting";
                default:
                  return "waiting";
              }
            })(e, t.id),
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
                      return n.Wj;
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
              })(e, t.id),
            updatedAt:
              (null == i ? void 0 : i.createdAt) ||
              (null == e ? void 0 : e.updatedAt) ||
              (null == e ? void 0 : e.createdAt) ||
              null,
          };
        });
      }
    },
    72797: function (e, a, t) {
      "use strict";
      t.d(a, {
        Wj: function () {
          return i;
        },
        p1: function () {
          return s;
        },
      });
      let n = [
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
          t = "success" === a ? "autonomous_onchain" : "human_fallback",
          s = n.map((e) => e.label).join(", "),
          r = (function (e) {
            var a, t;
            let n =
                null == e
                  ? void 0
                  : null === (a = e.campaign) || void 0 === a
                  ? void 0
                  : a.platform,
              i =
                null == e
                  ? void 0
                  : null === (t = e.campaign) || void 0 === t
                  ? void 0
                  : t.action;
            return "x" === n
              ? "repost" === i || "reply" === i || "quote" === i || "post" === i
                ? "a human-owned X identity, anti-bot checks, and a live public post are still required"
                : "the task still depends on an off-agent identity or compliance gate"
              : "the task still depends on an on-site check, signature, pickup, or physical proof collection";
          })(e);
        return "autonomous_onchain" === t
          ? {
              route: t,
              apis: n,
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
              route: t,
              apis: n,
              heading: "Planner escalated to last-resort human fallback.",
              precheckMessage: "Queried ".concat(s, ", but ").concat(r, "."),
              plannerMessage:
                "Escalated to the dispatcher after wallet, market, and trade checks still hit a real-world or compliance blocker.",
              handoffMessage: i,
            };
      }
    },
    29037: function (e, a, t) {
      "use strict";
      t.r(a),
        t.d(a, {
          default: function () {
            return h;
          },
        });
      var n = t(57437),
        i = t(2265),
        s = t(41839),
        r = t(82675),
        d = t(590);
      let l = {
          created: "Created",
          ai_running: "AI Running",
          ai_failed: "AI Failed",
          ai_done: "AI Done",
          human_assigned: "Human Assigned",
          human_done: "Human Done",
          verified: "Verified",
          paid: "Paid",
        },
        c = ["Task", "AI", "Human", "Verify", "Settle"],
        o = {
          waiting: "status-created",
          active: "status-ai_running",
          blocked: "status-ai_failed",
          ready: "status-human_done",
          done: "status-verified",
        },
        u = (e) => {
          switch (e) {
            case "created":
            default:
              return 0;
            case "ai_running":
            case "ai_done":
            case "ai_failed":
              return 1;
            case "human_assigned":
            case "human_done":
              return 2;
            case "verified":
              return 3;
            case "paid":
              return 4;
          }
        };
      function h() {
        var e, a, t, h, m, p, v, g, f, x, j, k, w, _, N, b, y, A, S;
        let [C, R] = (0, i.useState)([]),
          [q, P] = (0, i.useState)(null),
          [H, I] = (0, i.useState)(""),
          [M, E] = (0, i.useState)(!0),
          [T, D] = (0, i.useState)(null),
          [W, L] = (0, i.useState)(""),
          [O, V] = (0, i.useState)(""),
          [B, F] = (0, i.useState)("Need more evidence"),
          [U, G] = (0, i.useState)("Demo Human"),
          [K, Q] = (0, i.useState)(""),
          [z, J] = (0, i.useState)(""),
          [X, Z] = (0, i.useState)(null),
          [$, Y] = (0, i.useState)([]),
          [ee, ea] = (0, i.useState)([]),
          [et, en] = (0, i.useState)("base"),
          [ei, es] = (0, i.useState)(""),
          [er, ed] = (0, i.useState)(""),
          [el, ec] = (0, i.useState)(""),
          eo = async () => {
            let e = await fetch("https://ai2human.work/api/tasks", { cache: "no-store" }),
              a = await e.json();
            a.sort((e, a) => +new Date(a.updatedAt) - +new Date(e.updatedAt)),
              R(a);
            let t = await fetch("/api/metrics", { cache: "no-store" });
            t.ok && Z(await t.json());
            let n = await fetch("/api/payments?limit=12", {
              cache: "no-store",
            });
            n.ok && Y(await n.json()), E(!1);
          },
          eu = async () => {
            let e = await fetch("/api/humans?sort=top_rated", {
              cache: "no-store",
            });
            e.ok && ea((await e.json()).rows || []);
          };
        (0, i.useEffect)(() => {
          I(window.localStorage.getItem("admin_api_token") || ""), eo(), eu();
          let e = setInterval(() => {
            eo(), eu();
          }, 5e3);
          return () => clearInterval(e);
        }, []),
          (0, i.useEffect)(() => {
            window.localStorage.setItem("admin_api_token", H);
          }, [H]),
          (0, i.useEffect)(() => {
            if (!C.length) {
              P(null);
              return;
            }
            if (!q || !C.some((e) => e.id === q)) {
              var e;
              let a = C.find((e) =>
                ["ai_done", "human_done"].includes(e.status)
              );
              P(
                null !== (e = null == a ? void 0 : a.id) && void 0 !== e
                  ? e
                  : C[0].id
              );
            }
          }, [C, q]);
        let eh =
          null !== (_ = C.find((e) => e.id === q)) && void 0 !== _ ? _ : null;
        (0, i.useEffect)(() => {
          var e;
          eh &&
            eh.id !== el &&
            (ec(eh.id),
            es(
              (null === (e = eh.assignee) || void 0 === e
                ? void 0
                : e.walletAddress) || ""
            ),
            ed((0, d.HZ)(eh.budget)),
            en("base"));
        }, [eh, el]);
        let em = (0, i.useMemo)(
            () => ({
              pendingReview: C.filter(
                (e) => "ai_done" === e.status || "human_done" === e.status
              ).length,
              readyToSettle: C.filter((e) => "verified" === e.status).length,
              blocked: C.filter((e) => "ai_failed" === e.status).length,
            }),
            [C]
          ),
          ep = ee.filter((e) => e.walletAddress),
          ev = (0, i.useMemo)(
            () => (eh ? (0, s.pK)(eh) : { ok: !0, checks: [], missing: [] }),
            [eh]
          ),
          eg = (0, i.useMemo)(
            () =>
              eh ? (0, r.V)(eh).filter((e) => "x402_gate_agent" !== e.id) : [],
            [eh]
          ),
          ef = async (e, a, t) => {
            if (eh) {
              D(e), L(""), V("");
              try {
                var n;
                let e = await fetch(a, {
                    method:
                      null !== (n = null == t ? void 0 : t.method) &&
                      void 0 !== n
                        ? n
                        : "POST",
                    headers: (function (e) {
                      let a =
                          arguments.length > 1 &&
                          void 0 !== arguments[1] &&
                          arguments[1],
                        t = {};
                      return (
                        a && (t["Content-Type"] = "application/json"),
                        e.trim() && (t["x-admin-token"] = e.trim()),
                        t
                      );
                    })(H, !!(null == t ? void 0 : t.body)),
                    body: (null == t ? void 0 : t.body)
                      ? JSON.stringify(t.body)
                      : void 0,
                  }),
                  i = await e.json().catch(() => ({}));
                if (!e.ok) throw Error(i.error || "Request failed");
                await eo(), V("Action completed.");
              } catch (e) {
                L(e instanceof Error ? e.message : "Request failed");
              } finally {
                D(null);
              }
            }
          };
        return (0, n.jsxs)("div", {
          className: "page mvp reviewer-page",
          children: [
            (0, n.jsxs)("header", {
              className: "market-hero",
              children: [
                (0, n.jsxs)("div", {
                  children: [
                    (0, n.jsx)("p", {
                      className: "eyebrow",
                      children: "Reviewer Console",
                    }),
                    (0, n.jsx)("h1", {
                      children:
                        "Approve, reject, settle — with strict state control",
                    }),
                    (0, n.jsx)("p", {
                      className: "mvp-lead",
                      children:
                        "Admin-only actions for trusted closure. This page is the operational layer behind the live demo.",
                    }),
                    (0, n.jsx)("div", {
                      className: "mvp-steps",
                      children: c.map((e, a) =>
                        (0, n.jsxs)(
                          "div",
                          {
                            className: "step-card",
                            children: [
                              (0, n.jsx)("span", { children: a + 1 }),
                              (0, n.jsx)("p", { children: e }),
                            ],
                          },
                          e
                        )
                      ),
                    }),
                  ],
                }),
                (0, n.jsxs)("div", {
                  className: "market-kpis",
                  children: [
                    (0, n.jsxs)("div", {
                      children: [
                        (0, n.jsx)("span", { children: "Pending review" }),
                        (0, n.jsx)("strong", { children: em.pendingReview }),
                      ],
                    }),
                    (0, n.jsxs)("div", {
                      children: [
                        (0, n.jsx)("span", { children: "Ready to settle" }),
                        (0, n.jsx)("strong", { children: em.readyToSettle }),
                      ],
                    }),
                    (0, n.jsxs)("div", {
                      children: [
                        (0, n.jsx)("span", { children: "Blocked" }),
                        (0, n.jsx)("strong", { children: em.blocked }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, n.jsxs)("section", {
              className: "market-card reviewer-metrics",
              children: [
                (0, n.jsx)("div", {
                  className: "block-header",
                  children: (0, n.jsxs)("div", {
                    children: [
                      (0, n.jsx)("h2", { children: "Public metrics" }),
                      (0, n.jsx)("p", {
                        className: "mvp-muted",
                        children: "Operational visibility for closure health.",
                      }),
                    ],
                  }),
                }),
                (0, n.jsxs)("div", {
                  className: "reviewer-metric-grid",
                  children: [
                    (0, n.jsxs)("div", {
                      children: [
                        (0, n.jsx)("span", { children: "Created" }),
                        (0, n.jsx)("strong", {
                          children:
                            null !== (N = null == X ? void 0 : X.created) &&
                            void 0 !== N
                              ? N
                              : 0,
                        }),
                      ],
                    }),
                    (0, n.jsxs)("div", {
                      children: [
                        (0, n.jsx)("span", { children: "In progress" }),
                        (0, n.jsx)("strong", {
                          children:
                            null !== (b = null == X ? void 0 : X.inProgress) &&
                            void 0 !== b
                              ? b
                              : 0,
                        }),
                      ],
                    }),
                    (0, n.jsxs)("div", {
                      children: [
                        (0, n.jsx)("span", { children: "Verified" }),
                        (0, n.jsx)("strong", {
                          children:
                            null !== (y = null == X ? void 0 : X.verified) &&
                            void 0 !== y
                              ? y
                              : 0,
                        }),
                      ],
                    }),
                    (0, n.jsxs)("div", {
                      children: [
                        (0, n.jsx)("span", { children: "Paid" }),
                        (0, n.jsx)("strong", {
                          children:
                            null !== (A = null == X ? void 0 : X.paid) &&
                            void 0 !== A
                              ? A
                              : 0,
                        }),
                      ],
                    }),
                    (0, n.jsxs)("div", {
                      children: [
                        (0, n.jsx)("span", { children: "Fail rate" }),
                        (0, n.jsx)("strong", {
                          children: X ? "".concat(X.failRate, "%") : "0%",
                        }),
                      ],
                    }),
                    (0, n.jsxs)("div", {
                      children: [
                        (0, n.jsx)("span", { children: "Total" }),
                        (0, n.jsx)("strong", {
                          children:
                            null !== (S = null == X ? void 0 : X.total) &&
                            void 0 !== S
                              ? S
                              : 0,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, n.jsxs)("section", {
              className: "market-grid",
              children: [
                (0, n.jsxs)("div", {
                  className: "market-card feed",
                  children: [
                    (0, n.jsx)("div", {
                      className: "block-header",
                      children: (0, n.jsxs)("div", {
                        children: [
                          (0, n.jsx)("h2", { children: "Review queue" }),
                          (0, n.jsx)("p", {
                            className: "mvp-muted",
                            children: "Tasks sorted by latest update.",
                          }),
                        ],
                      }),
                    }),
                    M &&
                      (0, n.jsx)("div", {
                        className: "market-empty",
                        children: "Loading tasks...",
                      }),
                    !M &&
                      !C.length &&
                      (0, n.jsx)("div", {
                        className: "market-empty",
                        children: "No tasks found.",
                      }),
                    (0, n.jsx)("div", {
                      className: "reviewer-queue",
                      children: C.map((e) =>
                        (0, n.jsxs)(
                          "button",
                          {
                            type: "button",
                            className: "reviewer-queue-item ".concat(
                              q === e.id ? "active" : ""
                            ),
                            onClick: () => P(e.id),
                            children: [
                              (0, n.jsxs)("div", {
                                className: "task-head",
                                children: [
                                  (0, n.jsxs)("div", {
                                    children: [
                                      (0, n.jsx)("h3", { children: e.title }),
                                      (0, n.jsxs)("p", {
                                        children: [
                                          (0, d.iW)(e.budget),
                                          " \xb7 ",
                                          e.deadline,
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, n.jsx)("span", {
                                    className: "status-pill status-".concat(
                                      e.status
                                    ),
                                    children: l[e.status],
                                  }),
                                ],
                              }),
                              (0, n.jsxs)("p", {
                                className: "mvp-muted",
                                children: [
                                  "Updated: ",
                                  new Date(e.updatedAt).toLocaleString(),
                                ],
                              }),
                            ],
                          },
                          e.id
                        )
                      ),
                    }),
                  ],
                }),
                (0, n.jsxs)("div", {
                  className: "market-card detail",
                  children: [
                    (0, n.jsx)("div", {
                      className: "block-header",
                      children: (0, n.jsxs)("div", {
                        children: [
                          (0, n.jsx)("h2", { children: "Task actions" }),
                          (0, n.jsx)("p", {
                            className: "mvp-muted",
                            children:
                              "Only valid transitions are accepted by API.",
                          }),
                        ],
                      }),
                    }),
                    (0, n.jsx)("label", {
                      className: "reviewer-label",
                      htmlFor: "admin-token",
                      children: "Admin token",
                    }),
                    (0, n.jsx)("input", {
                      id: "admin-token",
                      className: "mvp-input",
                      type: "password",
                      placeholder: "x-admin-token",
                      value: H,
                      onChange: (e) => I(e.target.value),
                    }),
                    W &&
                      (0, n.jsx)("p", {
                        className: "reviewer-error",
                        children: W,
                      }),
                    O &&
                      (0, n.jsx)("p", {
                        className: "reviewer-success",
                        children: O,
                      }),
                    !eh &&
                      (0, n.jsx)("div", {
                        className: "market-empty",
                        children: "Select a task from the queue.",
                      }),
                    eh &&
                      (0, n.jsxs)("div", {
                        className: "detail-body",
                        children: [
                          (0, n.jsxs)("div", {
                            className: "detail-head",
                            children: [
                              (0, n.jsxs)("div", {
                                children: [
                                  (0, n.jsx)("h3", { children: eh.title }),
                                  (0, n.jsxs)("p", {
                                    children: [
                                      (0, d.iW)(eh.budget),
                                      " \xb7 ",
                                      eh.deadline,
                                    ],
                                  }),
                                ],
                              }),
                              (0, n.jsx)("span", {
                                className: "status-pill status-".concat(
                                  eh.status
                                ),
                                children: l[eh.status],
                              }),
                            ],
                          }),
                          (0, n.jsx)("div", {
                            className: "mvp-stepper",
                            children: c.map((e, a) =>
                              (0, n.jsxs)(
                                "div",
                                {
                                  className: "step "
                                    .concat(
                                      a <= u(eh.status) ? "done" : "",
                                      " "
                                    )
                                    .concat(a === u(eh.status) ? "active" : ""),
                                  children: [
                                    (0, n.jsx)("span", { children: a + 1 }),
                                    (0, n.jsx)("p", { children: e }),
                                  ],
                                },
                                e
                              )
                            ),
                          }),
                          (0, n.jsxs)("div", {
                            className: "mvp-evidence",
                            children: [
                              (0, n.jsx)("h4", {
                                children: "Multi-agent collaboration",
                              }),
                              (0, n.jsx)("div", {
                                className: "reviewer-metric-grid",
                                children: eg.map((e) =>
                                  (0, n.jsxs)(
                                    "div",
                                    {
                                      children: [
                                        (0, n.jsx)("span", {
                                          children:
                                            "human" === e.kind
                                              ? "human"
                                              : "agent",
                                        }),
                                        (0, n.jsx)("strong", {
                                          children: e.title,
                                        }),
                                        (0, n.jsx)("span", {
                                          className: "status-pill ".concat(
                                            o[e.state] || "status-created"
                                          ),
                                          children: e.state,
                                        }),
                                        (0, n.jsx)("p", {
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
                          (0, n.jsxs)("div", {
                            className: "mvp-evidence",
                            children: [
                              (0, n.jsx)("h4", { children: "Task brief" }),
                              (0, n.jsxs)("div", {
                                className: "mvp-evidence-item",
                                children: [
                                  (0, n.jsxs)("div", {
                                    className: "evidence-meta",
                                    children: [
                                      (0, n.jsx)("span", {
                                        children: "acceptance",
                                      }),
                                      (0, n.jsx)("span", {
                                        children:
                                          (null === (e = eh.campaign) ||
                                          void 0 === e
                                            ? void 0
                                            : e.platform) || "general",
                                      }),
                                    ],
                                  }),
                                  (0, n.jsx)("p", { children: eh.acceptance }),
                                  (null === (a = eh.campaign) || void 0 === a
                                    ? void 0
                                    : a.brief) &&
                                    (0, n.jsx)("p", {
                                      className: "mvp-muted",
                                      children: eh.campaign.brief,
                                    }),
                                  (null === (t = eh.campaign) || void 0 === t
                                    ? void 0
                                    : t.requesterName) &&
                                    (0, n.jsxs)("p", {
                                      className: "mvp-muted",
                                      children: [
                                        "Requested by ",
                                        eh.campaign.requesterName,
                                        eh.campaign.requesterHandle
                                          ? " (".concat(
                                              eh.campaign.requesterHandle,
                                              ")"
                                            )
                                          : "",
                                      ],
                                    }),
                                  (null === (h = eh.campaign) || void 0 === h
                                    ? void 0
                                    : h.targetUrl) &&
                                    (0, n.jsxs)("p", {
                                      className: "mvp-muted",
                                      children: [
                                        "x" === eh.campaign.platform
                                          ? "Target post"
                                          : eh.campaign.targetLabel ||
                                            "Reference",
                                        ":",
                                        " ",
                                        (0, n.jsx)("a", {
                                          href: eh.campaign.targetUrl,
                                          target: "_blank",
                                          rel: "noreferrer",
                                          children: eh.campaign.targetUrl,
                                        }),
                                      ],
                                    }),
                                  (null === (m = eh.campaign) || void 0 === m
                                    ? void 0
                                    : m.proofPhrase) &&
                                    (0, n.jsxs)("p", {
                                      className: "mvp-muted",
                                      children: [
                                        "Required phrase: ",
                                        (0, n.jsx)("strong", {
                                          children: eh.campaign.proofPhrase,
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                            ],
                          }),
                          (
                            null === (v = eh.campaign) || void 0 === v
                              ? void 0
                              : null === (p = v.proofRequirements) ||
                                void 0 === p
                              ? void 0
                              : p.length
                          )
                            ? (0, n.jsxs)("div", {
                                className: "mvp-evidence",
                                children: [
                                  (0, n.jsx)("h4", {
                                    children: "Proof requirements",
                                  }),
                                  eh.campaign.proofRequirements.map((e) =>
                                    (0, n.jsx)(
                                      "div",
                                      {
                                        className: "mvp-evidence-item",
                                        children: (0, n.jsx)("p", {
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
                            null === (f = eh.campaign) || void 0 === f
                              ? void 0
                              : null === (g = f.verificationChecks) ||
                                void 0 === g
                              ? void 0
                              : g.length
                          )
                            ? (0, n.jsxs)("div", {
                                className: "mvp-evidence",
                                children: [
                                  (0, n.jsx)("h4", {
                                    children: "Reviewer checklist",
                                  }),
                                  eh.campaign.verificationChecks.map((e) => {
                                    let a = ev.checks.find(
                                      (a) => a.label === e
                                    );
                                    return (0, n.jsxs)(
                                      "div",
                                      {
                                        className: "mvp-evidence-item",
                                        children: [
                                          (0, n.jsxs)("div", {
                                            className: "evidence-meta",
                                            children: [
                                              (0, n.jsx)("span", {
                                                children: "check",
                                              }),
                                              (0, n.jsx)("span", {
                                                children: (
                                                  null == a ? void 0 : a.passed
                                                )
                                                  ? "passed"
                                                  : "missing",
                                              }),
                                            ],
                                          }),
                                          (0, n.jsx)("p", { children: e }),
                                        ],
                                      },
                                      e
                                    );
                                  }),
                                ],
                              })
                            : null,
                          (0, n.jsxs)("div", {
                            className: "mvp-evidence",
                            children: [
                              (0, n.jsx)("h4", {
                                children: "Settlement target",
                              }),
                              (0, n.jsxs)("div", {
                                className: "mvp-evidence-item",
                                children: [
                                  (0, n.jsxs)("div", {
                                    className: "evidence-meta",
                                    children: [
                                      (0, n.jsx)("span", {
                                        children: "receiver",
                                      }),
                                      (0, n.jsx)("span", {
                                        children:
                                          (null === (x = eh.assignee) ||
                                          void 0 === x
                                            ? void 0
                                            : x.type) || "unassigned",
                                      }),
                                    ],
                                  }),
                                  (0, n.jsx)("p", {
                                    children:
                                      (null === (j = eh.assignee) ||
                                      void 0 === j
                                        ? void 0
                                        : j.name) ||
                                      "No executor assigned yet.",
                                  }),
                                  (null === (k = eh.assignee) || void 0 === k
                                    ? void 0
                                    : k.walletAddress) &&
                                    (0, n.jsx)("p", {
                                      className: "mvp-muted",
                                      children: eh.assignee.walletAddress,
                                    }),
                                  !(null === (w = eh.assignee) || void 0 === w
                                    ? void 0
                                    : w.walletAddress) &&
                                    (0, n.jsx)("p", {
                                      className: "mvp-muted",
                                      children:
                                        "Select an operator with a payout address, or override the receiver at settle time.",
                                    }),
                                ],
                              }),
                            ],
                          }),
                          (0, n.jsxs)("div", {
                            className: "reviewer-actions",
                            children: [
                              ("ai_done" === eh.status ||
                                "human_done" === eh.status) &&
                                (0, n.jsx)("button", {
                                  className: "button",
                                  disabled: !!T || !!(eh.campaign && !ev.ok),
                                  onClick: () =>
                                    ef(
                                      "verify",
                                      "https://ai2human.work/api/tasks/".concat(eh.id, "/verify")
                                    ),
                                  children:
                                    "verify" === T ? "Approving..." : "Approve",
                                }),
                              eh.campaign &&
                                !ev.ok &&
                                (0, n.jsx)("p", {
                                  className: "mvp-muted",
                                  children:
                                    "Verification is blocked until all required evidence checks pass.",
                                }),
                              "verified" === eh.status &&
                                (0, n.jsxs)(n.Fragment, {
                                  children: [
                                    (0, n.jsx)("select", {
                                      className: "mvp-input",
                                      value: et,
                                      disabled: !0,
                                      onChange: () => en("base"),
                                      children: (0, n.jsx)("option", {
                                        value: "base",
                                        children: "Settle on Base",
                                      }),
                                    }),
                                    (0, n.jsx)("input", {
                                      className: "mvp-input",
                                      value: ei,
                                      onChange: (e) => es(e.target.value),
                                      placeholder:
                                        "Base receiver address (optional override)",
                                    }),
                                    (0, n.jsx)("input", {
                                      className: "mvp-input",
                                      value: er,
                                      onChange: (e) => ed(e.target.value),
                                      placeholder: "Amount",
                                    }),
                                    (0, n.jsx)("p", {
                                      className: "mvp-muted",
                                      children:
                                        "Leave the amount unchanged to settle the task budget on Base.",
                                    }),
                                    (0, n.jsx)("button", {
                                      className: "button buttonPrimary",
                                      disabled: !!T,
                                      onClick: () =>
                                        ef(
                                          "settle",
                                          "https://ai2human.work/api/tasks/".concat(
                                            eh.id,
                                            "/settle"
                                          ),
                                          {
                                            body: {
                                              network: et,
                                              receiverAddress: ei || void 0,
                                              amount: er || void 0,
                                            },
                                          }
                                        ),
                                      children:
                                        "settle" === T
                                          ? "Settling on Base..."
                                          : "Settle on Base",
                                    }),
                                  ],
                                }),
                              "ai_failed" === eh.status &&
                                (0, n.jsxs)(n.Fragment, {
                                  children: [
                                    (0, n.jsxs)("select", {
                                      className: "mvp-input",
                                      value: z,
                                      onChange: (e) =>
                                        (function (e) {
                                          J(e);
                                          let a = ee.find(
                                            (a) => a.human.id === e
                                          );
                                          a &&
                                            (G(a.human.name),
                                            Q(a.walletAddress || ""));
                                        })(e.target.value),
                                      children: [
                                        (0, n.jsx)("option", {
                                          value: "",
                                          children:
                                            "Select operator with wallet",
                                        }),
                                        ep.map((e) =>
                                          (0, n.jsxs)(
                                            "option",
                                            {
                                              value: e.human.id,
                                              children: [
                                                e.human.name,
                                                " \xb7 ",
                                                e.human.city,
                                                " \xb7 ",
                                                e.walletAddress,
                                              ],
                                            },
                                            e.human.id
                                          )
                                        ),
                                      ],
                                    }),
                                    (0, n.jsxs)("p", {
                                      className: "mvp-muted",
                                      children: [
                                        ep.length,
                                        " operator profiles currently have a connected Privy wallet.",
                                      ],
                                    }),
                                    (0, n.jsx)("input", {
                                      className: "mvp-input",
                                      value: U,
                                      onChange: (e) => {
                                        J(""), G(e.target.value);
                                      },
                                      placeholder: "Human operator name",
                                    }),
                                    (0, n.jsx)("input", {
                                      className: "mvp-input",
                                      value: K,
                                      onChange: (e) => {
                                        J(""), Q(e.target.value);
                                      },
                                      placeholder:
                                        "Human operator wallet (EVM or Solana, optional)",
                                    }),
                                    (0, n.jsx)("button", {
                                      className: "button",
                                      disabled: !!T,
                                      onClick: () =>
                                        ef(
                                          "assign",
                                          "https://ai2human.work/api/tasks/".concat(eh.id, "/human"),
                                          {
                                            body: {
                                              name: U || "Demo Human",
                                              walletAddress: K || void 0,
                                            },
                                          }
                                        ),
                                      children:
                                        "assign" === T
                                          ? "Assigning..."
                                          : "Assign Human",
                                    }),
                                  ],
                                }),
                              "paid" !== eh.status &&
                                (0, n.jsxs)(n.Fragment, {
                                  children: [
                                    (0, n.jsx)("input", {
                                      className: "mvp-input",
                                      value: B,
                                      onChange: (e) => F(e.target.value),
                                      placeholder: "Reject reason",
                                    }),
                                    (0, n.jsx)("button", {
                                      className: "button",
                                      disabled: !!T,
                                      onClick: () =>
                                        ef(
                                          "reject",
                                          "https://ai2human.work/api/tasks/".concat(
                                            eh.id,
                                            "/reject"
                                          ),
                                          {
                                            body: {
                                              reason:
                                                B || "Rejected by reviewer",
                                            },
                                          }
                                        ),
                                      children:
                                        "reject" === T
                                          ? "Rejecting..."
                                          : "Reject",
                                    }),
                                  ],
                                }),
                            ],
                          }),
                          (0, n.jsxs)("div", {
                            className: "mvp-evidence",
                            children: [
                              (0, n.jsx)("h4", {
                                children: "Evidence timeline",
                              }),
                              0 === eh.evidence.length &&
                                (0, n.jsx)("p", {
                                  className: "mvp-muted",
                                  children: "No evidence available.",
                                }),
                              eh.evidence.map((e) =>
                                (0, n.jsxs)(
                                  "div",
                                  {
                                    className: "mvp-evidence-item",
                                    children: [
                                      (0, n.jsxs)("div", {
                                        className: "evidence-meta",
                                        children: [
                                          (0, n.jsx)("span", {
                                            children: e.by,
                                          }),
                                          (0, n.jsx)("span", {
                                            children: e.type,
                                          }),
                                          (0, n.jsx)("span", {
                                            children: new Date(
                                              e.createdAt
                                            ).toLocaleString(),
                                          }),
                                        ],
                                      }),
                                      (0, n.jsx)("p", { children: e.content }),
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
              ],
            }),
            (0, n.jsxs)("section", {
              className: "market-card reviewer-ledger",
              children: [
                (0, n.jsx)("div", {
                  className: "block-header",
                  children: (0, n.jsxs)("div", {
                    children: [
                      (0, n.jsx)("h2", { children: "Settlement ledger" }),
                      (0, n.jsx)("p", {
                        className: "mvp-muted",
                        children:
                          "Latest settlement records, with Base transaction proof shown first and historical rails preserved in the ledger.",
                      }),
                    ],
                  }),
                }),
                !$.length &&
                  (0, n.jsx)("div", {
                    className: "market-empty",
                    children: "No settlements yet.",
                  }),
                !!$.length &&
                  (0, n.jsx)("div", {
                    className: "reviewer-ledger-list",
                    children: $.map((e) =>
                      (0, n.jsxs)(
                        "div",
                        {
                          className: "reviewer-ledger-item",
                          children: [
                            (0, n.jsxs)("div", {
                              children: [
                                (0, n.jsx)("strong", { children: e.amount }),
                                (0, n.jsxs)("p", {
                                  className: "mvp-muted",
                                  children: [
                                    e.receiver,
                                    " \xb7 ",
                                    e.tokenSymbol || d.Go,
                                    " \xb7 ",
                                    e.method,
                                  ],
                                }),
                                e.payerAddress &&
                                  (0, n.jsxs)("p", {
                                    className: "mvp-muted",
                                    children: ["payer ", e.payerAddress],
                                  }),
                                e.receiverAddress &&
                                  (0, n.jsxs)("p", {
                                    className: "mvp-muted",
                                    children: ["to ", e.receiverAddress],
                                  }),
                                e.txHash &&
                                  e.explorerUrl &&
                                  (0, n.jsx)("p", {
                                    className: "mvp-muted",
                                    children: (0, n.jsxs)("a", {
                                      href: e.explorerUrl,
                                      target: "_blank",
                                      rel: "noreferrer",
                                      children: [
                                        e.txHash.slice(0, 10),
                                        "...",
                                        e.txHash.slice(-6),
                                      ],
                                    }),
                                  }),
                              ],
                            }),
                            (0, n.jsxs)("div", {
                              className: "reviewer-ledger-meta",
                              children: [
                                (0, n.jsx)("span", {
                                  children: (
                                    e.taskId ||
                                    e.fallbackOrderId ||
                                    e.id
                                  ).slice(0, 8),
                                }),
                                (0, n.jsx)("span", {
                                  children: e.source || "task",
                                }),
                                (0, n.jsx)("span", {
                                  children: e.network || "demo",
                                }),
                                (0, n.jsx)("span", {
                                  children: new Date(
                                    e.createdAt
                                  ).toLocaleString(),
                                }),
                              ],
                            }),
                          ],
                        },
                        e.id
                      )
                    ),
                  }),
              ],
            }),
          ],
        });
      }
    },
  },
  function (e) {
    e.O(0, [1839, 2971, 2117, 1744], function () {
      return e((e.s = 39998));
    }),
      (_N_E = e.O());
  },
]);
