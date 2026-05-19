(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5034],
  {
    73466: function (e, a, i) {
      Promise.resolve().then(i.bind(i, 41834));
    },
    41834: function (e, a, i) {
      "use strict";
      i.r(a),
        i.d(a, {
          default: function () {
            return p;
          },
        });
      var t = i(57437),
        r = i(2265),
        l = i(38227),
        s = i(95973),
        n = i(49602),
        o = i.n(n),
        c = i(74999),
        d = i.n(c),
        u = i(590);
      function h(e) {
        return e
          .split(",")
          .map((e) => e.trim())
          .filter(Boolean);
      }
      function p() {
        var e, a, i, n, c;
        let {
            ready: p,
            authenticated: _,
            login: m,
            logout: v,
            getAccessToken: f,
            user: y,
          } = (0, l.u)(),
          { wallets: x, ready: j } = (0, s.u)(),
          [g, N] = (0, r.useState)(null),
          [w, b] = (0, r.useState)(!0),
          [C, S] = (0, r.useState)(!1),
          [k, H] = (0, r.useState)(""),
          [P, B] = (0, r.useState)(""),
          [G, E] = (0, r.useState)(""),
          [I, M] = (0, r.useState)(""),
          [R, O] = (0, r.useState)(""),
          [T, U] = (0, r.useState)("30"),
          [L, K] = (0, r.useState)(""),
          [A, D] = (0, r.useState)(""),
          F =
            (null ===
              (e = x.find(
                (e) => "privy" === e.walletClientType && e.address
              )) || void 0 === e
              ? void 0
              : e.address) ||
            (null == y
              ? void 0
              : null === (a = y.wallet) || void 0 === a
              ? void 0
              : a.address) ||
            (null === (i = x.find((e) => e.address)) || void 0 === i
              ? void 0
              : i.address) ||
            void 0;
        async function J() {
          if (null == g ? void 0 : g.user) {
            S(!0), H(""), B("");
            try {
              let e = {
                  name: G.trim(),
                  city: I.trim(),
                  country: R.trim(),
                  hourlyRate: Number(T || 0),
                  skills: h(L),
                  languages: h(A),
                },
                a = g.human ? "/api/humans/".concat(g.human.id) : "/api/humans",
                i = g.human ? "PUT" : "POST",
                t = await fetch(a, {
                  method: i,
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(e),
                }),
                r = await t.json().catch(() => ({}));
              if (!t.ok)
                throw Error(r.error || "Unable to save operator profile.");
              let l = r.human || g.human;
              N((e) => (e ? { ...e, human: l || null } : e)),
                B(
                  g.human
                    ? "Operator profile updated."
                    : "Operator profile created."
                );
            } catch (e) {
              H(
                e instanceof Error
                  ? e.message
                  : "Unable to save operator profile."
              );
            } finally {
              S(!1);
            }
          }
        }
        return ((0, r.useEffect)(() => {
          if (!p) return;
          if (!_) {
            N(null), b(!1);
            return;
          }
          let e = !1;
          return (
            (async function () {
              var a, i, t, r, l, s;
              async function n() {
                return fetch("https://ai2human.work/api/auth/me", {
                  cache: "no-store",
                  credentials: "same-origin",
                });
              }
              b(!0), H("");
              let o = await n();
              if (401 === o.status)
                try {
                  let e = await f();
                  e &&
                    (await fetch("/api/auth/privy/login", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ accessToken: e }),
                    }),
                    (o = await n()));
                } catch (e) {}
              if (!o.ok) {
                let a = await o.json().catch(() => ({}));
                e || (H(a.error || "Unable to load operator profile."), b(!1));
                return;
              }
              let c = await o.json();
              e ||
                (N(c),
                E(
                  (null === (a = c.human) || void 0 === a ? void 0 : a.name) ||
                    String(c.user.email || "")
                      .split("@")[0]
                      .trim() ||
                    "Operator"
                ),
                M(
                  (null === (i = c.human) || void 0 === i ? void 0 : i.city) ||
                    ""
                ),
                O(
                  (null === (t = c.human) || void 0 === t
                    ? void 0
                    : t.country) || ""
                ),
                U(
                  String(
                    (null === (r = c.human) || void 0 === r
                      ? void 0
                      : r.hourlyRate) || 30
                  )
                ),
                K(
                  (
                    (null === (l = c.human) || void 0 === l
                      ? void 0
                      : l.skills) || []
                  ).join(", ")
                ),
                D(
                  (
                    (null === (s = c.human) || void 0 === s
                      ? void 0
                      : s.languages) || []
                  ).join(", ")
                ),
                b(!1));
            })(),
            () => {
              e = !0;
            }
          );
        }, [_, f, p]),
        !p || w)
          ? (0, t.jsx)("div", {
              className: o().page,
              children: (0, t.jsx)("div", {
                className: o().loadingPanel,
                children: "Loading operator identity...",
              }),
            })
          : _
          ? (0, t.jsxs)("div", {
              className: o().page,
              children: [
                (0, t.jsxs)("section", {
                  className: o().headerCard,
                  children: [
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("p", {
                          className: o().kicker,
                          children: "Privy operator profile",
                        }),
                        (0, t.jsx)("h1", {
                          children: (null == g ? void 0 : g.human)
                            ? "Manage payout-ready identity"
                            : "Create your operator identity",
                        }),
                        (0, t.jsx)("p", {
                          children:
                            "Your Privy wallet is used as the payout destination for reviewer-approved fallback work. Update your profile once, then reviewers can dispatch tasks to you directly.",
                        }),
                      ],
                    }),
                    (0, t.jsx)("button", {
                      className: o().disconnectButton,
                      type: "button",
                      onClick: () => v(),
                      children: "Disconnect",
                    }),
                  ],
                }),
                (0, t.jsxs)("section", {
                  className: o().summaryGrid,
                  children: [
                    (0, t.jsxs)("article", {
                      className: o().summaryCard,
                      children: [
                        (0, t.jsx)("span", { children: "Privy wallet" }),
                        (0, t.jsx)("strong", {
                          children: (c =
                            F || (null == g ? void 0 : g.user.walletAddress))
                            ? c.length <= 12
                              ? c
                              : ""
                                  .concat(c.slice(0, 6), "...")
                                  .concat(c.slice(-4))
                            : "No wallet connected",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("article", {
                      className: o().summaryCard,
                      children: [
                        (0, t.jsx)("span", { children: "Wallet address" }),
                        (0, t.jsx)("strong", {
                          children:
                            F ||
                            (null == g ? void 0 : g.user.walletAddress) ||
                            "Connect wallet first",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("article", {
                      className: o().summaryCard,
                      children: [
                        (0, t.jsx)("span", { children: "Profile status" }),
                        (0, t.jsx)("strong", {
                          children: (null == g ? void 0 : g.human)
                            ? "Payout-ready"
                            : "Missing operator profile",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("article", {
                      className: o().summaryCard,
                      children: [
                        (0, t.jsx)("span", { children: "Services" }),
                        (0, t.jsx)("strong", {
                          children:
                            (null == g ? void 0 : g.services.length) || 0,
                        }),
                      ],
                    }),
                  ],
                }),
                !j &&
                  (0, t.jsx)("div", {
                    className: o().alertInfo,
                    children: "Privy wallet state is still syncing.",
                  }),
                k &&
                  (0, t.jsx)("div", { className: o().alertError, children: k }),
                P &&
                  (0, t.jsx)("div", { className: o().alertInfo, children: P }),
                (0, t.jsxs)("section", {
                  className: o().formsGrid,
                  children: [
                    (0, t.jsxs)("article", {
                      className: o().panel,
                      children: [
                        (0, t.jsxs)("div", {
                          className: o().panelHead,
                          children: [
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsx)("h2", {
                                  children: "Operator profile",
                                }),
                                (0, t.jsx)("p", {
                                  className: o().panelHint,
                                  children:
                                    "Reviewers use this profile plus your connected wallet to route and settle tasks.",
                                }),
                              ],
                            }),
                            (0, t.jsx)("span", {
                              children: (
                                null == g
                                  ? void 0
                                  : null === (n = g.human) || void 0 === n
                                  ? void 0
                                  : n.verified
                              )
                                ? "Verified"
                                : "Payout identity",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: o().form,
                          children: [
                            (0, t.jsxs)("label", {
                              className: o().label,
                              children: [
                                "Name",
                                (0, t.jsx)("input", {
                                  className: o().input,
                                  value: G,
                                  onChange: (e) => E(e.target.value),
                                }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className: o().row2,
                              children: [
                                (0, t.jsxs)("label", {
                                  className: o().label,
                                  children: [
                                    "City",
                                    (0, t.jsx)("input", {
                                      className: o().input,
                                      value: I,
                                      onChange: (e) => M(e.target.value),
                                    }),
                                  ],
                                }),
                                (0, t.jsxs)("label", {
                                  className: o().label,
                                  children: [
                                    "Country",
                                    (0, t.jsx)("input", {
                                      className: o().input,
                                      value: R,
                                      onChange: (e) => O(e.target.value),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, t.jsxs)("label", {
                              className: o().label,
                              children: [
                                "Hourly rate (".concat(u.Go, ")"),
                                (0, t.jsx)("input", {
                                  className: o().input,
                                  type: "number",
                                  min: "1",
                                  value: T,
                                  onChange: (e) => U(e.target.value),
                                }),
                              ],
                            }),
                            (0, t.jsxs)("label", {
                              className: o().label,
                              children: [
                                "Skills",
                                (0, t.jsx)("textarea", {
                                  className: o().textarea,
                                  value: L,
                                  onChange: (e) => K(e.target.value),
                                  placeholder:
                                    "onsite verification, signed receipt capture, pickup handoff",
                                }),
                              ],
                            }),
                            (0, t.jsxs)("label", {
                              className: o().label,
                              children: [
                                "Languages",
                                (0, t.jsx)("input", {
                                  className: o().input,
                                  value: A,
                                  onChange: (e) => D(e.target.value),
                                  placeholder: "English, Chinese",
                                }),
                              ],
                            }),
                            (0, t.jsx)("button", {
                              className: o().primaryButton,
                              type: "button",
                              onClick: J,
                              disabled: C,
                              children: C
                                ? "Saving..."
                                : (null == g ? void 0 : g.human)
                                ? "Update profile"
                                : "Create profile",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("article", {
                      className: o().panel,
                      children: [
                        (0, t.jsxs)("div", {
                          className: o().panelHead,
                          children: [
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsx)("h2", {
                                  children: "Payout routing",
                                }),
                                (0, t.jsx)("p", {
                                  className: o().panelHint,
                                  children:
                                    "This is the exact wallet ai2human will use when your completed task is settled.",
                                }),
                              ],
                            }),
                            (0, t.jsx)("span", {
                              children:
                                F || (null == g ? void 0 : g.user.walletAddress)
                                  ? "Connected"
                                  : "Missing",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: o().empty,
                          children: [
                            (0, t.jsxs)("p", {
                              children: [
                                "Connected wallet:",
                                " ",
                                (0, t.jsx)("strong", {
                                  children:
                                    F ||
                                    (null == g
                                      ? void 0
                                      : g.user.walletAddress) ||
                                    "No wallet connected",
                                }),
                              ],
                            }),
                            (0, t.jsxs)("p", {
                              children: [
                                "Session source: ",
                                (0, t.jsx)("strong", {
                                  children:
                                    (null == g
                                      ? void 0
                                      : g.user.authProvider) || "privy",
                                }),
                              ],
                            }),
                            (0, t.jsx)("p", {
                              children:
                                "Reviewer assignment will use this wallet automatically once your operator profile is selected from the human list.",
                            }),
                          ],
                        }),
                        !!(null == g ? void 0 : g.services.length) &&
                          (0, t.jsx)("div", {
                            className: o().serviceGrid,
                            children: g.services.map((e) =>
                              (0, t.jsxs)(
                                "article",
                                {
                                  className: o().serviceCard,
                                  children: [
                                    (0, t.jsxs)("div", {
                                      className: o().serviceHead,
                                      children: [
                                        (0, t.jsxs)("div", {
                                          children: [
                                            (0, t.jsx)("h3", {
                                              children: e.title,
                                            }),
                                            (0, t.jsx)("p", {
                                              className: o().serviceMeta,
                                              children: e.shortDescription,
                                            }),
                                          ],
                                        }),
                                        (0, t.jsx)("span", {
                                          children: e.category,
                                        }),
                                      ],
                                    }),
                                    (0, t.jsx)("p", {
                                      className: o().serviceMeta,
                                      children:
                                        "hourly" === e.pricing
                                          ? "".concat(e.price, "/hr")
                                          : "".concat(e.price, " fixed"),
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
                }),
              ],
            })
          : (0, t.jsx)("div", {
              className: d().stage,
              children: (0, t.jsxs)("div", {
                className: d().center,
                children: [
                  (0, t.jsx)("p", {
                    className: d().eyebrow,
                    children: "Operator identity",
                  }),
                  (0, t.jsxs)("div", {
                    className: d().heading,
                    children: [
                      (0, t.jsx)("h2", {
                        children: "Connect your Privy wallet",
                      }),
                      (0, t.jsx)("p", {
                        children:
                          "Sign in with Privy so ai2human can use your connected wallet as the payout address when you complete fallback tasks.",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: d().panel,
                    children: [
                      (0, t.jsx)("button", {
                        className: d().googleButton,
                        type: "button",
                        onClick: () => m(),
                        children: "Connect wallet with Privy",
                      }),
                      (0, t.jsx)("div", { className: d().divider }),
                      (0, t.jsxs)("ul", {
                        className: d().featureList,
                        children: [
                          (0, t.jsx)("li", {
                            children:
                              "Your connected wallet becomes your payout destination.",
                          }),
                          (0, t.jsx)("li", {
                            children:
                              "Reviewer can assign you directly from the operator list.",
                          }),
                          (0, t.jsx)("li", {
                            children:
                              "Settlement follows proof and verification on the configured chain.",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            });
      }
    },
    590: function (e, a, i) {
      "use strict";
      i.d(a, {
        Go: function () {
          return t;
        },
        HZ: function () {
          return l;
        },
        bc: function () {
          return r;
        },
        iW: function () {
          return s;
        },
      });
      let t = "USDC";
      function r(e) {
        return ""
          .concat(String(e || "").trim(), " ")
          .concat(t)
          .trim();
      }
      function l(e) {
        let a = String(e || "")
          .trim()
          .match(/\d+(?:\.\d+)?/);
        return a ? a[0] : String(e || "").trim();
      }
      function s(e) {
        let a = l(e);
        return a ? r(a) : String(e || "").trim();
      }
    },
    74999: function (e) {
      e.exports = {
        stage: "auth_stage__EuzBM",
        center: "auth_center__4lmpm",
        eyebrow: "auth_eyebrow__HIP_9",
        heading: "auth_heading__7stlR",
        panel: "auth_panel__Ji4Zt",
        googleButton: "auth_googleButton__F5o5G",
        divider: "auth_divider__UBbxX",
        featureList: "auth_featureList__vqjX_",
        bottomText: "auth_bottomText__guRMX",
        walletRow: "auth_walletRow__Zgu6G",
        walletBadge: "auth_walletBadge__4cJgQ",
        walletHint: "auth_walletHint__C3GIf",
      };
    },
    49602: function (e) {
      e.exports = {
        page: "profile_page__2TCnr",
        loadingPanel: "profile_loadingPanel__2lULJ",
        storyCard: "profile_storyCard__HDI6D",
        authCard: "profile_authCard__YUNma",
        headerCard: "profile_headerCard__xKhF7",
        panel: "profile_panel__SSUZo",
        summaryCard: "profile_summaryCard__4j1Ng",
        alertError: "profile_alertError__LKSyG",
        alertInfo: "profile_alertInfo__8vMI4",
        empty: "profile_empty__FNbJG",
        serviceCard: "profile_serviceCard__9FukI",
        authLayout: "profile_authLayout__ARKRt",
        storyKicker: "profile_storyKicker__i8azC",
        kicker: "profile_kicker__eYZMH",
        storyChips: "profile_storyChips__hPByi",
        panelHead: "profile_panelHead__c51ep",
        serviceHead: "profile_serviceHead__AK3td",
        panelHint: "profile_panelHint__b4pM8",
        authHint: "profile_authHint__IDFk4",
        serviceMeta: "profile_serviceMeta__E1pfz",
        connectButton: "profile_connectButton__HHCQ2",
        primaryButton: "profile_primaryButton__4Tweb",
        disconnectButton: "profile_disconnectButton__85bXY",
        summaryGrid: "profile_summaryGrid__pQvuj",
        formsGrid: "profile_formsGrid__Ix8ci",
        form: "profile_form__KAKSo",
        label: "profile_label__eE7Sp",
        input: "profile_input__5yNxH",
        textarea: "profile_textarea__Htrkb",
        select: "profile_select__EpnVI",
        row2: "profile_row2__2_b4r",
        serviceGrid: "profile_serviceGrid__vF2YR",
      };
    },
  },
  function (e) {
    e.O(0, [1097, 8227, 2971, 2117, 1744], function () {
      return e((e.s = 73466));
    }),
      (_N_E = e.O());
  },
]);
