(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3185],
  {
    76540: function (e, n, t) {
      Promise.resolve().then(t.bind(t, 1484)),
        Promise.resolve().then(t.t.bind(t, 47960, 23));
    },
    1484: function (e, n, t) {
      "use strict";
      t.d(n, {
        default: function () {
          return h;
        },
      });
      var i = t(57437),
        l = t(2265),
        r = t(38227),
        a = t(95973),
        d = t(66346),
        o = t(90713),
        s = t(25566);
      let u = "cmm5rentt00or0dle6g3yzqfq",
        c = s.env.NEXT_PUBLIC_PRIVY_APP_CLIENT_ID;
      function f() {
        var e, n, t;
        let {
            ready: i,
            authenticated: d,
            getAccessToken: o,
            user: s,
          } = (0, r.u)(),
          { wallets: u } = (0, a.u)(),
          c =
            (null ===
              (e = u.find(
                (e) => "privy" === e.walletClientType && e.address
              )) || void 0 === e
              ? void 0
              : e.address) ||
            (null == s
              ? void 0
              : null === (n = s.wallet) || void 0 === n
              ? void 0
              : n.address) ||
            (null === (t = u.find((e) => e.address)) || void 0 === t
              ? void 0
              : t.address) ||
            void 0;
        return (
          (0, l.useEffect)(() => {
            let e = !1;
            return (
              (async function () {
                if (i && d)
                  try {
                    let n = await o();
                    if (!n || e) return;
                    await fetch("/api/auth/privy/login", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        accessToken: n,
                        walletAddress: c,
                      }),
                    });
                  } catch (e) {}
              })(),
              () => {
                e = !0;
              }
            );
          }, [i, d, o, c]),
          null
        );
      }
      function h(e) {
        let { children: n } = e;
        return u
          ? (0, i.jsxs)(d.L, {
              appId: u,
              clientId: c,
              config: {
                defaultChain: o.u,
                supportedChains: [o.u],
                loginMethods: ["wallet"],
                appearance: {
                  theme: "light",
                  accentColor: "#f08c49",
                  showWalletLoginFirst: !0,
                  logo: "/brand/ai2human-dual-arrow-256.png",
                },
                embeddedWallets: { ethereum: { createOnLogin: "all-users" } },
              },
              children: [(0, i.jsx)(f, {}), n],
            })
          : (0, i.jsx)(i.Fragment, { children: n });
      }
    },
    47960: function () {},
  },
  function (e) {
    e.O(0, [3587, 9912, 3976, 8227, 2711, 2971, 2117, 1744], function () {
      return e((e.s = 76540));
    }),
      (_N_E = e.O());
  },
]);
