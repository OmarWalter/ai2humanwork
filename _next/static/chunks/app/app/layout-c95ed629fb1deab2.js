(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3541],
  {
    24224: function (e, a, s) {
      Promise.resolve().then(s.bind(s, 18439));
    },
    18439: function (e, a, s) {
      "use strict";
      s.d(a, {
        default: function () {
          return d;
        },
      });
      var l = s(57437),
        r = s(33145),
        n = s(27648),
        t = s(99376),
        i = s(46317),
        o = s.n(i);
      let c = [
          {
            href: "/app/humans",
            label: "Humans",
            short: "Talent pool",
            match: (e) => e.startsWith("/app/humans"),
          },
          {
            href: "/app/services",
            label: "Services",
            short: "Execution menu",
            match: (e) => e.startsWith("/app/services"),
          },
          {
            href: "/app/orders",
            label: "Orders",
            short: "Task loop",
            match: (e) => e.startsWith("/app/orders"),
          },
          {
            href: "/app/profile",
            label: "Profile",
            short: "Operator identity",
            match: (e) => e.startsWith("/app/profile"),
          },
        ],
        p = [
          {
            match: (e) => e.startsWith("/app/humans/"),
            eyebrow: "Operator profile",
            title: "Dispatch-ready talent profile",
            description:
              "Review proof capability, location coverage, and service inventory before routing a fallback task.",
          },
          {
            match: (e) => e.startsWith("/app/humans"),
            eyebrow: "Fallback operators",
            title: "Browse people who can close the last mile",
            description:
              "Find human operators by trust, location coverage, skills, and proof quality.",
          },
          {
            match: (e) => e.startsWith("/app/services"),
            eyebrow: "Service board",
            title: "Book packaged human capabilities",
            description:
              "Use fixed or hourly services when an agent needs structured real-world execution.",
          },
          {
            match: (e) => e.startsWith("/app/orders"),
            eyebrow: "Dispatch console",
            title: "Run the shortest loop end-to-end",
            description:
              "Post tasks, notify talent, collect evidence, verify completion, and settle payment.",
          },
          {
            match: (e) => e.startsWith("/app/profile"),
            eyebrow: "Identity",
            title: "Manage your operator profile and listings",
            description:
              "Connect a wallet, publish your profile, and make yourself dispatch-ready for fallback tasks.",
          },
        ];
      function d(e) {
        let { children: a } = e,
          s = (0, t.usePathname)(),
          i = p.find((e) => e.match(s)) || {
            eyebrow: "ai2human app",
            title: "Human fallback control plane",
            description:
              "A modern operator console for fallback execution, structured proof, and settlement.",
          };
        return (0, l.jsxs)("div", {
          className: o().shell,
          children: [
            (0, l.jsxs)("div", {
              className: o().grid,
              children: [
                (0, l.jsxs)("aside", {
                  className: o().sidebar,
                  children: [
                    (0, l.jsxs)("div", {
                      className: o().brandBlock,
                      children: [
                        (0, l.jsxs)(n.default, {
                          href: "/app/humans",
                          className: o().brandLink,
                          children: [
                            (0, l.jsx)(r.default, {
                              className: o().logo,
                              src: "/brand/ai2human-dual-arrow-256.png",
                              alt: "ai2human",
                              width: 40,
                              height: 40,
                            }),
                            (0, l.jsxs)("div", {
                              children: [
                                (0, l.jsx)("p", {
                                  className: o().brandName,
                                  children: "ai2human",
                                }),
                                (0, l.jsx)("p", {
                                  className: o().brandTag,
                                  children: "human fallback network",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, l.jsx)("div", {
                          className: o().brandBadge,
                          children: "Public beta",
                        }),
                      ],
                    }),
                    (0, l.jsx)("nav", {
                      className: o().nav,
                      children: c.map((e) => {
                        let a = e.match(s);
                        return (0, l.jsxs)(
                          n.default,
                          {
                            href: e.href,
                            className: ""
                              .concat(o().navItem, " ")
                              .concat(a ? o().navItemActive : ""),
                            children: [
                              (0, l.jsxs)("div", {
                                children: [
                                  (0, l.jsx)("span", {
                                    className: o().navLabel,
                                    children: e.label,
                                  }),
                                  (0, l.jsx)("span", {
                                    className: o().navHint,
                                    children: e.short,
                                  }),
                                ],
                              }),
                              (0, l.jsx)("span", {
                                className: o().navArrow,
                                children: "↗",
                              }),
                            ],
                          },
                          e.href
                        );
                      }),
                    }),
                    (0, l.jsxs)("div", {
                      className: o().sidebarCard,
                      children: [
                        (0, l.jsx)("p", {
                          className: o().sidebarKicker,
                          children: "Core loop",
                        }),
                        (0, l.jsx)("h2", {
                          children:
                            "Task → AI → Human fallback → Verify → Settle",
                        }),
                        (0, l.jsx)("p", {
                          children:
                            "The app should feel like an execution desk, not a demo gallery. Every screen is now organized around routing, proof, and payment.",
                        }),
                        (0, l.jsxs)("div", {
                          className: o().stackDots,
                          children: [
                            (0, l.jsx)("span", {}),
                            (0, l.jsx)("span", {}),
                            (0, l.jsx)("span", {}),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, l.jsxs)("div", {
                  className: o().main,
                  children: [
                    (0, l.jsxs)("header", {
                      className: o().topbar,
                      children: [
                        (0, l.jsxs)("div", {
                          className: o().routeMeta,
                          children: [
                            (0, l.jsx)("p", {
                              className: o().routeEyebrow,
                              children: i.eyebrow,
                            }),
                            (0, l.jsx)("h1", { children: i.title }),
                            (0, l.jsx)("p", { children: i.description }),
                          ],
                        }),
                        (0, l.jsxs)("div", {
                          className: o().topActions,
                          children: [
                            (0, l.jsx)(n.default, {
                              href: "/",
                              className: o().secondaryLink,
                              children: "Landing",
                            }),
                            (0, l.jsx)(n.default, {
                              href: "/livedemo",
                              className: o().secondaryLink,
                              children: "Live demo",
                            }),
                            (0, l.jsx)(n.default, {
                              href: "/app/profile",
                              className: o().primaryLink,
                              children: "Sign in",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, l.jsx)("main", { className: o().content, children: a }),
                  ],
                }),
              ],
            }),
            (0, l.jsx)("nav", {
              className: o().mobileNav,
              children: c.map((e) => {
                let a = e.match(s);
                return (0, l.jsx)(
                  n.default,
                  {
                    href: e.href,
                    className: ""
                      .concat(o().mobileItem, " ")
                      .concat(a ? o().mobileItemActive : ""),
                    children: e.label,
                  },
                  e.href
                );
              }),
            }),
          ],
        });
      }
    },
    46317: function (e) {
      e.exports = {
        shell: "app-shell_shell__inIAj",
        grid: "app-shell_grid__aJ0Sw",
        sidebar: "app-shell_sidebar__mYmqR",
        brandBlock: "app-shell_brandBlock__Nb1xl",
        sidebarCard: "app-shell_sidebarCard___3BRo",
        topbar: "app-shell_topbar___oBlT",
        brandLink: "app-shell_brandLink__xURuF",
        logo: "app-shell_logo__Jnc_D",
        brandName: "app-shell_brandName__lDIY_",
        brandTag: "app-shell_brandTag__JIpF6",
        brandBadge: "app-shell_brandBadge__RxQna",
        nav: "app-shell_nav__M6xCM",
        navItem: "app-shell_navItem__rXHIj",
        navItemActive: "app-shell_navItemActive__UkRhI",
        navLabel: "app-shell_navLabel__1Y9_l",
        navHint: "app-shell_navHint__XPWvH",
        navArrow: "app-shell_navArrow__zy3Vk",
        sidebarKicker: "app-shell_sidebarKicker__wbd0T",
        routeEyebrow: "app-shell_routeEyebrow__9RV2q",
        stackDots: "app-shell_stackDots__PKp_g",
        main: "app-shell_main__KBL2h",
        routeMeta: "app-shell_routeMeta__iKDKH",
        topActions: "app-shell_topActions__aHCbx",
        secondaryLink: "app-shell_secondaryLink__1Nv6K",
        primaryLink: "app-shell_primaryLink__dILru",
        mobileItem: "app-shell_mobileItem__gC3PT",
        content: "app-shell_content__TGqk9",
        mobileNav: "app-shell_mobileNav__KM79W",
        mobileItemActive: "app-shell_mobileItemActive__syvyl",
      };
    },
  },
  function (e) {
    e.O(0, [4093, 2972, 8718, 2971, 2117, 1744], function () {
      return e((e.s = 24224));
    }),
      (_N_E = e.O());
  },
]);
