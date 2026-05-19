(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1931],
  {
    10193: function (e, a, n) {
      Promise.resolve().then(n.bind(n, 57340));
    },
    590: function (e, a, n) {
      "use strict";
      n.d(a, {
        Go: function () {
          return s;
        },
        HZ: function () {
          return t;
        },
        bc: function () {
          return i;
        },
        iW: function () {
          return l;
        },
      });
      let s = "USDC";
      function i(e) {
        return ""
          .concat(String(e || "").trim(), " ")
          .concat(s)
          .trim();
      }
      function t(e) {
        let a = String(e || "")
          .trim()
          .match(/\d+(?:\.\d+)?/);
        return a ? a[0] : String(e || "").trim();
      }
      function l(e) {
        let a = t(e);
        return a ? i(a) : String(e || "").trim();
      }
    },
    57340: function (e, a, n) {
      "use strict";
      n.r(a),
        n.d(a, {
          default: function () {
            return _;
          },
        });
      var s = n(57437),
        i = n(27648),
        t = n(2265),
        l = n(590),
        c = n(42934),
        r = n.n(c);
      let d = {
        nav: { app: "Buy Now" },
        hero: {
          eyebrow: "Base Agent Fallback Infra",
          titleA: "Agents hit reality.",
          titleB: "ai2human closes the loop.",
          lead: "The planner runs wallet, market, and trade prechecks first. If campaign growth, merchant onboarding, compliance, or real-world execution still blocks the task, ai2human dispatches a human operator, collects structured proof, verifies completion, and settles on Base.",
          ctaPrimary: "Buy Now",
          ctaSecondary: "Open Task Board",
          ctaTertiary: "Open Submission Proof",
        },
        meta: ["human fallback infra", "planner precheck", "base settlement"],
        section: {
          stackTitle: "Planner + Fallback Stack",
          stackDesc:
            "Wallet, market, and trade prechecks happen before fallback. Dispatch, proof, verification, and settlement stay inside one auditable loop.",
          stackItems: [
            {
              name: "precheck",
              label: "Planner Precheck",
              desc: "The planner queries wallet, market, and trade routes before deciding whether to stay autonomous.",
            },
            {
              name: "dispatch",
              label: "Human Dispatch",
              desc: "Only after the precheck fails does the dispatcher route the blocked task to a local operator.",
            },
            {
              name: "proof",
              label: "Proof Bundle",
              desc: "Capture structured evidence: photos, timestamps, signed receipts, and operator notes.",
            },
            {
              name: "settlement",
              label: "Base Settlement",
              desc: "Payment follows verification. When configured, settlement writes a real Base transaction hash.",
            },
          ],
          liveTitle: "Submission Walkthrough",
          liveDesc:
            "One blocked AI task flows through planner precheck, human fallback, proof, verification, and Base settlement.",
          loopTitle:
            "The Loop: Precheck → Human fallback → Proof → Verify → Settle",
          loopDesc:
            "The agent handles what it can. Human fallback is the last-resort execution layer when onchain agents hit real-world constraints or compliance gates.",
          loopBoards: {
            intake: "Blocked Task",
            console: "Proof Review",
            proof: "Proof + Settlement",
          },
          caseTitle: "Best-Fit Scenarios",
          caseDesc:
            "Campaign growth, merchant ops, and compliance gates that agents cannot finish alone: identity-bound posts, merchant checks, screenshots, signatures, and proof-based verification on Base.",
          entryTitle: "Three Roles, One Closed Loop",
          entryDesc:
            "Buyer, operator, and reviewer stay inside the same auditable flow.",
          entries: [
            {
              title: "Task Buyer",
              desc: "Post a blocked agent step and define the proof required for settlement.",
            },
            {
              title: "Reviewer",
              desc: "Approve proof packages and release payment only after verification.",
            },
            {
              title: "Operator Pool",
              desc: "Dispatch local humans for signatures, pickups, audits, and on-site proof.",
            },
          ],
          entryKickers: {
            hire: "task source",
            publish: "verification",
            human: "execution",
          },
          entryPanels: {
            hireTitle: "Post one blocked step with a proof rule",
            hireDesc:
              "Define the real-world action, the evidence bundle, and the condition that must clear before payment is released.",
            publishTitle: "Review proof and release payment",
            publishDesc:
              "The reviewer sees the proof package, verifies completion, and only then clears settlement.",
            humanTitle: "Dispatch an operator for reality-bound work",
            humanDesc:
              "Operators handle store visits, signed receipts, identity checks, and handoffs that agents cannot do alone.",
          },
        },
        footer: {
          tag: "ai2human — Human fallback infrastructure for AI agents",
          links: ["Live Demo", "Submission Proof", "Reviewer Console"],
        },
      };
      function o(e, a) {
        return Array.from({ length: a }).flatMap(() => e);
      }
      function _() {
        let [e, a] = (0, t.useState)("hire"),
          n = (0, t.useMemo)(
            () =>
              o(
                [
                  {
                    title: "Reply under the launch thread with a localized CTA",
                    meta: "X campaign \xb7 ".concat(
                      (0, l.bc)("0.01"),
                      " \xb7 2h"
                    ),
                    badge: "blocked",
                    tags: ["reply", "proof", "verify"],
                  },
                  {
                    title:
                      "Quote-post the campaign update with your market take",
                    meta: "X campaign \xb7 ".concat(
                      (0, l.bc)("0.02"),
                      " \xb7 6h"
                    ),
                    badge: "needs human",
                    tags: ["quote", "growth", "proof"],
                  },
                  {
                    title:
                      "Repost the launch thread and keep it live for review",
                    meta: "X campaign \xb7 ".concat(
                      (0, l.bc)("0.01"),
                      " \xb7 12h"
                    ),
                    badge: "review",
                    tags: ["repost", "timeline", "review"],
                  },
                  {
                    title:
                      "Capture a merchant onboarding proof screenshot and summary",
                    meta: "Merchant ops \xb7 ".concat(
                      (0, l.bc)("10"),
                      " \xb7 2h"
                    ),
                    badge: "settled",
                    tags: ["merchant", "proof", "settle"],
                  },
                  {
                    title: "Publish a standalone campaign recap post with CTA",
                    meta: "Community growth \xb7 ".concat(
                      (0, l.bc)("0.03"),
                      " \xb7 4h"
                    ),
                    badge: "needs human",
                    tags: ["post", "cta", "verify"],
                  },
                ],
                6
              ),
            []
          ),
          c = (0, t.useMemo)(
            () =>
              o(
                [
                  {
                    title: "Shanghai \xb7 bilingual X reply / proof capture",
                    meta: "".concat(
                      (0, l.bc)("0.02"),
                      " \xb7 ready in 2 hours"
                    ),
                    badge: "available",
                    tags: ["photo", "proof", "fast"],
                  },
                  {
                    title:
                      "Hong Kong \xb7 campaign quote-post / thread support",
                    meta: "".concat((0, l.bc)("0.03"), " \xb7 same day"),
                    badge: "available",
                    tags: ["receipt", "verify", "proof"],
                  },
                  {
                    title:
                      "Singapore \xb7 merchant onboarding check / screenshot proof",
                    meta: "".concat((0, l.bc)("8"), " \xb7 same day"),
                    badge: "available",
                    tags: ["pickup", "delivery", "proof"],
                  },
                  {
                    title: "Dubai \xb7 growth recap / localized CTA",
                    meta: "".concat((0, l.bc)("0.03"), " \xb7 high priority"),
                    badge: "available",
                    tags: ["verify", "photo", "proof"],
                  },
                  {
                    title: "Seoul \xb7 merchant confirmation / follow-up proof",
                    meta: "".concat((0, l.bc)("12"), " \xb7 video ok"),
                    badge: "available",
                    tags: ["sign", "proof", "urgent"],
                  },
                ],
                6
              ),
            []
          ),
          _ = (0, t.useMemo)(() => {
            let e = [
              {
                title: "Review queue \xb7 campaign reply task",
                meta: "waiting for proof package",
                tags: ["verify", "proof", "approve"],
              },
              {
                title: "Payment release gate \xb7 growth task",
                meta: "verified before settle",
                tags: ["settle", "review", "base"],
              },
              {
                title: "Dispute check \xb7 missing screenshot",
                meta: "re-review proof bundle",
                tags: ["proof", "review", "retry"],
              },
              {
                title: "Settlement ledger \xb7 latest tx hash",
                meta: "linked to an onchain explorer",
                tags: ["ledger", "tx", "proof"],
              },
              {
                title: "Operator payout check \xb7 ready",
                meta: "release after verification pass",
                tags: ["review", "proof", "settle"],
              },
            ];
            return [...e, ...e];
          }, []),
          h = (0, t.useMemo)(() => {
            let e = n
              .slice(0, 14)
              .map((e, a) => ({ ...e, seed: a % 2 == 0 ? "a" : "b" }));
            return [...e, ...e];
          }, [n]),
          m = (0, t.useMemo)(
            () => [
              "[task] campaign reply mission posted with proof requirements",
              "[precheck] wallet, market, and trade routes queried before escalation",
              "[planner] identity-bound post still required, escalating to dispatcher",
              "[dispatch] routing to operator in Shanghai as last-resort fallback",
              "[proof] evidence uploaded: live post url + screenshot + summary",
              "[verify] reviewer approved the bundle",
              "[settle] payment released on Base after verification",
              "[ledger] tx hash attached to settlement record",
            ],
            []
          ),
          p = (0, t.useMemo)(() => {
            let e = [
              { label: "task", value: "T-18F2" },
              { label: "payee", value: "Growth Operator" },
              { label: "amount", value: (0, l.bc)("12.00") },
              { label: "method", value: "base_erc20" },
              { label: "status", value: "paid" },
            ];
            return [...e, ...e];
          }, []),
          g = (0, t.useMemo)(
            () => [
              {
                title: "Campaign Reply Execution",
                desc: "The planner cannot clear an identity-bound social action onchain, so ai2human dispatches a human operator for the post and proof.",
                tags: ["growth", "proof", "verify"],
              },
              {
                title: "Merchant Proof Collection",
                desc: "A human captures merchant evidence, onboarding confirmation, and timestamp before payment clears.",
                tags: ["merchant", "human", "timestamp"],
              },
              {
                title: "Planner + Settlement",
                desc: "Wallet, market, and trade prechecks decide the route before proof artifacts are settled on Base.",
                tags: ["precheck", "base", "settle"],
              },
            ],
            []
          );
        return (0, s.jsxs)("div", {
          className: r().page,
          children: [
            (0, s.jsxs)("header", {
              className: r().nav,
              children: [
                (0, s.jsxs)("div", {
                  className: r().brand,
                  children: [
                    (0, s.jsx)("div", {
                      className: r().brandMark,
                      "aria-hidden": !0,
                    }),
                    (0, s.jsx)("span", { children: "ai2human" }),
                  ],
                }),
                // (0, s.jsxs)("nav", {
                //   className: r().navLinks,
                //   "aria-label": "Primary",
                //   children: [
                //     (0, s.jsx)(i.default, {
                //       href: "/tasks",
                //       children: "Tasks",
                //     }),
                //     (0, s.jsx)(i.default, {
                //       href: "/submission",
                //       children: "Submission",
                //     }),
                //     (0, s.jsx)(i.default, {
                //       href: "/livedemo",
                //       children: "Live Demo",
                //     }),
                //     (0, s.jsx)(i.default, {
                //       href: "/reviewer",
                //       children: "Reviewer",
                //     }),
                //   ],
                // }),
                (0, s.jsx)("div", {
                  className: r().navActions,
                  children: (0, s.jsx)(i.default, {
                    className: r().navAppLink,
                    href: "https://app.uniswap.org/swap?chain=mainnet&inputCurrency=NATIVE&outputCurrency=0xComingSoon",
                    children: d.nav.app,
                  }),
                }),
              ],
            }),
            (0, s.jsxs)("main", {
              children: [
                (0, s.jsxs)("section", {
                  className: r().hero,
                  children: [
                    (0, s.jsxs)("div", {
                      className: r().heroCopy,
                      children: [
                        (0, s.jsxs)("div", {
                          className: r().eyebrow,
                          children: [
                            (0, s.jsx)("span", { className: r().eyebrowDot }),
                            d.hero.eyebrow,
                          ],
                        }),
                        (0, s.jsxs)("h1", {
                          className: r().title,
                          children: [
                            d.hero.titleA,
                            (0, s.jsx)("br", {}),
                            (0, s.jsx)("span", {
                              className: r().titleAccent,
                              children: d.hero.titleB,
                            }),
                          ],
                        }),
                        (0, s.jsx)("p", {
                          className: r().lead,
                          children: d.hero.lead,
                        }),
                        (0, s.jsxs)("div", {
                          className: r().heroActions,
                          children: [
                            (0, s.jsx)(i.default, {
                              className: ""
                                .concat(r().button, " ")
                                .concat(r().buttonPrimary),
                              href: "https://app.uniswap.org/swap?chain=mainnet&inputCurrency=NATIVE&outputCurrency=0xComingSoon",
                              children: d.hero.ctaPrimary,
                            }),
                            // (0, s.jsx)(i.default, {
                            //   className: ""
                            //     .concat(r().button, " ")
                            //     .concat(r().buttonGhost),
                            //   href: "/tasks",
                            //   children: d.hero.ctaSecondary,
                            // }),
                            // (0, s.jsx)(i.default, {
                            //   className: r().button,
                            //   href: "/submission",
                            //   children: d.hero.ctaTertiary,
                            // }),
                          ],
                        }),
                        (0, s.jsx)("div", {
                          className: r().heroMeta,
                          children: d.meta.map((e) =>
                            (0, s.jsx)(
                              "span",
                              { className: r().metaChip, children: e },
                              e
                            )
                          ),
                        }),
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: r().heroVisual,
                      children: [
                        (0, s.jsx)("div", {
                          className: r().orb,
                          "aria-hidden": !0,
                        }),
                        (0, s.jsx)("div", {
                          className: r().marketWidget,
                          children: (0, s.jsxs)("div", {
                            className: r().widgetInner,
                            children: [
                              (0, s.jsx)("div", {
                                className: r().widgetTop,
                                children: (0, s.jsx)("span", {
                                  className: r().widgetTitle,
                                  children: "LIVE FALLBACK LOOP",
                                }),
                              }),
                              (0, s.jsxs)("div", {
                                className: r().marketCols,
                                children: [
                                  (0, s.jsxs)("div", {
                                    className: r().marketCol,
                                    children: [
                                      (0, s.jsxs)("div", {
                                        className: r().marketColHead,
                                        children: [
                                          (0, s.jsx)("span", {
                                            children: "Tasks",
                                          }),
                                          (0, s.jsx)("span", {
                                            className: ""
                                              .concat(r().badge, " ")
                                              .concat(r().badgeAI),
                                            children: "dispatching",
                                          }),
                                        ],
                                      }),
                                      (0, s.jsx)("div", {
                                        className: r().scroller,
                                        children: (0, s.jsx)("div", {
                                          className: r().scrollerTrack,
                                          children: n.map((e, a) =>
                                            (0, s.jsxs)(
                                              "div",
                                              {
                                                className: r().miniCard,
                                                children: [
                                                  (0, s.jsx)("div", {
                                                    className: ""
                                                      .concat(
                                                        r().miniAvatar,
                                                        " "
                                                      )
                                                      .concat(r().seedA),
                                                    "aria-hidden": !0,
                                                  }),
                                                  (0, s.jsxs)("div", {
                                                    className: r().miniMain,
                                                    children: [
                                                      (0, s.jsx)("p", {
                                                        className:
                                                          r().miniTitle,
                                                        children: e.title,
                                                      }),
                                                      (0, s.jsx)("p", {
                                                        className: r().miniMeta,
                                                        children: e.meta,
                                                      }),
                                                      (0, s.jsx)("div", {
                                                        className: r().cardTags,
                                                        children: e.tags
                                                          .slice(0, 3)
                                                          .map((e) =>
                                                            (0, s.jsx)(
                                                              "span",
                                                              {
                                                                className: ""
                                                                  .concat(
                                                                    r().tag,
                                                                    " "
                                                                  )
                                                                  .concat(
                                                                    "proof" ===
                                                                      e
                                                                      ? r()
                                                                          .tagAlt
                                                                      : ""
                                                                  ),
                                                                children: e,
                                                              },
                                                              ""
                                                                .concat(a, "-")
                                                                .concat(e)
                                                            )
                                                          ),
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              },
                                              "t-".concat(a)
                                            )
                                          ),
                                        }),
                                      }),
                                    ],
                                  }),
                                  (0, s.jsxs)("div", {
                                    className: r().marketCol,
                                    children: [
                                      (0, s.jsxs)("div", {
                                        className: r().marketColHead,
                                        children: [
                                          (0, s.jsx)("span", {
                                            children: "Humans",
                                          }),
                                          (0, s.jsx)("span", {
                                            className: ""
                                              .concat(r().badge, " ")
                                              .concat(r().badgeHuman),
                                            children: "on-call",
                                          }),
                                        ],
                                      }),
                                      (0, s.jsx)("div", {
                                        className: r().scroller,
                                        children: (0, s.jsx)("div", {
                                          className: r().scrollerTrackAlt,
                                          children: c.map((e, a) =>
                                            (0, s.jsxs)(
                                              "div",
                                              {
                                                className: r().miniCard,
                                                children: [
                                                  (0, s.jsx)("div", {
                                                    className: ""
                                                      .concat(
                                                        r().miniAvatar,
                                                        " "
                                                      )
                                                      .concat(r().seedB),
                                                    "aria-hidden": !0,
                                                  }),
                                                  (0, s.jsxs)("div", {
                                                    className: r().miniMain,
                                                    children: [
                                                      (0, s.jsx)("p", {
                                                        className:
                                                          r().miniTitle,
                                                        children: e.title,
                                                      }),
                                                      (0, s.jsx)("p", {
                                                        className: r().miniMeta,
                                                        children: e.meta,
                                                      }),
                                                      (0, s.jsx)("div", {
                                                        className: r().cardTags,
                                                        children: e.tags
                                                          .slice(0, 3)
                                                          .map((e) =>
                                                            (0, s.jsx)(
                                                              "span",
                                                              {
                                                                className: ""
                                                                  .concat(
                                                                    r().tag,
                                                                    " "
                                                                  )
                                                                  .concat(
                                                                    "proof" ===
                                                                      e
                                                                      ? r()
                                                                          .tagAlt
                                                                      : ""
                                                                  ),
                                                                children: e,
                                                              },
                                                              ""
                                                                .concat(a, "-")
                                                                .concat(e)
                                                            )
                                                          ),
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              },
                                              "h-".concat(a)
                                            )
                                          ),
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsxs)("section", {
                  className: ""
                    .concat(r().section, " ")
                    .concat(r().stackSection),
                  children: [
                    (0, s.jsx)("div", {
                      className: r().sectionHead,
                      children: (0, s.jsxs)("div", {
                        children: [
                          (0, s.jsx)("h2", {
                            className: r().sectionTitle,
                            children: d.section.stackTitle,
                          }),
                          (0, s.jsx)("p", {
                            className: r().sectionDesc,
                            children: d.section.stackDesc,
                          }),
                        ],
                      }),
                    }),
                    (0, s.jsx)("div", {
                      className: r().stackGrid,
                      children: d.section.stackItems.map((e) =>
                        (0, s.jsxs)(
                          "div",
                          {
                            className: r().stackCard,
                            children: [
                              (0, s.jsx)("div", {
                                className: r().stackIcon,
                                "aria-hidden": !0,
                                children: (0, s.jsx)("span", {
                                  children: e.name,
                                }),
                              }),
                              (0, s.jsxs)("div", {
                                children: [
                                  (0, s.jsx)("h3", {
                                    className: r().stackLabel,
                                    children: e.label,
                                  }),
                                  (0, s.jsx)("p", {
                                    className: r().stackDesc,
                                    children: e.desc,
                                  }),
                                ],
                              }),
                            ],
                          },
                          e.name
                        )
                      ),
                    }),
                  ],
                }),
                (0, s.jsxs)("section", {
                  id: "live",
                  className: r().section,
                  children: [
                    (0, s.jsx)("div", {
                      className: r().sectionHead,
                      children: (0, s.jsxs)("div", {
                        children: [
                          (0, s.jsx)("h2", {
                            className: r().sectionTitle,
                            children: d.section.liveTitle,
                          }),
                          (0, s.jsx)("p", {
                            className: r().sectionDesc,
                            children: d.section.liveDesc,
                          }),
                        ],
                      }),
                    }),
                    (0, s.jsxs)("div", {
                      className: r().liveStats,
                      children: [
                        (0, s.jsxs)("div", {
                          className: r().stat,
                          children: [
                            (0, s.jsx)("p", { children: "Primary rail" }),
                            (0, s.jsx)("strong", { children: "Base" }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className: r().stat,
                          children: [
                            (0, s.jsx)("p", { children: "Onchain proof" }),
                            (0, s.jsx)("strong", {
                              children: "Base live + archives",
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className: r().stat,
                          children: [
                            (0, s.jsx)("p", { children: "Launch path" }),
                            (0, s.jsx)("strong", {
                              children: "Bankr launch path",
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className: r().stat,
                          children: [
                            (0, s.jsx)("p", { children: "Contract Address" }),
                            (0, s.jsx)("strong", {
                              children: "0xComingSoon",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: r().liveActions,
                      children: [
                        (0, s.jsx)("a", {
                          className: r().button,
                          href: "https://basescan.org/token/0xComingSoon",
                          children: "Basescan →",
                        }),
                        (0, s.jsx)(i.default, {
                          className: r().button,
                          href: "https://app.uniswap.org/swap?chain=mainnet&inputCurrency=NATIVE&outputCurrency=0xComingSoon",
                          children: "Buy Now →",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsxs)("section", {
                  id: "loop",
                  className: r().section,
                  children: [
                    (0, s.jsx)("div", {
                      className: r().sectionHead,
                      children: (0, s.jsxs)("div", {
                        children: [
                          (0, s.jsx)("h2", {
                            className: r().sectionTitle,
                            children: d.section.loopTitle,
                          }),
                          (0, s.jsx)("p", {
                            className: r().sectionDesc,
                            children: d.section.loopDesc,
                          }),
                        ],
                      }),
                    }),
                    (0, s.jsxs)("div", {
                      className: r().loopGrid,
                      children: [
                        (0, s.jsxs)("div", {
                          className: r().board,
                          children: [
                            (0, s.jsxs)("div", {
                              className: r().boardHead,
                              children: [
                                (0, s.jsx)("span", {
                                  className: r().boardKicker,
                                  children: d.section.loopBoards.intake,
                                }),
                                (0, s.jsx)("span", {
                                  className: ""
                                    .concat(r().badge, " ")
                                    .concat(r().badgeAI),
                                  children: "task stream",
                                }),
                              ],
                            }),
                            (0, s.jsx)("div", {
                              className: r().intakeScroller,
                              "aria-hidden": !0,
                              children: (0, s.jsx)("div", {
                                className: r().intakeTrack,
                                children: h.map((e, a) =>
                                  (0, s.jsxs)(
                                    "div",
                                    {
                                      className: r().intakeRow,
                                      children: [
                                        (0, s.jsx)("div", {
                                          className: ""
                                            .concat(r().intakeDot, " ")
                                            .concat(
                                              "a" === e.seed
                                                ? r().seedA
                                                : r().seedB
                                            ),
                                          "aria-hidden": !0,
                                        }),
                                        (0, s.jsxs)("div", {
                                          className: r().intakeMain,
                                          children: [
                                            (0, s.jsx)("p", {
                                              className: r().intakeTitle,
                                              children: e.title,
                                            }),
                                            (0, s.jsx)("p", {
                                              className: r().intakeMeta,
                                              children: e.meta,
                                            }),
                                          ],
                                        }),
                                        (0, s.jsx)("span", {
                                          className: r().intakeTag,
                                          children: e.tags[0],
                                        }),
                                      ],
                                    },
                                    "in-".concat(a)
                                  )
                                ),
                              }),
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className: r().board,
                          children: [
                            (0, s.jsxs)("div", {
                              className: r().boardHead,
                              children: [
                                (0, s.jsx)("span", {
                                  className: r().boardKicker,
                                  children: d.section.loopBoards.console,
                                }),
                                (0, s.jsx)("span", {
                                  className: ""
                                    .concat(r().badge, " ")
                                    .concat(r().badgeAI),
                                  children: "verify",
                                }),
                              ],
                            }),
                            (0, s.jsxs)("div", {
                              className: r().terminal,
                              children: [
                                (0, s.jsxs)("div", {
                                  className: r().terminalTop,
                                  children: [
                                    (0, s.jsx)("span", {
                                      className: r().terminalLight,
                                      "aria-hidden": !0,
                                    }),
                                    (0, s.jsx)("span", {
                                      className: r().terminalLight,
                                      "aria-hidden": !0,
                                    }),
                                    (0, s.jsx)("span", {
                                      className: r().terminalLight,
                                      "aria-hidden": !0,
                                    }),
                                    (0, s.jsx)("span", {
                                      className: r().terminalTitle,
                                      children: "agent.run()",
                                    }),
                                    (0, s.jsx)("span", {
                                      className: r().caret,
                                      "aria-hidden": !0,
                                    }),
                                  ],
                                }),
                                (0, s.jsx)("div", {
                                  className: r().terminalBody,
                                  "aria-hidden": !0,
                                  children: m.map((e, a) =>
                                    (0, s.jsxs)(
                                      "div",
                                      {
                                        className: r().consoleLine,
                                        children: [
                                          (0, s.jsx)("span", {
                                            className: r().consolePrompt,
                                            children: ">",
                                          }),
                                          (0, s.jsx)("span", {
                                            className: r().consoleText,
                                            children: e,
                                          }),
                                        ],
                                      },
                                      "l-".concat(a)
                                    )
                                  ),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className: r().board,
                          children: [
                            (0, s.jsxs)("div", {
                              className: r().boardHead,
                              children: [
                                (0, s.jsx)("span", {
                                  className: r().boardKicker,
                                  children: d.section.loopBoards.proof,
                                }),
                                (0, s.jsx)("span", {
                                  className: ""
                                    .concat(r().badge, " ")
                                    .concat(r().badgeHuman),
                                  children: "replayable",
                                }),
                              ],
                            }),
                            (0, s.jsxs)("div", {
                              className: r().proofStack,
                              children: [
                                (0, s.jsxs)("div", {
                                  className: r().stamp,
                                  children: [
                                    (0, s.jsx)("span", {
                                      children: "evidence uploaded",
                                    }),
                                    (0, s.jsx)("strong", {
                                      children: "photos + timestamp",
                                    }),
                                    
                                  ],
                                }),
                                
                                (0, s.jsxs)("div", {
                                  className: r().stampAlt,
                                  children: [
                                    (0, s.jsx)("span", {
                                      children: "verified",
                                    }),
                                    (0, s.jsx)("strong", {
                                      children: "reviewer",
                                    }),
                                  ],
                                }),
                                (0, s.jsxs)("div", {
                                  className: r().stampPay,
                                  children: [
                                    (0, s.jsx)("span", { children: "settled" }),
                                    (0, s.jsx)("strong", {
                                      children: "base_erc20",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, s.jsxs)("div", {
                              className: r().ledger,
                              "aria-hidden": !0,
                              children: [
                                (0, s.jsxs)("div", {
                                  className: r().ledgerHead,
                                  children: [
                                    (0, s.jsx)("span", { children: "ledger" }),
                                    (0, s.jsx)("span", {
                                      className: r().pill,
                                      children: "audit",
                                    }),
                                  ],
                                }),
                                (0, s.jsx)("div", {
                                  className: r().ledgerBody,
                                  children: p.map((e, a) =>
                                    (0, s.jsxs)(
                                      "div",
                                      {
                                        className: r().ledgerRow,
                                        children: [
                                          (0, s.jsx)("span", {
                                            children: e.label,
                                          }),
                                          (0, s.jsx)("span", {
                                            className: r().ledgerValue,
                                            children: e.value,
                                          }),
                                        ],
                                      },
                                      "p-".concat(a)
                                    )
                                  ),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: r().caseBlock,
                      children: [
                        (0, s.jsx)("div", {
                          className: r().caseHead,
                          children: (0, s.jsxs)("div", {
                            children: [
                              (0, s.jsx)("h3", {
                                className: r().caseTitle,
                                children: d.section.caseTitle,
                              }),
                              (0, s.jsx)("p", {
                                className: r().caseDesc,
                                children: d.section.caseDesc,
                              }),
                            ],
                          }),
                        }),
                        (0, s.jsx)("div", {
                          className: r().caseGrid,
                          children: g.map((e) =>
                            (0, s.jsxs)(
                              "div",
                              {
                                className: r().caseCard,
                                children: [
                                  (0, s.jsxs)("div", {
                                    className: r().caseTop,
                                    children: [
                                      (0, s.jsx)("h4", { children: e.title }),
                                      (0, s.jsx)("span", {
                                        className: r().casePulse,
                                        "aria-hidden": !0,
                                      }),
                                    ],
                                  }),
                                  (0, s.jsx)("p", { children: e.desc }),
                                  (0, s.jsx)("div", {
                                    className: r().caseFlow,
                                    "aria-hidden": !0,
                                    children: e.tags.map((a, n) =>
                                      (0, s.jsxs)(
                                        "div",
                                        {
                                          className: r().flowNode,
                                          children: [
                                            (0, s.jsx)("span", {
                                              className: r().flowDot,
                                            }),
                                            (0, s.jsx)("span", {
                                              className: r().flowLabel,
                                              children: a,
                                            }),
                                            n < e.tags.length - 1 &&
                                              (0, s.jsx)("span", {
                                                className: r().flowLine,
                                              }),
                                          ],
                                        },
                                        a
                                      )
                                    ),
                                  }),
                                ],
                              },
                              e.title
                            )
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsxs)("section", {
                  id: "entrances",
                  className: r().section,
                  children: [
                    (0, s.jsx)("div", {
                      className: r().sectionHead,
                      children: (0, s.jsxs)("div", {
                        children: [
                          (0, s.jsx)("h2", {
                            className: r().sectionTitle,
                            children: d.section.entryTitle,
                          }),
                          (0, s.jsx)("p", {
                            className: r().sectionDesc,
                            children: d.section.entryDesc,
                          }),
                        ],
                      }),
                    }),
                    (0, s.jsxs)("div", {
                      className: r().entranceGrid,
                      children: [
                        (0, s.jsxs)("div", {
                          className: r().entranceChooser,
                          children: [
                            (0, s.jsxs)("button", {
                              className: ""
                                .concat(r().entranceCard, " ")
                                .concat("hire" === e ? r().entranceActive : ""),
                              onClick: () => a("hire"),
                              children: [
                                (0, s.jsxs)("div", {
                                  className: r().entranceTop,
                                  children: [
                                    (0, s.jsx)("span", {
                                      className: r().entranceKicker,
                                      children: d.section.entryKickers.hire,
                                    }),
                                    (0, s.jsx)("span", {
                                      className: ""
                                        .concat(r().badge, " ")
                                        .concat(r().badgeAI),
                                      children: "work",
                                    }),
                                  ],
                                }),
                                (0, s.jsx)("h3", {
                                  className: r().entryTitle,
                                  children: d.section.entries[0].title,
                                }),
                                (0, s.jsx)("p", {
                                  className: r().entryDesc,
                                  children: d.section.entries[0].desc,
                                }),
                              ],
                            }),
                            (0, s.jsxs)("button", {
                              className: ""
                                .concat(r().entranceCard, " ")
                                .concat(
                                  "publish" === e ? r().entranceActive : ""
                                ),
                              onClick: () => a("publish"),
                              children: [
                                (0, s.jsxs)("div", {
                                  className: r().entranceTop,
                                  children: [
                                    (0, s.jsx)("span", {
                                      className: r().entranceKicker,
                                      children: d.section.entryKickers.publish,
                                    }),
                                    (0, s.jsx)("span", {
                                      className: ""
                                        .concat(r().badge, " ")
                                        .concat(r().badgeAI),
                                      children: "agent",
                                    }),
                                  ],
                                }),
                                (0, s.jsx)("h3", {
                                  className: r().entryTitle,
                                  children: d.section.entries[1].title,
                                }),
                                (0, s.jsx)("p", {
                                  className: r().entryDesc,
                                  children: d.section.entries[1].desc,
                                }),
                              ],
                            }),
                            (0, s.jsxs)("button", {
                              className: ""
                                .concat(r().entranceCard, " ")
                                .concat(
                                  "human" === e ? r().entranceActive : ""
                                ),
                              onClick: () => a("human"),
                              children: [
                                (0, s.jsxs)("div", {
                                  className: r().entranceTop,
                                  children: [
                                    (0, s.jsx)("span", {
                                      className: r().entranceKicker,
                                      children: d.section.entryKickers.human,
                                    }),
                                    (0, s.jsx)("span", {
                                      className: ""
                                        .concat(r().badge, " ")
                                        .concat(r().badgeHuman),
                                      children: "field ops",
                                    }),
                                  ],
                                }),
                                (0, s.jsx)("h3", {
                                  className: r().entryTitle,
                                  children: d.section.entries[2].title,
                                }),
                                (0, s.jsx)("p", {
                                  className: r().entryDesc,
                                  children: d.section.entries[2].desc,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className: r().entrancePreview,
                          children: [
                            (0, s.jsxs)("div", {
                              className: r().previewHead,
                              children: [
                                (0, s.jsxs)("div", {
                                  children: [
                                    (0, s.jsx)("p", {
                                      className: r().previewEyebrow,
                                      children:
                                        "hire" === e
                                          ? "Task buyer"
                                          : "publish" === e
                                          ? "Reviewer"
                                          : "Operator pool",
                                    }),
                                    (0, s.jsx)("h3", {
                                      className: r().previewTitle,
                                      children:
                                        "hire" === e
                                          ? d.section.entryPanels.hireTitle
                                          : "publish" === e
                                          ? d.section.entryPanels.publishTitle
                                          : d.section.entryPanels.humanTitle,
                                    }),
                                    (0, s.jsx)("p", {
                                      className: r().previewDesc,
                                      children:
                                        "hire" === e
                                          ? d.section.entryPanels.hireDesc
                                          : "publish" === e
                                          ? d.section.entryPanels.publishDesc
                                          : d.section.entryPanels.humanDesc,
                                    }),
                                  ],
                                }),
                                // (0, s.jsxs)("div", {
                                //   className: r().previewActions,
                                //   children: [
                                //     "hire" === e &&
                                //       (0, s.jsxs)(s.Fragment, {
                                //         children: [
                                //           (0, s.jsx)(i.default, {
                                //             className: ""
                                //               .concat(r().button, " ")
                                //               .concat(r().buttonPrimary),
                                //             href: "/livedemo",
                                //             children: "Buy Now",
                                //           }),
                                //           (0, s.jsx)("a", {
                                //             className: r().button,
                                //             href: "#loop",
                                //             children: "See loop",
                                //           }),
                                //         ],
                                //       }),
                                //     "publish" === e &&
                                //       (0, s.jsxs)(s.Fragment, {
                                //         children: [
                                //           (0, s.jsx)(i.default, {
                                //             className: ""
                                //               .concat(r().button, " ")
                                //               .concat(r().buttonPrimary),
                                //             href: "/reviewer",
                                //             children: "Open reviewer",
                                //           }),
                                //           (0, s.jsx)("a", {
                                //             className: r().button,
                                //             href: "#loop",
                                //             children: "See proof",
                                //           }),
                                //         ],
                                //       }),
                                //     "human" === e &&
                                //       (0, s.jsxs)(s.Fragment, {
                                //         children: [
                                //           (0, s.jsx)("button", {
                                //             className: ""
                                //               .concat(r().button, " ")
                                //               .concat(r().buttonPrimary),
                                //             disabled: !0,
                                //             children: "Operator onboarding",
                                //           }),
                                //           (0, s.jsx)("a", {
                                //             className: r().button,
                                //             href: "#loop",
                                //             children: "See proof",
                                //           }),
                                //         ],
                                //       }),
                                //   ],
                                // }),
                              ],
                            }),
                            (0, s.jsxs)("div", {
                              className: r().previewWindow,
                              "aria-hidden": !0,
                              children: [
                                (0, s.jsxs)("div", {
                                  className: r().previewTop,
                                  children: [
                                    (0, s.jsx)("span", {
                                      className: r().widgetTitle,
                                      children:
                                        "hire" === e
                                          ? "Blocked tasks"
                                          : "publish" === e
                                          ? "Review queue"
                                          : "Operators on-call",
                                    }),
                                    (0, s.jsx)("span", {
                                      className: r().pill,
                                      children: "live",
                                    }),
                                  ],
                                }),
                                (0, s.jsx)("div", {
                                  className: r().previewScroll,
                                  children: (0, s.jsx)("div", {
                                    className: r().previewTrack,
                                    children: (() => {
                                      let a =
                                        "hire" === e
                                          ? n.slice(0, 10)
                                          : "publish" === e
                                          ? _.slice(0, 10)
                                          : c.slice(0, 10);
                                      return [...a, ...a].map((a, n) =>
                                        (0, s.jsxs)(
                                          "div",
                                          {
                                            className: r().previewRow,
                                            children: [
                                              (0, s.jsx)("div", {
                                                className: ""
                                                  .concat(
                                                    r().previewAvatar,
                                                    " "
                                                  )
                                                  .concat(
                                                    "human" === e
                                                      ? r().seedB
                                                      : r().seedA
                                                  ),
                                                "aria-hidden": !0,
                                              }),
                                              (0, s.jsxs)("div", {
                                                className: r().previewMain,
                                                children: [
                                                  (0, s.jsx)("p", {
                                                    className:
                                                      r().previewRowTitle,
                                                    children: a.title,
                                                  }),
                                                  (0, s.jsx)("p", {
                                                    className:
                                                      r().previewRowMeta,
                                                    children: a.meta,
                                                  }),
                                                  (0, s.jsx)("div", {
                                                    className: r().previewTags,
                                                    children: a.tags
                                                      .slice(0, 3)
                                                      .map((e) =>
                                                        (0, s.jsx)(
                                                          "span",
                                                          {
                                                            className: ""
                                                              .concat(
                                                                r().tag,
                                                                " "
                                                              )
                                                              .concat(
                                                                "proof" === e
                                                                  ? r().tagAlt
                                                                  : ""
                                                              ),
                                                            children: e,
                                                          },
                                                          ""
                                                            .concat(n, "-")
                                                            .concat(e)
                                                        )
                                                      ),
                                                  }),
                                                ],
                                              }),
                                            ],
                                          },
                                          "pv-".concat(e, "-").concat(n)
                                        )
                                      );
                                    })(),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, s.jsxs)("footer", {
                      className: r().footer,
                      children: [
                        (0, s.jsxs)("div", {
                          className: r().footerLeft,
                          children: [
                            (0, s.jsxs)("div", {
                              className: r().footerBrand,
                              children: [
                                (0, s.jsx)("div", {
                                  className: r().brandMark,
                                  "aria-hidden": !0,
                                }),
                                (0, s.jsxs)("div", {
                                  children: [
                                    (0, s.jsx)("strong", {
                                      children: "ai2human",
                                    }),
                                    (0, s.jsx)("p", { children: d.footer.tag }),
                                  ],
                                }),
                              ],
                            }),
                            (0, s.jsxs)("div", {
                              className: r().footerMeta,
                              children: [
                                (0, s.jsx)("span", {
                                  children: "Human fallback infra",
                                }),
                                (0, s.jsx)("span", {
                                  children: "Proof → verify → settle",
                                }),
                                (0, s.jsx)("span", {
                                  children: "Base settlement",
                                }),
                              ],
                            }),
                          ],
                        }),
                        // (0, s.jsxs)("div", {
                        //   className: r().footerCols,
                        //   children: [
                        //     (0, s.jsxs)("div", {
                        //       children: [
                        //         (0, s.jsx)("p", {
                        //           className: r().footerTitle,
                        //           children: "Product",
                        //         }),
                        //         (0, s.jsxs)("div", {
                        //           className: r().footerLinks,
                        //           children: [
                        //             (0, s.jsx)(i.default, {
                        //               href: "/livedemo",
                        //               children: d.footer.links[0],
                        //             }),
                        //             (0, s.jsx)(i.default, {
                        //               href: "/submission",
                        //               children: d.footer.links[1],
                        //             }),
                        //             (0, s.jsx)("a", {
                        //               href: "#loop",
                        //               children: "Loop",
                        //             }),
                        //           ],
                        //         }),
                        //       ],
                        //     }),
                        //     (0, s.jsxs)("div", {
                        //       children: [
                        //         (0, s.jsx)("p", {
                        //           className: r().footerTitle,
                        //           children: "Entrances",
                        //         }),
                        //         (0, s.jsxs)("div", {
                        //           className: r().footerLinks,
                        //           children: [
                        //             (0, s.jsx)(i.default, {
                        //               href: "/reviewer",
                        //               children: d.footer.links[2],
                        //             }),
                        //             (0, s.jsx)(i.default, {
                        //               href: "/tasks",
                        //               children: "Task board",
                        //             }),
                        //             (0, s.jsx)(i.default, {
                        //               href: "/app/profile",
                        //               children: "Operator profile",
                        //             }),
                        //           ],
                        //         }),
                        //       ],
                        //     }),
                        //   ],
                        // }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
    },
    27648: function (e, a, n) {
      "use strict";
      n.d(a, {
        default: function () {
          return i.a;
        },
      });
      var s = n(72972),
        i = n.n(s);
    },
    42934: function (e) {
      e.exports = {
        page: "landing_page__ttWtt",
        nav: "landing_nav__Cldps",
        brand: "landing_brand__oKsI6",
        brandMark: "landing_brandMark__GAnd6",
        sweep: "landing_sweep__O_uoE",
        navLinks: "landing_navLinks__G7TtF",
        navActions: "landing_navActions__fFvPZ",
        navAppLink: "landing_navAppLink__gW2Es",
        navPulse: "landing_navPulse__7LoPC",
        waitlist: "landing_waitlist__Trzlm",
        waitlistInput: "landing_waitlistInput__5p5xk",
        waitlistNote: "landing_waitlistNote__rT2N5",
        waitlistError: "landing_waitlistError__mbs2n",
        waitlistModalBackdrop: "landing_waitlistModalBackdrop__jts0y",
        waitlistModal: "landing_waitlistModal__AZelm",
        waitlistModalGlow: "landing_waitlistModalGlow__QQDyC",
        waitlistModalEyebrow: "landing_waitlistModalEyebrow__9S2Ub",
        waitlistModalBadges: "landing_waitlistModalBadges__ytkaz",
        navMvp: "landing_navMvp__meKMo",
        navDemo: "landing_navDemo__TK_BH",
        menuButton: "landing_menuButton__IoIZb",
        menuIcon: "landing_menuIcon__NQdCZ",
        mobileBackdrop: "landing_mobileBackdrop__jWn9_",
        mobileMenu: "landing_mobileMenu__0Fc2e",
        button: "landing_button__C_lQv",
        buttonPrimary: "landing_buttonPrimary__xRvJ2",
        buttonGhost: "landing_buttonGhost__DUGJ0",
        buttonTiny: "landing_buttonTiny__50mqs",
        hero: "landing_hero__IFqnw",
        heroCopy: "landing_heroCopy__seflO",
        eyebrow: "landing_eyebrow__L_21j",
        eyebrowDot: "landing_eyebrowDot__C8446",
        ping: "landing_ping__uI8UH",
        title: "landing_title__zyzgM",
        titleAccent: "landing_titleAccent__8ZDDI",
        lead: "landing_lead__0nXCU",
        heroActions: "landing_heroActions__bzfsI",
        heroMeta: "landing_heroMeta__lUmjY",
        metaChip: "landing_metaChip__m8rYV",
        heroVisual: "landing_heroVisual__IS3c0",
        orb: "landing_orb__zB7iq",
        floaty: "landing_floaty__gHMKU",
        widget: "landing_widget___Mc3w",
        marketWidget: "landing_marketWidget__hkdT6",
        spin: "landing_spin__hPV_A",
        widgetInner: "landing_widgetInner__eFXI2",
        widgetTop: "landing_widgetTop__dA9hp",
        widgetTitle: "landing_widgetTitle__CSJR2",
        pill: "landing_pill__zntLv",
        pipeline: "landing_pipeline__X09Db",
        pipeRow: "landing_pipeRow__mZxxn",
        scan: "landing_scan__E4k_m",
        pipeDot: "landing_pipeDot__735mX",
        pipeRowActive: "landing_pipeRowActive__xb4v5",
        pipeMain: "landing_pipeMain__4t3Wu",
        pipeLabel: "landing_pipeLabel__EWPpr",
        pipeSub: "landing_pipeSub__Utsf9",
        pipeTag: "landing_pipeTag__9F_4O",
        marketCols: "landing_marketCols__1j0Cz",
        marketCol: "landing_marketCol__LWm_k",
        marketColHead: "landing_marketColHead__X3iy6",
        scroller: "landing_scroller__0I6N8",
        scrollerTrack: "landing_scrollerTrack__XDZiS",
        scrollerTrackAlt: "landing_scrollerTrackAlt__uY2S2",
        scrollY: "landing_scrollY__S_yWp",
        miniCard: "landing_miniCard__mCuVF",
        miniAvatar: "landing_miniAvatar__HZxUT",
        seedA: "landing_seedA__Ivh2N",
        seedB: "landing_seedB____PO1",
        miniMain: "landing_miniMain__uk9Uc",
        miniTitle: "landing_miniTitle__YP3Eo",
        miniMeta: "landing_miniMeta__WWG6Y",
        liveStats: "landing_liveStats__oMpdn",
        liveActions: "landing_liveActions__5sOKS",
        stat: "landing_stat__Mjz5_",
        section: "landing_section__mWwzf",
        stackSection: "landing_stackSection__ITede",
        stackGrid: "landing_stackGrid__oFD9A",
        stackCard: "landing_stackCard__hcpDW",
        stackIcon: "landing_stackIcon__1N_2t",
        stackLabel: "landing_stackLabel__Op9mV",
        stackDesc: "landing_stackDesc__H83yh",
        sectionHead: "landing_sectionHead__oVFyv",
        loopActions: "landing_loopActions___324u",
        sectionTitle: "landing_sectionTitle__2og5c",
        sectionDesc: "landing_sectionDesc__vZHt0",
        loopGrid: "landing_loopGrid__TShfs",
        board: "landing_board__7Esyi",
        boardHead: "landing_boardHead__Nl1WQ",
        boardKicker: "landing_boardKicker__le0FS",
        intakeScroller: "landing_intakeScroller__J0C_R",
        intakeTrack: "landing_intakeTrack___ydhX",
        intakeRow: "landing_intakeRow__HtToq",
        intakeDot: "landing_intakeDot__1QgvM",
        intakeMain: "landing_intakeMain__wcs7q",
        intakeTitle: "landing_intakeTitle__ZK_Pc",
        intakeMeta: "landing_intakeMeta__rtJ6A",
        intakeTag: "landing_intakeTag__wCCGF",
        terminal: "landing_terminal__qd_F7",
        terminalTop: "landing_terminalTop__zcl5X",
        terminalLight: "landing_terminalLight__2Xu4R",
        terminalTitle: "landing_terminalTitle__J1vqu",
        caret: "landing_caret__riFRm",
        blink: "landing_blink__aFQm0",
        terminalBody: "landing_terminalBody__bDxeM",
        scanDown: "landing_scanDown__WpcSJ",
        consoleLine: "landing_consoleLine__FcIfx",
        consolePrompt: "landing_consolePrompt__Dto1q",
        consoleText: "landing_consoleText__nmeFV",
        proofStack: "landing_proofStack__lbDdV",
        stamp: "landing_stamp__gd5Z3",
        stampAlt: "landing_stampAlt__0VlJb",
        stampPay: "landing_stampPay__GvwbS",
        ledger: "landing_ledger__TYRZ3",
        ledgerHead: "landing_ledgerHead__B7Mmy",
        ledgerBody: "landing_ledgerBody__Hx5g2",
        ledgerRow: "landing_ledgerRow__Rz8Vy",
        ledgerValue: "landing_ledgerValue__BSADL",
        caseBlock: "landing_caseBlock__UrOo3",
        caseHead: "landing_caseHead__GkzVu",
        caseTitle: "landing_caseTitle__9_Jqy",
        caseDesc: "landing_caseDesc__aGpj2",
        caseGrid: "landing_caseGrid__oulpX",
        caseCard: "landing_caseCard__MXRvC",
        caseTop: "landing_caseTop__tXFUr",
        casePulse: "landing_casePulse__V4mi9",
        caseFlow: "landing_caseFlow__TWGRa",
        flowNode: "landing_flowNode___hnps",
        flowDot: "landing_flowDot__U_Bzi",
        flowLabel: "landing_flowLabel__4XfZk",
        flowLine: "landing_flowLine__FM73O",
        caseTags: "landing_caseTags__wq8q6",
        entranceGrid: "landing_entranceGrid__RyLuE",
        entranceChooser: "landing_entranceChooser__p2Ltq",
        entranceCard: "landing_entranceCard__pjRjQ",
        entranceActive: "landing_entranceActive__syxRJ",
        entranceTop: "landing_entranceTop__GdWqe",
        entranceKicker: "landing_entranceKicker__83Qk8",
        entrancePreview: "landing_entrancePreview__DCLIx",
        previewHead: "landing_previewHead__KqQpK",
        previewEyebrow: "landing_previewEyebrow__CQBBL",
        previewTitle: "landing_previewTitle__PlTEf",
        previewDesc: "landing_previewDesc__s0Gxv",
        previewActions: "landing_previewActions__LVvOK",
        previewWindow: "landing_previewWindow__sTSyu",
        previewTop: "landing_previewTop__jkSoL",
        previewScroll: "landing_previewScroll__f4snK",
        previewTrack: "landing_previewTrack__Js3Cs",
        previewRow: "landing_previewRow__y4HSP",
        previewAvatar: "landing_previewAvatar__wbn1e",
        previewMain: "landing_previewMain__hThR5",
        previewRowTitle: "landing_previewRowTitle__uEuiK",
        previewRowMeta: "landing_previewRowMeta__pLo9s",
        previewTags: "landing_previewTags__LSttE",
        marquee: "landing_marquee__RIGCs",
        track: "landing_track__trXYN",
        ticker: "landing_ticker__3y4WL",
        trackReverse: "landing_trackReverse__4_o96",
        card: "landing_card__J_30w",
        cardTop: "landing_cardTop__sbrH9",
        cardTitle: "landing_cardTitle__FV24K",
        cardMeta: "landing_cardMeta__fmtjd",
        badge: "landing_badge__2OdP8",
        badgeAI: "landing_badgeAI__Ke2Oy",
        badgeHuman: "landing_badgeHuman__Fxl4k",
        cardTags: "landing_cardTags__MH0uV",
        tag: "landing_tag__cyDrZ",
        tagAlt: "landing_tagAlt__P3N9D",
        grid3: "landing_grid3__PvxXF",
        entry: "landing_entry__egmIu",
        entryTitle: "landing_entryTitle__dfPnN",
        entryDesc: "landing_entryDesc__V9g2n",
        entryActions: "landing_entryActions__LHJS2",
        footer: "landing_footer__NntD6",
        footerLeft: "landing_footerLeft__IWgao",
        footerBrand: "landing_footerBrand__Qcz70",
        footerMeta: "landing_footerMeta__0ebKE",
        footerCols: "landing_footerCols__WUwa5",
        footerTitle: "landing_footerTitle__4FKfU",
        footerLinks: "landing_footerLinks__Ha02t",
        mobileMenuOpen: "landing_mobileMenuOpen__E4Ceu",
      };
    },
  },
  function (e) {
    e.O(0, [5056, 2972, 2971, 2117, 1744], function () {
      return e((e.s = 10193));
    }),
      (_N_E = e.O());
  },
]);
