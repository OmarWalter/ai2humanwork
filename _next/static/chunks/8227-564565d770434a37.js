(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [8227],
  {
    77625: function (e) {
      "use strict";
      var t = Object.prototype.hasOwnProperty,
        n = "~";
      function r() {}
      function i(e, t, n) {
        (this.fn = e), (this.context = t), (this.once = n || !1);
      }
      function a(e, t, r, a, o) {
        if ("function" != typeof r)
          throw TypeError("The listener must be a function");
        var s = new i(r, a || e, o),
          l = n ? n + t : t;
        return (
          e._events[l]
            ? e._events[l].fn
              ? (e._events[l] = [e._events[l], s])
              : e._events[l].push(s)
            : ((e._events[l] = s), e._eventsCount++),
          e
        );
      }
      function o(e, t) {
        0 == --e._eventsCount ? (e._events = new r()) : delete e._events[t];
      }
      function s() {
        (this._events = new r()), (this._eventsCount = 0);
      }
      Object.create &&
        ((r.prototype = Object.create(null)), new r().__proto__ || (n = !1)),
        (s.prototype.eventNames = function () {
          var e,
            r,
            i = [];
          if (0 === this._eventsCount) return i;
          for (r in (e = this._events))
            t.call(e, r) && i.push(n ? r.slice(1) : r);
          return Object.getOwnPropertySymbols
            ? i.concat(Object.getOwnPropertySymbols(e))
            : i;
        }),
        (s.prototype.listeners = function (e) {
          var t = n ? n + e : e,
            r = this._events[t];
          if (!r) return [];
          if (r.fn) return [r.fn];
          for (var i = 0, a = r.length, o = Array(a); i < a; i++)
            o[i] = r[i].fn;
          return o;
        }),
        (s.prototype.listenerCount = function (e) {
          var t = n ? n + e : e,
            r = this._events[t];
          return r ? (r.fn ? 1 : r.length) : 0;
        }),
        (s.prototype.emit = function (e, t, r, i, a, o) {
          var s = n ? n + e : e;
          if (!this._events[s]) return !1;
          var l,
            c,
            u = this._events[s],
            d = arguments.length;
          if (u.fn) {
            switch ((u.once && this.removeListener(e, u.fn, void 0, !0), d)) {
              case 1:
                return u.fn.call(u.context), !0;
              case 2:
                return u.fn.call(u.context, t), !0;
              case 3:
                return u.fn.call(u.context, t, r), !0;
              case 4:
                return u.fn.call(u.context, t, r, i), !0;
              case 5:
                return u.fn.call(u.context, t, r, i, a), !0;
              case 6:
                return u.fn.call(u.context, t, r, i, a, o), !0;
            }
            for (c = 1, l = Array(d - 1); c < d; c++) l[c - 1] = arguments[c];
            u.fn.apply(u.context, l);
          } else {
            var p,
              f = u.length;
            for (c = 0; c < f; c++)
              switch (
                (u[c].once && this.removeListener(e, u[c].fn, void 0, !0), d)
              ) {
                case 1:
                  u[c].fn.call(u[c].context);
                  break;
                case 2:
                  u[c].fn.call(u[c].context, t);
                  break;
                case 3:
                  u[c].fn.call(u[c].context, t, r);
                  break;
                case 4:
                  u[c].fn.call(u[c].context, t, r, i);
                  break;
                default:
                  if (!l)
                    for (p = 1, l = Array(d - 1); p < d; p++)
                      l[p - 1] = arguments[p];
                  u[c].fn.apply(u[c].context, l);
              }
          }
          return !0;
        }),
        (s.prototype.on = function (e, t, n) {
          return a(this, e, t, n, !1);
        }),
        (s.prototype.once = function (e, t, n) {
          return a(this, e, t, n, !0);
        }),
        (s.prototype.removeListener = function (e, t, r, i) {
          var a = n ? n + e : e;
          if (!this._events[a]) return this;
          if (!t) return o(this, a), this;
          var s = this._events[a];
          if (s.fn)
            s.fn !== t ||
              (i && !s.once) ||
              (r && s.context !== r) ||
              o(this, a);
          else {
            for (var l = 0, c = [], u = s.length; l < u; l++)
              (s[l].fn !== t ||
                (i && !s[l].once) ||
                (r && s[l].context !== r)) &&
                c.push(s[l]);
            c.length
              ? (this._events[a] = 1 === c.length ? c[0] : c)
              : o(this, a);
          }
          return this;
        }),
        (s.prototype.removeAllListeners = function (e) {
          var t;
          return (
            e
              ? ((t = n ? n + e : e), this._events[t] && o(this, t))
              : ((this._events = new r()), (this._eventsCount = 0)),
            this
          );
        }),
        (s.prototype.off = s.prototype.removeListener),
        (s.prototype.addListener = s.prototype.on),
        (s.prefixed = n),
        (s.EventEmitter = s),
        (e.exports = s);
    },
    97048: function (e, t, n) {
      "use strict";
      var r,
        i,
        a,
        o,
        s,
        l,
        c = n(2265);
      c && "object" == typeof c && "default" in c && c.default;
      var u = n(98975),
        d = new u(),
        p = d.getBrowser(),
        f = d.getCPU(),
        h = d.getDevice(),
        m = d.getEngine(),
        b = d.getOS(),
        g = d.getUA(),
        w = {
          Mobile: "mobile",
          Tablet: "tablet",
          SmartTv: "smarttv",
          Console: "console",
          Wearable: "wearable",
          Embedded: "embedded",
          Browser: void 0,
        },
        y = {
          Chrome: "Chrome",
          Firefox: "Firefox",
          Opera: "Opera",
          Yandex: "Yandex",
          Safari: "Safari",
          InternetExplorer: "Internet Explorer",
          Edge: "Edge",
          Chromium: "Chromium",
          Ie: "IE",
          MobileSafari: "Mobile Safari",
          MIUI: "MIUI Browser",
          SamsungBrowser: "Samsung Browser",
        },
        _ = function (e) {
          var t =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : "none";
          return e || t;
        },
        v = function () {
          return (
            !!(
              "undefined" != typeof window &&
              (window.navigator || navigator)
            ) &&
            (window.navigator || navigator)
          );
        },
        E = function (e) {
          var t = v();
          return (
            t &&
            t.platform &&
            (-1 !== t.platform.indexOf(e) ||
              ("MacIntel" === t.platform &&
                t.maxTouchPoints > 1 &&
                !window.MSStream))
          );
        },
        A = function (e) {
          return e.type === w.Browser;
        },
        k = function (e) {
          return e.name === y.Edge;
        },
        C = function (e) {
          return "string" == typeof e && -1 !== e.indexOf("Edg/");
        },
        x = function () {
          return E("iPad");
        };
      h.type,
        w.SmartTv,
        h.type,
        w.Console,
        h.type,
        w.Wearable,
        h.type,
        w.Embedded,
        p.name === y.MobileSafari || x(),
        p.name,
        y.Chromium;
      var S = (r = h.type) === w.Mobile || r === w.Tablet || x(),
        T =
          (h.type,
          w.Mobile,
          h.type === w.Tablet || x(),
          A(h),
          A(h),
          "Android" === b.name),
        M = (b.name, "iOS" === b.name || x()),
        I = (p.name, y.Chrome, p.name === y.Firefox),
        O = (i = p.name) === y.Safari || i === y.MobileSafari;
      p.name,
        y.Opera,
        (a = p.name) === y.InternetExplorer || y.Ie,
        _(b.version),
        _(b.name),
        _(p.version),
        _(p.major),
        _(p.name),
        _(h.vendor),
        _(h.model),
        _(m.name),
        _(m.version),
        _(g),
        k(p) || C(g),
        p.name,
        y.Yandex,
        _(h.type, "browser"),
        (o = v()) &&
          (/iPad|iPhone|iPod/.test(o.platform) ||
            ("MacIntel" === o.platform && o.maxTouchPoints > 1)) &&
          window.MSStream,
        x(),
        E("iPhone"),
        E("iPod"),
        "string" ==
          typeof (l = (s = v()) && s.userAgent && s.userAgent.toLowerCase()) &&
          /electron/.test(l),
        C(g),
        k(p) && C(g),
        b.name,
        b.name,
        p.name,
        y.MIUI,
        p.name,
        y.SamsungBrowser,
        (t.Dt = T),
        (t.vU = I),
        (t.gn = M),
        (t.tq = S),
        (t.G6 = O);
    },
    98975: function (e, t, n) {
      var r;
      !(function (i, a) {
        "use strict";
        var o = "function",
          s = "undefined",
          l = "object",
          c = "string",
          u = "major",
          d = "model",
          p = "name",
          f = "type",
          h = "vendor",
          m = "version",
          b = "architecture",
          g = "console",
          w = "mobile",
          y = "tablet",
          _ = "smarttv",
          v = "wearable",
          E = "embedded",
          A = "Amazon",
          k = "Apple",
          C = "ASUS",
          x = "BlackBerry",
          S = "Browser",
          T = "Chrome",
          M = "Firefox",
          I = "Google",
          O = "Honor",
          U = "Huawei",
          D = "Microsoft",
          N = "Motorola",
          L = "Nvidia",
          R = "OnePlus",
          F = "Opera",
          W = "OPPO",
          P = "Samsung",
          B = "Sharp",
          j = "Sony",
          z = "Xiaomi",
          H = "Zebra",
          $ = "Facebook",
          q = "Chromium OS",
          V = "Mac OS",
          G = " Browser",
          Y = function (e, t) {
            var n = {};
            for (var r in e)
              t[r] && t[r].length % 2 == 0
                ? (n[r] = t[r].concat(e[r]))
                : (n[r] = e[r]);
            return n;
          },
          K = function (e) {
            for (var t = {}, n = 0; n < e.length; n++)
              t[e[n].toUpperCase()] = e[n];
            return t;
          },
          Z = function (e, t) {
            return typeof e === c && -1 !== X(t).indexOf(X(e));
          },
          X = function (e) {
            return e.toLowerCase();
          },
          J = function (e, t) {
            if (typeof e === c)
              return (
                (e = e.replace(/^\s\s*/, "")),
                typeof t === s ? e : e.substring(0, 500)
              );
          },
          Q = function (e, t) {
            for (var n, r, i, s, c, u, d = 0; d < t.length && !c; ) {
              var p = t[d],
                f = t[d + 1];
              for (n = r = 0; n < p.length && !c && p[n]; )
                if ((c = p[n++].exec(e)))
                  for (i = 0; i < f.length; i++)
                    (u = c[++r]),
                      typeof (s = f[i]) === l && s.length > 0
                        ? 2 === s.length
                          ? typeof s[1] == o
                            ? (this[s[0]] = s[1].call(this, u))
                            : (this[s[0]] = s[1])
                          : 3 === s.length
                          ? typeof s[1] !== o || (s[1].exec && s[1].test)
                            ? (this[s[0]] = u ? u.replace(s[1], s[2]) : void 0)
                            : (this[s[0]] = u
                                ? s[1].call(this, u, s[2])
                                : void 0)
                          : 4 === s.length &&
                            (this[s[0]] = u
                              ? s[3].call(this, u.replace(s[1], s[2]))
                              : void 0)
                        : (this[s] = u || a);
              d += 2;
            }
          },
          ee = function (e, t) {
            for (var n in t)
              if (typeof t[n] === l && t[n].length > 0) {
                for (var r = 0; r < t[n].length; r++)
                  if (Z(t[n][r], e)) return "?" === n ? a : n;
              } else if (Z(t[n], e)) return "?" === n ? a : n;
            return t.hasOwnProperty("*") ? t["*"] : e;
          },
          et = {
            ME: "4.90",
            "NT 3.11": "NT3.51",
            "NT 4.0": "NT4.0",
            2e3: "NT 5.0",
            XP: ["NT 5.1", "NT 5.2"],
            Vista: "NT 6.0",
            7: "NT 6.1",
            8: "NT 6.2",
            8.1: "NT 6.3",
            10: ["NT 6.4", "NT 10.0"],
            RT: "ARM",
          },
          en = {
            browser: [
              [/\b(?:crmo|crios)\/([\w\.]+)/i],
              [m, [p, "Chrome"]],
              [/edg(?:e|ios|a)?\/([\w\.]+)/i],
              [m, [p, "Edge"]],
              [
                /(opera mini)\/([-\w\.]+)/i,
                /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
                /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i,
              ],
              [p, m],
              [/opios[\/ ]+([\w\.]+)/i],
              [m, [p, F + " Mini"]],
              [/\bop(?:rg)?x\/([\w\.]+)/i],
              [m, [p, F + " GX"]],
              [/\bopr\/([\w\.]+)/i],
              [m, [p, F]],
              [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
              [m, [p, "Baidu"]],
              [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
              [m, [p, "Maxthon"]],
              [
                /(kindle)\/([\w\.]+)/i,
                /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
                /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,
                /(?:ms|\()(ie) ([\w\.]+)/i,
                /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i,
                /(heytap|ovi|115)browser\/([\d\.]+)/i,
                /(weibo)__([\d\.]+)/i,
              ],
              [p, m],
              [/quark(?:pc)?\/([-\w\.]+)/i],
              [m, [p, "Quark"]],
              [/\bddg\/([\w\.]+)/i],
              [m, [p, "DuckDuckGo"]],
              [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
              [m, [p, "UC" + S]],
              [
                /microm.+\bqbcore\/([\w\.]+)/i,
                /\bqbcore\/([\w\.]+).+microm/i,
                /micromessenger\/([\w\.]+)/i,
              ],
              [m, [p, "WeChat"]],
              [/konqueror\/([\w\.]+)/i],
              [m, [p, "Konqueror"]],
              [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
              [m, [p, "IE"]],
              [/ya(?:search)?browser\/([\w\.]+)/i],
              [m, [p, "Yandex"]],
              [/slbrowser\/([\w\.]+)/i],
              [m, [p, "Smart Lenovo " + S]],
              [/(avast|avg)\/([\w\.]+)/i],
              [[p, /(.+)/, "$1 Secure " + S], m],
              [/\bfocus\/([\w\.]+)/i],
              [m, [p, M + " Focus"]],
              [/\bopt\/([\w\.]+)/i],
              [m, [p, F + " Touch"]],
              [/coc_coc\w+\/([\w\.]+)/i],
              [m, [p, "Coc Coc"]],
              [/dolfin\/([\w\.]+)/i],
              [m, [p, "Dolphin"]],
              [/coast\/([\w\.]+)/i],
              [m, [p, F + " Coast"]],
              [/miuibrowser\/([\w\.]+)/i],
              [m, [p, "MIUI" + G]],
              [/fxios\/([\w\.-]+)/i],
              [m, [p, M]],
              [/\bqihoobrowser\/?([\w\.]*)/i],
              [m, [p, "360"]],
              [/\b(qq)\/([\w\.]+)/i],
              [[p, /(.+)/, "$1Browser"], m],
              [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
              [[p, /(.+)/, "$1" + G], m],
              [/samsungbrowser\/([\w\.]+)/i],
              [m, [p, P + " Internet"]],
              [/metasr[\/ ]?([\d\.]+)/i],
              [m, [p, "Sogou Explorer"]],
              [/(sogou)mo\w+\/([\d\.]+)/i],
              [[p, "Sogou Mobile"], m],
              [
                /(electron)\/([\w\.]+) safari/i,
                /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
                /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i,
              ],
              [p, m],
              [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
              [p],
              [
                /ome\/([\w\.]+) \w* ?(iron) saf/i,
                /ome\/([\w\.]+).+qihu (360)[es]e/i,
              ],
              [m, p],
              [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
              [[p, $], m],
              [
                /(Klarna)\/([\w\.]+)/i,
                /(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
                /(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
                /(daum)apps[\/ ]([\w\.]+)/i,
                /safari (line)\/([\w\.]+)/i,
                /\b(line)\/([\w\.]+)\/iab/i,
                /(alipay)client\/([\w\.]+)/i,
                /(twitter)(?:and| f.+e\/([\w\.]+))/i,
                /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i,
              ],
              [p, m],
              [/\bgsa\/([\w\.]+) .*safari\//i],
              [m, [p, "GSA"]],
              [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
              [m, [p, "TikTok"]],
              [/headlesschrome(?:\/([\w\.]+)| )/i],
              [m, [p, T + " Headless"]],
              [/ wv\).+(chrome)\/([\w\.]+)/i],
              [[p, T + " WebView"], m],
              [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
              [m, [p, "Android " + S]],
              [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
              [p, m],
              [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
              [m, [p, "Mobile Safari"]],
              [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
              [m, p],
              [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
              [
                p,
                [
                  m,
                  ee,
                  {
                    "1.0": "/8",
                    1.2: "/1",
                    1.3: "/3",
                    "2.0": "/412",
                    "2.0.2": "/416",
                    "2.0.3": "/417",
                    "2.0.4": "/419",
                    "?": "/",
                  },
                ],
              ],
              [/(webkit|khtml)\/([\w\.]+)/i],
              [p, m],
              [/(navigator|netscape\d?)\/([-\w\.]+)/i],
              [[p, "Netscape"], m],
              [/(wolvic|librewolf)\/([\w\.]+)/i],
              [p, m],
              [/mobile vr; rv:([\w\.]+)\).+firefox/i],
              [m, [p, M + " Reality"]],
              [
                /ekiohf.+(flow)\/([\w\.]+)/i,
                /(swiftfox)/i,
                /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
                /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
                /(firefox)\/([\w\.]+)/i,
                /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,
                /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
                /\b(links) \(([\w\.]+)/i,
              ],
              [p, [m, /_/g, "."]],
              [/(cobalt)\/([\w\.]+)/i],
              [p, [m, /master.|lts./, ""]],
            ],
            cpu: [
              [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
              [[b, "amd64"]],
              [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
              [[b, "ia32"]],
              [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
              [[b, "arm64"]],
              [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
              [[b, "armhf"]],
              [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
              [[b, "arm"]],
              [/((ppc|powerpc)(64)?)( mac|;|\))/i],
              [[b, /ower/, "", X]],
              [/ sun4\w[;\)]/i],
              [[b, "sparc"]],
              [
                /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i,
              ],
              [[b, X]],
            ],
            device: [
              [
                /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i,
              ],
              [d, [h, P], [f, y]],
              [
                /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
                /samsung[- ]((?!sm-[lr])[-\w]+)/i,
                /sec-(sgh\w+)/i,
              ],
              [d, [h, P], [f, w]],
              [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
              [d, [h, k], [f, w]],
              [
                /\((ipad);[-\w\),; ]+apple/i,
                /applecoremedia\/[\w\.]+ \((ipad)/i,
                /\b(ipad)\d\d?,\d\d?[;\]].+ios/i,
              ],
              [d, [h, k], [f, y]],
              [/(macintosh);/i],
              [d, [h, k]],
              [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
              [d, [h, B], [f, w]],
              [
                /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i,
              ],
              [d, [h, O], [f, y]],
              [/honor([-\w ]+)[;\)]/i],
              [d, [h, O], [f, w]],
              [
                /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i,
              ],
              [d, [h, U], [f, y]],
              [
                /(?:huawei)([-\w ]+)[;\)]/i,
                /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i,
              ],
              [d, [h, U], [f, w]],
              [
                /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
                /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i,
              ],
              [
                [d, /_/g, " "],
                [h, z],
                [f, y],
              ],
              [
                /\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
                /\b; (\w+) build\/hm\1/i,
                /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
                /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
                /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
                /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i,
                / ([\w ]+) miui\/v?\d/i,
              ],
              [
                [d, /_/g, " "],
                [h, z],
                [f, w],
              ],
              [
                /; (\w+) bui.+ oppo/i,
                /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i,
              ],
              [d, [h, W], [f, w]],
              [/\b(opd2(\d{3}a?))(?: bui|\))/i],
              [d, [h, ee, { OnePlus: ["304", "403", "203"], "*": W }], [f, y]],
              [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
              [d, [h, "Vivo"], [f, w]],
              [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
              [d, [h, "Realme"], [f, w]],
              [
                /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
                /\bmot(?:orola)?[- ](\w*)/i,
                /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i,
              ],
              [d, [h, N], [f, w]],
              [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
              [d, [h, N], [f, y]],
              [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
              [d, [h, "LG"], [f, y]],
              [
                /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
                /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i,
                /\blg-?([\d\w]+) bui/i,
              ],
              [d, [h, "LG"], [f, w]],
              [
                /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
                /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i,
              ],
              [d, [h, "Lenovo"], [f, y]],
              [/(nokia) (t[12][01])/i],
              [h, d, [f, y]],
              [
                /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
                /nokia[-_ ]?(([-\w\. ]*))/i,
              ],
              [
                [d, /_/g, " "],
                [f, w],
                [h, "Nokia"],
              ],
              [/(pixel (c|tablet))\b/i],
              [d, [h, I], [f, y]],
              [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
              [d, [h, I], [f, w]],
              [
                /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i,
              ],
              [d, [h, j], [f, w]],
              [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
              [
                [d, "Xperia Tablet"],
                [h, j],
                [f, y],
              ],
              [
                / (kb2005|in20[12]5|be20[12][59])\b/i,
                /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i,
              ],
              [d, [h, R], [f, w]],
              [
                /(alexa)webm/i,
                /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
                /(kf[a-z]+)( bui|\)).+silk\//i,
              ],
              [d, [h, A], [f, y]],
              [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
              [
                [d, /(.+)/g, "Fire Phone $1"],
                [h, A],
                [f, w],
              ],
              [/(playbook);[-\w\),; ]+(rim)/i],
              [d, h, [f, y]],
              [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
              [d, [h, x], [f, w]],
              [
                /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i,
              ],
              [d, [h, C], [f, y]],
              [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
              [d, [h, C], [f, w]],
              [/(nexus 9)/i],
              [d, [h, "HTC"], [f, y]],
              [
                /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
                /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
                /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i,
              ],
              [h, [d, /_/g, " "], [f, w]],
              [
                /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i,
              ],
              [d, [h, "TCL"], [f, y]],
              [/(itel) ((\w+))/i],
              [
                [h, X],
                d,
                [f, ee, { tablet: ["p10001l", "w7001"], "*": "mobile" }],
              ],
              [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
              [d, [h, "Acer"], [f, y]],
              [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
              [d, [h, "Meizu"], [f, w]],
              [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
              [d, [h, "Ulefone"], [f, w]],
              [
                /; (energy ?\w+)(?: bui|\))/i,
                /; energizer ([\w ]+)(?: bui|\))/i,
              ],
              [d, [h, "Energizer"], [f, w]],
              [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
              [d, [h, "Cat"], [f, w]],
              [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
              [d, [h, "Smartfren"], [f, w]],
              [/droid.+; (a(?:015|06[35]|142p?))/i],
              [d, [h, "Nothing"], [f, w]],
              [
                /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
                /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i,
              ],
              [d, [h, "Archos"], [f, y]],
              [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
              [d, [h, "Archos"], [f, w]],
              [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
              [h, d, [f, y]],
              [
                /(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
                /; (hmd|imo) ([\w ]+?)(?: bui|\))/i,
                /(hp) ([\w ]+\w)/i,
                /(microsoft); (lumia[\w ]+)/i,
                /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i,
                /(oppo) ?([\w ]+) bui/i,
              ],
              [h, d, [f, w]],
              [
                /(kobo)\s(ereader|touch)/i,
                /(hp).+(touchpad(?!.+tablet)|tablet)/i,
                /(kindle)\/([\w\.]+)/i,
                /(nook)[\w ]+build\/(\w+)/i,
                /(dell) (strea[kpr\d ]*[\dko])/i,
                /(le[- ]+pan)[- ]+(\w{1,9}) bui/i,
                /(trinity)[- ]*(t\d{3}) bui/i,
                /(gigaset)[- ]+(q\w{1,9}) bui/i,
                /(vodafone) ([\w ]+)(?:\)| bui)/i,
              ],
              [h, d, [f, y]],
              [/(surface duo)/i],
              [d, [h, D], [f, y]],
              [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
              [d, [h, "Fairphone"], [f, w]],
              [/(u304aa)/i],
              [d, [h, "AT&T"], [f, w]],
              [/\bsie-(\w*)/i],
              [d, [h, "Siemens"], [f, w]],
              [/\b(rct\w+) b/i],
              [d, [h, "RCA"], [f, y]],
              [/\b(venue[\d ]{2,7}) b/i],
              [d, [h, "Dell"], [f, y]],
              [/\b(q(?:mv|ta)\w+) b/i],
              [d, [h, "Verizon"], [f, y]],
              [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
              [d, [h, "Barnes & Noble"], [f, y]],
              [/\b(tm\d{3}\w+) b/i],
              [d, [h, "NuVision"], [f, y]],
              [/\b(k88) b/i],
              [d, [h, "ZTE"], [f, y]],
              [/\b(nx\d{3}j) b/i],
              [d, [h, "ZTE"], [f, w]],
              [/\b(gen\d{3}) b.+49h/i],
              [d, [h, "Swiss"], [f, w]],
              [/\b(zur\d{3}) b/i],
              [d, [h, "Swiss"], [f, y]],
              [/\b((zeki)?tb.*\b) b/i],
              [d, [h, "Zeki"], [f, y]],
              [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
              [[h, "Dragon Touch"], d, [f, y]],
              [/\b(ns-?\w{0,9}) b/i],
              [d, [h, "Insignia"], [f, y]],
              [/\b((nxa|next)-?\w{0,9}) b/i],
              [d, [h, "NextBook"], [f, y]],
              [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
              [[h, "Voice"], d, [f, w]],
              [/\b(lvtel\-)?(v1[12]) b/i],
              [[h, "LvTel"], d, [f, w]],
              [/\b(ph-1) /i],
              [d, [h, "Essential"], [f, w]],
              [/\b(v(100md|700na|7011|917g).*\b) b/i],
              [d, [h, "Envizen"], [f, y]],
              [/\b(trio[-\w\. ]+) b/i],
              [d, [h, "MachSpeed"], [f, y]],
              [/\btu_(1491) b/i],
              [d, [h, "Rotor"], [f, y]],
              [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
              [d, [h, L], [f, y]],
              [/(sprint) (\w+)/i],
              [h, d, [f, w]],
              [/(kin\.[onetw]{3})/i],
              [
                [d, /\./g, " "],
                [h, D],
                [f, w],
              ],
              [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
              [d, [h, H], [f, y]],
              [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
              [d, [h, H], [f, w]],
              [/smart-tv.+(samsung)/i],
              [h, [f, _]],
              [/hbbtv.+maple;(\d+)/i],
              [
                [d, /^/, "SmartTV"],
                [h, P],
                [f, _],
              ],
              [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
              [
                [h, "LG"],
                [f, _],
              ],
              [/(apple) ?tv/i],
              [h, [d, k + " TV"], [f, _]],
              [/crkey/i],
              [
                [d, T + "cast"],
                [h, I],
                [f, _],
              ],
              [/droid.+aft(\w+)( bui|\))/i],
              [d, [h, A], [f, _]],
              [/(shield \w+ tv)/i],
              [d, [h, L], [f, _]],
              [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
              [d, [h, B], [f, _]],
              [/(bravia[\w ]+)( bui|\))/i],
              [d, [h, j], [f, _]],
              [/(mi(tv|box)-?\w+) bui/i],
              [d, [h, z], [f, _]],
              [/Hbbtv.*(technisat) (.*);/i],
              [h, d, [f, _]],
              [
                /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
                /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i,
              ],
              [
                [h, J],
                [d, J],
                [f, _],
              ],
              [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
              [d, [f, _]],
              [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
              [[f, _]],
              [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
              [h, d, [f, g]],
              [/droid.+; (shield)( bui|\))/i],
              [d, [h, L], [f, g]],
              [/(playstation \w+)/i],
              [d, [h, j], [f, g]],
              [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
              [d, [h, D], [f, g]],
              [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
              [d, [h, P], [f, v]],
              [
                /((pebble))app/i,
                /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i,
              ],
              [h, d, [f, v]],
              [/(ow(?:19|20)?we?[1-3]{1,3})/i],
              [d, [h, W], [f, v]],
              [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
              [d, [h, k], [f, v]],
              [/(opwwe\d{3})/i],
              [d, [h, R], [f, v]],
              [/(moto 360)/i],
              [d, [h, N], [f, v]],
              [/(smartwatch 3)/i],
              [d, [h, j], [f, v]],
              [/(g watch r)/i],
              [d, [h, "LG"], [f, v]],
              [/droid.+; (wt63?0{2,3})\)/i],
              [d, [h, H], [f, v]],
              [/droid.+; (glass) \d/i],
              [d, [h, I], [f, v]],
              [/(pico) (4|neo3(?: link|pro)?)/i],
              [h, d, [f, v]],
              [/; (quest( \d| pro)?)/i],
              [d, [h, $], [f, v]],
              [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
              [h, [f, E]],
              [/(aeobc)\b/i],
              [d, [h, A], [f, E]],
              [/(homepod).+mac os/i],
              [d, [h, k], [f, E]],
              [/windows iot/i],
              [[f, E]],
              [
                /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i,
              ],
              [d, [f, w]],
              [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
              [d, [f, y]],
              [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
              [[f, y]],
              [
                /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i,
              ],
              [[f, w]],
              [/droid .+?; ([\w\. -]+)( bui|\))/i],
              [d, [h, "Generic"]],
            ],
            engine: [
              [/windows.+ edge\/([\w\.]+)/i],
              [m, [p, "EdgeHTML"]],
              [/(arkweb)\/([\w\.]+)/i],
              [p, m],
              [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
              [m, [p, "Blink"]],
              [
                /(presto)\/([\w\.]+)/i,
                /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,
                /ekioh(flow)\/([\w\.]+)/i,
                /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
                /(icab)[\/ ]([23]\.[\d\.]+)/i,
                /\b(libweb)/i,
              ],
              [p, m],
              [/ladybird\//i],
              [[p, "LibWeb"]],
              [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
              [m, p],
            ],
            os: [
              [/microsoft (windows) (vista|xp)/i],
              [p, m],
              [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
              [p, [m, ee, et]],
              [
                /windows nt 6\.2; (arm)/i,
                /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i,
                /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i,
              ],
              [
                [m, ee, et],
                [p, "Windows"],
              ],
              [
                /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
                /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
                /cfnetwork\/.+darwin/i,
              ],
              [
                [m, /_/g, "."],
                [p, "iOS"],
              ],
              [
                /(mac os x) ?([\w\. ]*)/i,
                /(macintosh|mac_powerpc\b)(?!.+haiku)/i,
              ],
              [
                [p, V],
                [m, /_/g, "."],
              ],
              [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
              [m, p],
              [/(ubuntu) ([\w\.]+) like android/i],
              [[p, /(.+)/, "$1 Touch"], m],
              [
                /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i,
              ],
              [p, m],
              [/\(bb(10);/i],
              [m, [p, x]],
              [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
              [m, [p, "Symbian"]],
              [
                /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i,
              ],
              [m, [p, M + " OS"]],
              [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
              [m, [p, "webOS"]],
              [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
              [m, [p, "watchOS"]],
              [/crkey\/([\d\.]+)/i],
              [m, [p, T + "cast"]],
              [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
              [[p, q], m],
              [
                /panasonic;(viera)/i,
                /(netrange)mmh/i,
                /(nettv)\/(\d+\.[\w\.]+)/i,
                /(nintendo|playstation) ([wids345portablevuch]+)/i,
                /(xbox); +xbox ([^\);]+)/i,
                /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
                /(mint)[\/\(\) ]?(\w*)/i,
                /(mageia|vectorlinux)[; ]/i,
                /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
                /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i,
                /(gnu) ?([\w\.]*)/i,
                /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
                /(haiku) (\w+)/i,
              ],
              [p, m],
              [/(sunos) ?([\w\.\d]*)/i],
              [[p, "Solaris"], m],
              [
                /((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
                /(aix) ((\d)(?=\.|\)| )[\w\.])*/i,
                /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i,
                /(unix) ?([\w\.]*)/i,
              ],
              [p, m],
            ],
          },
          er = function (e, t) {
            if ((typeof e === l && ((t = e), (e = a)), !(this instanceof er)))
              return new er(e, t).getResult();
            var n = typeof i !== s && i.navigator ? i.navigator : a,
              r = e || (n && n.userAgent ? n.userAgent : ""),
              g = n && n.userAgentData ? n.userAgentData : a,
              _ = t ? Y(en, t) : en,
              v = n && n.userAgent == r;
            return (
              (this.getBrowser = function () {
                var e,
                  t = {};
                return (
                  (t[p] = a),
                  (t[m] = a),
                  Q.call(t, r, _.browser),
                  (t[u] =
                    typeof (e = t[m]) === c
                      ? e.replace(/[^\d\.]/g, "").split(".")[0]
                      : a),
                  v &&
                    n &&
                    n.brave &&
                    typeof n.brave.isBrave == o &&
                    (t[p] = "Brave"),
                  t
                );
              }),
              (this.getCPU = function () {
                var e = {};
                return (e[b] = a), Q.call(e, r, _.cpu), e;
              }),
              (this.getDevice = function () {
                var e = {};
                return (
                  (e[h] = a),
                  (e[d] = a),
                  (e[f] = a),
                  Q.call(e, r, _.device),
                  v && !e[f] && g && g.mobile && (e[f] = w),
                  v &&
                    "Macintosh" == e[d] &&
                    n &&
                    typeof n.standalone !== s &&
                    n.maxTouchPoints &&
                    n.maxTouchPoints > 2 &&
                    ((e[d] = "iPad"), (e[f] = y)),
                  e
                );
              }),
              (this.getEngine = function () {
                var e = {};
                return (e[p] = a), (e[m] = a), Q.call(e, r, _.engine), e;
              }),
              (this.getOS = function () {
                var e = {};
                return (
                  (e[p] = a),
                  (e[m] = a),
                  Q.call(e, r, _.os),
                  v &&
                    !e[p] &&
                    g &&
                    g.platform &&
                    "Unknown" != g.platform &&
                    (e[p] = g.platform
                      .replace(/chrome os/i, q)
                      .replace(/macos/i, V)),
                  e
                );
              }),
              (this.getResult = function () {
                return {
                  ua: this.getUA(),
                  browser: this.getBrowser(),
                  engine: this.getEngine(),
                  os: this.getOS(),
                  device: this.getDevice(),
                  cpu: this.getCPU(),
                };
              }),
              (this.getUA = function () {
                return r;
              }),
              (this.setUA = function (e) {
                return (
                  (r = typeof e === c && e.length > 500 ? J(e, 500) : e), this
                );
              }),
              this.setUA(r),
              this
            );
          };
        (er.VERSION = "1.0.41"),
          (er.BROWSER = K([p, m, u])),
          (er.CPU = K([b])),
          (er.DEVICE = K([d, h, f, g, w, _, y, v, E])),
          (er.ENGINE = er.OS = K([p, m])),
          typeof t !== s
            ? (e.exports && (t = e.exports = er), (t.UAParser = er))
            : n.amdO
            ? a !==
                (r = function () {
                  return er;
                }.call(t, n, t, e)) && (e.exports = r)
            : typeof i !== s && (i.UAParser = er);
        var ei = typeof i !== s && (i.jQuery || i.Zepto);
        if (ei && !ei.ua) {
          var ea = new er();
          (ei.ua = ea.getResult()),
            (ei.ua.get = function () {
              return ea.getUA();
            }),
            (ei.ua.set = function (e) {
              ea.setUA(e);
              var t = ea.getResult();
              for (var n in t) ei.ua[n] = t[n];
            });
        }
      })("object" == typeof window ? window : this);
    },
    66809: function (e, t, n) {
      "use strict";
      n.d(t, {
        G: function () {
          return i;
        },
      });
      var r = n(63159);
      let i = (e) =>
        e.map((e) => {
          if (e.rpcUrls.privyWalletOverride) return e;
          let t = r.B.find((t) => t.id === e.id),
            n = t?.rpcUrls.privy?.http[0];
          return n
            ? { ...e, rpcUrls: { ...e.rpcUrls, privy: { http: [n] } } }
            : e;
        });
    },
    63159: function (e, t, n) {
      "use strict";
      n.d(t, {
        B: function () {
          return w;
        },
        e: function () {
          return y;
        },
      });
      var r = n(64209),
        i = n(57942),
        a = n(51434),
        o = n(70912),
        s = n(12425),
        l = n(82940),
        c = n(56435),
        u = n(76025),
        d = n(73799),
        p = n(48352),
        f = n(97378),
        h = n(91381),
        m = n(38813),
        b = n(85277),
        g = n(55181);
      let w = [
          d.R,
          b.F,
          {
            id: 17e3,
            name: "Holesky",
            network: "holesky",
            nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
            rpcUrls: {
              default: { http: ["https://ethereum-holesky.publicnode.com"] },
              public: { http: ["https://ethereum-holesky.publicnode.com"] },
            },
            blockExplorers: {
              etherscan: {
                name: "EtherScan",
                url: "https://holesky.etherscan.io",
              },
              default: {
                name: "EtherScan",
                url: "https://holesky.etherscan.io",
              },
            },
          },
          r.y,
          i.Z,
          p.v,
          f.O,
          h.y,
          m.v,
          c.D,
          {
            id: 44787,
            name: "Celo Alfajores Testnet",
            network: "celo-alfajores",
            nativeCurrency: { decimals: 18, name: "CELO", symbol: "CELO" },
            rpcUrls: {
              default: { http: ["https://alfajores-forno.celo-testnet.org"] },
              infura: { http: ["https://celo-alfajores.infura.io/v3"] },
              public: { http: ["https://alfajores-forno.celo-testnet.org"] },
            },
            blockExplorers: {
              default: {
                name: "Celo Explorer",
                url: "https://explorer.celo.org/alfajores",
              },
              etherscan: {
                name: "CeloScan",
                url: "https://alfajores.celoscan.io/",
              },
            },
            testnet: !0,
          },
          {
            id: 314,
            name: "Filecoin - Mainnet",
            network: "filecoin-mainnet",
            nativeCurrency: { decimals: 18, name: "filecoin", symbol: "FIL" },
            rpcUrls: {
              default: { http: ["https://api.node.glif.io/rpc/v1"] },
              public: { http: ["https://api.node.glif.io/rpc/v1"] },
            },
            blockExplorers: {
              default: { name: "Filfox", url: "https://filfox.info/en" },
              filscan: { name: "Filscan", url: "https://filscan.io" },
              filscout: { name: "Filscout", url: "https://filscout.io/en" },
              glif: { name: "Glif", url: "https://explorer.glif.io" },
            },
          },
          {
            id: 314159,
            name: "Filecoin - Calibration testnet",
            network: "filecoin-calibration",
            nativeCurrency: {
              decimals: 18,
              name: "testnet filecoin",
              symbol: "tFIL",
            },
            rpcUrls: {
              default: {
                http: ["https://api.calibration.node.glif.io/rpc/v1"],
              },
              public: { http: ["https://api.calibration.node.glif.io/rpc/v1"] },
            },
            blockExplorers: {
              default: {
                name: "Filscan",
                url: "https://calibration.filscan.io",
              },
            },
          },
          s.u,
          l.L,
          {
            id: 80085,
            network: "berachain-artio",
            name: "Berachain Artio",
            nativeCurrency: { name: "BERA", symbol: "BERA", decimals: 18 },
            rpcUrls: {
              default: { http: ["https://berachain-artio.rpc.privy.systems"] },
              public: { http: ["https://berachain-artio.rpc.privy.systems"] },
            },
            blockExplorers: {
              default: { name: "Beratrail", url: "https://artio.beratrail.io" },
            },
            testnet: !0,
          },
          {
            id: 56,
            network: "bsc",
            name: "Binance Smart Chain",
            nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 },
            rpcUrls: {
              privy: { http: ["https://bsc-mainnet.rpc.privy.systems"] },
              default: { http: ["https://56.rpc.thirdweb.com"] },
              public: { http: ["https://56.rpc.thirdweb.com"] },
            },
            blockExplorers: {
              etherscan: { name: "BscScan", url: "https://bscscan.com" },
              default: { name: "BscScan", url: "https://bscscan.com" },
            },
          },
          {
            id: 43419,
            name: "Gunz Mainnet",
            network: "gunz",
            nativeCurrency: { name: "GUN", symbol: "GUN", decimals: 18 },
            rpcUrls: {
              privy: { http: ["https://gunz-mainnet.rpc.privy.systems"] },
              default: {
                http: [
                  "https://rpc.gunzchain.io/ext/bc/2M47TxWHGnhNtq6pM5zPXdATBtuqubxn5EPFgFmEawCQr9WFML/rpc",
                ],
              },
              public: {
                http: [
                  "https://rpc.gunzchain.io/ext/bc/2M47TxWHGnhNtq6pM5zPXdATBtuqubxn5EPFgFmEawCQr9WFML/rpc",
                ],
              },
            },
            blockExplorers: {
              default: { name: "Gunz Explorer", url: "https://gunzscan.io" },
            },
          },
          {
            id: 13371,
            name: "Immutable zkEVM",
            network: "immutable-zkevm",
            nativeCurrency: {
              name: "Immutable Coin",
              symbol: "IMX",
              decimals: 18,
            },
            rpcUrls: {
              privy: { http: ["https://immutable-mainnet.rpc.privy.systems"] },
              default: { http: ["https://rpc.immutable.com"] },
              public: { http: ["https://rpc.immutable.com"] },
            },
            blockExplorers: {
              default: {
                name: "Immutable Explorer",
                url: "https://explorer.immutable.com",
              },
            },
          },
          {
            id: 42,
            network: "lukso",
            name: "LUKSO",
            nativeCurrency: { name: "LUKSO", symbol: "LYX", decimals: 18 },
            rpcUrls: {
              default: {
                http: ["https://rpc.mainnet.lukso.network"],
                webSocket: ["wss://ws-rpc.mainnet.lukso.network"],
              },
            },
            blockExplorers: {
              default: {
                name: "LUKSO Mainnet Explorer",
                url: "https://explorer.execution.mainnet.lukso.network",
              },
            },
          },
          u.P,
          {
            id: 59140,
            network: "linea-testnet",
            name: "Linea Goerli Testnet",
            nativeCurrency: {
              name: "Linea Ether",
              symbol: "ETH",
              decimals: 18,
            },
            rpcUrls: {
              infura: {
                http: ["https://linea-goerli.infura.io/v3"],
                webSocket: ["wss://linea-goerli.infura.io/ws/v3"],
              },
              default: {
                http: ["https://rpc.goerli.linea.build"],
                webSocket: ["wss://rpc.goerli.linea.build"],
              },
              public: {
                http: ["https://rpc.goerli.linea.build"],
                webSocket: ["wss://rpc.goerli.linea.build"],
              },
            },
            blockExplorers: {
              default: {
                name: "Etherscan",
                url: "https://goerli.lineascan.build",
              },
              etherscan: {
                name: "Etherscan",
                url: "https://goerli.lineascan.build",
              },
            },
            testnet: !0,
          },
          a.p,
          o.c,
          {
            id: 1868,
            name: "Soneium Mainnet",
            network: "soneium",
            nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
            rpcUrls: {
              privy: { http: ["https://soneium-mainnet.rpc.privy.systems"] },
              default: { http: ["https://rpc.soneium.org"] },
              public: { http: ["https://rpc.soneium.org"] },
            },
            blockExplorers: {
              default: {
                name: "Blockscout",
                url: "https://soneium.blockscout.com",
              },
            },
          },
          {
            id: 130,
            name: "Unichain",
            network: "unichain",
            nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
            rpcUrls: {
              privy: { http: ["https://unichain-mainnet.rpc.privy.systems"] },
              default: { http: ["https://mainnet.unichain.org"] },
              public: { http: ["https://mainnet.unichain.org"] },
            },
            blockExplorers: {
              default: { name: "Uniscan", url: "https://uniscan.xyz" },
            },
          },
          g.l,
          {
            id: 999,
            name: "Zora Goerli Testnet",
            network: "zora-testnet",
            nativeCurrency: {
              decimals: 18,
              name: "Zora Goerli",
              symbol: "ETH",
            },
            rpcUrls: {
              default: {
                http: ["https://testnet.rpc.zora.energy"],
                webSocket: ["wss://testnet.rpc.zora.energy"],
              },
              public: {
                http: ["https://testnet.rpc.zora.energy"],
                webSocket: ["wss://testnet.rpc.zora.energy"],
              },
            },
            blockExplorers: {
              default: {
                name: "Explorer",
                url: "https://testnet.explorer.zora.energy",
              },
            },
            testnet: !0,
          },
          {
            id: 999999999,
            name: "Zora Sepolia",
            network: "zora-sepolia",
            nativeCurrency: {
              decimals: 18,
              name: "Zora Sepolia",
              symbol: "ETH",
            },
            rpcUrls: {
              default: {
                http: ["https://sepolia.rpc.zora.energy"],
                webSocket: ["wss://sepolia.rpc.zora.energy"],
              },
              public: {
                http: ["https://sepolia.rpc.zora.energy"],
                webSocket: ["wss://sepolia.rpc.zora.energy"],
              },
            },
            blockExplorers: {
              default: {
                name: "Zora Sepolia Explorer",
                url: "https://sepolia.explorer.zora.energy/",
              },
            },
            testnet: !0,
          },
          {
            id: 690,
            name: "Redstone",
            network: "redstone",
            nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
            rpcUrls: {
              default: { http: ["https://rpc.redstonechain.com"] },
              public: { http: ["https://rpc.redstonechain.com"] },
            },
            blockExplorers: {
              default: {
                name: "Blockscout",
                url: "https://explorer.redstone.xyz/",
              },
            },
          },
          {
            id: 17069,
            name: "Garnet Holesky",
            network: "garnet-holesky",
            nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
            rpcUrls: {
              default: { http: ["https://rpc.garnetchain.com"] },
              public: { http: ["https://rpc.garnetchain.com"] },
            },
            blockExplorers: {
              default: {
                name: "Blockscout",
                url: "https://explorer.garnetchain.com",
              },
            },
          },
        ],
        y = new Set(w.map((e) => e.id));
    },
    64209: function (e, t, n) {
      "use strict";
      n.d(t, {
        y: function () {
          return r;
        },
      });
      let r = {
        id: 42161,
        name: "Arbitrum One",
        network: "arbitrum",
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: {
          privy: { http: ["https://arbitrum-mainnet.rpc.privy.systems"] },
          alchemy: {
            http: ["https://arb-mainnet.g.alchemy.com/v2"],
            webSocket: ["wss://arb-mainnet.g.alchemy.com/v2"],
          },
          infura: {
            http: ["https://arbitrum-mainnet.infura.io/v3"],
            webSocket: ["wss://arbitrum-mainnet.infura.io/ws/v3"],
          },
          default: { http: ["https://arb1.arbitrum.io/rpc"] },
          public: { http: ["https://arb1.arbitrum.io/rpc"] },
        },
        blockExplorers: {
          etherscan: { name: "Arbiscan", url: "https://arbiscan.io" },
          default: { name: "Arbiscan", url: "https://arbiscan.io" },
        },
      };
    },
    57942: function (e, t, n) {
      "use strict";
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = {
        id: 421614,
        name: "Arbitrum Sepolia",
        network: "arbitrum-sepolia",
        nativeCurrency: {
          name: "Arbitrum Sepolia Ether",
          symbol: "ETH",
          decimals: 18,
        },
        rpcUrls: {
          privy: { http: ["https://arbitrum-sepolia.rpc.privy.systems"] },
          default: { http: ["https://sepolia-rollup.arbitrum.io/rpc"] },
          public: { http: ["https://sepolia-rollup.arbitrum.io/rpc"] },
        },
        blockExplorers: {
          default: {
            name: "Blockscout",
            url: "https://sepolia-explorer.arbitrum.io",
          },
        },
        testnet: !0,
      };
    },
    51434: function (e, t, n) {
      "use strict";
      n.d(t, {
        p: function () {
          return r;
        },
      });
      let r = {
        id: 43114,
        name: "Avalanche",
        network: "avalanche",
        nativeCurrency: { decimals: 18, name: "Avalanche", symbol: "AVAX" },
        rpcUrls: {
          default: { http: ["https://api.avax.network/ext/bc/C/rpc"] },
          public: { http: ["https://api.avax.network/ext/bc/C/rpc"] },
        },
        blockExplorers: {
          etherscan: { name: "SnowTrace", url: "https://snowtrace.io" },
          default: { name: "SnowTrace", url: "https://snowtrace.io" },
        },
      };
    },
    70912: function (e, t, n) {
      "use strict";
      n.d(t, {
        c: function () {
          return r;
        },
      });
      let r = {
        id: 43113,
        name: "Avalanche Fuji",
        network: "avalanche-fuji",
        nativeCurrency: {
          decimals: 18,
          name: "Avalanche Fuji",
          symbol: "AVAX",
        },
        rpcUrls: {
          default: { http: ["https://api.avax-test.network/ext/bc/C/rpc"] },
          public: { http: ["https://api.avax-test.network/ext/bc/C/rpc"] },
        },
        blockExplorers: {
          etherscan: { name: "SnowTrace", url: "https://testnet.snowtrace.io" },
          default: { name: "SnowTrace", url: "https://testnet.snowtrace.io" },
        },
        testnet: !0,
      };
    },
    12425: function (e, t, n) {
      "use strict";
      n.d(t, {
        u: function () {
          return r;
        },
      });
      let r = {
        id: 8453,
        network: "base",
        name: "Base",
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: {
          privy: { http: ["https://base-mainnet.rpc.privy.systems"] },
          default: { http: ["https://mainnet.base.org"] },
          public: { http: ["https://mainnet.base.org"] },
        },
        blockExplorers: {
          etherscan: { name: "Basescan", url: "https://basescan.org" },
          default: { name: "Basescan", url: "https://basescan.org" },
        },
      };
    },
    82940: function (e, t, n) {
      "use strict";
      n.d(t, {
        L: function () {
          return r;
        },
      });
      let r = {
        id: 84532,
        network: "base-sepolia",
        name: "Base Sepolia",
        nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: {
          privy: { http: ["https://base-sepolia.rpc.privy.systems"] },
          default: { http: ["https://sepolia.base.org"] },
          public: { http: ["https://sepolia.base.org"] },
        },
        blockExplorers: {
          default: {
            name: "Blockscout",
            url: "https://base-sepolia.blockscout.com",
          },
        },
        testnet: !0,
      };
    },
    56435: function (e, t, n) {
      "use strict";
      n.d(t, {
        D: function () {
          return r;
        },
      });
      let r = {
        id: 42220,
        name: "Celo Mainnet",
        network: "celo",
        nativeCurrency: { decimals: 18, name: "CELO", symbol: "CELO" },
        rpcUrls: {
          default: { http: ["https://forno.celo.org"] },
          infura: { http: ["https://celo-mainnet.infura.io/v3"] },
          public: { http: ["https://forno.celo.org"] },
        },
        blockExplorers: {
          default: {
            name: "Celo Explorer",
            url: "https://explorer.celo.org/mainnet",
          },
          etherscan: { name: "CeloScan", url: "https://celoscan.io" },
        },
        testnet: !1,
      };
    },
    76025: function (e, t, n) {
      "use strict";
      n.d(t, {
        P: function () {
          return r;
        },
      });
      let r = {
        id: 59144,
        network: "linea-mainnet",
        name: "Linea Mainnet",
        nativeCurrency: { name: "Linea Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: {
          default: {
            http: ["https://rpc.linea.build"],
            webSocket: ["wss://rpc.linea.build"],
          },
          public: {
            http: ["https://rpc.linea.build"],
            webSocket: ["wss://rpc.linea.build"],
          },
        },
        blockExplorers: {
          default: { name: "Etherscan", url: "https://lineascan.build" },
          etherscan: { name: "Etherscan", url: "https://lineascan.build" },
        },
        testnet: !1,
      };
    },
    73799: function (e, t, n) {
      "use strict";
      n.d(t, {
        R: function () {
          return r;
        },
      });
      let r = {
        id: 1,
        network: "homestead",
        name: "Ethereum",
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: {
          privy: { http: ["https://mainnet.rpc.privy.systems"] },
          alchemy: {
            http: ["https://eth-mainnet.g.alchemy.com/v2"],
            webSocket: ["wss://eth-mainnet.g.alchemy.com/v2"],
          },
          infura: {
            http: ["https://mainnet.infura.io/v3"],
            webSocket: ["wss://mainnet.infura.io/ws/v3"],
          },
          default: { http: ["https://cloudflare-eth.com"] },
          public: { http: ["https://cloudflare-eth.com"] },
        },
        blockExplorers: {
          etherscan: { name: "Etherscan", url: "https://etherscan.io" },
          default: { name: "Etherscan", url: "https://etherscan.io" },
        },
      };
    },
    6475: function (e, t, n) {
      "use strict";
      n.d(t, {
        m: function () {
          return r;
        },
      });
      let r = {
        id: 143,
        name: "Monad",
        network: "monad",
        nativeCurrency: { name: "Monad", symbol: "MON", decimals: 18 },
        rpcUrls: {
          privy: { http: ["https://monad-mainnet.rpc.privy.systems"] },
          default: { http: ["https://rpc.monad.xyz"] },
          public: { http: ["https://rpc.monad.xyz"] },
        },
        blockExplorers: {
          default: {
            name: "Monadscan",
            url: "https://mainnet-beta.monvision.io",
          },
        },
      };
    },
    48352: function (e, t, n) {
      "use strict";
      n.d(t, {
        v: function () {
          return r;
        },
      });
      let r = {
        id: 10,
        name: "OP Mainnet",
        network: "optimism",
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: {
          privy: { http: ["https://optimism-mainnet.rpc.privy.systems"] },
          alchemy: {
            http: ["https://opt-mainnet.g.alchemy.com/v2"],
            webSocket: ["wss://opt-mainnet.g.alchemy.com/v2"],
          },
          infura: {
            http: ["https://optimism-mainnet.infura.io/v3"],
            webSocket: ["wss://optimism-mainnet.infura.io/ws/v3"],
          },
          default: { http: ["https://mainnet.optimism.io"] },
          public: { http: ["https://mainnet.optimism.io"] },
        },
        blockExplorers: {
          etherscan: {
            name: "Etherscan",
            url: "https://optimistic.etherscan.io",
          },
          default: {
            name: "Optimism Explorer",
            url: "https://explorer.optimism.io",
          },
        },
      };
    },
    97378: function (e, t, n) {
      "use strict";
      n.d(t, {
        O: function () {
          return r;
        },
      });
      let r = {
        id: 11155420,
        name: "Optimism Sepolia",
        network: "optimism-sepolia",
        nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: {
          privy: { http: ["https://optimism-sepolia.rpc.privy.systems"] },
          default: { http: ["https://sepolia.optimism.io"] },
          public: { http: ["https://sepolia.optimism.io"] },
          infura: { http: ["https://optimism-sepolia.infura.io/v3"] },
        },
        blockExplorers: {
          default: {
            name: "Blockscout",
            url: "https://optimism-sepolia.blockscout.com",
          },
        },
        testnet: !0,
      };
    },
    91381: function (e, t, n) {
      "use strict";
      n.d(t, {
        y: function () {
          return r;
        },
      });
      let r = {
        id: 137,
        name: "Polygon Mainnet",
        network: "polygon",
        nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 },
        rpcUrls: {
          privy: { http: ["https://polygon-mainnet.rpc.privy.systems"] },
          alchemy: {
            http: ["https://polygon-mainnet.g.alchemy.com/v2"],
            webSocket: ["wss://polygon-mainnet.g.alchemy.com/v2"],
          },
          infura: {
            http: ["https://polygon-mainnet.infura.io/v3"],
            webSocket: ["wss://polygon-mainnet.infura.io/ws/v3"],
          },
          default: { http: ["https://polygon-rpc.com"] },
          public: { http: ["https://polygon-rpc.com"] },
        },
        blockExplorers: {
          etherscan: { name: "PolygonScan", url: "https://polygonscan.com" },
          default: { name: "PolygonScan", url: "https://polygonscan.com" },
        },
      };
    },
    38813: function (e, t, n) {
      "use strict";
      n.d(t, {
        v: function () {
          return r;
        },
      });
      let r = {
        id: 80002,
        name: "Polygon Amoy",
        network: "polygon-amoy",
        nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 },
        rpcUrls: {
          privy: { http: ["https://polygon-amoy.rpc.privy.systems"] },
          infura: {
            http: ["https://polygon-amoy.infura.io/v3"],
            webSocket: ["wss://polygon-amoy.infura.io/ws/v3"],
          },
          default: { http: ["https://rpc-amoy.polygon.technology"] },
        },
        blockExplorers: {
          default: { name: "OK LINK", url: "https://www.oklink.com/amoy" },
        },
        testnet: !0,
      };
    },
    85277: function (e, t, n) {
      "use strict";
      n.d(t, {
        F: function () {
          return r;
        },
      });
      let r = {
        id: 11155111,
        network: "sepolia",
        name: "Sepolia",
        nativeCurrency: { name: "Sepolia Ether", symbol: "SEP", decimals: 18 },
        rpcUrls: {
          privy: { http: ["https://sepolia.rpc.privy.systems"] },
          alchemy: {
            http: ["https://eth-sepolia.g.alchemy.com/v2"],
            webSocket: ["wss://eth-sepolia.g.alchemy.com/v2"],
          },
          infura: {
            http: ["https://sepolia.infura.io/v3"],
            webSocket: ["wss://sepolia.infura.io/ws/v3"],
          },
          default: { http: ["https://rpc.sepolia.org"] },
          public: { http: ["https://rpc.sepolia.org"] },
        },
        blockExplorers: {
          etherscan: { name: "Etherscan", url: "https://sepolia.etherscan.io" },
          default: { name: "Etherscan", url: "https://sepolia.etherscan.io" },
        },
        testnet: !0,
      };
    },
    55181: function (e, t, n) {
      "use strict";
      n.d(t, {
        l: function () {
          return r;
        },
      });
      let r = {
        id: 7777777,
        name: "Zora",
        network: "zora",
        nativeCurrency: { decimals: 18, name: "Ether", symbol: "ETH" },
        rpcUrls: {
          privy: { http: ["https://zora-mainnet.rpc.privy.systems"] },
          default: {
            http: ["https://rpc.zora.energy"],
            webSocket: ["wss://rpc.zora.energy"],
          },
          public: {
            http: ["https://rpc.zora.energy"],
            webSocket: ["wss://rpc.zora.energy"],
          },
        },
        blockExplorers: {
          default: { name: "Explorer", url: "https://explorer.zora.energy" },
        },
      };
    },
    18377: function (e, t, n) {
      "use strict";
      var r;
      n.d(t, {
        C5: function () {
          return l;
        },
        M9: function () {
          return s;
        },
        AY: function () {
          return o;
        },
        M_: function () {
          return c;
        },
        YS: function () {
          return u;
        },
      });
      let i = [
        "error",
        "invalid_request_arguments",
        "wallet_not_on_device",
        "invalid_recovery_pin",
        "insufficient_funds",
        "mfa_timeout",
        "missing_or_invalid_mfa",
        "mfa_verification_max_attempts_reached",
      ];
      ((r = {}).MISSING_OR_INVALID_PRIVY_APP_ID =
        "missing_or_invalid_privy_app_id"),
        (r.MISSING_OR_INVALID_PRIVY_ACCOUNT_ID =
          "missing_or_invalid_privy_account_id"),
        (r.INVALID_DATA = "invalid_data"),
        (r.LINKED_TO_ANOTHER_USER = "linked_to_another_user"),
        (r.ALLOWLIST_REJECTED = "allowlist_rejected"),
        (r.OAUTH_USER_DENIED = "oauth_user_denied"),
        (r.UNKNOWN_AUTH_ERROR = "unknown_auth_error"),
        (r.USER_EXITED_AUTH_FLOW = "exited_auth_flow"),
        (r.MUST_BE_AUTHENTICATED = "must_be_authenticated"),
        (r.UNKNOWN_CONNECT_WALLET_ERROR = "unknown_connect_wallet_error"),
        (r.GENERIC_CONNECT_WALLET_ERROR = "generic_connect_wallet_error"),
        (r.CLIENT_REQUEST_TIMEOUT = "client_request_timeout"),
        (r.INVALID_CREDENTIALS = "invalid_credentials");
      class a extends Error {
        toString() {
          return `${this.type}${
            this.privyErrorCode ? `-${this.privyErrorCode}` : ""
          }: ${this.message}${this.cause ? ` [cause: ${this.cause}]` : ""}`;
        }
        constructor(e, t, n) {
          super(e),
            t instanceof Error && (this.cause = t),
            (this.privyErrorCode = n);
        }
      }
      class o extends Error {
        constructor(e, t) {
          super(t), (this.type = e);
        }
      }
      class s extends a {
        constructor(e, t, n) {
          super(e, t, n), (this.type = "connector_error");
        }
      }
      class l extends Error {
        constructor(e, t, n) {
          super(e), (this.code = t), (this.data = n);
        }
      }
      let c = {
        UNKNOWN_ERROR: {
          eipCode: 0,
          message: "Unknown error",
          detail: "Unknown error",
          retryable: !0,
        },
        E4001_DEFAULT_USER_REJECTED_REQUEST: {
          eipCode: 4001,
          message: "User Rejected Request",
          detail: "The user rejected the request.",
          default: !0,
          retryable: !0,
        },
        E4100_DEFAULT_UNAUTHORIZED: {
          eipCode: 4100,
          message: "Unauthorized",
          detail:
            "The requested method and/or account has not been authorized by the user.",
          default: !0,
          retryable: !1,
        },
        E4200_DEFAULT_UNSUPPORTED_METHOD: {
          eipCode: 4200,
          message: "Unsupported Method",
          detail: "The Provider does not support the requested method.",
          default: !0,
          retryable: !1,
        },
        E4900_DEFAULT_DISCONNECTED: {
          eipCode: 4900,
          message: "Disconnected",
          detail: "The Provider is disconnected from all chains.",
          default: !0,
          retryable: !0,
        },
        E4901_DEFAULT_CHAIN_DISCONNECTED: {
          eipCode: 4901,
          message: "Chain Disconnected",
          detail: "The Provider is not connected to the requested chain.",
          default: !0,
          retryable: !0,
        },
        E32700_DEFAULT_PARSE_ERROR: {
          eipCode: -32700,
          message: "Parse error",
          detail: "Invalid JSON",
          default: !0,
          retryable: !1,
        },
        E32600_DEFAULT_INVALID_REQUEST: {
          eipCode: -32600,
          message: "Invalid request",
          detail: "JSON is not a valid request object",
          default: !0,
          retryable: !1,
        },
        E32601_DEFAULT_METHOD_NOT_FOUND: {
          eipCode: -32601,
          message: "Method not found",
          detail: "Method does not exist",
          default: !0,
          retryable: !1,
        },
        E32602_DEFAULT_INVALID_PARAMS: {
          eipCode: -32602,
          message: "Invalid params",
          detail: "Invalid method parameters",
          default: !0,
          retryable: !1,
        },
        E32603_DEFAULT_INTERNAL_ERROR: {
          eipCode: -32603,
          message: "Internal error",
          detail: "Internal JSON-RPC error",
          default: !0,
          retryable: !0,
        },
        E32000_DEFAULT_INVALID_INPUT: {
          eipCode: -32e3,
          message: "Invalid input",
          detail: "Missing or invalid parameters",
          default: !0,
          retryable: !1,
        },
        E32001_DEFAULT_RESOURCE_NOT_FOUND: {
          eipCode: -32001,
          message: "Resource not found",
          detail: "Requested resource not found",
          default: !0,
          retryable: !1,
        },
        E32002_DEFAULT_RESOURCE_UNAVAILABLE: {
          eipCode: -32002,
          message: "Resource unavailable",
          detail: "Requested resource not available",
          default: !0,
          retryable: !0,
        },
        E32003_DEFAULT_TRANSACTION_REJECTED: {
          eipCode: -32003,
          message: "Transaction rejected",
          detail: "Transaction creation failed",
          default: !0,
          retryable: !0,
        },
        E32004_DEFAULT_METHOD_NOT_SUPPORTED: {
          eipCode: -32004,
          message: "Method not supported",
          detail: "Method is not implemented",
          default: !0,
          retryable: !1,
        },
        E32005_DEFAULT_LIMIT_EXCEEDED: {
          eipCode: -32005,
          message: "Limit exceeded",
          detail: "Request exceeds defined limit",
          default: !0,
          retryable: !1,
        },
        E32006_DEFAULT_JSON_RPC_VERSION_NOT_SUPPORTED: {
          eipCode: -32006,
          message: "JSON-RPC version not supported",
          detail: "Version of JSON-RPC protocol is not supported",
          default: !0,
          retryable: !1,
        },
        E32002_CONNECTION_ALREADY_PENDING: {
          eipCode: -32002,
          message: "Connection request already pending",
          detail: "Don’t see your wallet? Check your other browser windows.",
          retryable: !1,
        },
        E32002_REQUEST_ALREADY_PENDING: {
          eipCode: -32002,
          message: "Resource request already pending",
          detail: "Don’t see your wallet? Check your other browser windows.",
          retryable: !1,
        },
        E32002_WALLET_LOCKED: {
          eipCode: -32002,
          message: "Wallet might be locked",
          detail: "Don’t see your wallet? Check your other browser windows.",
          retryable: !1,
        },
        E4001_USER_REJECTED_REQUEST: {
          eipCode: 4001,
          message: "Signature rejected",
          detail: "Please try signing again.",
          retryable: !0,
        },
      };
      function u(e) {
        let t;
        return (
          "string" == typeof (t = e.type) &&
          i.includes(t) &&
          "wallet_not_on_device" === e.type
        );
      }
    },
    6989: function (e, t, n) {
      "use strict";
      function r(e, t) {
        if (!Object.prototype.hasOwnProperty.call(e, t))
          throw TypeError("attempted to use private field on non-instance");
        return e;
      }
      n.d(t, {
        O: function () {
          return l;
        },
      });
      var i = 0;
      function a(e) {
        return "__private_" + i++ + "_" + e;
      }
      var o = a("_wallet"),
        s = a("_account");
      class l {
        get standardWallet() {
          return r(this, o)[o];
        }
        get address() {
          return r(this, s)[s].address;
        }
        async disconnect() {
          if (!r(this, o)[o].features["standard:disconnect"]?.disconnect)
            throw Error("Wallet does not support disconnect");
          await r(this, o)[o].features["standard:disconnect"].disconnect();
        }
        async signMessage(...e) {
          if (!r(this, o)[o].features["solana:signMessage"]?.signMessage)
            throw Error("Wallet does not support signMessage");
          let t = await r(this, o)[o].features[
            "solana:signMessage"
          ].signMessage(...e.map((e) => ({ ...e, account: r(this, s)[s] })));
          return 1 === e.length ? t[0] : [...t];
        }
        async signTransaction(...e) {
          if (
            !r(this, o)[o].features["solana:signTransaction"]?.signTransaction
          )
            throw Error("Wallet does not support signTransaction");
          let t = await r(this, o)[o].features[
            "solana:signTransaction"
          ].signTransaction(
            ...e.map((e) => ({ ...e, account: r(this, s)[s] }))
          );
          return 1 === e.length ? t[0] : [...t];
        }
        async signAndSendTransaction(...e) {
          if (
            !r(this, o)[o].features["solana:signAndSendTransaction"]
              ?.signAndSendTransaction
          )
            throw Error("Wallet does not support signAndSendTransaction");
          let t = await r(this, o)[o].features[
            "solana:signAndSendTransaction"
          ].signAndSendTransaction(
            ...e.map((e) => ({ ...e, account: r(this, s)[s] }))
          );
          return 1 === e.length ? t[0] : [...t];
        }
        async signAndSendAllTransactions(e) {
          if (
            !r(this, o)[o].features["solana:signAndSendTransaction"]
              ?.signAndSendTransaction
          )
            throw Error("Wallet does not support signAndSendTransaction");
          return [
            ...(await r(this, o)[o].features[
              "solana:signAndSendTransaction"
            ].signAndSendTransaction(
              ...e.map((e) => ({ ...e, account: r(this, s)[s] }))
            )),
          ];
        }
        constructor({ wallet: e, account: t }) {
          Object.defineProperty(this, o, { writable: !0, value: void 0 }),
            Object.defineProperty(this, s, { writable: !0, value: void 0 }),
            (r(this, o)[o] = e),
            (r(this, s)[s] = t);
        }
      }
    },
    72094: function (e, t, n) {
      "use strict";
      n.d(t, {
        U: function () {
          return i;
        },
      });
      var r = n(2903);
      async function i(e, { request: t, headers: n }) {
        return await e.fetchPrivyRoute(r.zd, { body: t, headers: n });
      }
    },
    52193: function (e, t, n) {
      "use strict";
      n.d(t, {
        C: function () {
          return m;
        },
        D: function () {
          return c;
        },
        H: function () {
          return T;
        },
        I: function () {
          return _;
        },
        M: function () {
          return F;
        },
        O: function () {
          return M;
        },
        P: function () {
          return y;
        },
        R: function () {
          return g;
        },
        S: function () {
          return x;
        },
        V: function () {
          return h;
        },
        W: function () {
          return L;
        },
        a: function () {
          return S;
        },
        b: function () {
          return O;
        },
        c: function () {
          return ei;
        },
        d: function () {
          return A;
        },
        e: function () {
          return C;
        },
        f: function () {
          return E;
        },
        g: function () {
          return k;
        },
        h: function () {
          return B;
        },
        i: function () {
          return b;
        },
        j: function () {
          return w;
        },
        k: function () {
          return v;
        },
        l: function () {
          return u;
        },
        m: function () {
          return en;
        },
        n: function () {
          return U;
        },
        o: function () {
          return I;
        },
        p: function () {
          return N;
        },
        q: function () {
          return d;
        },
        r: function () {
          return p;
        },
        s: function () {
          return D;
        },
        t: function () {
          return f;
        },
        u: function () {
          return er;
        },
        v: function () {
          return R;
        },
        w: function () {
          return P;
        },
        x: function () {
          return W;
        },
      });
      var r = n(57437),
        i = n(2265),
        a = n(66809),
        o = n(63159),
        s = n(73799),
        l = n(29155);
      let c = "https://auth.privy.io",
        u = 2e4,
        d = 1400,
        p = 2500,
        f = 4e3,
        h = "3.15.0",
        m = "privy:token",
        b = "privy-token",
        g = "privy:refresh_token",
        w = "privy-refresh-token",
        y = "privy:pat",
        _ = "privy:id_token",
        v = "privy-id-token",
        E = "privy-session",
        A = "privy:caid",
        k = (e) => `privy:guest:${e}`,
        C = (e) => `privy:cross-app:${e}`,
        x = "privy:state_code",
        S = "privy:code_verifier",
        T = "privy:headless_oauth",
        M = "privy:oauth_disable_signup",
        I = (e) => `privy:wallet:${e}`,
        O = "privy:connections",
        U = 12e4,
        D = 1,
        N = "0x1",
        L = 3e4,
        R = "https://api.moonpay.com/v1",
        F = "https://api.moonpay.com/v1",
        W = "pk_live_hirbpu0cVcLHrjktC9l7fbc9ctjv0SL",
        P = "pk_test_fqWjXZMSFwloh7orvJsRfjiUHXJqFzI",
        B = "deprecated",
        j = {
          appearance: {
            landingHeader: "Log in or sign up",
            theme: "light",
            walletList: [
              "detected_ethereum_wallets",
              "detected_solana_wallets",
              "metamask",
              "coinbase_wallet",
              "rainbow",
              "base_account",
              "wallet_connect",
              "phantom",
            ],
          },
          walletConnectCloudProjectId: "34357d3c125c2bcf2ce2bc3309d98715",
          _render: { standalone: !1 },
          fundingMethodConfig: { moonpay: { useSandbox: !1 } },
        },
        z = new Set([
          "coinbase_wallet",
          "base_account",
          "cryptocom",
          "metamask",
          "okx_wallet",
          "phantom",
          "rainbow",
          "uniswap",
          "zerion",
          "universal_profile",
          "bybit_wallet",
          "ronin_wallet",
          "haha_wallet",
          "wallet_connect",
          "wallet_connect_qr",
          "wallet_connect_qr_solana",
          "detected_solana_wallets",
          "detected_ethereum_wallets",
          "rabby_wallet",
          "safe",
          "solflare",
          "backpack",
          "jupiter",
          "binance",
          "binanceus",
          "bitget_wallet",
          "kraken_wallet",
        ]),
        H = (e) => z.has(e),
        $ = (e, t, n) => n.indexOf(e) === t,
        q = ({ input: e, overrides: t }) =>
          t
            ? t.primary
                .concat(t.overflow ?? [])
                .filter(H)
                .filter($)
            : e
            ? e.filter(H).filter($)
            : j.appearance.walletList,
        V = /paymaster\.biconomy\.io\/api/i,
        G = {
          mode: "SPONSORED",
          calculateGasLimits: !0,
          expiryDuration: 300,
          sponsorshipInfo: {
            webhookData: {},
            smartAccountInfo: { name: "BICONOMY", version: "2.0.0" },
          },
        },
        Y = (e, t) =>
          e && V.test(e)
            ? G
            : t && t.policy_id
            ? { policyId: t.policy_id }
            : void 0;
      function K(e, t) {
        let n = Math.max(0, Math.min(1, e.toHsl().l + t));
        return (0, l.Z)({ ...e.toHsl(), l: n });
      }
      function Z(e, t) {
        let n = e.getLuminance(),
          r = t.getLuminance();
        return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
      }
      let X = {
          background: {
            default: "#020713",
            elevated: "#1A2230",
            "default-hover": "#101724",
            "default-clicked": "#1A2230",
            "default-disabled": "#020713",
            success: "#0E3E2D",
            warning: "#373827",
            error: "#2E0C18",
            interactive: "#8B86FF",
            "error-hover": "#441821",
            "interactive-hover": "#7B73E5",
            "interactive-clicked": "#6560CC",
            "interactive-disabled": "#141824",
            info: "#1F2937",
            "info-hover": "#141824",
          },
          icon: {
            default: "#F8F8F8",
            muted: "#9BA2AE",
            subtle: "#7B8491",
            inverse: "#020713",
            success: "#88E3B5",
            warning: "#FDF27B",
            error: "#EF4444",
            interactive: "#88B6FF",
            "default-hover": "#F8F8F8",
            "muted-hover": "#AEB3BD",
            "subtle-hover": "#8B939E",
            "default-clicked": "#F8F8F8",
            "muted-clicked": "#9097A5",
            "subtle-clicked": "#78818E",
            "default-disabled": "#404452",
            "muted-disabled": "#404452",
            "subtle-disabled": "#404452",
            "error-hover": "#F05555",
            "interactive-hover": "#7B73E5",
            "error-clicked": "#EF4444",
            "interactive-clicked": "#6560CC",
          },
          text: {
            default: "#F8F8F8",
            muted: "#9BA2AE",
            placeholder: "#7B8491",
            success: "#ACEECB",
            warning: "#FEF9A0",
            error: "#FCA5A5",
            interactive: "#A29EFF",
            "default-disabled": "#404452",
            "interactive-hover": "#8C88E5",
          },
          border: {
            default: "#1F2937",
            interactive: "#88B0FF",
            focused: "#F8F8FC",
            info: "#5B83D3",
            success: "#317056",
            warning: "#FBBF24",
            error: "#F87171",
            "default-hover": "#34304A",
            "interactive-hover": "#88B0FF",
          },
        },
        J = {
          background: {
            default: "#FFFFFF",
            elevated: "#F1F2F9",
            "default-hover": "#F8F9FC",
            "default-clicked": "#F1F2F9",
            "default-disabled": "#FFFFFF",
            success: "#DCFCE7",
            warning: "#FEF3C7",
            error: "#FEE2E2",
            interactive: "#5B4FFF",
            "error-hover": "#FECACA",
            "interactive-hover": "#4F46E5",
            "interactive-clicked": "#4338CA",
            "interactive-disabled": "#F1F2F9",
            info: "#E0E7FF",
            "info-hover": "#EEF2FF",
          },
          icon: {
            default: "#110F2A",
            muted: "#64668B",
            subtle: "#9498B8",
            inverse: "#FFFFFF",
            success: "#33B287",
            warning: "#F59E0B",
            error: "#EF4444",
            interactive: "#564FFF",
            "default-hover": "#1D1B35",
            "muted-hover": "#64668B",
            "subtle-hover": "#888AAE",
            "default-clicked": "#060C23",
            "muted-clicked": "#64668B",
            "subtle-clicked": "#788804",
            "default-disabled": "#CBCDE1",
            "muted-disabled": "#CBCDE1",
            "subtle-disabled": "#CBCDE1",
            "error-hover": "#F06060",
            "interactive-hover": "#4F46E5",
            "error-clicked": "#DC3838",
            "interactive-clicked": "#2BA482",
          },
          text: {
            default: "#040217",
            muted: "#64668B",
            placeholder: "#9498B8",
            success: "#135638",
            warning: "#906218",
            error: "#991B1B",
            interactive: "#5B4FFF",
            "default-disabled": "#CBCDE1",
            "interactive-hover": "#5B4FFF",
          },
          border: {
            default: "#E2E3F0",
            interactive: "#5B4FFF",
            focused: "#949DF9",
            info: "#F1F2F9",
            success: "#87D7B7",
            warning: "#FACD63",
            error: "#F69393",
            "default-hover": "#E2E3F0",
            "interactive-hover": "#5B4FFF",
          },
        };
      function Q(e, t, n, r, i) {
        let c,
          u,
          d,
          p,
          f,
          h,
          m,
          b,
          g,
          w,
          y,
          _,
          v,
          E,
          A,
          k,
          C,
          x,
          S = n ? console.warn : () => {},
          T = [];
        if (t?.loginMethods)
          for (let e of ((c = t.loginMethods.includes("email")),
          (u = t.loginMethods.includes("sms")),
          (p = t.loginMethods.includes("wallet")),
          (f = t.loginMethods.includes("google")),
          (h = t.loginMethods.includes("twitter")),
          (m = t.loginMethods.includes("discord")),
          (y = t.loginMethods.includes("spotify")),
          (_ = t.loginMethods.includes("instagram")),
          (b = t.loginMethods.includes("tiktok")),
          (g = t.loginMethods.includes("line")),
          (w = t.loginMethods.includes("twitch")),
          (E = t.loginMethods.includes("github")),
          (v = t.loginMethods.includes("linkedin")),
          (A = t.loginMethods.includes("apple")),
          (k = t.loginMethods.includes("farcaster")),
          (C = t.loginMethods.includes("telegram")),
          (d = t.loginMethods.includes("passkey")),
          t.loginMethods))
            "string" == typeof e && e.startsWith("privy:") && T.push(e);
        else
          (c = e.email_auth),
            (u = e.sms_auth),
            (p = e.wallet_auth || e.solana_wallet_auth),
            (f = e.google_oauth),
            (h = e.twitter_oauth),
            (m = e.discord_oauth),
            (E = e.github_oauth),
            (y = e.spotify_oauth),
            (_ = e.instagram_oauth),
            (b = e.tiktok_oauth),
            (g = e.line_oauth),
            (w = e.twitch_oauth),
            (v = e.linkedin_oauth),
            (A = e.apple_oauth),
            (k = e.farcaster_auth),
            (C = e.telegram_auth),
            (d = e.passkey_auth),
            (x = e.custom_jwt_auth);
        e.passkey_auth && (d = !0),
          "undefined" != typeof window &&
            "function" != typeof window.PublicKeyCredential &&
            (d = !1);
        let M = [c, u].filter(Boolean),
          I = [f, h, m, E, y, _, b, g, w, v, A, k, C].filter(Boolean),
          O = [p].filter(Boolean),
          U = t?.loginMethods?.includes("passkey") ?? !1,
          D = e.passkeys_for_signup_enabled ?? !1,
          N = [d && (D || U)].filter(Boolean),
          L = [x].filter(Boolean);
        if (
          M.length + I.length + O.length + N.length + L.length + T.length ===
          0
        )
          throw Error("You must enable at least one login method");
        let R =
          void 0 !== t?.appearance?.showWalletLoginFirst
            ? t?.appearance?.showWalletLoginFirst
            : e.show_wallet_login_first;
        R && 0 === O.length
          ? (S(
              "You should only enable `showWalletLoginFirst` when `wallet` logins are also enabled. `showWalletLoginFirst` has been set to false"
            ),
            (R = !1))
          : R ||
            I.length + M.length !== 0 ||
            (S(
              "You should only disable `showWalletLoginFirst` when `email`, `sms`, or social logins are also enabled. `showWalletLoginFirst` has been set to true"
            ),
            (R = !0));
        let F = t?.externalWallets?.walletConnect?.enabled ?? !0;
        t?.loginMethods &&
          t.loginMethodsAndOrder &&
          S(
            "You should only configure one of `loginMethods` or `loginMethodsAndOrder`"
          );
        let W = q({
          input: t?.appearance?.walletList,
          overrides: t?.loginMethodsAndOrder,
        });
        if (
          (W.includes("wallet_connect_qr") || W.includes("wallet_connect")) &&
          W.includes("wallet_connect_qr_solana")
        )
          throw Error(
            "wallet_connect_qr and wallet_connect_qr_solana cannot both be present in walletList due to WalletConnect session conflicts."
          );
        let P = (({ input: e }) => {
            if (!e || !e.primary[0]) return;
            let t = [e.primary[0]],
              n = [];
            for (let n of (e.primary.length > 4 &&
              console.warn(
                "You should not specify greater than 4 login methods in `loginMethodsAndOrder.primary`"
              ),
            e.primary.slice(1)))
              t.includes(n)
                ? console.warn(`Duplicated login method: ${n}`)
                : t.push(n);
            for (let r of e.overflow ?? [])
              t.includes(r) || n.includes(r)
                ? console.warn(`Duplicated login method: ${r}`)
                : n.push(r);
            return { primary: t, overflow: n };
          })({ input: t?.loginMethodsAndOrder }),
          B = t?.intl?.defaultCountry ?? "US",
          { chains: z, defaultChain: H } = (function ({
            supportedChains: e,
            defaultChainFromConfig: t,
          }) {
            let n;
            if (e) {
              if (0 === e.length)
                throw Error(
                  "`supportedChains` must contain at least one chain"
                );
              n = (0, a.G)(e);
            } else n = [...o.B];
            let r = e ? n[0] : s.R,
              i = t ?? r;
            if (!n.find((e) => e.id === i.id))
              throw Error(
                "`defaultChain` must be included in `supportedChains`"
              );
            return { chains: n, defaultChain: i };
          })({
            supportedChains: t?.supportedChains,
            defaultChainFromConfig: t?.defaultChain,
          }),
          $ = !!t?.defaultChain,
          V =
            t?.customAuth?.getCustomAccessToken &&
            !1 !== t?.customAuth?.enabled,
          G = V
            ? "all-users"
            : e.embedded_wallet_config.ethereum.create_on_login,
          Q = e.embedded_wallet_config.solana.create_on_login;
        e.solana_wallet_auth &&
          !t?.externalWallets?.solana?.connectors &&
          console.warn(
            "App configuration has Solana wallet login enabled, but no Solana wallet connectors have been passed to Privy. Make sure to pass Solana connectors to the `config.externalWallets.solana.connectors` field of the `PrivyProvider`"
          );
        let ee = e.telegram_auth_config
            ? {
                botId: e.telegram_auth_config.bot_id,
                botName: e.telegram_auth_config.bot_name,
                linkEnabled: e.telegram_auth_config.link_enabled,
                seamlessAuthEnabled:
                  e.telegram_auth_config.seamless_auth_enabled,
              }
            : void 0,
          et = e.funding_config
            ? {
                methods: e.funding_config.methods,
                options: e.funding_config.options,
                defaultRecommendedAmount:
                  e.funding_config.default_recommended_amount,
                defaultRecommendedCurrency:
                  e.funding_config.default_recommended_currency,
                promptFundingOnWalletCreation:
                  e.funding_config.prompt_funding_on_wallet_creation,
                crossChainBridgingEnabled:
                  e.funding_config.cross_chain_bridging_enabled,
              }
            : void 0,
          en = e.smart_wallet_config;
        return {
          id: e.id,
          appClientId: i,
          name: e.name,
          allowlistConfig: {
            errorTitle: e.allowlist_config.error_title,
            errorDetail: e.allowlist_config.error_detail,
            errorCtaText: e.allowlist_config.cta_text,
            errorCtaLink: e.allowlist_config.cta_link,
          },
          legacyWalletUiConfig: e.legacy_wallet_ui_config,
          appearance: {
            logo: t?.appearance?.logo ?? e.logo_url ?? void 0,
            landingHeader:
              t?.appearance?.landingHeader ?? j.appearance.landingHeader,
            loginMessage:
              "string" == typeof t?.appearance?.loginMessage
                ? t?.appearance?.loginMessage.slice(0, 100)
                : t?.appearance?.loginMessage,
            footerLogo: t?.appearance?.footerLogo,
            palette: (function ({ backgroundTheme: e, accentHex: t }) {
              let n, r, i, a, o, s, c;
              "light" === e
                ? (n = !1)
                : "dark" === e
                ? (n = !0)
                : ((n = 0.5 >= (0, l.Z)(e).getLuminance()),
                  (r = (0, l.Z)(e).toHslString()));
              let u = n ? "dark" : "light",
                d = n ? X : J,
                {
                  accent: p,
                  accentLight: f,
                  accentHover: h,
                  accentDark: m,
                  accentDarkest: b,
                } = (function (e, t) {
                  if (!e) {
                    let e = t ? X : J;
                    return {
                      accent: (0, l.Z)(e.background.interactive),
                      accentLight: (0, l.Z)(e.background.interactive),
                      accentHover: (0, l.Z)(e.background["interactive-hover"]),
                      accentDark: (0, l.Z)(e.background["interactive-clicked"]),
                      accentDarkest: (0, l.Z)(
                        e.background["interactive-disabled"]
                      ),
                    };
                  }
                  let n = (0, l.Z)(e);
                  return {
                    accent: n,
                    accentLight: K(n, 0.15),
                    accentHover: K(n, 0.3),
                    accentDark: K(n, -0.06),
                    accentDarkest: K(n, -0.6),
                  };
                })(t, n),
                g =
                  ((i = (0, l.Z)(J.text.default)),
                  (a = (0, l.Z)(X.text.default)),
                  (o = Z(p, i)),
                  (s = Z(p, a)),
                  (c = p.toHsl()).h >= 220 && c.h <= 300 && s >= 3
                    ? X.text.default
                    : o > s
                    ? J.text.default
                    : X.text.default),
                w = (0, l.Z)(g),
                y = Z(p, (0, l.Z)(d.background.default)) >= 3;
              return {
                colorScheme: u,
                background: r || d.background.default,
                background2: d.background.elevated,
                background3: d.background.interactive,
                foreground: d.text.default,
                foreground2: d.text.muted,
                foreground3: d.text.placeholder,
                foreground4: d.border.default,
                accent: p.toHslString(),
                accentLight: f.toHslString(),
                accentHover: h.toHslString(),
                accentDark: m.toHslString(),
                accentDarkest: b.toHslString(),
                foregroundAccent: w.toHslString(),
                success: d.background.success,
                successDark: d.text.success,
                successLight: d.background.success,
                error: d.text.error,
                errorLight: d.background.error,
                warn: d.background.warning,
                warnLight: d.background.warning,
                warningDark: d.text.warning,
                errorDark: d.text.error,
                successBg: d.background.success,
                errorBg: d.background.error,
                errorBgHover: d.background["error-hover"],
                warnBg: d.background.warning,
                infoBg: d.background.info,
                infoBgHover: d.background["info-hover"],
                borderDefault: d.border.default,
                borderHover: d.border["default-hover"],
                borderFocus: d.border.focused,
                borderError: d.border.error,
                borderSuccess: d.border.success,
                borderWarning: d.border.warning,
                borderInfo: d.border.info,
                borderInteractive: d.border.interactive,
                borderInteractiveHover: d.border["interactive-hover"],
                backgroundHover: d.background["default-hover"],
                backgroundClicked: d.background["default-clicked"],
                backgroundDisabled: d.background["default-disabled"],
                backgroundInteractive: d.background.interactive,
                backgroundInteractiveHover: d.background["interactive-hover"],
                backgroundInteractiveClicked:
                  d.background["interactive-clicked"],
                backgroundInteractiveDisabled:
                  d.background["interactive-disabled"],
                foregroundHover: d.text.default,
                foregroundClicked: d.text.default,
                foregroundDisabled: d.text["default-disabled"],
                foregroundInteractive: d.text.interactive,
                foregroundInteractiveHover: d.text["interactive-hover"],
                accentHasGoodContrast: y ? "1" : "0",
                linkNavigationColor: y ? p.toHslString() : d.text.default,
                linkNavigationDecoration: y ? "none" : "underline",
                iconDefault: d.icon.default,
                iconMuted: d.icon.muted,
                iconSubtle: d.icon.subtle,
                iconInverse: d.icon.inverse,
                iconSuccess: d.icon.success,
                iconWarning: d.icon.warning,
                iconError: d.icon.error,
                iconInteractive: d.icon.interactive,
                iconDefaultHover: d.icon["default-hover"],
                iconMutedHover: d.icon["muted-hover"],
                iconSubtleHover: d.icon["subtle-hover"],
                iconDefaultClicked: d.icon["default-clicked"],
                iconMutedClicked: d.icon["muted-clicked"],
                iconSubtleClicked: d.icon["subtle-clicked"],
                iconDefaultDisabled: d.icon["default-disabled"],
                iconMutedDisabled: d.icon["muted-disabled"],
                iconSubtleDisabled: d.icon["subtle-disabled"],
                iconErrorHover: d.icon["error-hover"],
                iconInteractiveHover: d.icon["interactive-hover"],
                iconErrorClicked: d.icon["error-clicked"],
                iconInteractiveClicked: d.icon["interactive-clicked"],
                iconMutedDisabledAlt: d.icon["muted-disabled"],
                iconSubtleDisabledAlt: d.icon["subtle-disabled"],
              };
            })({
              backgroundTheme: t?.appearance?.theme ?? j.appearance.theme,
              accentHex: t?.appearance?.accentColor ?? e.accent_color,
            }),
            loginGroupPriority: R ? "web3-first" : "web2-first",
            hideDirectWeb2Inputs: !!t?.appearance?.hideDirectWeb2Inputs,
            walletList: W,
            walletChainType:
              t?.appearance?.walletChainType ??
              (({ evmWalletAuth: e, solanaWalletAuth: t }) =>
                e && t
                  ? "ethereum-and-solana"
                  : e
                  ? "ethereum-only"
                  : t
                  ? "solana-only"
                  : "ethereum-only")({
                evmWalletAuth: e.wallet_auth ?? !1,
                solanaWalletAuth: e.solana_wallet_auth ?? !1,
              }),
          },
          loginMethods: {
            wallet: p,
            email: c,
            sms: u,
            passkey: d,
            google: f,
            twitter: h,
            discord: m,
            github: E,
            spotify: y,
            instagram: _,
            tiktok: b,
            line: g,
            twitch: w,
            linkedin: v,
            apple: A,
            farcaster: k,
            telegram: C,
          },
          globalDisablePasskeys: t?.globalDisablePasskeys ?? !1,
          customOAuthProviders: (e.custom_oauth_providers ?? []).filter(
            (e) => !1 !== e.enabled
          ),
          crossAppProviders: T,
          disablePlusEmails: e.disable_plus_emails,
          loginMethodsAndOrder: P,
          legal: {
            termsAndConditionsUrl:
              t?.legal?.termsAndConditionsUrl ?? e.terms_and_conditions_url,
            privacyPolicyUrl:
              t?.legal?.privacyPolicyUrl ?? e.privacy_policy_url,
            requireUsersAcceptTerms: e.require_users_accept_terms ?? !1,
          },
          walletConnectCloudProjectId:
            t?.walletConnectCloudProjectId ??
            e.wallet_connect_cloud_project_id ??
            j.walletConnectCloudProjectId,
          rpcConfig: {
            rpcUrls: {},
            rpcTimeouts: t?.externalWallets?.signatureRequestTimeouts ?? {},
          },
          chains: z,
          defaultChain: H,
          intl: {
            defaultCountry: B,
            textLocalization: t?.intl?.textLocalization,
          },
          shouldEnforceDefaultChainOnConnect: $,
          captcha: {
            enabledProvider: e.enabled_captcha_provider ?? null,
            siteKey: e.captcha_site_key,
          },
          externalWallets: {
            coinbaseWallet: {
              config: {
                appName: e.name,
                appLogoUrl: e.logo_url,
                preference: {
                  options: "all",
                  ...t?.externalWallets?.coinbaseWallet?.config?.preference,
                },
                ...t?.externalWallets?.coinbaseWallet?.config,
              },
            },
            baseAccount: {
              config: {
                appName: e.name,
                appLogoUrl: e.logo_url,
                ...t?.externalWallets?.baseAccount?.config,
                preference: {
                  ...t?.externalWallets?.baseAccount?.config?.preference,
                  telemetry: !1,
                },
              },
            },
            walletConnect: { enabled: F },
            solana: { connectors: t?.externalWallets?.solana?.connectors },
            disableAllExternalWallets:
              t?.externalWallets?.disableAllExternalWallets ?? !1,
          },
          embeddedWallets: {
            requireUserOwnedRecoveryOnCreate:
              !V &&
              (e.embedded_wallet_config.require_user_owned_recovery_on_create ??
                !1),
            userOwnedRecoveryOptions: V
              ? ["user-passcode"]
              : e.embedded_wallet_config.user_owned_recovery_options,
            priceDisplay: t?.embeddedWallets?.priceDisplay ?? {
              primary: "fiat-currency",
              secondary: "native-token",
            },
            ethereum: {
              createOnLogin: t?.embeddedWallets?.ethereum?.createOnLogin ?? G,
            },
            solana: {
              createOnLogin: t?.embeddedWallets?.solana?.createOnLogin ?? Q,
            },
            disableAutomaticMigration:
              t?.embeddedWallets?.disableAutomaticMigration ?? !1,
            mode: e.embedded_wallet_config.mode,
            showWalletUIs:
              t?.embeddedWallets?.showWalletUIs ?? e.enforce_wallet_uis ?? !0,
            extendedCalldataDecoding:
              t?.embeddedWallets?.extendedCalldataDecoding ?? !1,
            transactionScanning: {
              enabled: t?.embeddedWallets?.transactionScanning?.enabled ?? !1,
              domain:
                t?.embeddedWallets?.transactionScanning?.domain ??
                r ??
                "https://auth.privy.io",
            },
          },
          mfa: {
            methods: e.mfa_methods ?? [],
            noPromptOnMfaRequired: t?.mfa?.noPromptOnMfaRequired ?? !1,
          },
          passkeys: {
            shouldUnlinkOnUnenrollMfa: t?.passkeys?.shouldUnlinkOnUnenrollMfa,
            shouldUnenrollMfaOnUnlink: t?.passkeys?.shouldUnenrollMfaOnUnlink,
            registration: t?.passkeys?.registration,
          },
          customAuth: V ? { enabled: !0, ...t.customAuth } : void 0,
          loginConfig: {
            telegramAuthConfiguration: ee,
            passkeysForSignupEnabled: e.passkeys_for_signup_enabled,
          },
          headless: !!t?.headless,
          render: {
            standalone: t?._render?.standalone ?? j._render.standalone,
          },
          fundingConfig: et,
          fundingMethodConfig: {
            ...(t?.fundingMethodConfig ?? j.fundingMethodConfig),
            moonpay: {
              ...(t?.fundingMethodConfig?.moonpay ??
                j.fundingMethodConfig.moonpay),
              useSandbox:
                t?.fundingMethodConfig?.moonpay.useSandbox ??
                j.fundingMethodConfig.moonpay.useSandbox,
            },
          },
          whatsAppEnabled: !!e.whatsapp_enabled,
          customOAuthRedirectUrl: t?.customOAuthRedirectUrl,
          allowOAuthInEmbeddedBrowsers: t?.allowOAuthInEmbeddedBrowsers ?? !1,
          solanaRpcs: {
            "solana:mainnet": t?.solana?.rpcs?.["solana:mainnet"] ?? null,
            "solana:devnet": t?.solana?.rpcs?.["solana:devnet"] ?? null,
            "solana:testnet": t?.solana?.rpcs?.["solana:testnet"] ?? null,
          },
          smartWallets: en?.enabled
            ? {
                enabled: en.enabled,
                smartWalletVersion: en.smart_wallet_version,
                smartWalletType: en.smart_wallet_type,
                configuredNetworks: en.configured_networks.map((e) => ({
                  chainId: e.chain_id,
                  bundlerUrl: e.bundler_url,
                  paymasterUrl: e.paymaster_url,
                  paymasterContext: Y(e.paymaster_url, e.paymaster_context),
                })),
              }
            : { enabled: en?.enabled ?? !1 },
          connectorsDebugLogs: t?.connectorsDebugLogs ?? !1,
        };
      }
      let ee = {
          show_wallet_login_first: !0,
          allowlist_config: {
            error_title: null,
            error_detail: null,
            cta_text: null,
            cta_link: null,
          },
          wallet_auth: !0,
          email_auth: !0,
          sms_auth: !1,
          google_oauth: !1,
          twitter_oauth: !1,
          discord_oauth: !1,
          github_oauth: !1,
          linkedin_oauth: !1,
          apple_oauth: !1,
          disable_plus_emails: !1,
          terms_and_conditions_url: null,
          privacy_policy_url: null,
          embedded_wallet_config: {
            create_on_login: "off",
            ethereum: { create_on_login: "off" },
            solana: { create_on_login: "off" },
            require_user_owned_recovery_on_create: !1,
            user_owned_recovery_options: ["user-passcode"],
            mode: "user-controlled-server-wallets-only",
          },
          captcha_site_key: "",
          enforce_wallet_uis: !1,
          legacy_wallet_ui_config: !1,
          id: "",
          name: "",
          passkeys_for_signup_enabled: !1,
          whatsapp_enabled: !1,
        },
        et = (0, i.createContext)({
          appConfig: Q(ee, void 0, !1),
          isServerConfigLoaded: !1,
        }),
        en = ({
          children: e,
          client: t,
          legacyClient: n,
          clientConfig: a,
          appClientId: o,
        }) => {
          let [s, l] = (0, i.useState)(null),
            c = (0, i.useMemo)(
              () =>
                Q(
                  s ?? ee,
                  a,
                  !!s,
                  "undefined" != typeof window
                    ? window.location.origin
                    : void 0,
                  o
                ),
              [s, a, o]
            );
          return (
            (0, i.useEffect)(() => {
              if (!s) return;
              let e = (function (e) {
                  if (!e) return {};
                  let {
                    appearance: t,
                    supportedChains: n,
                    defaultChain: r,
                    externalWallets: i,
                    ...a
                  } = e;
                  return {
                    ...a,
                    ...(n ? { supportedChains: n.map((e) => e.id) } : void 0),
                    ...(r ? { defaultChain: r.id } : void 0),
                    ...(i
                      ? {
                          walletConnect: i.walletConnect
                            ? { enabled: i.walletConnect.enabled }
                            : void 0,
                          coinbaseWallet: i.coinbaseWallet,
                          solana: {
                            connectors: i.solana?.connectors
                              ?.get()
                              .map((e) => e.walletClientType),
                          },
                        }
                      : void 0),
                  };
                })(a),
                t = (function (e, t = 0) {
                  let n = 3735928559 ^ t,
                    r = 1103547991 ^ t;
                  for (let t, i = 0; i < e.length; i++)
                    (n = Math.imul(n ^ (t = e.charCodeAt(i)), 2654435761)),
                      (r = Math.imul(r ^ t, 1597334677));
                  return (
                    (n =
                      Math.imul(n ^ (n >>> 16), 2246822507) ^
                      Math.imul(r ^ (r >>> 13), 3266489909)),
                    4294967296 *
                      (2097151 &
                        (r =
                          Math.imul(r ^ (r >>> 16), 2246822507) ^
                          Math.imul(n ^ (n >>> 13), 3266489909))) +
                      (n >>> 0)
                  );
                })(JSON.stringify(e)).toString(),
                r = `privy:sent:${s.id}:${t}`;
              localStorage.getItem(r) ||
                (n.createAnalyticsEvent({
                  eventName: "sdk_initialize",
                  payload: e,
                }),
                localStorage.setItem(r, "t"));
            }, [a, s]),
            (0, i.useEffect)(() => {
              s ||
                (async () => {
                  try {
                    await t.initialize();
                    let e = t.app.getConfig();
                    e.custom_api_url && n.updateApiUrl(e.custom_api_url), l(e);
                  } catch (e) {
                    console.warn("Error generating app config: ", e);
                  }
                })();
            }, []),
            (0, r.jsx)(et.Provider, {
              value: { appConfig: c, isServerConfigLoaded: !!s },
              children: e,
            })
          );
        },
        er = () => {
          let { appConfig: e } = (0, i.useContext)(et);
          return e;
        },
        ei = () => {
          let { isServerConfigLoaded: e } = (0, i.useContext)(et);
          return e;
        };
    },
    30777: function (e, t, n) {
      "use strict";
      n.d(t, {
        P: function () {
          return a;
        },
        a: function () {
          return c;
        },
        e: function () {
          return l;
        },
        p: function () {
          return i;
        },
        u: function () {
          return s;
        },
      });
      var r = n(2265);
      let i = {
          login: { onComplete: [], onError: [] },
          logout: { onSuccess: [] },
          connectWallet: { onSuccess: [], onError: [] },
          connectOrCreateWallet: { onSuccess: [], onError: [] },
          createWallet: { onSuccess: [], onError: [] },
          linkAccount: { onSuccess: [], onError: [] },
          update: { onSuccess: [], onError: [] },
          configureMfa: { onMfaRequired: [] },
          setWalletPassword: { onSuccess: [], onError: [] },
          setWalletRecovery: { onSuccess: [], onError: [] },
          signMessage: { onSuccess: [], onError: [] },
          signTypedData: { onSuccess: [], onError: [] },
          sendTransaction: { onSuccess: [], onError: [] },
          signTransaction: { onSuccess: [], onError: [] },
          accessToken: { onAccessTokenGranted: [], onAccessTokenRemoved: [] },
          oAuthAuthorization: { onOAuthTokenGrant: [] },
          fundWallet: { onUserExited: [] },
          fundSolanaWallet: { onUserExited: [] },
          customAuth: { onAuthenticated: [], onUnauthenticated: [] },
        },
        a = (0, r.createContext)(void 0),
        o = () => (0, r.useContext)(a);
      function s(e, t) {
        if (!t) return;
        let n = o().current[e];
        return (0, r.useEffect)(() => {
          for (let [r, i] of Object.entries(t))
            Object.prototype.hasOwnProperty.call(n, r) ||
              console.warn(`Invalid event type "${r}" for action "${e}"`),
              n[r]?.push(i);
          return () => {
            for (let [r, i] of Object.entries(t))
              Object.prototype.hasOwnProperty.call(n, r) ||
                console.warn(`Invalid event type "${r}" for action "${e}"`),
                (n[r] = n[r]?.filter((e) => e !== i));
          };
        }, [t]);
      }
      function l(e, t, n, ...r) {
        for (let i of e.current[t][n]) i(...r);
      }
      function c() {
        let e = o();
        return (t, n, ...r) => l(e, t, n, ...r);
      }
    },
    29066: function (e, t, n) {
      "use strict";
      n.d(t, {
        M: function () {
          return C;
        },
        P: function () {
          return S;
        },
        a: function () {
          return x;
        },
        b: function () {
          return M;
        },
        c: function () {
          return p;
        },
        d: function () {
          return b;
        },
        e: function () {
          return f;
        },
        f: function () {
          return g;
        },
        g: function () {
          return v;
        },
        h: function () {
          return y;
        },
        i: function () {
          return c;
        },
        j: function () {
          return _;
        },
        k: function () {
          return w;
        },
        l: function () {
          return E;
        },
        n: function () {
          return m;
        },
        u: function () {
          return T;
        },
      });
      var r = n(31669);
      let i = (e, t) =>
        e === t ||
        (!(!e.startsWith("0x") || !t.startsWith("0x")) &&
          42 === e.length &&
          42 === t.length &&
          (0, r.K)(e) === (0, r.K)(t));
      var a = n(57437),
        o = n(2265),
        s = n(52193),
        l = n(71554);
      function c(e) {
        return "string" == typeof e && /^custom:[a-zA-Z0-9_-]+$/i.test(e);
      }
      function u(e) {
        return e ? new Date(1e3 * e) : null;
      }
      function d(e, t) {
        return e
          .slice()
          .sort(
            (e, t) =>
              (e.firstVerifiedAt?.getTime() ?? 0) -
              (t.firstVerifiedAt?.getTime() ?? 0)
          )
          .find((e) => e.type === t);
      }
      let p = (e) => (e ? f(e).find((e) => 0 === e.walletIndex) ?? null : null),
        f = (e) => (e ? h(e, "ethereum") : []),
        h = (e, t) =>
          e.linkedAccounts.filter(
            (e) =>
              "wallet" === e.type &&
              "privy" === e.walletClientType &&
              !e.imported &&
              e.chainType === t
          ),
        m = (e) => (e ? h(e, "solana") : []),
        b = (e) => (e ? m(e).find((e) => 0 === e.walletIndex) ?? null : null),
        g = (e) =>
          (e?.linkedAccounts ?? []).filter(
            (e) =>
              "wallet" === e.type &&
              "privy" === e.walletClientType &&
              e.imported &&
              "ethereum" === e.chainType
          ),
        w = (e) =>
          (e?.linkedAccounts ?? []).filter(
            (e) =>
              "wallet" === e.type &&
              e.imported &&
              "privy" === e.walletClientType &&
              "solana" === e.chainType
          ),
        y = (e, t) =>
          e?.linkedAccounts.find(
            (e) =>
              "wallet" === e.type &&
              "privy" === e.walletClientType &&
              i(e.address, t)
          ) || null,
        _ = (e, t) => e.find((e) => i(e.address, t)) || null,
        v = (e) => p(e) ?? b(e);
      function E(e) {
        if (!e) return null;
        let t = (function (e) {
            let t = [];
            for (let n of e) {
              let e = n.type;
              switch (n.type) {
                case "wallet":
                  let r = {
                    id: n.id,
                    address: n.address,
                    type: n.type,
                    imported: n.imported,
                    delegated: n.delegated,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                    chainType: n.chain_type,
                    walletClientType: n.wallet_client_type,
                    connectorType: n.connector_type,
                    recoveryMethod: n.recovery_method,
                    walletIndex: n.wallet_index,
                    publicKey: n.public_key,
                  };
                  t.push(r);
                  break;
                case "smart_wallet":
                  let i = {
                    address: n.address,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                    smartWalletType: n.smart_wallet_type,
                    smartWalletVersion: n.smart_wallet_version,
                  };
                  t.push(i);
                  break;
                case "cross_app":
                  let a = {
                    type: n.type,
                    subject: n.subject,
                    embeddedWallets: n.embedded_wallets,
                    smartWallets: n.smart_wallets,
                    providerApp: { id: n.provider_app_id },
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(a);
                  break;
                case "email":
                  let o = {
                    address: n.address,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(o);
                  break;
                case "phone":
                  let s = {
                    number: n.phoneNumber,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(s);
                  break;
                case "google_oauth":
                  let l = {
                    subject: n.subject,
                    email: n.email,
                    name: n.name,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(l);
                  break;
                case "spotify_oauth":
                  let d = {
                    subject: n.subject,
                    email: n.email,
                    name: n.name,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(d);
                  break;
                case "instagram_oauth":
                  let p = {
                    subject: n.subject,
                    username: n.username,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(p);
                  break;
                case "twitter_oauth":
                  let f = {
                    subject: n.subject,
                    username: n.username,
                    name: n.name,
                    type: n.type,
                    profilePictureUrl: n.profile_picture_url,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(f);
                  break;
                case "discord_oauth":
                  let h = {
                    subject: n.subject,
                    username: n.username,
                    email: n.email,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(h);
                  break;
                case "github_oauth":
                  let m = {
                    subject: n.subject,
                    username: n.username,
                    name: n.name,
                    email: n.email,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(m);
                  break;
                case "tiktok_oauth":
                  let b = {
                    subject: n.subject,
                    username: n.username,
                    name: n.name,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(b);
                  break;
                case "line_oauth":
                  let g = {
                    subject: n.subject,
                    name: n.name,
                    email: n.email,
                    profilePictureUrl: n.profile_picture_url,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(g);
                  break;
                case "twitch_oauth":
                  let w = {
                    subject: n.subject,
                    username: n.username,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(w);
                  break;
                case "linkedin_oauth":
                  let y = {
                    subject: n.subject,
                    name: n.name,
                    email: n.email,
                    vanityName: n.vanity_name,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(y);
                  break;
                case "apple_oauth":
                  let _ = {
                    subject: n.subject,
                    email: n.email,
                    type: n.type,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(_);
                  break;
                case "custom_auth":
                  t.push({
                    type: n.type,
                    customUserId: n.custom_user_id,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  });
                  break;
                case "farcaster":
                  let v = {
                    type: n.type,
                    fid: n.fid,
                    ownerAddress: n.owner_address,
                    displayName: n.display_name,
                    username: n.username,
                    bio: n.bio,
                    pfp: n.profile_picture_url,
                    url: n.homepage_url,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                    signerPublicKey: n.signer_public_key,
                  };
                  t.push(v);
                  break;
                case "passkey":
                  let E = {
                    type: n.type,
                    enrolledInMfa: n.enrolled_in_mfa,
                    credentialId: n.credential_id,
                    publicKey: n.public_key,
                    authenticatorName: n.authenticator_name,
                    createdWithDevice: n.created_with_device,
                    createdWithOs: n.created_with_os,
                    createdWithBrowser: n.created_with_browser,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(E);
                  break;
                case "telegram":
                  let A = {
                    type: n.type,
                    telegramUserId: n.telegram_user_id,
                    firstName: n.first_name,
                    lastName: n.last_name,
                    username: n.username,
                    photoUrl: n.photo_url,
                    firstVerifiedAt: u(n.first_verified_at),
                    latestVerifiedAt: u(n.latest_verified_at),
                  };
                  t.push(A);
                  break;
                default:
                  if (c(n.type)) {
                    let e = {
                      type: n.type,
                      subject: n.subject,
                      name: n.name,
                      username: n.username,
                      email: n.email,
                      profilePictureUrl: n.profile_picture_url,
                      firstVerifiedAt: u(n.first_verified_at),
                      latestVerifiedAt: u(n.latest_verified_at),
                    };
                    t.push(e);
                    break;
                  }
                  console.warn(
                    `Unrecognized account type: ${e}. Please consider upgrading the Privy SDK.`
                  );
              }
            }
            return t;
          })(e.linked_accounts),
          n = d(t, "wallet"),
          r = d(t, "smart_wallet"),
          i = d(t, "email"),
          a = d(t, "phone"),
          o = d(t, "google_oauth"),
          s = d(t, "twitter_oauth"),
          l = d(t, "discord_oauth"),
          p = d(t, "github_oauth"),
          f = d(t, "spotify_oauth"),
          h = d(t, "instagram_oauth"),
          m = d(t, "tiktok_oauth"),
          b = d(t, "line_oauth"),
          g = d(t, "twitch_oauth"),
          w = d(t, "linkedin_oauth"),
          y = d(t, "apple_oauth"),
          _ = d(t, "farcaster"),
          v = d(t, "telegram"),
          E = e.mfa_methods.map(({ type: e, verified_at: t }) => ({
            type: e,
            verifiedAt: u(t),
          }));
        return {
          id: e.id,
          createdAt: u(e.created_at),
          linkedAccounts: t,
          email: i && { address: i?.address },
          phone: a && { number: a?.number },
          wallet: n && {
            id: n.id,
            address: n.address,
            chainType: n.chainType,
            walletClientType: n.walletClientType,
            connectorType: n.connectorType,
            recoveryMethod: n.recoveryMethod,
            imported: n.imported,
            delegated: n.delegated,
            walletIndex: n.walletIndex,
            publicKey: n.publicKey,
          },
          smartWallet: r && {
            address: r.address,
            smartWalletType: r.smartWalletType,
            smartWalletVersion: r.smartWalletVersion,
          },
          google: o && { subject: o.subject, email: o.email, name: o.name },
          twitter: s && {
            subject: s.subject,
            username: s.username,
            name: s.name,
            profilePictureUrl: s.profilePictureUrl,
          },
          discord: l && {
            subject: l.subject,
            username: l.username,
            email: l.email,
          },
          github: p && {
            subject: p.subject,
            username: p.username,
            name: p.name,
            email: p.email,
          },
          spotify: f && { subject: f.subject, email: f.email, name: f.name },
          instagram: h && { subject: h.subject, username: h.username },
          tiktok: m && {
            subject: m.subject,
            username: m.username,
            name: m.name,
          },
          line: b && {
            subject: b.subject,
            name: b.name,
            email: b.email,
            profilePictureUrl: b.profilePictureUrl,
          },
          twitch: g && { subject: g.subject, username: g.username },
          linkedin: w && {
            subject: w.subject,
            name: w.name,
            email: w.email,
            vanityName: w.vanityName,
          },
          apple: y && { subject: y.subject, email: y.email },
          farcaster: _ && {
            fid: _.fid,
            ownerAddress: _.ownerAddress,
            displayName: _.displayName,
            username: _.username,
            bio: _.bio,
            pfp: _.pfp,
            url: _.url,
            signerPublicKey: _.signerPublicKey,
          },
          telegram: v && {
            telegramUserId: v.telegramUserId,
            firstName: v.firstName,
            lastName: v.lastName,
            username: v.username,
            photoUrl: v.photoUrl,
          },
          delegatedWallets: [],
          mfaMethods: E.map((e) => e.type),
          hasAcceptedTerms: e.has_accepted_terms ?? !1,
          isGuest: e.is_guest,
          customMetadata: e.custom_metadata,
        };
      }
      function A({ src: e, ...t }) {
        return (0, a.jsx)("img", { src: e, ...t, style: { display: "none" } });
      }
      let k = (0, o.createContext)({
          currentScreen: null,
          lastScreen: null,
          navigate: l.n,
          navigateBack: l.n,
          resetNavigation: l.n,
          setModalData: l.n,
          onUserCloseViaDialogOrKeybindRef: void 0,
        }),
        C = (e) => {
          let t = (0, s.u)(),
            [n, r] = (0, o.useState)(e.initialScreen),
            i = (0, o.useRef)(null);
          (0, o.useEffect)(() => {
            e.open || (i.current = null);
          }, [e.open]),
            (0, o.useEffect)(() => {
              i.current = null;
            }, [e.initialScreen]);
          let l = {
            data: e.data,
            setModalData: e.setModalData,
            currentScreen: e.initialScreen,
            lastScreen: n,
            navigate: (t, n = !0) => {
              e.setInitialScreen(t), n && r(e.initialScreen);
            },
            navigateBack: () => {
              e.setInitialScreen(n);
            },
            resetNavigation: () => {
              e.setInitialScreen(null), r(null);
            },
            onUserCloseViaDialogOrKeybindRef: i,
          };
          return (0, a.jsxs)(k.Provider, {
            value: l,
            children: [
              ("string" == typeof t.appearance.logo ||
                "img" === t.appearance.logo?.type) &&
                (0, a.jsx)(A, {
                  src:
                    "string" == typeof t.appearance.logo
                      ? t.appearance.logo
                      : t.appearance.logo.props.src,
                }),
              e.children,
            ],
          });
        },
        x = () => (0, o.useContext)(k),
        S = (0, o.createContext)({
          ready: !1,
          authenticated: !1,
          user: null,
          walletConnectors: null,
          connectWallet: l.n,
          login: l.n,
          connectOrCreateWallet: l.n,
          linkEmail: l.n,
          linkPhone: l.n,
          linkFarcaster: l.n,
          linkWallet: l.n,
          startCrossAppAuthFlow: l.n,
          linkGoogle: l.n,
          linkTwitter: l.n,
          linkTwitch: l.n,
          linkDiscord: l.n,
          linkGithub: l.n,
          linkSpotify: l.n,
          linkInstagram: l.n,
          linkTelegram: l.n,
          linkTiktok: l.n,
          linkLine: l.n,
          linkLinkedIn: l.n,
          linkApple: l.n,
          linkPasskey: l.n,
          updateEmail: l.n,
          updatePhone: l.n,
          logout: l.n,
          getAccessToken: l.n,
          unlinkEmail: l.n,
          unlinkPhone: l.n,
          unlinkWallet: l.n,
          unlinkGoogle: l.n,
          unlinkTwitter: l.n,
          unlinkTwitch: l.n,
          unlinkDiscord: l.n,
          unlinkGithub: l.n,
          unlinkSpotify: l.n,
          unlinkInstagram: l.n,
          unlinkTiktok: l.n,
          unlinkLine: l.n,
          unlinkLinkedIn: l.n,
          unlinkApple: l.n,
          unlinkCrossAppAccount: l.n,
          unlinkFarcaster: l.n,
          unlinkTelegram: l.n,
          unlinkPasskey: l.n,
          signMessage: l.n,
          signTypedData: l.n,
          enrollInMfa: l.n,
          initEnrollmentWithSms: l.n,
          initEnrollmentWithTotp: l.n,
          initEnrollmentWithPasskey: l.n,
          promptMfa: l.n,
          init: l.n,
          submitEnrollmentWithSms: l.n,
          submitEnrollmentWithTotp: l.n,
          submitEnrollmentWithPasskey: l.n,
          unenroll: l.n,
          submit: l.n,
          cancel: l.n,
          sendTransaction: l.n,
          signTransaction: l.n,
          setWalletPassword: l.n,
          setWalletRecovery: l.n,
          requestFarcasterSignerFromWarpcast: l.n,
          getFarcasterSignerPublicKey: l.n,
          signFarcasterMessage: l.n,
          signMessageWithCrossAppWallet: l.n,
          signTypedDataWithCrossAppWallet: l.n,
          sendTransactionWithCrossAppWallet: l.n,
          signTransactionWithCrossAppWallet: l.n,
          isModalOpen: !1,
          mfaMethods: [],
        }),
        T = () => (0, o.useContext)(S),
        M = (e) => !!e.id && "privy-v2" === e.recoveryMethod;
    },
    71554: function (e, t, n) {
      "use strict";
      n.d(t, {
        I: function () {
          return E;
        },
        P: function () {
          return u;
        },
        a: function () {
          return l;
        },
        b: function () {
          return f;
        },
        c: function () {
          return o;
        },
        d: function () {
          return v;
        },
        e: function () {
          return s;
        },
        f: function () {
          return d;
        },
        g: function () {
          return h;
        },
        h: function () {
          return c;
        },
        i: function () {
          return p;
        },
        j: function () {
          return w;
        },
        k: function () {
          return g;
        },
        l: function () {
          return _;
        },
        m: function () {
          return m;
        },
        n: function () {
          return y;
        },
        o: function () {
          return b;
        },
        u: function () {
          return A;
        },
      });
      var r,
        i = n(14427),
        a = n(2265);
      class o extends Error {
        toString() {
          return `${this.type}${
            this.privyErrorCode ? `-${this.privyErrorCode}` : ""
          }: ${this.message}${this.cause ? ` [cause: ${this.cause}]` : ""}`;
        }
        constructor(e, t, n) {
          super(e),
            t instanceof Error && (this.cause = t),
            (this.privyErrorCode = n);
        }
      }
      class s extends o {
        constructor(e, t, n, r, i, a) {
          super(n, r, i), (this.type = e), (this.status = t), (this.data = a);
        }
      }
      class l extends o {
        constructor(e, t, n) {
          super(e, t, n), (this.type = "client_error");
        }
      }
      class c extends l {
        constructor() {
          super("Request timed out", void 0, "client_request_timeout");
        }
      }
      class u extends o {
        constructor(e, t, n) {
          super(e, t, n), (this.type = "connector_error");
        }
      }
      let d = (e) => {
          if (e instanceof o) return e;
          if (!(e instanceof i.F)) return p(e);
          if (!e.response) return new s("api_error", null, e.message, e);
          let { type: t, message: n, error: r, code: a } = e.data;
          return new s(
            t || "ApiError",
            e.response.status,
            n || r,
            e,
            a,
            e.data
          );
        },
        p = (e) =>
          e instanceof o
            ? e
            : e instanceof Error
            ? new l(e.message, e)
            : new l(`Internal error: ${e}`);
      var f =
        (((r = {}).OAUTH_ACCOUNT_SUSPENDED = "oauth_account_suspended"),
        (r.MISSING_OR_INVALID_PRIVY_APP_ID = "missing_or_invalid_privy_app_id"),
        (r.MISSING_OR_INVALID_PRIVY_ACCOUNT_ID =
          "missing_or_invalid_privy_account_id"),
        (r.MISSING_OR_INVALID_TOKEN = "missing_or_invalid_token"),
        (r.INVALID_DATA = "invalid_data"),
        (r.INVALID_CAPTCHA = "invalid_captcha"),
        (r.LINKED_TO_ANOTHER_USER = "linked_to_another_user"),
        (r.CANNOT_LINK_MORE_OF_TYPE = "cannot_link_more_of_type"),
        (r.FAILED_TO_LINK_ACCOUNT = "failed_to_link_account"),
        (r.FAILED_TO_UPDATE_ACCOUNT = "failed_to_update_account"),
        (r.USER_EXITED_UPDATE_FLOW = "exited_update_flow"),
        (r.ALLOWLIST_REJECTED = "allowlist_rejected"),
        (r.OAUTH_USER_DENIED = "oauth_user_denied"),
        (r.OAUTH_UNEXPECTED = "oauth_unexpected"),
        (r.UNKNOWN_AUTH_ERROR = "unknown_auth_error"),
        (r.USER_EXITED_AUTH_FLOW = "exited_auth_flow"),
        (r.USER_EXITED_LINK_FLOW = "exited_link_flow"),
        (r.USER_EXITED_SET_PASSWORD_FLOW = "user_exited_set_password_flow"),
        (r.MUST_BE_AUTHENTICATED = "must_be_authenticated"),
        (r.UNKNOWN_CONNECT_WALLET_ERROR = "unknown_connect_wallet_error"),
        (r.GENERIC_CONNECT_WALLET_ERROR = "generic_connect_wallet_error"),
        (r.CLIENT_REQUEST_TIMEOUT = "client_request_timeout"),
        (r.INVALID_CREDENTIALS = "invalid_credentials"),
        (r.MISSING_MFA_CREDENTIALS = "missing_or_invalid_mfa"),
        (r.UNKNOWN_MFA_ERROR = "unknown_mfa_error"),
        (r.EMBEDDED_WALLET_ALREADY_EXISTS = "embedded_wallet_already_exists"),
        (r.EMBEDDED_WALLET_NOT_FOUND = "embedded_wallet_not_found"),
        (r.EMBEDDED_WALLET_CREATE_ERROR = "embedded_wallet_create_error"),
        (r.UNKNOWN_EMBEDDED_WALLET_ERROR = "unknown_embedded_wallet_error"),
        (r.EMBEDDED_WALLET_PASSWORD_UNCONFIRMED =
          "embedded_wallet_password_unconfirmed"),
        (r.EMBEDDED_WALLET_PASSWORD_ALREADY_EXISTS =
          "embedded_wallet_password_already_exists"),
        (r.EMBEDDED_WALLET_RECOVERY_ALREADY_EXISTS =
          "embedded_wallet_recovery_already_exists"),
        (r.TRANSACTION_FAILURE = "transaction_failure"),
        (r.UNSUPPORTED_CHAIN_ID = "unsupported_chain_id"),
        (r.NOT_SUPPORTED = "not_supported"),
        (r.CAPTCHA_TIMEOUT = "captcha_timeout"),
        (r.INVALID_MESSAGE = "invalid_message"),
        (r.UNABLE_TO_SIGN = "unable_to_sign"),
        (r.CAPTCHA_FAILURE = "captcha_failure"),
        (r.CAPTCHA_DISABLED = "captcha_disabled"),
        (r.SESSION_STORAGE_UNAVAILABLE = "session_storage_unavailable"),
        (r.TOO_MANY_REQUESTS = "too_many_requests"),
        (r.USER_LIMIT_REACHED = "max_accounts_reached"),
        (r.DISALLOWED_LOGIN_METHOD = "disallowed_login_method"),
        (r.DISALLOWED_PLUS_EMAIL = "disallowed_plus_email"),
        (r.PASSKEY_NOT_ALLOWED = "passkey_not_allowed"),
        (r.USER_DOES_NOT_EXIST = "user_does_not_exist"),
        (r.INSUFFICIENT_BALANCE = "insufficient_balance"),
        (r.ACCOUNT_TRANSFER_REQUIRED = "account_transfer_required"),
        (r.BUFFER_NOT_DEFINED = "buffer_not_defined"),
        (r.UNSUPPORTED_WALLET_TYPE = "unsupported_wallet_type"),
        (r.NO_SOLANA_ACCOUNTS = "no_solana_accounts"),
        (r.UNKNOWN_FUNDING_ERROR = "unknown_funding_error"),
        r);
      class h extends l {
        constructor() {
          super(
            "Method called before `ready`. Ensure you wait until `ready` is true before calling."
          );
        }
      }
      class m extends l {
        constructor(e = "Embedded wallet error", t) {
          super(e, t, "unknown_embedded_wallet_error");
        }
      }
      class b extends l {
        constructor(e = "User must be authenticated") {
          super(e, void 0, "must_be_authenticated");
        }
      }
      class g extends l {
        constructor(e) {
          super(
            "This application is in development mode and must be upgraded to production to log in new users.",
            e,
            "max_accounts_reached"
          );
        }
      }
      class w extends u {
        constructor() {
          super(
            "No Solana accounts found in wallet",
            void 0,
            "no_solana_accounts"
          );
        }
      }
      let y = () => {
          throw Error(
            "You need to wrap your application with the <PrivyProvider> initialized with your app id."
          );
        },
        _ = (e) => () => {
          throw Error(e.trim());
        },
        v = () => {},
        E = (0, a.createContext)({
          setAuthenticated: y,
          setUser: y,
          setIsNewUser: y,
          isNewUserThisSession: !1,
          walletConnectionStatus: null,
          setWalletConnectionStatus: y,
          connectors: [],
          rpcConfig: { rpcUrls: {} },
          showFiatPrices: !0,
          chains: [],
          clientAnalyticsId: null,
          pendingTransaction: null,
          client: null,
          privy: null,
          appId: "notAdded",
          hideWalletUIs: { current: !1 },
          nativeTokenSymbolForChainId: y,
          initializeWalletProxy: y,
          getAuthMeta: y,
          getAuthFlow: y,
          closePrivyModal: y,
          openPrivyModal: y,
          connectWallet: y,
          initLoginWithWallet: y,
          loginWithWallet: y,
          initLoginWithFarcaster: y,
          loginWithFarcaster: y,
          loginWithCode: y,
          initLoginWithEmail: y,
          initLoginWithSms: y,
          initUpdateEmail: y,
          initUpdatePhone: y,
          resendEmailCode: y,
          resendSmsCode: y,
          initLoginWithHeadlessOAuth: y,
          loginWithHeadlessOAuth: y,
          crossAppAuthFlow: y,
          initLoginWithOAuth: y,
          loginWithOAuth: y,
          passkeyAuthState: { status: "initial" },
          setPasskeyAuthState: y,
          initSignupWithPasskey: y,
          signupWithPasskey: y,
          initLoginWithPasskey: y,
          loginWithPasskey: y,
          initLinkWithPasskey: y,
          linkWithPasskey: y,
          refreshSessionAndUser: y,
          walletProxy: null,
          createAnalyticsEvent: y,
          acceptTerms: y,
          getUsdTokenPrice: y,
          getUsdPriceForSol: y,
          getSplTokenMetadata: y,
          recoverEmbeddedWallet: y,
          updateWallets: y,
          fundWallet: y,
          openModal: y,
          setReadyToTrue: y,
          requestFarcasterSignerStatus: y,
          initLoginWithTelegram: y,
          loginWithTelegram: y,
          generateSiweMessage: y,
          generateSiweMessageForSmartWallet: y,
          loginWithSiwe: y,
          linkWithSiwe: y,
          linkSmartWallet: y,
          delegateWallet: y,
          revokeDelegatedWallets: y,
          connectCoinbaseSmartWallet: y,
          connectBaseAccount: y,
          initiateAccountTransfer: y,
          emailOtpState: { status: "initial" },
          setEmailOtpState: y,
          smsOtpState: { status: "initial" },
          setSmsOtpState: y,
          siweState: { status: "initial" },
          setSiweState: y,
          oAuthState: { status: "initial" },
          setOAuthState: y,
          telegramAuthState: { status: "initial" },
          setTelegramAuthState: y,
          isHeadlessOAuthLoading: !1,
          isHeadlessSigning: y,
          inProgressAuthFlowRef: { current: null },
          inProgressLoginOrLinkMethodRef: { current: null },
          baseAccountSdk: void 0,
          setBaseAccountSdk: y,
        }),
        A = () => (0, a.useContext)(E);
    },
    92507: function (e, t, n) {
      "use strict";
      n.d(t, {
        C: function () {
          return D;
        },
        P: function () {
          return U;
        },
        S: function () {
          return j;
        },
        W: function () {
          return $;
        },
        a: function () {
          return G;
        },
        b: function () {
          return L;
        },
        c: function () {
          return T;
        },
        d: function () {
          return F;
        },
        e: function () {
          return V;
        },
        f: function () {
          return I;
        },
        g: function () {
          return M;
        },
        h: function () {
          return Z;
        },
        i: function () {
          return q;
        },
        j: function () {
          return H;
        },
        k: function () {
          return O;
        },
        l: function () {
          return W;
        },
        p: function () {
          return K;
        },
        s: function () {
          return R;
        },
        t: function () {
          return B;
        },
        u: function () {
          return X;
        },
      });
      var r = n(18377),
        i = n(6989),
        a = n(73799),
        o = n(85277),
        s = n(48352),
        l = n(97378),
        c = n(91381),
        u = n(38813),
        d = n(12425),
        p = n(82940),
        f = n(51434),
        h = n(70912),
        m = n(64209),
        b = n(57942),
        g = n(6475),
        w = n(71554),
        y = n(87336),
        _ = n(52193),
        v = n(57437),
        E = n(2265),
        A = n(4012),
        k = n(29066),
        C = n(95973);
      let x = "[Privy:Connectors]";
      function S(e) {
        if (!e || 0 === Object.keys(e).length) return "";
        let t = Object.entries(e)
          .filter(([, e]) => null != e)
          .map(([e, t]) => `${e}=${String(t)}`);
        return t.length > 0 ? ` (${t.join(", ")})` : "";
      }
      let T = new (class {
        setEnabled(e) {
          (this._enabled = e), e && this.info("Debug logging enabled");
        }
        get enabled() {
          return this._enabled;
        }
        debug(e, t) {
          this._enabled && console.debug(`${x} ${e}${S(t)}`);
        }
        info(e, t) {
          this._enabled && console.info(`${x} ${e}${S(t)}`);
        }
        warn(e, t) {
          this._enabled && console.warn(`${x} ${e}${S(t)}`);
        }
        error(e, t, n) {
          if (!this._enabled) return;
          let r = t instanceof Error ? t.message : t ? String(t) : void 0,
            i = r ? { ...n, error: r } : n;
          console.error(`${x} ${e}${S(i)}`);
        }
        connectionStart(e, t, n) {
          this.info("Connection attempt started", {
            wallet: e,
            method: t,
            ...n,
          });
        }
        connectionSuccess(e, t) {
          this.info("Connection successful", { wallet: e, ...t });
        }
        connectionFailed(e, t, n) {
          this.error("Connection failed", t, { wallet: e, ...n });
        }
        connectorInit(e, t, n) {
          this.debug("Connector initialized", {
            connector: e,
            wallet: t,
            ...n,
          });
        }
        connectorCreated(e, t, n) {
          this.debug("Connector created", { connector: e, wallet: t, ...n });
        }
        providerEvent(e, t, n) {
          this.debug(`Provider event: ${e}`, { wallet: t, ...n });
        }
        rpcRequest(e, t, n) {
          this.debug(`RPC request: ${e}`, { wallet: t, ...n });
        }
        rpcResponse(e, t, n) {
          this.debug(`RPC response: ${e}`, { wallet: t, ...n });
        }
        constructor() {
          this._enabled = !1;
        }
      })();
      class M extends w.P {
        constructor() {
          super("Wallet timeout"),
            (this.type = "wallet_error"),
            T.warn("Wallet request timed out");
        }
      }
      let I = (e) => {
        if (e instanceof w.P)
          return (
            T.debug("Connector error (already formatted)", {
              error: e.message,
            }),
            e
          );
        if (e?.code) {
          let t = new U(e);
          return (
            T.debug("Provider RPC error", { code: t.code, error: t.message }), t
          );
        }
        let t = e instanceof Error ? e.message : String(e);
        return (
          T.debug("Unknown connector error", { error: t }),
          new w.P("Unknown connector error", e)
        );
      };
      class O extends w.c {
        constructor(e, t, n) {
          super(e),
            (this.type = "provider_error"),
            (this.code = t),
            (this.data = n);
        }
      }
      class U extends O {
        constructor(e) {
          super(e.message, e.code, e.data);
          let t = Object.values(r.M_).find((t) => t.eipCode === e.code);
          (this.details = t || r.M_.UNKNOWN_ERROR),
            -32002 === e.code &&
              (e.message?.includes("already pending for origin")
                ? e.message?.includes("wallet_requestPermissions")
                  ? (this.details = r.M_.E32002_CONNECTION_ALREADY_PENDING)
                  : (this.details = r.M_.E32002_REQUEST_ALREADY_PENDING)
                : e.message?.includes("Already processing") &&
                  e.message.includes("eth_requestAccounts") &&
                  (this.details = r.M_.E32002_WALLET_LOCKED));
        }
      }
      let D = {
        ERROR_USER_EXISTS: {
          message: "User already exists for this address",
          detail: "Try another address!",
          retryable: !1,
        },
        ERROR_TIMED_OUT: {
          message: "Wallet request timed out",
          detail: "Please try connecting again.",
          retryable: !0,
        },
        ERROR_WALLET_CONNECTION: {
          message: "Could not log in with wallet",
          detail: "Please try connecting again.",
          retryable: !0,
        },
        ERROR_USER_LIMIT_REACHED: {
          message: "Unable to link",
          detail: "You've reached the maximum number of linked wallets.",
          retryable: !1,
        },
        ...r.M_,
      };
      class N {
        get(e) {
          let t = localStorage.getItem(e);
          return null === t ? void 0 : JSON.parse(t);
        }
        put(e, t) {
          void 0 !== t
            ? localStorage.setItem(e, JSON.stringify(t))
            : this.del(e);
        }
        del(e) {
          localStorage.removeItem(e);
        }
        getKeys() {
          return Object.entries(localStorage).map(([e]) => e);
        }
      }
      function L() {
        try {
          let e = "privy:__session_storage__test",
            t = new N();
          return t.put(e, "blobby"), t.del(e), !0;
        } catch (e) {
          return !1;
        }
      }
      var R =
        "undefined" != typeof window && window.localStorage
          ? new N()
          : new (class {
              get(e) {
                return this._cache[e];
              }
              put(e, t) {
                void 0 !== t ? (this._cache[e] = t) : this.del(e);
              }
              del(e) {
                delete this._cache[e];
              }
              getKeys() {
                return Object.keys(this._cache);
              }
              constructor() {
                this._cache = {};
              }
            })();
      class F extends y.Z {
        constructor(e) {
          super(),
            (this.walletClientType = e),
            (this.connected = !1),
            (this.initialized = !1);
        }
      }
      let W = () => {
          let e = R.get(_.b);
          return e &&
            Array.isArray(e) &&
            e
              .map(
                (e) =>
                  e &&
                  "string" == typeof e.address &&
                  "string" == typeof e.connectorType &&
                  "string" == typeof e.walletClientType &&
                  "number" == typeof e.connectedAt
              )
              .every(Boolean)
            ? e
            : [];
        },
        P = [
          "phantom",
          "glow",
          "solflare",
          "backpack",
          "okx_wallet",
          "walletconnect",
          "mobile_wallet_adapter",
          "jupiter",
        ];
      function B(e) {
        return e.toLowerCase().split(" ").join("_");
      }
      class j extends F {
        get isInstalled() {
          return !0;
        }
        get wallet() {
          return this._wallet;
        }
        buildConnectedWallet() {
          return this._wallet.accounts.map((e) => ({
            type: "solana",
            provider: new i.O({ wallet: this._wallet, account: e }),
            address: e.address,
            connectedAt: Date.now(),
            walletClientType: this._wallet.name,
            connectorType: this.connectorType,
            imported: !1,
            meta: {
              name: this._wallet.name,
              id: this._wallet.name,
              icon: this._wallet.icon,
            },
            isConnected: async () => this._wallet.accounts.length > 0,
            disconnect: async () => {
              await this.disconnect();
            },
          }));
        }
        async syncAccounts() {
          (this.wallets = this.buildConnectedWallet()),
            this.emit("walletsUpdated");
        }
        get walletBranding() {
          return {
            id: z(this.wallet) ? "walletconnect_solana" : this.wallet.name,
            name: this.wallet.name,
            icon: this.wallet.icon,
          };
        }
        async initialize() {
          T.debug("Initializing Solana connector", {
            wallet: this.walletClientType,
          }),
            this.subscribeListeners(),
            await this.syncAccounts(),
            this.shouldAttemptAutoConnect() &&
              (T.debug("Attempting Solana auto-connect", {
                wallet: this.walletClientType,
              }),
              await this.wallet.features["standard:connect"]
                ?.connect({ silent: !0 })
                .catch(() => {}),
              (await this.isConnected()) &&
                (T.debug("Solana auto-connect successful", {
                  wallet: this.walletClientType,
                }),
                await this.syncAccounts())),
            (this.initialized = !0),
            this.emit("initialized");
        }
        async connect(e) {
          if (
            (T.connectionStart(this.walletClientType, "solana_adapter", {
              showPrompt: e.showPrompt,
            }),
            e.showPrompt)
          )
            try {
              await this.promptConnection();
            } catch (e) {
              if (0 === this._wallet.accounts.length)
                throw (
                  (T.warn("Solana wallet connected but has no accounts", {
                    wallet: this.walletClientType,
                  }),
                  new w.j())
                );
              throw (
                (T.connectionFailed(this.walletClientType, e, {
                  method: "solana_adapter",
                }),
                e)
              );
            }
          if (!(await this.isConnected()))
            throw (
              (T.warn("Solana wallet not connected after prompt", {
                wallet: this.walletClientType,
              }),
              new w.j())
            );
          await this.syncAccounts();
          let t = await this.getConnectedWallet();
          return t && T.connectionSuccess(this.walletClientType), t;
        }
        async getConnectedWallet() {
          return (
            this.wallets.sort((e, t) => t.connectedAt - e.connectedAt)[0] ||
            null
          );
        }
        async isConnected() {
          return this._wallet.accounts.length > 0;
        }
        subscribeListeners() {
          this._unsubscribeListeners = this.wallet.features[
            "standard:events"
          ]?.on("change", this.onChange);
        }
        unsubscribeListeners() {
          this._unsubscribeListeners?.();
        }
        shouldAttemptAutoConnect() {
          return (
            !(!this.autoConnectEnabled || !P.includes(this.walletClientType)) &&
            (("phantom" !== this.walletClientType &&
              "metamask" !== this.walletClientType.toLowerCase()) ||
              W().some(
                ({ walletClientType: e }) =>
                  "phantom" === e || "metamask" === e.toLowerCase()
              ))
          );
        }
        constructor(e, t) {
          super(B(z(e) ? "walletconnect_solana" : e.name)),
            (this.chainType = "solana"),
            (this.connectorType = "solana_adapter"),
            (this.disconnect = async () => {
              T.debug("Disconnecting Solana wallet", {
                wallet: this.walletClientType,
              }),
                await this.wallet.features["standard:disconnect"]
                  ?.disconnect()
                  .catch((e) => {
                    T.error("Error disconnecting Solana wallet", e, {
                      wallet: this.walletClientType,
                    });
                  }),
                await this.syncAccounts();
            }),
            (this.promptConnection = async () => {
              T.debug("Prompting Solana connection", {
                wallet: this.walletClientType,
              });
              try {
                await this.wallet.features["standard:connect"]?.connect();
              } catch (e) {
                throw (
                  (T.connectionFailed(this.walletClientType, e, {
                    method: "solana_adapter",
                  }),
                  I(e))
                );
              }
            }),
            (this.onChange = () => {
              this.syncAccounts();
            }),
            (this._wallet = e),
            (this.autoConnectEnabled = t),
            (this.wallets = []);
        }
      }
      function z(e) {
        return "isWalletConnectSolana" in e && e.isWalletConnectSolana;
      }
      let H = ({ style: e, ...t }) => {
          let n = (0, _.u)();
          return (0, v.jsxs)("svg", {
            width: "28",
            height: "28",
            viewBox: "0 0 28 28",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            style: { height: "28px", width: "28px", ...e },
            ...t,
            children: [
              (0, v.jsx)("rect", {
                width: "28",
                height: "28",
                rx: "3",
                fill:
                  "dark" === n?.appearance.palette.colorScheme
                    ? "#3396ff"
                    : "#141414",
              }),
              (0, v.jsx)("g", {
                clipPath: "url(#clip0_1765_9946)",
                children: (0, v.jsx)("path", {
                  d: "M8.09448 10.3941C11.3558 7.20196 16.6442 7.20196 19.9055 10.3941L20.2982 10.7782C20.3369 10.8157 20.3677 10.8606 20.3887 10.9102C20.4097 10.9599 20.4206 11.0132 20.4206 11.0671C20.4206 11.121 20.4097 11.1744 20.3887 11.224C20.3677 11.2737 20.3369 11.3186 20.2982 11.3561L18.9554 12.6702C18.9158 12.7086 18.8628 12.7301 18.8077 12.7301C18.7526 12.7301 18.6996 12.7086 18.66 12.6702L18.1198 12.1415C15.8448 9.91503 12.1557 9.91503 9.88015 12.1415L9.30167 12.7075C9.26207 12.7459 9.20909 12.7673 9.15395 12.7673C9.0988 12.7673 9.04582 12.7459 9.00622 12.7075L7.66346 11.3934C7.62475 11.3559 7.59397 11.3109 7.57295 11.2613C7.55193 11.2117 7.5411 11.1583 7.5411 11.1044C7.5411 11.0505 7.55193 10.9971 7.57295 10.9475C7.59397 10.8979 7.62475 10.8529 7.66346 10.8154L8.09448 10.3941ZM22.6829 13.1115L23.8776 14.2814C23.9163 14.319 23.9471 14.3639 23.9681 14.4135C23.9892 14.4632 24 14.5165 24 14.5704C24 14.6243 23.9892 14.6777 23.9681 14.7273C23.9471 14.777 23.9163 14.8219 23.8776 14.8594L18.4893 20.1332C18.4102 20.2101 18.3042 20.2531 18.1938 20.2531C18.0835 20.2531 17.9775 20.2101 17.8984 20.1332L14.0743 16.3901C14.0545 16.3708 14.0279 16.36 14.0003 16.36C13.9726 16.36 13.9461 16.3708 13.9263 16.3901L10.1021 20.1332C10.023 20.2101 9.91703 20.2531 9.8067 20.2531C9.69636 20.2531 9.59038 20.2101 9.51124 20.1332L4.12236 14.8594C4.08365 14.8219 4.05287 14.777 4.03185 14.7273C4.01083 14.6777 4 14.6243 4 14.5704C4 14.5165 4.01083 14.4632 4.03185 14.4135C4.05287 14.3639 4.08365 14.319 4.12236 14.2814L5.31767 13.1115C5.39678 13.0348 5.50265 12.9919 5.61285 12.9919C5.72305 12.9919 5.82892 13.0348 5.90803 13.1115L9.73216 16.8546C9.75194 16.874 9.7785 16.8848 9.80616 16.8848C9.83381 16.8848 9.86037 16.874 9.88015 16.8546L13.7043 13.1115C13.7834 13.0346 13.8894 12.9916 13.9997 12.9916C14.1101 12.9916 14.216 13.0346 14.2952 13.1115L18.1198 16.8546C18.1396 16.874 18.1662 16.8848 18.1938 16.8848C18.2215 16.8848 18.2481 16.874 18.2678 16.8546L22.092 13.1115C22.1711 13.0346 22.2771 12.9916 22.3874 12.9916C22.4977 12.9916 22.6037 13.0346 22.6829 13.1115Z",
                  fill: "white",
                }),
              }),
              (0, v.jsx)("defs", {
                children: (0, v.jsx)("clipPath", {
                  id: "clip0_1765_9946",
                  children: (0, v.jsx)("rect", {
                    width: "20",
                    height: "12.2531",
                    fill: "white",
                    transform: "translate(4 8)",
                  }),
                }),
              }),
            ],
          });
        },
        $ =
          "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAAHdElNRQfoDAIVODUC+w+GAAAGsUlEQVRYw6WXbYwWVxXHf+fOLAtCXYS2QJdIaClipGCTknXXNqBQMVHbfmhItH4Aral+IAEaG03UxJgYKQJGTUxtDWjaxDSNtcZqIGDwpRuW1oYiVqpdpZSlpC3qysu+PHPP3w/3mXnmeXZbPzjJZO7cefn/z/mfe865xlscq3dGDIguGiHLaMQVLja4s87FShcLo5jtApdddnHexUmHIy475JmdUkPRAQMu7gzT4ljnxJpdk0QPmMFkyAKN2OfOFpc2uuh1J3MZDrjAvXmVEQUuoosRxw642FcEG7IoDxiFxNiu8NYE+vcUYIFYRKKs113bXWx2Z34CoQZsVHOiCZ7mopdzdsFhv8NexEgRDHMxUSNREbh1bwNZwBsFblmfu/a4a6AEENYO5i3AOoEWeEUCF4MOOxBDMQAOk99OJALA2u80sBCwWGBZWG/yRwMaCAbBIAsQTJT3gea1OWfNeaPzvjoHEI85rA8ObtB1v7cIdJkIHgkh9AXpocy0LJjIKvB2wPpZB0v3wkrw5jdNEjeYeMhFX3BAyfn2ke9NUrgB9LrrcZcGJFCld4fWNddXbvbWfWzGR6xJFZsBGh0cBh3bBIxIEGTQ3W0h4NuDaSAzyAxCmGq11Vzf5uaa1aG8p+WFtrEYQGwvjICJkAEqvC+YNmcmMlMNvEaCdrcbyUvQAWDTjVuESHObM6cPGWHmzDwLaEtmzG9Z3qF1zUpXmuuZBb1z4bqeNC6f0WE1NtUTwHzEloiy3BvFisy0sYoLlQtT6XW15md2Qf9SY+2Ngfdca/TMSm/9ewz+/Boc/It45h/i4kSTsKw90SQJsPTvjSZbkWemDW7qTRZ0JEYJWSKxZJ7xmf6M224MzMzbX1s8F1YugjtvMg6eErt/4/z1jUrz1rXUKxnZC2zIg2mdBTK1mFUOKC1fOt/48kdzVixIz86Nij+eEacvpJWyZJ5xy7th8VzjjpuMJfMCW58QL73ekXPVlhsyE+vyzFiplJyauEIyrGIquruMq7qTxk+dcB495rzyTzFepCUWLIFv/kBg081Gd55WUk1IDGFTS89K++TDYxddzKnWcbluHd450xgdh7EGrOo1rr868PMTzqWJRGZ2d8oB/xpL33Xnxl2rjeNn4blXRXduzJ4B5y+28kWscAwXl+yeR654FFZPHoUb710YuPeDOUdPO48di1xptKpeEeHqOcYXNwQKGd88EDk3mqxtxPSfGRlsXRtYt8z4ytPOH/7eqpg1Aso7fYKgK4NPrMpYvsC4/poMA34yVJIQC3sCD9yecdsNyaV5yPj6ryJnR1PAvSNP4J+/1cgDfLbfePaMGGtM7Qdyl12WmKOmXgKKAp54vmBRTxfLrjE+tSYjBPjRM5FrrzIeuD2jf2lLzw8vN4JlfPVp581LsO1DgXv7jSzAiXPw/d+JiYLpjsu26Yfjf5O0rF5WoxsNT9G/bX0XKxakmPjlSee6HlizJJXSX7/oRDc+vjKR+f2wODcKd78/gR8/C9uedF44myJxmhh4OY/ipMQyqaWxmjn95TfEroMFOzbkvG+RceeqViPx1Aln1yEnOow1AnffHCpJAJ5/Vex4UvzptZRdY/O/1dJIS/NkcNmR6MTYah6qzseA4TfFtw4UvHBW1bc/O+7sPhwZHYf/jMODh5yfPudVbXj2TAJ/8XxrOZagNamj4Ei2/GNfuyRxh8t6BG2l15up+MIVODEiFr8rcPS0+O6RBF6mrrEGHHtFzOo2Lo7Dl37hvPQ6mNV6R9JYKgnYWcE37K5HlE2OT/5A0udaPUBHH+BQOMzuNsYLuDyZflTW+fTcmJFDHhJhaZqewMuewXDxcDR9IYyPN6Jj+6K4MF2vV8qBtZJScqVRNi6lpGONVJis5mpKi1WbgwsY+zIsBpcR8mzIZfuTRVZrtdu9odrptR/Xx5XONXJqBmCN0P6YMUQq9WJiwt0Je102WHdbpxSqydMObBWYdwDWLVcqcIMYe3NPjg0Ht84od0Ajju1w2XCr9e6QoqM9V23ZtnmI6cfAMMb9AY0YEHdb6oobEh4y3H3Ize6LsmGvN5IdUnhttdQ9UVrfLk/ljWEZ9wXsqAdQk1EA+O22GcgdZTke/bAs3OPY4HSdcB20HhvVtTMu0jmI8ekAhz2IICj2hKpNqI60NcuIRUHEej1quzubXa2tmZhenrfZmv3YYQ9ipDAIgvHptmblccuDjdRcmjFpWbDi/9ycZjZkRbk5jYztai/AUwiUx+qdEQB/m+25i9lxyvbcjrg45Lmd0uT/3p7/Fw6ODf+WO019AAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI0LTEyLTAyVDIxOjU2OjQ4KzAwOjAwMVpslgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNC0xMi0wMlQyMTo1Njo0OCswMDowMEAH1CoAAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjQtMTItMDJUMjE6NTY6NTMrMDA6MDDZv6GRAAAAAElFTkSuQmCC";
      function q(e) {
        return ["ethereum", "solana"].includes(e.chainType);
      }
      function V(e) {
        let t = e.replace("eip155:", "");
        if (t) return parseInt(t);
        throw Error("Chain ID not compatible with CAIP-2 format.");
      }
      let G = (e) =>
          e.filter(
            (e) =>
              "wallets" === e.method ||
              ("exchange" === e.method
                ? "coinbase" === e.provider
                : "card" === e.method || "payment-request" === e.method
                ? "coinbase" === e.provider || "moonpay" === e.provider
                : (e.method, !1))
          ),
        Y = {
          [a.R.id]: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
          [o.F.id]: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
          [s.v.id]: "0x0b2c639c533813f4aa9d7837caf62653d097ff85",
          [l.O.id]: "0x5fd84259d66Cd46123540766Be93DFE6D43130D7",
          [c.y.id]: "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
          [u.v.id]: "0x41e94eb019c0762f9bfcf9fb1e58725bfb0e7582",
          [d.u.id]: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
          [p.L.id]: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
          [f.p.id]: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
          [h.c.id]: "0x5425890298aed601595a70ab815c96711a31bc65",
          [m.y.id]: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
          [b.Z.id]: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d",
          999: "0xb88339CB7199b77E23DB6E890353E22632Ba630f",
          [g.m.id]: "0x754704Bc059F8C67012fEd69BC8A327a5aafb603",
        },
        K = ({
          address: e,
          appConfig: t,
          fundWalletConfig: n,
          methodScreen: r,
          chainIdOverride: i,
          comingFromSendTransactionScreen: a = !1,
          onComplete: o,
          onError: s,
        }) => {
          let l, c;
          if (!t.fundingConfig) throw Error("Wallet funding is not enabled");
          let u = G(t.fundingConfig.options);
          if (u.length < 1) throw Error("Wallet funding is not enabled");
          l =
            i ||
            (n?.chain
              ? n.chain.id
              : V(t.fundingConfig.defaultRecommendedCurrency.chain));
          let d = t.chains.find((e) => e.id === l);
          if (!d)
            throw new w.a(
              `Funding chain ${l} is not in PrivyProvider chains list`
            );
          let p = n?.amount ?? t.fundingConfig.defaultRecommendedAmount,
            f = !1;
          function h() {
            if (!l) return;
            let e = Y[l];
            u.find((e) => "wallets" === e.method) &&
              !e &&
              console.warn(
                "Attempting to fund with USDC on chain where USDC address is not known. Funding via external wallet will be disabled."
              ),
              (c = e),
              (f = !0);
          }
          n && "asset" in n
            ? "USDC" === n.asset
              ? h()
              : "string" != typeof n.asset &&
                "erc20" in n.asset &&
                (f = (c = n.asset.erc20) === Y[d.id])
            : "USDC" === t.fundingConfig.defaultRecommendedCurrency.asset &&
              h();
          let m = n?.defaultFundingMethod;
          return {
            chainType: "ethereum",
            address: e,
            amount: p,
            chain: d,
            erc20Address: c,
            erc20ContractInfo: f ? { symbol: "USDC", decimals: 6 } : void 0,
            isUSDC: f,
            methodScreen: r,
            supportedOptions: u,
            comingFromSendTransactionScreen: a,
            defaultFundingMethod: m,
            usingDefaultFundingMethod: !!m,
            preferredCardProvider: n?.card?.preferredProvider,
            crossChainBridgingEnabled:
              t.fundingConfig.crossChainBridgingEnabled ?? !1,
            solanaChain: "solana:mainnet",
            uiConfig: n && "uiConfig" in n ? n.uiConfig : void 0,
            externalSolanaFundingScreen: null,
            onComplete: o ?? (() => {}),
            onError: s ?? (() => {}),
          };
        };
      function Z({
        address: e,
        fundWalletConfig: t,
        appConfig: n,
        comingFromSendTransactionScreen: r,
        externalSolanaFundingScreen: i,
        methodScreen: a,
      }) {
        if (!n.fundingConfig) throw Error("Wallet funding is not enabled");
        let o = G(n.fundingConfig.options);
        if (o.length < 1) throw Error("Wallet funding is not enabled");
        if ("USDC" === t?.asset && "solana:testnet" === t?.chain)
          throw Error("USDC funding is not supported on the Solana testnet");
        let s = t?.amount ?? n.fundingConfig.defaultRecommendedAmount,
          l = t?.defaultFundingMethod;
        return {
          chainType: "solana",
          address: e,
          supportedOptions: o,
          amount: s,
          isUSDC: "USDC" === t?.asset,
          methodScreen: a,
          comingFromSendTransactionScreen: r,
          chain: t?.chain || "solana:mainnet",
          crossChainBridgingEnabled:
            n.fundingConfig.crossChainBridgingEnabled ?? !1,
          defaultFundingMethod: l,
          preferredCardProvider: t?.card?.preferredProvider,
          usingDefaultFundingMethod: !!l,
          uiConfig: t?.uiConfig,
          externalSolanaFundingScreen: i,
          onComplete: () => {},
          onError: () => {},
        };
      }
      function X() {
        let { user: e, getAccessToken: t } = (0, k.u)(),
          { walletProxy: n, openModal: r, client: i } = (0, w.u)(),
          { setModalData: a } = (0, k.a)(),
          o = (0, _.u)();
        return (0, E.useMemo)(
          () => ({
            exportWallet: (s) =>
              new Promise(async (l, c) => {
                if (!e)
                  return void c(
                    Error(
                      "User must be authenticated before exporting their Privy wallet"
                    )
                  );
                s && "target" in s && s && (s = void 0);
                let u = s?.address ? (0, k.h)(e, s.address) : (0, k.c)(e);
                if (!u)
                  return void c(new w.a("User must have an embedded wallet."));
                let d = u.address,
                  { entropyId: p, entropyIdVerifier: f } = (0, C.g)(e, u),
                  h = (0, k.b)(u);
                if (!d)
                  return void c(
                    Error(
                      "User does not have an HD Ethereum wallet. To export an imported wallet, pass the `address` of the wallet to `exportWallet`."
                    )
                  );
                if (!(0, A.U)(d))
                  return void c(
                    Error("Must provide a valid Ethereum address.")
                  );
                let m = {
                  recoveryMethod: u.recoveryMethod,
                  connectingWalletAddress: u.address,
                  isUnifiedWallet: h,
                  entropyId: p,
                  entropyIdVerifier: f,
                  onCompleteNavigateTo: "EmbeddedWalletKeyExportScreen",
                  onFailure: c,
                  shouldForceMFA: !0,
                };
                (await t()) && n
                  ? q(u)
                    ? (a({
                        keyExport: {
                          appId: o.id,
                          appClientId: o.appClientId,
                          origin: i.apiUrl,
                          address: u.address,
                          entropyId: p,
                          entropyIdVerifier: f,
                          hdWalletIndex: u.walletIndex,
                          chainType: u.chainType,
                          walletId: u.id,
                          isUnifiedWallet: h,
                          imported: u.imported,
                          onSuccess: l,
                          onFailure: c,
                          showBackButton: s?.showBackButton,
                        },
                        connectWallet: m,
                      }),
                      r("EmbeddedWalletConnectingScreen"))
                    : c(
                        Error(
                          `Export is not supported for ${u.chainType} wallets`
                        )
                      )
                  : c(Error("Must have valid access token."));
              }),
          }),
          [e, t, n, r, i, a, o]
        );
      }
    },
    38227: function (e, t, n) {
      "use strict";
      n.d(t, {
        S: function () {
          return k;
        },
        a: function () {
          return h;
        },
        b: function () {
          return f;
        },
        c: function () {
          return S;
        },
        d: function () {
          return b;
        },
        e: function () {
          return C;
        },
        o: function () {
          return E;
        },
        p: function () {
          return A;
        },
        r: function () {
          return w;
        },
        s: function () {
          return g;
        },
        u: function () {
          return N;
        },
      });
      var r = n(97048),
        i = n(71554),
        a = n(2265),
        o = n(92507),
        s = n(29066),
        l = n(30777),
        c = n(72094),
        u = n(95973),
        d = n(52193);
      function p(e) {
        return {
          name: e.metadata?.shortName || e.name || "",
          universalLink: e.mobile.universal,
          deepLink: e.mobile.native,
        };
      }
      function f(e, t) {
        let n = p(t);
        if (r.tq && r.Dt && n.universalLink) return v(n.universalLink, e);
        if (n.deepLink) return _(n.deepLink, e);
        if (n.universalLink) return v(n.universalLink, e);
        throw new i.a(`Unsupported wallet ${t.id}`);
      }
      function h(e, t) {
        let n = p(t);
        if (n.universalLink) return v(n.universalLink, e);
      }
      let m = "WALLETCONNECT_DEEPLINK_CHOICE";
      function b() {
        try {
          localStorage.removeItem(m);
        } catch {}
      }
      function g({ href: e, name: t }) {
        try {
          localStorage.setItem(m, JSON.stringify({ href: e, name: t }));
        } catch {}
      }
      function w() {
        try {
          localStorage.removeItem(m);
        } catch {}
      }
      function y(e) {
        return e.startsWith("http://") || e.startsWith("https://");
      }
      function _(e, t) {
        if (y(e)) return v(e, t);
        let n = e;
        return (
          n.includes("://") ||
            ((n = e.replaceAll("/", "").replaceAll(":", "")), (n = `${n}://`)),
          n.endsWith("/") || (n = `${n}/`),
          { redirect: `${n}wc?uri=${encodeURIComponent(t)}`, href: n }
        );
      }
      function v(e, t) {
        if (!y(e)) return _(e, t);
        let n = e;
        return (
          n.endsWith("/") || (n = `${n}/`),
          { redirect: `${n}wc?uri=${encodeURIComponent(t)}`, href: n }
        );
      }
      function E(e, t) {
        window.open(e, t, "noreferrer noopener");
      }
      let A = ({ address: e, nonce: t }) => `${
          window.location.host
        } wants you to sign in with your Solana account:
${e}

You are proving you own ${e}.

URI: ${window.location.origin}
Version: 1
Chain ID: mainnet
Nonce: ${t}
Issued At: ${new Date().toISOString()}
Resources:
- https://privy.io`,
        k = Symbol("solana-funding-plugin"),
        C = Symbol("solana-ledger-plugin"),
        x = (e, { chainType: t, walletIndex: n } = {}) =>
          e?.linkedAccounts.filter(
            (e) =>
              !(
                "wallet" !== e.type ||
                "privy" !== e.walletClientType ||
                (void 0 !== n && e.walletIndex !== n) ||
                (void 0 !== t && e.chainType !== t)
              )
          ) ?? [],
        S = async ({
          user: e,
          accessToken: t,
          proxy: n,
          refreshSessionAndUser: r,
          privy: i,
          appConfig: a,
          recoverEmbeddedWallet: o,
          setUser: l,
          walletIndex: d,
          chainType: p,
          recoveryMethod: f,
          recoveryPassword: h,
          recoveryAccessToken: m,
          idempotencyKey: b,
        }) => {
          if (0 === d) {
            if (
              "user-controlled-server-wallets-only" === a.embeddedWallets.mode
            )
              await (0, c.U)(i, {
                request: { chain_type: p },
                headers: b ? { "privy-idempotency-key": b } : void 0,
              });
            else if ("ethereum" === p) {
              let r = (0, s.d)(e);
              r && (await o({ address: r.address })),
                await n.create({
                  accessToken: t,
                  solanaAddress: r?.address,
                  recoveryMethod: f,
                  recoveryPassword: h,
                  recoveryAccessToken: m,
                });
            } else {
              if ("solana" !== p) throw Error("Invalid input to create wallet");
              {
                let r = (0, s.c)(e);
                r && (await o({ address: r.address })),
                  await n.createSolana({
                    accessToken: t,
                    ethereumAddress: r?.address,
                    recoveryMethod: f,
                    recoveryPassword: h,
                    recoveryAccessToken: m,
                  });
              }
            }
          } else if (
            "user-controlled-server-wallets-only" === a.embeddedWallets.mode
          )
            await (0, c.U)(i, { request: { chain_type: p } });
          else {
            let { entropyId: r, entropyIdVerifier: i } = (0, u.g)(e);
            await o(),
              await n.addWallet({
                accessToken: t,
                entropyId: r,
                entropyIdVerifier: i,
                chainType: p,
                hdWalletIndex: d,
              });
          }
          let g = await r(),
            w = x(g, { chainType: p, walletIndex: d })[0];
          return l(g), { user: g, account: w };
        },
        T = (e) =>
          e.reduce(
            (e, t) => (!e || e.walletIndex < t.walletIndex ? t : e),
            null
          ),
        M = async ({
          accessToken: e,
          appConfig: t,
          privy: n,
          emitPrivyEvent: r,
          proxy: a,
          refreshSessionAndUser: o,
          recoverEmbeddedWallet: l,
          user: c,
          walletIndex: u,
          setModalData: d,
          openModal: p,
          chainType: f,
          setUser: h,
          idempotencyKey: m,
        }) => {
          if (u < 0)
            throw (
              (r("createWallet", "onError", i.b.EMBEDDED_WALLET_CREATE_ERROR),
              Error(`A negative walletIndex (${u}) is invalid.`))
            );
          let b = (0, s.g)(c);
          if (u > 0 && !b)
            throw (
              (r("createWallet", "onError", i.b.EMBEDDED_WALLET_NOT_FOUND),
              Error(
                "Must have an existing embedded wallet to create an additional wallet."
              ))
            );
          if (
            t.embeddedWallets.requireUserOwnedRecoveryOnCreate &&
            "user-controlled-server-wallets-only" === t.embeddedWallets.mode
          )
            throw (
              (r("createWallet", "onError", i.b.EMBEDDED_WALLET_CREATE_ERROR),
              Error("User owned recovery not yet supported for this app."))
            );
          if (!b && t.embeddedWallets.requireUserOwnedRecoveryOnCreate)
            return await I({
              emitPrivyEvent: r,
              setModalData: d,
              openModal: p,
              chainType: f,
            });
          let g = x(c, { chainType: f, walletIndex: u })[0];
          if (g) return { user: c, account: g };
          if (0 === u && !a)
            return I({
              emitPrivyEvent: r,
              setModalData: d,
              openModal: p,
              chainType: f,
            });
          if (!a)
            throw (
              (r("createWallet", "onError", i.b.UNKNOWN_EMBEDDED_WALLET_ERROR),
              Error("Failed to connect to wallet proxy"))
            );
          return S({
            appConfig: t,
            walletIndex: u,
            chainType: f,
            user: c,
            accessToken: e,
            proxy: a,
            refreshSessionAndUser: o,
            privy: n,
            recoverEmbeddedWallet: l,
            setUser: h,
            idempotencyKey: m,
          });
        },
        I = async ({
          emitPrivyEvent: e,
          setModalData: t,
          openModal: n,
          chainType: r,
        }) =>
          new Promise((a, o) => {
            t({
              createWallet: {
                onSuccess: ({ user: t, account: n }) => {
                  e("createWallet", "onSuccess", { wallet: n }),
                    a({ user: t, account: n });
                },
                onFailure: (t) => {
                  e(
                    "createWallet",
                    "onError",
                    i.b.UNKNOWN_EMBEDDED_WALLET_ERROR
                  ),
                    o(t);
                },
                callAuthOnSuccessOnClose: !1,
                shouldCreateEth: "ethereum" === r,
                shouldCreateSol: "solana" === r,
              },
            }),
              n("EmbeddedWalletOnAccountCreateScreen");
          }),
        O = () => {
          let e = (0, d.u)(),
            t = (0, l.a)(),
            { setModalData: n } = (0, s.a)(),
            {
              initializeWalletProxy: r,
              recoverEmbeddedWallet: a,
              setUser: o,
              openModal: c,
              refreshSessionAndUser: u,
              privy: p,
              client: f,
            } = (0, i.u)();
          return {
            create: async ({
              chainType: s,
              options: l,
              latestUser: h,
              idempotencyKey: m,
            }) => {
              let b = h;
              if ((b || (b = await u()), !b))
                throw (
                  (t("createWallet", "onError", i.b.MUST_BE_AUTHENTICATED),
                  Error(
                    "User must be authenticated before creating a Privy wallet"
                  ))
                );
              return await (async ({
                appConfig: e,
                getAccessToken: t,
                initializeWalletProxy: n,
                user: r,
                privy: a,
                emitPrivyEvent: o,
                recoverEmbeddedWallet: s,
                setModalData: l,
                openModal: c,
                setUser: u,
                options: d,
                timeoutDuration: p,
                refreshSessionAndUser: f,
                chainType: h,
                idempotencyKey: m,
              }) => {
                let [b, g] = await Promise.all([n(p), t()]);
                if (!g || !r)
                  throw (
                    (o("createWallet", "onError", i.b.MUST_BE_AUTHENTICATED),
                    Error(
                      "User must be authenticated before creating a Privy wallet"
                    ))
                  );
                if (!b && e.customAuth?.enabled)
                  throw (
                    (o(
                      "createWallet",
                      "onError",
                      i.b.UNKNOWN_EMBEDDED_WALLET_ERROR
                    ),
                    Error("Failed to connect to wallet proxy"))
                  );
                if (
                  d &&
                  "walletIndex" in d &&
                  "number" == typeof d.walletIndex
                ) {
                  if (
                    "user-controlled-server-wallets-only" ===
                    e.embeddedWallets.mode
                  )
                    throw (
                      (o("createWallet", "onError", i.b.INVALID_DATA),
                      Error(
                        "Invalid input, use `createAdditional` instead of `walletIndex` to create additional wallets."
                      ))
                    );
                  return M({
                    accessToken: g,
                    appConfig: e,
                    privy: a,
                    emitPrivyEvent: o,
                    openModal: c,
                    proxy: b,
                    refreshSessionAndUser: f,
                    recoverEmbeddedWallet: s,
                    setModalData: l,
                    user: r,
                    walletIndex: d.walletIndex,
                    chainType: h,
                    setUser: u,
                  });
                }
                let w = d && "createAdditional" in d && d.createAdditional,
                  y = x(r, { chainType: h });
                if (y[0] && !w)
                  throw (
                    (o(
                      "createWallet",
                      "onError",
                      i.b.EMBEDDED_WALLET_ALREADY_EXISTS
                    ),
                    Error("User already has an embedded wallet."))
                  );
                return M({
                  accessToken: g,
                  appConfig: e,
                  privy: a,
                  emitPrivyEvent: o,
                  openModal: c,
                  proxy: b,
                  recoverEmbeddedWallet: s,
                  setModalData: l,
                  user: r,
                  walletIndex: (T(y)?.walletIndex ?? -1) + 1,
                  chainType: h,
                  refreshSessionAndUser: f,
                  setUser: u,
                  idempotencyKey: m,
                });
              })({
                appConfig: e,
                privy: p,
                getAccessToken: () => f.getAccessToken(),
                refreshSessionAndUser: u,
                initializeWalletProxy: r,
                user: b,
                emitPrivyEvent: t,
                recoverEmbeddedWallet: a,
                setModalData: n,
                openModal: c,
                setUser: o,
                options: l,
                timeoutDuration: d.W,
                chainType: s,
                idempotencyKey: m,
              });
            },
          };
        },
        U = async (
          {
            emitPrivyEvent: e,
            getAccessToken: t,
            initializeWalletProxy: n,
            refreshSessionAndUser: r,
            user: a,
            appConfig: o,
          },
          { privateKey: l, chainType: c, additionalSigners: u }
        ) => {
          if (!a)
            throw (
              (e("linkAccount", "onError", i.b.MUST_BE_AUTHENTICATED, {
                linkMethod: "siwe",
              }),
              new i.a("User must be authenticated before linking an account."))
            );
          let d =
            "user-controlled-server-wallets-only" === o.embeddedWallets.mode
              ? "tee"
              : "on-device";
          if (u && "on-device" === d)
            throw new i.a(
              "Specifying additionalSigners is only supported for TEE execution and this app uses On-device execution. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide"
            );
          let [p, f] = await Promise.all([t(), n(15e3)]);
          if (!f || !p)
            throw (
              (e("linkAccount", "onError", i.b.MUST_BE_AUTHENTICATED, {
                linkMethod: "siwe",
              }),
              new i.a("User must be authenticated before linking an account."))
            );
          let { address: h } = await f.importWallet({
              privateKey: l,
              accessToken: p,
              chainType: c,
              mode: d,
              additionalSigners: u,
            }),
            m = await r(),
            b = "solana" === c ? (0, s.k)(m) : (0, s.f)(m),
            g = b?.find((e) => e.address === h);
          if (!g)
            throw (
              (e("createWallet", "onError", i.b.UNKNOWN_EMBEDDED_WALLET_ERROR),
              Error("Failed to import wallet"))
            );
          return e("createWallet", "onSuccess", { wallet: g }), g;
        },
        D = () => {
          let { user: e } = (0, s.u)(),
            {
              client: t,
              refreshSessionAndUser: n,
              initializeWalletProxy: r,
            } = (0, i.u)(),
            o = (0, l.a)(),
            c = (0, d.u)();
          return {
            importWallet: (0, a.useCallback)(
              ({ privateKey: i, additionalSigners: a }) =>
                U(
                  {
                    getAccessToken: () => t.getAccessToken(),
                    user: e,
                    initializeWalletProxy: r,
                    refreshSessionAndUser: n,
                    emitPrivyEvent: o,
                    appConfig: c,
                  },
                  { privateKey: i, chainType: "ethereum", additionalSigners: a }
                ),
              [e, t, n, r, o, c]
            ),
          };
        },
        N = () => {
          let { importWallet: e } = D(),
            { exportWallet: t } = (0, o.u)(),
            { createWallet: n } = (function (e) {
              let { create: t } = O();
              return (
                (0, l.u)("createWallet", void 0),
                {
                  createWallet: async (e) => {
                    e && "target" in e && e && (e = void 0);
                    let { account: n } = await t({
                      chainType: "ethereum",
                      options: e,
                    });
                    return n;
                  },
                }
              );
            })();
          return {
            ...(0, a.useContext)(s.P),
            importWallet: e,
            createWallet: n,
            exportWallet: t,
          };
        };
    },
    95973: function (e, t, n) {
      "use strict";
      n.d(t, {
        U: function () {
          return s;
        },
        g: function () {
          return o;
        },
        t: function () {
          return a;
        },
        u: function () {
          return l;
        },
      });
      var r = n(29066),
        i = n(2265);
      let a = (e) => {
          if ("ethereum" === e.chainType)
            return {
              entropyId: e.address,
              entropyIdVerifier: "ethereum-address-verifier",
            };
          if ("solana" === e.chainType)
            return {
              entropyId: e.address,
              entropyIdVerifier: "solana-address-verifier",
            };
          throw Error("Failed to get account entropy details");
        },
        o = (e, t) => {
          if (t?.imported) return a(t);
          let n = (0, r.g)(e);
          if (!n) throw Error("Failed to find primary wallet");
          return a(n);
        },
        s = (0, i.createContext)(null);
      function l() {
        let e = (0, i.useContext)(s);
        return null === e
          ? (console.warn(
              "`useWallets` was called outside the PrivyProvider component"
            ),
            { wallets: [], ready: !1 })
          : e;
      }
    },
    2903: function (e, t, n) {
      "use strict";
      n.d(t, {
        dQ: function () {
          return i;
        },
        t: function () {
          return a;
        },
        zd: function () {
          return r;
        },
      });
      let r = { path: "/api/v1/wallets", method: "POST" },
        i = { path: "/api/v1/wallets/:wallet_id/rpc", method: "POST" },
        a = { path: "/api/v1/wallets/revoke", method: "POST" };
    },
    90059: function (e, t, n) {
      "use strict";
      n.d(t, {
        ZP: function () {
          return s;
        },
      });
      let r =
          /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/,
        i =
          /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/,
        a = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
      function o(e, t) {
        if (
          "__proto__" === e ||
          ("constructor" === e && t && "object" == typeof t && "prototype" in t)
        ) {
          console.warn(
            `[destr] Dropping "${e}" key to prevent prototype pollution.`
          );
          return;
        }
        return t;
      }
      function s(e, t = {}) {
        if ("string" != typeof e) return e;
        if ('"' === e[0] && '"' === e[e.length - 1] && -1 === e.indexOf("\\"))
          return e.slice(1, -1);
        let n = e.trim();
        if (n.length <= 9)
          switch (n.toLowerCase()) {
            case "true":
              return !0;
            case "false":
              return !1;
            case "undefined":
              return;
            case "null":
              return null;
            case "nan":
              return Number.NaN;
            case "infinity":
              return Number.POSITIVE_INFINITY;
            case "-infinity":
              return Number.NEGATIVE_INFINITY;
          }
        if (!a.test(e)) {
          if (t.strict) throw SyntaxError("[destr] Invalid JSON");
          return e;
        }
        try {
          if (r.test(e) || i.test(e)) {
            if (t.strict) throw Error("[destr] Possible prototype pollution");
            return JSON.parse(e, o);
          }
          return JSON.parse(e);
        } catch (n) {
          if (t.strict) throw n;
          return e;
        }
      }
    },
    87336: function (e, t, n) {
      "use strict";
      n.d(t, {
        v: function () {
          return r;
        },
      });
      var r = n(77625);
      t.Z = r;
    },
    14427: function (e, t, n) {
      "use strict";
      n.d(t, {
        F: function () {
          return k;
        },
        c: function () {
          return function e(t = {}) {
            let {
              fetch: n = globalThis.fetch,
              Headers: i = globalThis.Headers,
              AbortController: a = globalThis.AbortController,
            } = t;
            async function o(e) {
              let t =
                (e.error &&
                  "AbortError" === e.error.name &&
                  !e.options.timeout) ||
                !1;
              if (!1 !== e.options.retry && !t) {
                let t;
                t =
                  "number" == typeof e.options.retry
                    ? e.options.retry
                    : x(e.options.method)
                    ? 0
                    : 1;
                let n = (e.response && e.response.status) || 500;
                if (
                  t > 0 &&
                  (Array.isArray(e.options.retryStatusCodes)
                    ? e.options.retryStatusCodes.includes(n)
                    : I.has(n))
                ) {
                  let n =
                    "function" == typeof e.options.retryDelay
                      ? e.options.retryDelay(e)
                      : e.options.retryDelay || 0;
                  return (
                    n > 0 && (await new Promise((e) => setTimeout(e, n))),
                    s(e.request, { ...e.options, retry: t - 1 })
                  );
                }
              }
              let n = (function (e) {
                let t = e.error?.message || e.error?.toString() || "",
                  n = e.request?.method || e.options?.method || "GET",
                  r = e.request?.url || String(e.request) || "/",
                  i = `[${n}] ${JSON.stringify(r)}`,
                  a = e.response
                    ? `${e.response.status} ${e.response.statusText}`
                    : "<no response>",
                  o = new k(
                    `${i}: ${a}${t ? ` ${t}` : ""}`,
                    e.error ? { cause: e.error } : void 0
                  );
                for (let t of ["request", "options", "response"])
                  Object.defineProperty(o, t, { get: () => e[t] });
                for (let [t, n] of [
                  ["data", "_data"],
                  ["status", "status"],
                  ["statusCode", "status"],
                  ["statusText", "statusText"],
                  ["statusMessage", "statusText"],
                ])
                  Object.defineProperty(o, t, {
                    get: () => e.response && e.response[n],
                  });
                return o;
              })(e);
              throw (
                (Error.captureStackTrace && Error.captureStackTrace(n, s), n)
              );
            }
            let s = async function (e, s = {}) {
                let c;
                let u = {
                  request: e,
                  options: (function (e, t, n, r) {
                    let i;
                    let a = (function (e, t, n) {
                      if (!t) return new n(e);
                      let r = new n(t);
                      if (e)
                        for (let [t, i] of Symbol.iterator in e ||
                        Array.isArray(e)
                          ? e
                          : new n(e))
                          r.set(t, i);
                      return r;
                    })(t?.headers ?? e?.headers, n?.headers, r);
                    return (
                      (n?.query || n?.params || t?.params || t?.query) &&
                        (i = {
                          ...n?.params,
                          ...n?.query,
                          ...t?.params,
                          ...t?.query,
                        }),
                      { ...n, ...t, query: i, params: i, headers: a }
                    );
                  })(e, s, t.defaults, i),
                  response: void 0,
                  error: void 0,
                };
                if (
                  (u.options.method &&
                    (u.options.method = u.options.method.toUpperCase()),
                  !u.options.onRequest ||
                    (await M(u, u.options.onRequest),
                    u.options.headers instanceof i ||
                      (u.options.headers = new i(u.options.headers || {}))),
                  "string" == typeof u.request &&
                    (u.options.baseURL &&
                      (u.request = (function (e, t) {
                        if (!t || "/" === t || v(e)) return e;
                        let n = (function (e = "", t) {
                          return (
                            (!(function (e = "", t) {
                              return e.endsWith("/");
                            })(e)
                              ? e
                              : e.slice(0, -1)) || "/"
                          );
                        })(t);
                        if (e.startsWith(n)) {
                          let t = e[n.length];
                          if (!t || "/" === t || "?" === t) return e;
                        }
                        return (function (e, ...t) {
                          let n = e || "";
                          for (let e of t.filter((e) => e && "/" !== e))
                            if (n) {
                              let t = e.replace(_, "");
                              n =
                                (function (e = "", t) {
                                  return e.endsWith("/") ? e : e + "/";
                                })(n) + t;
                            } else n = e;
                          return n;
                        })(n, e);
                      })(u.request, u.options.baseURL)),
                    u.options.query &&
                      ((u.request = (function (e, t) {
                        let n = (function e(t = "", n) {
                            let r = t.match(
                              /^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i
                            );
                            if (r) {
                              let [, e, t = ""] = r;
                              return {
                                protocol: e.toLowerCase(),
                                pathname: t,
                                href: e + t,
                                auth: "",
                                host: "",
                                search: "",
                                hash: "",
                              };
                            }
                            if (!v(t, { acceptRelative: !0 }))
                              return n ? e(n + t) : A(t);
                            let [, i = "", a, o = ""] =
                                t
                                  .replace(/\\/g, "/")
                                  .match(
                                    /^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/
                                  ) || [],
                              [, s = "", l = ""] =
                                o.match(/([^#/?]*)(.*)?/) || [];
                            "file:" === i &&
                              (l = l.replace(/\/(?=[A-Za-z]:)/, ""));
                            let { pathname: c, search: u, hash: d } = A(l);
                            return {
                              protocol: i.toLowerCase(),
                              auth: a
                                ? a.slice(0, Math.max(0, a.length - 1))
                                : "",
                              host: s,
                              pathname: c,
                              search: u,
                              hash: d,
                              [E]: !i,
                            };
                          })(e),
                          r = {
                            ...(function (e = "") {
                              let t = Object.create(null);
                              for (let n of ("?" === e[0] && (e = e.slice(1)),
                              e.split("&"))) {
                                let e = n.match(/([^=]+)=?(.*)/) || [];
                                if (e.length < 2) continue;
                                let r = m(e[1].replace(l, " "));
                                if ("__proto__" === r || "constructor" === r)
                                  continue;
                                let i = m((e[2] || "").replace(l, " "));
                                void 0 === t[r]
                                  ? (t[r] = i)
                                  : Array.isArray(t[r])
                                  ? t[r].push(i)
                                  : (t[r] = [t[r], i]);
                              }
                              return t;
                            })(n.search),
                            ...t,
                          };
                        return (
                          (n.search = Object.keys(r)
                            .filter((e) => void 0 !== r[e])
                            .map((e) => {
                              var t;
                              return (("number" == typeof (t = r[e]) ||
                                "boolean" == typeof t) &&
                                (t = String(t)),
                              t)
                                ? Array.isArray(t)
                                  ? t.map((t) => `${h(e)}=${f(t)}`).join("&")
                                  : `${h(e)}=${f(t)}`
                                : h(e);
                            })
                            .filter(Boolean)
                            .join("&")),
                          (function (e) {
                            let t = e.pathname || "",
                              n = e.search
                                ? (e.search.startsWith("?") ? "" : "?") +
                                  e.search
                                : "",
                              r = e.hash || "",
                              i = e.auth ? e.auth + "@" : "",
                              a = e.host || "";
                            return (
                              (e.protocol || e[E]
                                ? (e.protocol || "") + "//"
                                : "") +
                              i +
                              a +
                              t +
                              n +
                              r
                            );
                          })(n)
                        );
                      })(u.request, u.options.query)),
                      delete u.options.query),
                    "query" in u.options && delete u.options.query,
                    "params" in u.options && delete u.options.params),
                  u.options.body && x(u.options.method))
                ) {
                  if (
                    (function (e) {
                      if (void 0 === e) return !1;
                      let t = typeof e;
                      return (
                        "string" === t ||
                        "number" === t ||
                        "boolean" === t ||
                        null === t ||
                        ("object" === t &&
                          (!!Array.isArray(e) ||
                            (!(
                              e.buffer ||
                              e instanceof FormData ||
                              e instanceof URLSearchParams
                            ) &&
                              ((e.constructor &&
                                "Object" === e.constructor.name) ||
                                "function" == typeof e.toJSON))))
                      );
                    })(u.options.body)
                  ) {
                    let e = u.options.headers.get("content-type");
                    "string" != typeof u.options.body &&
                      (u.options.body =
                        "application/x-www-form-urlencoded" === e
                          ? new URLSearchParams(u.options.body).toString()
                          : JSON.stringify(u.options.body)),
                      e ||
                        u.options.headers.set(
                          "content-type",
                          "application/json"
                        ),
                      u.options.headers.has("accept") ||
                        u.options.headers.set("accept", "application/json");
                  } else
                    (("pipeTo" in u.options.body &&
                      "function" == typeof u.options.body.pipeTo) ||
                      "function" == typeof u.options.body.pipe) &&
                      !("duplex" in u.options) &&
                      (u.options.duplex = "half");
                }
                if (!u.options.signal && u.options.timeout) {
                  let e = new a();
                  (c = setTimeout(() => {
                    let t = Error(
                      "[TimeoutError]: The operation was aborted due to timeout"
                    );
                    (t.name = "TimeoutError"), (t.code = 23), e.abort(t);
                  }, u.options.timeout)),
                    (u.options.signal = e.signal);
                }
                try {
                  u.response = await n(u.request, u.options);
                } catch (e) {
                  return (
                    (u.error = e),
                    u.options.onRequestError &&
                      (await M(u, u.options.onRequestError)),
                    await o(u)
                  );
                } finally {
                  c && clearTimeout(c);
                }
                if (
                  (u.response.body || u.response._bodyInit) &&
                  !O.has(u.response.status) &&
                  "HEAD" !== u.options.method
                ) {
                  let e =
                    (u.options.parseResponse
                      ? "json"
                      : u.options.responseType) ||
                    (function (e = "") {
                      if (!e) return "json";
                      let t = e.split(";").shift() || "";
                      return T.test(t)
                        ? "json"
                        : "text/event-stream" === t
                        ? "stream"
                        : S.has(t) || t.startsWith("text/")
                        ? "text"
                        : "blob";
                    })(u.response.headers.get("content-type") || "");
                  switch (e) {
                    case "json": {
                      let e = await u.response.text(),
                        t = u.options.parseResponse || r.ZP;
                      u.response._data = t(e);
                      break;
                    }
                    case "stream":
                      u.response._data =
                        u.response.body || u.response._bodyInit;
                      break;
                    default:
                      u.response._data = await u.response[e]();
                  }
                }
                return (u.options.onResponse &&
                  (await M(u, u.options.onResponse)),
                !u.options.ignoreResponseError &&
                  u.response.status >= 400 &&
                  u.response.status < 600)
                  ? (u.options.onResponseError &&
                      (await M(u, u.options.onResponseError)),
                    await o(u))
                  : u.response;
              },
              c = async function (e, t) {
                return (await s(e, t))._data;
              };
            return (
              (c.raw = s),
              (c.native = (...e) => n(...e)),
              (c.create = (n = {}, r = {}) =>
                e({
                  ...t,
                  ...r,
                  defaults: { ...t.defaults, ...r.defaults, ...n },
                })),
              c
            );
          };
        },
      });
      var r = n(90059);
      let i = /#/g,
        a = /&/g,
        o = /\//g,
        s = /=/g,
        l = /\+/g,
        c = /%5e/gi,
        u = /%60/gi,
        d = /%7c/gi,
        p = /%20/gi;
      function f(e) {
        return encodeURI("" + ("string" == typeof e ? e : JSON.stringify(e)))
          .replace(d, "|")
          .replace(l, "%2B")
          .replace(p, "+")
          .replace(i, "%23")
          .replace(a, "%26")
          .replace(u, "`")
          .replace(c, "^")
          .replace(o, "%2F");
      }
      function h(e) {
        return f(e).replace(s, "%3D");
      }
      function m(e = "") {
        try {
          return decodeURIComponent("" + e);
        } catch {
          return "" + e;
        }
      }
      let b = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/,
        g = /^[\s\w\0+.-]{2,}:([/\\]{2})?/,
        w = /^([/\\]\s*){2,}[^/\\]/,
        y = /\/$|\/\?|\/#/,
        _ = /^\.?\//;
      function v(e, t = {}) {
        return ("boolean" == typeof t && (t = { acceptRelative: t }), t.strict)
          ? b.test(e)
          : g.test(e) || (!!t.acceptRelative && w.test(e));
      }
      let E = Symbol.for("ufo:protocolRelative");
      function A(e = "") {
        let [t = "", n = "", r = ""] = (
          e.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []
        ).splice(1);
        return { pathname: t, search: n, hash: r };
      }
      class k extends Error {
        constructor(e, t) {
          super(e, t),
            (this.name = "FetchError"),
            t?.cause && !this.cause && (this.cause = t.cause);
        }
      }
      let C = new Set(Object.freeze(["PATCH", "POST", "PUT", "DELETE"]));
      function x(e = "GET") {
        return C.has(e.toUpperCase());
      }
      let S = new Set([
          "image/svg",
          "application/xml",
          "application/xhtml",
          "application/html",
        ]),
        T = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
      async function M(e, t) {
        if (t) {
          if (Array.isArray(t)) for (let n of t) await n(e);
          else await t(e);
        }
      }
      let I = new Set([408, 409, 425, 429, 500, 502, 503, 504]),
        O = new Set([101, 204, 205, 304]);
    },
    29155: function (e, t, n) {
      "use strict";
      function r(e) {
        return (r =
          "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
            ? function (e) {
                return typeof e;
              }
            : function (e) {
                return e &&
                  "function" == typeof Symbol &&
                  e.constructor === Symbol &&
                  e !== Symbol.prototype
                  ? "symbol"
                  : typeof e;
              })(e);
      }
      n.d(t, {
        Z: function () {
          return c;
        },
      });
      var i,
        a,
        o,
        s = /^\s+/,
        l = /\s+$/;
      function c(e, t) {
        if (((t = t || {}), (e = e || "") instanceof c)) return e;
        if (!(this instanceof c)) return new c(e, t);
        var n,
          i,
          a,
          o,
          u,
          d,
          p,
          f,
          h,
          m,
          b,
          g,
          w,
          y,
          _,
          v,
          E,
          A,
          k,
          C,
          S =
            ((i = { r: 0, g: 0, b: 0 }),
            (a = 1),
            (o = null),
            (u = null),
            (d = null),
            (p = !1),
            (f = !1),
            "string" == typeof (n = e) &&
              (n = (function (e) {
                e = e.replace(s, "").replace(l, "").toLowerCase();
                var t,
                  n = !1;
                if (x[e]) (e = x[e]), (n = !0);
                else if ("transparent" == e)
                  return { r: 0, g: 0, b: 0, a: 0, format: "name" };
                return (t = L.rgb.exec(e))
                  ? { r: t[1], g: t[2], b: t[3] }
                  : (t = L.rgba.exec(e))
                  ? { r: t[1], g: t[2], b: t[3], a: t[4] }
                  : (t = L.hsl.exec(e))
                  ? { h: t[1], s: t[2], l: t[3] }
                  : (t = L.hsla.exec(e))
                  ? { h: t[1], s: t[2], l: t[3], a: t[4] }
                  : (t = L.hsv.exec(e))
                  ? { h: t[1], s: t[2], v: t[3] }
                  : (t = L.hsva.exec(e))
                  ? { h: t[1], s: t[2], v: t[3], a: t[4] }
                  : (t = L.hex8.exec(e))
                  ? {
                      r: O(t[1]),
                      g: O(t[2]),
                      b: O(t[3]),
                      a: O(t[4]) / 255,
                      format: n ? "name" : "hex8",
                    }
                  : (t = L.hex6.exec(e))
                  ? {
                      r: O(t[1]),
                      g: O(t[2]),
                      b: O(t[3]),
                      format: n ? "name" : "hex",
                    }
                  : (t = L.hex4.exec(e))
                  ? {
                      r: O(t[1] + "" + t[1]),
                      g: O(t[2] + "" + t[2]),
                      b: O(t[3] + "" + t[3]),
                      a: O(t[4] + "" + t[4]) / 255,
                      format: n ? "name" : "hex8",
                    }
                  : !!(t = L.hex3.exec(e)) && {
                      r: O(t[1] + "" + t[1]),
                      g: O(t[2] + "" + t[2]),
                      b: O(t[3] + "" + t[3]),
                      format: n ? "name" : "hex",
                    };
              })(n)),
            "object" == r(n) &&
              (R(n.r) && R(n.g) && R(n.b)
                ? ((h = n.r),
                  (m = n.g),
                  (b = n.b),
                  (i = {
                    r: 255 * M(h, 255),
                    g: 255 * M(m, 255),
                    b: 255 * M(b, 255),
                  }),
                  (p = !0),
                  (f = "%" === String(n.r).substr(-1) ? "prgb" : "rgb"))
                : R(n.h) && R(n.s) && R(n.v)
                ? ((o = D(n.s)),
                  (u = D(n.v)),
                  (g = n.h),
                  (w = o),
                  (y = u),
                  (g = 6 * M(g, 360)),
                  (w = M(w, 100)),
                  (y = M(y, 100)),
                  (_ = Math.floor(g)),
                  (v = g - _),
                  (E = y * (1 - w)),
                  (A = y * (1 - v * w)),
                  (k = y * (1 - (1 - v) * w)),
                  (i = {
                    r: 255 * [y, A, E, E, k, y][(C = _ % 6)],
                    g: 255 * [k, y, y, A, E, E][C],
                    b: 255 * [E, E, k, y, y, A][C],
                  }),
                  (p = !0),
                  (f = "hsv"))
                : R(n.h) &&
                  R(n.s) &&
                  R(n.l) &&
                  ((o = D(n.s)),
                  (d = D(n.l)),
                  (i = (function (e, t, n) {
                    var r, i, a;
                    function o(e, t, n) {
                      return (n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6)
                        ? e + (t - e) * 6 * n
                        : n < 0.5
                        ? t
                        : n < 2 / 3
                        ? e + (t - e) * (2 / 3 - n) * 6
                        : e;
                    }
                    if (
                      ((e = M(e, 360)),
                      (t = M(t, 100)),
                      (n = M(n, 100)),
                      0 === t)
                    )
                      r = i = a = n;
                    else {
                      var s = n < 0.5 ? n * (1 + t) : n + t - n * t,
                        l = 2 * n - s;
                      (r = o(l, s, e + 1 / 3)),
                        (i = o(l, s, e)),
                        (a = o(l, s, e - 1 / 3));
                    }
                    return { r: 255 * r, g: 255 * i, b: 255 * a };
                  })(n.h, o, d)),
                  (p = !0),
                  (f = "hsl")),
              n.hasOwnProperty("a") && (a = n.a)),
            (a = T(a)),
            {
              ok: p,
              format: n.format || f,
              r: Math.min(255, Math.max(i.r, 0)),
              g: Math.min(255, Math.max(i.g, 0)),
              b: Math.min(255, Math.max(i.b, 0)),
              a: a,
            });
        (this._originalInput = e),
          (this._r = S.r),
          (this._g = S.g),
          (this._b = S.b),
          (this._a = S.a),
          (this._roundA = Math.round(100 * this._a) / 100),
          (this._format = t.format || S.format),
          (this._gradientType = t.gradientType),
          this._r < 1 && (this._r = Math.round(this._r)),
          this._g < 1 && (this._g = Math.round(this._g)),
          this._b < 1 && (this._b = Math.round(this._b)),
          (this._ok = S.ok);
      }
      function u(e, t, n) {
        var r,
          i,
          a = Math.max((e = M(e, 255)), (t = M(t, 255)), (n = M(n, 255))),
          o = Math.min(e, t, n),
          s = (a + o) / 2;
        if (a == o) r = i = 0;
        else {
          var l = a - o;
          switch (((i = s > 0.5 ? l / (2 - a - o) : l / (a + o)), a)) {
            case e:
              r = (t - n) / l + (t < n ? 6 : 0);
              break;
            case t:
              r = (n - e) / l + 2;
              break;
            case n:
              r = (e - t) / l + 4;
          }
          r /= 6;
        }
        return { h: r, s: i, l: s };
      }
      function d(e, t, n) {
        var r,
          i,
          a = Math.max((e = M(e, 255)), (t = M(t, 255)), (n = M(n, 255))),
          o = Math.min(e, t, n),
          s = a - o;
        if (((i = 0 === a ? 0 : s / a), a == o)) r = 0;
        else {
          switch (a) {
            case e:
              r = (t - n) / s + (t < n ? 6 : 0);
              break;
            case t:
              r = (n - e) / s + 2;
              break;
            case n:
              r = (e - t) / s + 4;
          }
          r /= 6;
        }
        return { h: r, s: i, v: a };
      }
      function p(e, t, n, r) {
        var i = [
          U(Math.round(e).toString(16)),
          U(Math.round(t).toString(16)),
          U(Math.round(n).toString(16)),
        ];
        return r &&
          i[0].charAt(0) == i[0].charAt(1) &&
          i[1].charAt(0) == i[1].charAt(1) &&
          i[2].charAt(0) == i[2].charAt(1)
          ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
          : i.join("");
      }
      function f(e, t, n, r) {
        return [
          U(N(r)),
          U(Math.round(e).toString(16)),
          U(Math.round(t).toString(16)),
          U(Math.round(n).toString(16)),
        ].join("");
      }
      function h(e, t) {
        t = 0 === t ? 0 : t || 10;
        var n = c(e).toHsl();
        return (n.s -= t / 100), (n.s = I(n.s)), c(n);
      }
      function m(e, t) {
        t = 0 === t ? 0 : t || 10;
        var n = c(e).toHsl();
        return (n.s += t / 100), (n.s = I(n.s)), c(n);
      }
      function b(e) {
        return c(e).desaturate(100);
      }
      function g(e, t) {
        t = 0 === t ? 0 : t || 10;
        var n = c(e).toHsl();
        return (n.l += t / 100), (n.l = I(n.l)), c(n);
      }
      function w(e, t) {
        t = 0 === t ? 0 : t || 10;
        var n = c(e).toRgb();
        return (
          (n.r = Math.max(
            0,
            Math.min(255, n.r - Math.round(-((t / 100) * 255)))
          )),
          (n.g = Math.max(
            0,
            Math.min(255, n.g - Math.round(-((t / 100) * 255)))
          )),
          (n.b = Math.max(
            0,
            Math.min(255, n.b - Math.round(-((t / 100) * 255)))
          )),
          c(n)
        );
      }
      function y(e, t) {
        t = 0 === t ? 0 : t || 10;
        var n = c(e).toHsl();
        return (n.l -= t / 100), (n.l = I(n.l)), c(n);
      }
      function _(e, t) {
        var n = c(e).toHsl(),
          r = (n.h + t) % 360;
        return (n.h = r < 0 ? 360 + r : r), c(n);
      }
      function v(e) {
        var t = c(e).toHsl();
        return (t.h = (t.h + 180) % 360), c(t);
      }
      function E(e, t) {
        if (isNaN(t) || t <= 0)
          throw Error("Argument to polyad must be a positive number");
        for (var n = c(e).toHsl(), r = [c(e)], i = 360 / t, a = 1; a < t; a++)
          r.push(c({ h: (n.h + a * i) % 360, s: n.s, l: n.l }));
        return r;
      }
      function A(e) {
        var t = c(e).toHsl(),
          n = t.h;
        return [
          c(e),
          c({ h: (n + 72) % 360, s: t.s, l: t.l }),
          c({ h: (n + 216) % 360, s: t.s, l: t.l }),
        ];
      }
      function k(e, t, n) {
        (t = t || 6), (n = n || 30);
        var r = c(e).toHsl(),
          i = 360 / n,
          a = [c(e)];
        for (r.h = (r.h - ((i * t) >> 1) + 720) % 360; --t; )
          (r.h = (r.h + i) % 360), a.push(c(r));
        return a;
      }
      function C(e, t) {
        t = t || 6;
        for (
          var n = c(e).toHsv(), r = n.h, i = n.s, a = n.v, o = [], s = 1 / t;
          t--;

        )
          o.push(c({ h: r, s: i, v: a })), (a = (a + s) % 1);
        return o;
      }
      (c.prototype = {
        isDark: function () {
          return 128 > this.getBrightness();
        },
        isLight: function () {
          return !this.isDark();
        },
        isValid: function () {
          return this._ok;
        },
        getOriginalInput: function () {
          return this._originalInput;
        },
        getFormat: function () {
          return this._format;
        },
        getAlpha: function () {
          return this._a;
        },
        getBrightness: function () {
          var e = this.toRgb();
          return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3;
        },
        getLuminance: function () {
          var e,
            t,
            n,
            r = this.toRgb();
          return (
            (e = r.r / 255),
            0.2126 *
              (e <= 0.03928 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4)) +
              0.7152 *
                ((t = r.g / 255) <= 0.03928
                  ? t / 12.92
                  : Math.pow((t + 0.055) / 1.055, 2.4)) +
              0.0722 *
                ((n = r.b / 255) <= 0.03928
                  ? n / 12.92
                  : Math.pow((n + 0.055) / 1.055, 2.4))
          );
        },
        setAlpha: function (e) {
          return (
            (this._a = T(e)),
            (this._roundA = Math.round(100 * this._a) / 100),
            this
          );
        },
        toHsv: function () {
          var e = d(this._r, this._g, this._b);
          return { h: 360 * e.h, s: e.s, v: e.v, a: this._a };
        },
        toHsvString: function () {
          var e = d(this._r, this._g, this._b),
            t = Math.round(360 * e.h),
            n = Math.round(100 * e.s),
            r = Math.round(100 * e.v);
          return 1 == this._a
            ? "hsv(" + t + ", " + n + "%, " + r + "%)"
            : "hsva(" + t + ", " + n + "%, " + r + "%, " + this._roundA + ")";
        },
        toHsl: function () {
          var e = u(this._r, this._g, this._b);
          return { h: 360 * e.h, s: e.s, l: e.l, a: this._a };
        },
        toHslString: function () {
          var e = u(this._r, this._g, this._b),
            t = Math.round(360 * e.h),
            n = Math.round(100 * e.s),
            r = Math.round(100 * e.l);
          return 1 == this._a
            ? "hsl(" + t + ", " + n + "%, " + r + "%)"
            : "hsla(" + t + ", " + n + "%, " + r + "%, " + this._roundA + ")";
        },
        toHex: function (e) {
          return p(this._r, this._g, this._b, e);
        },
        toHexString: function (e) {
          return "#" + this.toHex(e);
        },
        toHex8: function (e) {
          var t, n, r, i, a;
          return (
            (t = this._r),
            (n = this._g),
            (r = this._b),
            (i = this._a),
            (a = [
              U(Math.round(t).toString(16)),
              U(Math.round(n).toString(16)),
              U(Math.round(r).toString(16)),
              U(N(i)),
            ]),
            e &&
            a[0].charAt(0) == a[0].charAt(1) &&
            a[1].charAt(0) == a[1].charAt(1) &&
            a[2].charAt(0) == a[2].charAt(1) &&
            a[3].charAt(0) == a[3].charAt(1)
              ? a[0].charAt(0) +
                a[1].charAt(0) +
                a[2].charAt(0) +
                a[3].charAt(0)
              : a.join("")
          );
        },
        toHex8String: function (e) {
          return "#" + this.toHex8(e);
        },
        toRgb: function () {
          return {
            r: Math.round(this._r),
            g: Math.round(this._g),
            b: Math.round(this._b),
            a: this._a,
          };
        },
        toRgbString: function () {
          return 1 == this._a
            ? "rgb(" +
                Math.round(this._r) +
                ", " +
                Math.round(this._g) +
                ", " +
                Math.round(this._b) +
                ")"
            : "rgba(" +
                Math.round(this._r) +
                ", " +
                Math.round(this._g) +
                ", " +
                Math.round(this._b) +
                ", " +
                this._roundA +
                ")";
        },
        toPercentageRgb: function () {
          return {
            r: Math.round(100 * M(this._r, 255)) + "%",
            g: Math.round(100 * M(this._g, 255)) + "%",
            b: Math.round(100 * M(this._b, 255)) + "%",
            a: this._a,
          };
        },
        toPercentageRgbString: function () {
          return 1 == this._a
            ? "rgb(" +
                Math.round(100 * M(this._r, 255)) +
                "%, " +
                Math.round(100 * M(this._g, 255)) +
                "%, " +
                Math.round(100 * M(this._b, 255)) +
                "%)"
            : "rgba(" +
                Math.round(100 * M(this._r, 255)) +
                "%, " +
                Math.round(100 * M(this._g, 255)) +
                "%, " +
                Math.round(100 * M(this._b, 255)) +
                "%, " +
                this._roundA +
                ")";
        },
        toName: function () {
          return 0 === this._a
            ? "transparent"
            : !(this._a < 1) && (S[p(this._r, this._g, this._b, !0)] || !1);
        },
        toFilter: function (e) {
          var t = "#" + f(this._r, this._g, this._b, this._a),
            n = t,
            r = this._gradientType ? "GradientType = 1, " : "";
          if (e) {
            var i = c(e);
            n = "#" + f(i._r, i._g, i._b, i._a);
          }
          return (
            "progid:DXImageTransform.Microsoft.gradient(" +
            r +
            "startColorstr=" +
            t +
            ",endColorstr=" +
            n +
            ")"
          );
        },
        toString: function (e) {
          var t = !!e;
          e = e || this._format;
          var n = !1,
            r = this._a < 1 && this._a >= 0;
          return !t &&
            r &&
            ("hex" === e ||
              "hex6" === e ||
              "hex3" === e ||
              "hex4" === e ||
              "hex8" === e ||
              "name" === e)
            ? "name" === e && 0 === this._a
              ? this.toName()
              : this.toRgbString()
            : ("rgb" === e && (n = this.toRgbString()),
              "prgb" === e && (n = this.toPercentageRgbString()),
              ("hex" === e || "hex6" === e) && (n = this.toHexString()),
              "hex3" === e && (n = this.toHexString(!0)),
              "hex4" === e && (n = this.toHex8String(!0)),
              "hex8" === e && (n = this.toHex8String()),
              "name" === e && (n = this.toName()),
              "hsl" === e && (n = this.toHslString()),
              "hsv" === e && (n = this.toHsvString()),
              n || this.toHexString());
        },
        clone: function () {
          return c(this.toString());
        },
        _applyModification: function (e, t) {
          var n = e.apply(null, [this].concat([].slice.call(t)));
          return (
            (this._r = n._r),
            (this._g = n._g),
            (this._b = n._b),
            this.setAlpha(n._a),
            this
          );
        },
        lighten: function () {
          return this._applyModification(g, arguments);
        },
        brighten: function () {
          return this._applyModification(w, arguments);
        },
        darken: function () {
          return this._applyModification(y, arguments);
        },
        desaturate: function () {
          return this._applyModification(h, arguments);
        },
        saturate: function () {
          return this._applyModification(m, arguments);
        },
        greyscale: function () {
          return this._applyModification(b, arguments);
        },
        spin: function () {
          return this._applyModification(_, arguments);
        },
        _applyCombination: function (e, t) {
          return e.apply(null, [this].concat([].slice.call(t)));
        },
        analogous: function () {
          return this._applyCombination(k, arguments);
        },
        complement: function () {
          return this._applyCombination(v, arguments);
        },
        monochromatic: function () {
          return this._applyCombination(C, arguments);
        },
        splitcomplement: function () {
          return this._applyCombination(A, arguments);
        },
        triad: function () {
          return this._applyCombination(E, [3]);
        },
        tetrad: function () {
          return this._applyCombination(E, [4]);
        },
      }),
        (c.fromRatio = function (e, t) {
          if ("object" == r(e)) {
            var n = {};
            for (var i in e)
              e.hasOwnProperty(i) &&
                ("a" === i ? (n[i] = e[i]) : (n[i] = D(e[i])));
            e = n;
          }
          return c(e, t);
        }),
        (c.equals = function (e, t) {
          return !!e && !!t && c(e).toRgbString() == c(t).toRgbString();
        }),
        (c.random = function () {
          return c.fromRatio({
            r: Math.random(),
            g: Math.random(),
            b: Math.random(),
          });
        }),
        (c.mix = function (e, t, n) {
          n = 0 === n ? 0 : n || 50;
          var r = c(e).toRgb(),
            i = c(t).toRgb(),
            a = n / 100;
          return c({
            r: (i.r - r.r) * a + r.r,
            g: (i.g - r.g) * a + r.g,
            b: (i.b - r.b) * a + r.b,
            a: (i.a - r.a) * a + r.a,
          });
        }),
        (c.readability = function (e, t) {
          var n = c(e),
            r = c(t);
          return (
            (Math.max(n.getLuminance(), r.getLuminance()) + 0.05) /
            (Math.min(n.getLuminance(), r.getLuminance()) + 0.05)
          );
        }),
        (c.isReadable = function (e, t, n) {
          var r,
            i,
            a,
            o,
            s,
            l = c.readability(e, t);
          switch (
            ((s = !1),
            ((i = (
              (r = (r = n) || { level: "AA", size: "small" }).level || "AA"
            ).toUpperCase()),
            (a = (r.size || "small").toLowerCase()),
            "AA" !== i && "AAA" !== i && (i = "AA"),
            "small" !== a && "large" !== a && (a = "small"),
            (o = { level: i, size: a })).level + o.size)
          ) {
            case "AAsmall":
            case "AAAlarge":
              s = l >= 4.5;
              break;
            case "AAlarge":
              s = l >= 3;
              break;
            case "AAAsmall":
              s = l >= 7;
          }
          return s;
        }),
        (c.mostReadable = function (e, t, n) {
          var r,
            i,
            a,
            o,
            s = null,
            l = 0;
          (i = (n = n || {}).includeFallbackColors),
            (a = n.level),
            (o = n.size);
          for (var u = 0; u < t.length; u++)
            (r = c.readability(e, t[u])) > l && ((l = r), (s = c(t[u])));
          return c.isReadable(e, s, { level: a, size: o }) || !i
            ? s
            : ((n.includeFallbackColors = !1),
              c.mostReadable(e, ["#fff", "#000"], n));
        });
      var x = (c.names = {
          aliceblue: "f0f8ff",
          antiquewhite: "faebd7",
          aqua: "0ff",
          aquamarine: "7fffd4",
          azure: "f0ffff",
          beige: "f5f5dc",
          bisque: "ffe4c4",
          black: "000",
          blanchedalmond: "ffebcd",
          blue: "00f",
          blueviolet: "8a2be2",
          brown: "a52a2a",
          burlywood: "deb887",
          burntsienna: "ea7e5d",
          cadetblue: "5f9ea0",
          chartreuse: "7fff00",
          chocolate: "d2691e",
          coral: "ff7f50",
          cornflowerblue: "6495ed",
          cornsilk: "fff8dc",
          crimson: "dc143c",
          cyan: "0ff",
          darkblue: "00008b",
          darkcyan: "008b8b",
          darkgoldenrod: "b8860b",
          darkgray: "a9a9a9",
          darkgreen: "006400",
          darkgrey: "a9a9a9",
          darkkhaki: "bdb76b",
          darkmagenta: "8b008b",
          darkolivegreen: "556b2f",
          darkorange: "ff8c00",
          darkorchid: "9932cc",
          darkred: "8b0000",
          darksalmon: "e9967a",
          darkseagreen: "8fbc8f",
          darkslateblue: "483d8b",
          darkslategray: "2f4f4f",
          darkslategrey: "2f4f4f",
          darkturquoise: "00ced1",
          darkviolet: "9400d3",
          deeppink: "ff1493",
          deepskyblue: "00bfff",
          dimgray: "696969",
          dimgrey: "696969",
          dodgerblue: "1e90ff",
          firebrick: "b22222",
          floralwhite: "fffaf0",
          forestgreen: "228b22",
          fuchsia: "f0f",
          gainsboro: "dcdcdc",
          ghostwhite: "f8f8ff",
          gold: "ffd700",
          goldenrod: "daa520",
          gray: "808080",
          green: "008000",
          greenyellow: "adff2f",
          grey: "808080",
          honeydew: "f0fff0",
          hotpink: "ff69b4",
          indianred: "cd5c5c",
          indigo: "4b0082",
          ivory: "fffff0",
          khaki: "f0e68c",
          lavender: "e6e6fa",
          lavenderblush: "fff0f5",
          lawngreen: "7cfc00",
          lemonchiffon: "fffacd",
          lightblue: "add8e6",
          lightcoral: "f08080",
          lightcyan: "e0ffff",
          lightgoldenrodyellow: "fafad2",
          lightgray: "d3d3d3",
          lightgreen: "90ee90",
          lightgrey: "d3d3d3",
          lightpink: "ffb6c1",
          lightsalmon: "ffa07a",
          lightseagreen: "20b2aa",
          lightskyblue: "87cefa",
          lightslategray: "789",
          lightslategrey: "789",
          lightsteelblue: "b0c4de",
          lightyellow: "ffffe0",
          lime: "0f0",
          limegreen: "32cd32",
          linen: "faf0e6",
          magenta: "f0f",
          maroon: "800000",
          mediumaquamarine: "66cdaa",
          mediumblue: "0000cd",
          mediumorchid: "ba55d3",
          mediumpurple: "9370db",
          mediumseagreen: "3cb371",
          mediumslateblue: "7b68ee",
          mediumspringgreen: "00fa9a",
          mediumturquoise: "48d1cc",
          mediumvioletred: "c71585",
          midnightblue: "191970",
          mintcream: "f5fffa",
          mistyrose: "ffe4e1",
          moccasin: "ffe4b5",
          navajowhite: "ffdead",
          navy: "000080",
          oldlace: "fdf5e6",
          olive: "808000",
          olivedrab: "6b8e23",
          orange: "ffa500",
          orangered: "ff4500",
          orchid: "da70d6",
          palegoldenrod: "eee8aa",
          palegreen: "98fb98",
          paleturquoise: "afeeee",
          palevioletred: "db7093",
          papayawhip: "ffefd5",
          peachpuff: "ffdab9",
          peru: "cd853f",
          pink: "ffc0cb",
          plum: "dda0dd",
          powderblue: "b0e0e6",
          purple: "800080",
          rebeccapurple: "663399",
          red: "f00",
          rosybrown: "bc8f8f",
          royalblue: "4169e1",
          saddlebrown: "8b4513",
          salmon: "fa8072",
          sandybrown: "f4a460",
          seagreen: "2e8b57",
          seashell: "fff5ee",
          sienna: "a0522d",
          silver: "c0c0c0",
          skyblue: "87ceeb",
          slateblue: "6a5acd",
          slategray: "708090",
          slategrey: "708090",
          snow: "fffafa",
          springgreen: "00ff7f",
          steelblue: "4682b4",
          tan: "d2b48c",
          teal: "008080",
          thistle: "d8bfd8",
          tomato: "ff6347",
          turquoise: "40e0d0",
          violet: "ee82ee",
          wheat: "f5deb3",
          white: "fff",
          whitesmoke: "f5f5f5",
          yellow: "ff0",
          yellowgreen: "9acd32",
        }),
        S = (c.hexNames = (function (e) {
          var t = {};
          for (var n in e) e.hasOwnProperty(n) && (t[e[n]] = n);
          return t;
        })(x));
      function T(e) {
        return (isNaN((e = parseFloat(e))) || e < 0 || e > 1) && (e = 1), e;
      }
      function M(e, t) {
        "string" == typeof (n = e) &&
          -1 != n.indexOf(".") &&
          1 === parseFloat(n) &&
          (e = "100%");
        var n,
          r,
          i = "string" == typeof (r = e) && -1 != r.indexOf("%");
        return ((e = Math.min(t, Math.max(0, parseFloat(e)))),
        i && (e = parseInt(e * t, 10) / 100),
        1e-6 > Math.abs(e - t))
          ? 1
          : (e % t) / parseFloat(t);
      }
      function I(e) {
        return Math.min(1, Math.max(0, e));
      }
      function O(e) {
        return parseInt(e, 16);
      }
      function U(e) {
        return 1 == e.length ? "0" + e : "" + e;
      }
      function D(e) {
        return e <= 1 && (e = 100 * e + "%"), e;
      }
      function N(e) {
        return Math.round(255 * parseFloat(e)).toString(16);
      }
      var L =
        ((a =
          "[\\s|\\(]+(" +
          (i = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)") +
          ")[,|\\s]+(" +
          i +
          ")[,|\\s]+(" +
          i +
          ")\\s*\\)?"),
        (o =
          "[\\s|\\(]+(" +
          i +
          ")[,|\\s]+(" +
          i +
          ")[,|\\s]+(" +
          i +
          ")[,|\\s]+(" +
          i +
          ")\\s*\\)?"),
        {
          CSS_UNIT: new RegExp(i),
          rgb: RegExp("rgb" + a),
          rgba: RegExp("rgba" + o),
          hsl: RegExp("hsl" + a),
          hsla: RegExp("hsla" + o),
          hsv: RegExp("hsv" + a),
          hsva: RegExp("hsva" + o),
          hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
          hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
          hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
          hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
        });
      function R(e) {
        return !!L.CSS_UNIT.exec(e);
      }
    },
    10052: function (e, t, n) {
      "use strict";
      n.d(t, {
        b: function () {
          return i;
        },
      });
      var r = n(81544);
      class i extends r.G {
        constructor({ address: e }) {
          super(`Address "${e}" is invalid.`, {
            metaMessages: [
              "- Address must be a hex value of 20 bytes (40 hex characters).",
              "- Address must match its checksum counterpart.",
            ],
            name: "InvalidAddressError",
          });
        }
      }
    },
    81544: function (e, t, n) {
      "use strict";
      n.d(t, {
        G: function () {
          return a;
        },
      });
      let r = "2.46.3",
        i = {
          getDocsUrl: ({ docsBaseUrl: e, docsPath: t = "", docsSlug: n }) =>
            t ? `${e ?? "https://viem.sh"}${t}${n ? `#${n}` : ""}` : void 0,
          version: `viem@${r}`,
        };
      class a extends Error {
        constructor(e, t = {}) {
          let n =
              t.cause instanceof a
                ? t.cause.details
                : t.cause?.message
                ? t.cause.message
                : t.details,
            o = (t.cause instanceof a && t.cause.docsPath) || t.docsPath,
            s = i.getDocsUrl?.({ ...t, docsPath: o });
          super(
            [
              e || "An error occurred.",
              "",
              ...(t.metaMessages ? [...t.metaMessages, ""] : []),
              ...(s ? [`Docs: ${s}`] : []),
              ...(n ? [`Details: ${n}`] : []),
              ...(i.version ? [`Version: ${i.version}`] : []),
            ].join("\n"),
            t.cause ? { cause: t.cause } : void 0
          ),
            Object.defineProperty(this, "details", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "docsPath", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "metaMessages", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "shortMessage", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "version", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "BaseError",
            }),
            (this.details = n),
            (this.docsPath = o),
            (this.metaMessages = t.metaMessages),
            (this.name = t.name ?? this.name),
            (this.shortMessage = e),
            (this.version = r);
        }
        walk(e) {
          return (function e(t, n) {
            return n?.(t)
              ? t
              : t && "object" == typeof t && "cause" in t && void 0 !== t.cause
              ? e(t.cause, n)
              : n
              ? null
              : t;
          })(this, e);
        }
      }
    },
    47116: function (e, t, n) {
      "use strict";
      n.d(t, {
        $s: function () {
          return a;
        },
        W_: function () {
          return o;
        },
        mV: function () {
          return i;
        },
      });
      var r = n(81544);
      class i extends r.G {
        constructor({ offset: e, position: t, size: n }) {
          super(
            `Slice ${
              "start" === t ? "starting" : "ending"
            } at offset "${e}" is out-of-bounds (size: ${n}).`,
            { name: "SliceOffsetOutOfBoundsError" }
          );
        }
      }
      class a extends r.G {
        constructor({ size: e, targetSize: t, type: n }) {
          super(
            `${n.charAt(0).toUpperCase()}${n
              .slice(1)
              .toLowerCase()} size (${e}) exceeds padding size (${t}).`,
            { name: "SizeExceedsPaddingSizeError" }
          );
        }
      }
      class o extends r.G {
        constructor({ size: e, targetSize: t, type: n }) {
          super(
            `${n.charAt(0).toUpperCase()}${n
              .slice(1)
              .toLowerCase()} is expected to be ${t} ${n} long, but is ${e} ${n} long.`,
            { name: "InvalidBytesLengthError" }
          );
        }
      }
    },
    63152: function (e, t, n) {
      "use strict";
      n.d(t, {
        Cd: function () {
          return o;
        },
        J5: function () {
          return i;
        },
        M6: function () {
          return s;
        },
        yr: function () {
          return a;
        },
      });
      var r = n(81544);
      class i extends r.G {
        constructor({ max: e, min: t, signed: n, size: r, value: i }) {
          super(
            `Number "${i}" is not in safe ${
              r ? `${8 * r}-bit ${n ? "signed" : "unsigned"} ` : ""
            }integer range ${e ? `(${t} to ${e})` : `(above ${t})`}`,
            { name: "IntegerOutOfRangeError" }
          );
        }
      }
      class a extends r.G {
        constructor(e) {
          super(
            `Bytes value "${e}" is not a valid boolean. The bytes array must contain a single byte of either a 0 or 1 value.`,
            { name: "InvalidBytesBooleanError" }
          );
        }
      }
      class o extends r.G {
        constructor(e) {
          super(
            `Hex value "${e}" is not a valid boolean. The hex value must be "0x0" (false) or "0x1" (true).`,
            { name: "InvalidHexBooleanError" }
          );
        }
      }
      class s extends r.G {
        constructor({ givenSize: e, maxSize: t }) {
          super(`Size cannot exceed ${t} bytes. Given size: ${e} bytes.`, {
            name: "SizeOverflowError",
          });
        }
      }
    },
    31669: function (e, t, n) {
      "use strict";
      n.d(t, {
        K: function () {
          return u;
        },
        x: function () {
          return c;
        },
      });
      var r = n(10052),
        i = n(44659),
        a = n(13169),
        o = n(82061),
        s = n(4012);
      let l = new o.k(8192);
      function c(e, t) {
        if (l.has(`${e}.${t}`)) return l.get(`${e}.${t}`);
        let n = t ? `${t}${e.toLowerCase()}` : e.substring(2).toLowerCase(),
          r = (0, a.w)((0, i.qX)(n), "bytes"),
          o = (t ? n.substring(`${t}0x`.length) : n).split("");
        for (let e = 0; e < 40; e += 2)
          r[e >> 1] >> 4 >= 8 && o[e] && (o[e] = o[e].toUpperCase()),
            (15 & r[e >> 1]) >= 8 &&
              o[e + 1] &&
              (o[e + 1] = o[e + 1].toUpperCase());
        let s = `0x${o.join("")}`;
        return l.set(`${e}.${t}`, s), s;
      }
      function u(e, t) {
        if (!(0, s.U)(e, { strict: !1 })) throw new r.b({ address: e });
        return c(e, t);
      }
    },
    4012: function (e, t, n) {
      "use strict";
      n.d(t, {
        U: function () {
          return s;
        },
      });
      var r = n(82061),
        i = n(31669);
      let a = /^0x[a-fA-F0-9]{40}$/,
        o = new r.k(8192);
      function s(e, t) {
        let { strict: n = !0 } = t ?? {},
          r = `${e}.${n}`;
        if (o.has(r)) return o.get(r);
        let s =
          !!a.test(e) && (e.toLowerCase() === e || !n || (0, i.x)(e) === e);
        return o.set(r, s), s;
      }
    },
    93610: function (e, t, n) {
      "use strict";
      function r(e, { strict: t = !0 } = {}) {
        return (
          !!e &&
          "string" == typeof e &&
          (t ? /^0x[0-9a-fA-F]*$/.test(e) : e.startsWith("0x"))
        );
      }
      n.d(t, {
        v: function () {
          return r;
        },
      });
    },
    8796: function (e, t, n) {
      "use strict";
      n.d(t, {
        gc: function () {
          return a;
        },
        vk: function () {
          return i;
        },
      });
      var r = n(47116);
      function i(e, { dir: t, size: n = 32 } = {}) {
        return "string" == typeof e
          ? a(e, { dir: t, size: n })
          : (function (e, { dir: t, size: n = 32 } = {}) {
              if (null === n) return e;
              if (e.length > n)
                throw new r.$s({
                  size: e.length,
                  targetSize: n,
                  type: "bytes",
                });
              let i = new Uint8Array(n);
              for (let r = 0; r < n; r++) {
                let a = "right" === t;
                i[a ? r : n - r - 1] = e[a ? r : e.length - r - 1];
              }
              return i;
            })(e, { dir: t, size: n });
      }
      function a(e, { dir: t, size: n = 32 } = {}) {
        if (null === n) return e;
        let i = e.replace("0x", "");
        if (i.length > 2 * n)
          throw new r.$s({
            size: Math.ceil(i.length / 2),
            targetSize: n,
            type: "hex",
          });
        return `0x${i["right" === t ? "padEnd" : "padStart"](2 * n, "0")}`;
      }
    },
    20556: function (e, t, n) {
      "use strict";
      n.d(t, {
        d: function () {
          return i;
        },
      });
      var r = n(93610);
      function i(e) {
        return (0, r.v)(e, { strict: !1 })
          ? Math.ceil((e.length - 2) / 2)
          : e.length;
      }
    },
    36826: function (e, t, n) {
      "use strict";
      function r(e, { dir: t = "left" } = {}) {
        let n = "string" == typeof e ? e.replace("0x", "") : e,
          r = 0;
        for (
          let e = 0;
          e < n.length - 1 &&
          "0" === n["left" === t ? e : n.length - e - 1].toString();
          e++
        )
          r++;
        return ((n = "left" === t ? n.slice(r) : n.slice(0, n.length - r)),
        "string" == typeof e)
          ? (1 === n.length && "right" === t && (n = `${n}0`),
            `0x${n.length % 2 == 1 ? `0${n}` : n}`)
          : n;
      }
      n.d(t, {
        f: function () {
          return r;
        },
      });
    },
    72932: function (e, t, n) {
      "use strict";
      n.d(t, {
        XA: function () {
          return c;
        },
        Yf: function () {
          return s;
        },
        ly: function () {
          return u;
        },
        rR: function () {
          return d;
        },
        y_: function () {
          return l;
        },
      });
      var r = n(63152),
        i = n(20556),
        a = n(36826),
        o = n(44659);
      function s(e, { size: t }) {
        if ((0, i.d)(e) > t)
          throw new r.M6({ givenSize: (0, i.d)(e), maxSize: t });
      }
      function l(e, t = {}) {
        let { signed: n } = t;
        t.size && s(e, { size: t.size });
        let r = BigInt(e);
        if (!n) return r;
        let i = (e.length - 2) / 2;
        return r <= (1n << (8n * BigInt(i) - 1n)) - 1n
          ? r
          : r - BigInt(`0x${"f".padStart(2 * i, "f")}`) - 1n;
      }
      function c(e, t = {}) {
        let n = e;
        if (
          (t.size && (s(n, { size: t.size }), (n = (0, a.f)(n))),
          "0x00" === (0, a.f)(n))
        )
          return !1;
        if ("0x01" === (0, a.f)(n)) return !0;
        throw new r.Cd(n);
      }
      function u(e, t = {}) {
        let n = l(e, t),
          i = Number(n);
        if (!Number.isSafeInteger(i))
          throw new r.J5({
            max: `${Number.MAX_SAFE_INTEGER}`,
            min: `${Number.MIN_SAFE_INTEGER}`,
            signed: t.signed,
            size: t.size,
            value: `${n}n`,
          });
        return i;
      }
      function d(e, t = {}) {
        let n = (0, o.nr)(e);
        return (
          t.size &&
            (s(n, { size: t.size }), (n = (0, a.f)(n, { dir: "right" }))),
          new TextDecoder().decode(n)
        );
      }
    },
    44659: function (e, t, n) {
      "use strict";
      n.d(t, {
        O0: function () {
          return c;
        },
        nr: function () {
          return p;
        },
        qX: function () {
          return f;
        },
      });
      var r = n(81544),
        i = n(93610),
        a = n(8796),
        o = n(72932),
        s = n(59455);
      let l = new TextEncoder();
      function c(e, t = {}) {
        return "number" == typeof e || "bigint" == typeof e
          ? p((0, s.eC)(e, t))
          : "boolean" == typeof e
          ? (function (e, t = {}) {
              let n = new Uint8Array(1);
              return ((n[0] = Number(e)), "number" == typeof t.size)
                ? ((0, o.Yf)(n, { size: t.size }),
                  (0, a.vk)(n, { size: t.size }))
                : n;
            })(e, t)
          : (0, i.v)(e)
          ? p(e, t)
          : f(e, t);
      }
      let u = { zero: 48, nine: 57, A: 65, F: 70, a: 97, f: 102 };
      function d(e) {
        return e >= u.zero && e <= u.nine
          ? e - u.zero
          : e >= u.A && e <= u.F
          ? e - (u.A - 10)
          : e >= u.a && e <= u.f
          ? e - (u.a - 10)
          : void 0;
      }
      function p(e, t = {}) {
        let n = e;
        t.size &&
          ((0, o.Yf)(n, { size: t.size }),
          (n = (0, a.vk)(n, { dir: "right", size: t.size })));
        let i = n.slice(2);
        i.length % 2 && (i = `0${i}`);
        let s = i.length / 2,
          l = new Uint8Array(s);
        for (let e = 0, t = 0; e < s; e++) {
          let n = d(i.charCodeAt(t++)),
            a = d(i.charCodeAt(t++));
          if (void 0 === n || void 0 === a)
            throw new r.G(
              `Invalid byte sequence ("${i[t - 2]}${i[t - 1]}" in "${i}").`
            );
          l[e] = 16 * n + a;
        }
        return l;
      }
      function f(e, t = {}) {
        let n = l.encode(e);
        return "number" == typeof t.size
          ? ((0, o.Yf)(n, { size: t.size }),
            (0, a.vk)(n, { dir: "right", size: t.size }))
          : n;
      }
    },
    59455: function (e, t, n) {
      "use strict";
      n.d(t, {
        $G: function () {
          return p;
        },
        C4: function () {
          return l;
        },
        NC: function () {
          return s;
        },
        ci: function () {
          return c;
        },
        eC: function () {
          return u;
        },
      });
      var r = n(63152),
        i = n(8796),
        a = n(72932);
      let o = Array.from({ length: 256 }, (e, t) =>
        t.toString(16).padStart(2, "0")
      );
      function s(e, t = {}) {
        return "number" == typeof e || "bigint" == typeof e
          ? u(e, t)
          : "string" == typeof e
          ? p(e, t)
          : "boolean" == typeof e
          ? l(e, t)
          : c(e, t);
      }
      function l(e, t = {}) {
        let n = `0x${Number(e)}`;
        return "number" == typeof t.size
          ? ((0, a.Yf)(n, { size: t.size }), (0, i.vk)(n, { size: t.size }))
          : n;
      }
      function c(e, t = {}) {
        let n = "";
        for (let t = 0; t < e.length; t++) n += o[e[t]];
        let r = `0x${n}`;
        return "number" == typeof t.size
          ? ((0, a.Yf)(r, { size: t.size }),
            (0, i.vk)(r, { dir: "right", size: t.size }))
          : r;
      }
      function u(e, t = {}) {
        let n;
        let { signed: a, size: o } = t,
          s = BigInt(e);
        o
          ? (n = a
              ? (1n << (8n * BigInt(o) - 1n)) - 1n
              : 2n ** (8n * BigInt(o)) - 1n)
          : "number" == typeof e && (n = BigInt(Number.MAX_SAFE_INTEGER));
        let l = "bigint" == typeof n && a ? -n - 1n : 0;
        if ((n && s > n) || s < l) {
          let t = "bigint" == typeof e ? "n" : "";
          throw new r.J5({
            max: n ? `${n}${t}` : void 0,
            min: `${l}${t}`,
            signed: a,
            size: o,
            value: `${e}${t}`,
          });
        }
        let c = `0x${(a && s < 0
          ? (1n << BigInt(8 * o)) + BigInt(s)
          : s
        ).toString(16)}`;
        return o ? (0, i.vk)(c, { size: o }) : c;
      }
      let d = new TextEncoder();
      function p(e, t = {}) {
        return c(d.encode(e), t);
      }
    },
    13169: function (e, t, n) {
      "use strict";
      n.d(t, {
        w: function () {
          return s;
        },
      });
      var r = n(52250),
        i = n(93610),
        a = n(44659),
        o = n(59455);
      function s(e, t) {
        let n = (0, r.fr)((0, i.v)(e, { strict: !1 }) ? (0, a.O0)(e) : e);
        return "bytes" === (t || "hex") ? n : (0, o.NC)(n);
      }
    },
    82061: function (e, t, n) {
      "use strict";
      n.d(t, {
        k: function () {
          return r;
        },
      });
      class r extends Map {
        constructor(e) {
          super(),
            Object.defineProperty(this, "maxSize", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.maxSize = e);
        }
        get(e) {
          let t = super.get(e);
          return (
            super.has(e) && void 0 !== t && (this.delete(e), super.set(e, t)), t
          );
        }
        set(e, t) {
          if ((super.set(e, t), this.maxSize && this.size > this.maxSize)) {
            let e = this.keys().next().value;
            e && this.delete(e);
          }
          return this;
        }
      }
    },
    42802: function (e, t, n) {
      "use strict";
      n.d(t, {
        $p: function () {
          return d;
        },
        EP: function () {
          return p;
        },
        FL: function () {
          return u;
        },
        Fn: function () {
          return w;
        },
        IH: function () {
          return b;
        },
        Iq: function () {
          return s;
        },
        NI: function () {
          return o;
        },
        Ou: function () {
          return c;
        },
        SD: function () {
          return h;
        },
        Vl: function () {
          return a;
        },
        Xb: function () {
          return y;
        },
        ac: function () {
          return g;
        },
        gm: function () {
          return f;
        },
        m_: function () {
          return l;
        },
        mk: function () {
          return m;
        },
        pp: function () {
          return E;
        },
        u8: function () {
          return _;
        },
        zP: function () {
          return v;
        },
      });
      let r = BigInt(4294967296 - 1),
        i = BigInt(32);
      function a(e, t = !1) {
        let n = e.length,
          a = new Uint32Array(n),
          o = new Uint32Array(n);
        for (let s = 0; s < n; s++) {
          let { h: n, l } = (function (e, t = !1) {
            return t
              ? { h: Number(e & r), l: Number((e >> i) & r) }
              : { h: 0 | Number((e >> i) & r), l: 0 | Number(e & r) };
          })(e[s], t);
          [a[s], o[s]] = [n, l];
        }
        return [a, o];
      }
      let o = (e, t, n) => e >>> n,
        s = (e, t, n) => (e << (32 - n)) | (t >>> n),
        l = (e, t, n) => (e >>> n) | (t << (32 - n)),
        c = (e, t, n) => (e << (32 - n)) | (t >>> n),
        u = (e, t, n) => (e << (64 - n)) | (t >>> (n - 32)),
        d = (e, t, n) => (e >>> (n - 32)) | (t << (64 - n)),
        p = (e, t, n) => (e << n) | (t >>> (32 - n)),
        f = (e, t, n) => (t << n) | (e >>> (32 - n)),
        h = (e, t, n) => (t << (n - 32)) | (e >>> (64 - n)),
        m = (e, t, n) => (e << (n - 32)) | (t >>> (64 - n));
      function b(e, t, n, r) {
        let i = (t >>> 0) + (r >>> 0);
        return { h: (e + n + ((i / 4294967296) | 0)) | 0, l: 0 | i };
      }
      let g = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0),
        w = (e, t, n, r) => (t + n + r + ((e / 4294967296) | 0)) | 0,
        y = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0),
        _ = (e, t, n, r, i) => (t + n + r + i + ((e / 4294967296) | 0)) | 0,
        v = (e, t, n, r, i) =>
          (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (i >>> 0),
        E = (e, t, n, r, i, a) =>
          (t + n + r + i + a + ((e / 4294967296) | 0)) | 0;
    },
    52250: function (e, t, n) {
      "use strict";
      n.d(t, {
        fr: function () {
          return _;
        },
      });
      var r = n(42802),
        i = n(61714);
      let a = BigInt(0),
        o = BigInt(1),
        s = BigInt(2),
        l = BigInt(7),
        c = BigInt(256),
        u = BigInt(113),
        d = [],
        p = [],
        f = [];
      for (let e = 0, t = o, n = 1, r = 0; e < 24; e++) {
        ([n, r] = [r, (2 * n + 3 * r) % 5]),
          d.push(2 * (5 * r + n)),
          p.push((((e + 1) * (e + 2)) / 2) % 64);
        let i = a;
        for (let e = 0; e < 7; e++)
          (t = ((t << o) ^ ((t >> l) * u)) % c) & s &&
            (i ^= o << ((o << BigInt(e)) - o));
        f.push(i);
      }
      let h = (0, r.Vl)(f, !0),
        m = h[0],
        b = h[1],
        g = (e, t, n) => (n > 32 ? (0, r.SD)(e, t, n) : (0, r.EP)(e, t, n)),
        w = (e, t, n) => (n > 32 ? (0, r.mk)(e, t, n) : (0, r.gm)(e, t, n));
      class y extends i.kb {
        constructor(e, t, n, r = !1, a = 24) {
          if (
            (super(),
            (this.pos = 0),
            (this.posOut = 0),
            (this.finished = !1),
            (this.destroyed = !1),
            (this.enableXOF = !1),
            (this.blockLen = e),
            (this.suffix = t),
            (this.outputLen = n),
            (this.enableXOF = r),
            (this.rounds = a),
            (0, i.k8)(n),
            !(0 < e && e < 200))
          )
            throw Error("only keccak-f1600 function is supported");
          (this.state = new Uint8Array(200)),
            (this.state32 = (0, i.Jq)(this.state));
        }
        clone() {
          return this._cloneInto();
        }
        keccak() {
          (0, i.Ux)(this.state32),
            (function (e, t = 24) {
              let n = new Uint32Array(10);
              for (let r = 24 - t; r < 24; r++) {
                for (let t = 0; t < 10; t++)
                  n[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
                for (let t = 0; t < 10; t += 2) {
                  let r = (t + 8) % 10,
                    i = (t + 2) % 10,
                    a = n[i],
                    o = n[i + 1],
                    s = g(a, o, 1) ^ n[r],
                    l = w(a, o, 1) ^ n[r + 1];
                  for (let n = 0; n < 50; n += 10)
                    (e[t + n] ^= s), (e[t + n + 1] ^= l);
                }
                let t = e[2],
                  i = e[3];
                for (let n = 0; n < 24; n++) {
                  let r = p[n],
                    a = g(t, i, r),
                    o = w(t, i, r),
                    s = d[n];
                  (t = e[s]), (i = e[s + 1]), (e[s] = a), (e[s + 1] = o);
                }
                for (let t = 0; t < 50; t += 10) {
                  for (let r = 0; r < 10; r++) n[r] = e[t + r];
                  for (let r = 0; r < 10; r++)
                    e[t + r] ^= ~n[(r + 2) % 10] & n[(r + 4) % 10];
                }
                (e[0] ^= m[r]), (e[1] ^= b[r]);
              }
              (0, i.ru)(n);
            })(this.state32, this.rounds),
            (0, i.Ux)(this.state32),
            (this.posOut = 0),
            (this.pos = 0);
        }
        update(e) {
          (0, i.$h)(this), (e = (0, i.O0)(e)), (0, i.gk)(e);
          let { blockLen: t, state: n } = this,
            r = e.length;
          for (let i = 0; i < r; ) {
            let a = Math.min(t - this.pos, r - i);
            for (let t = 0; t < a; t++) n[this.pos++] ^= e[i++];
            this.pos === t && this.keccak();
          }
          return this;
        }
        finish() {
          if (this.finished) return;
          this.finished = !0;
          let { state: e, suffix: t, pos: n, blockLen: r } = this;
          (e[n] ^= t),
            (128 & t) != 0 && n === r - 1 && this.keccak(),
            (e[r - 1] ^= 128),
            this.keccak();
        }
        writeInto(e) {
          (0, i.$h)(this, !1), (0, i.gk)(e), this.finish();
          let t = this.state,
            { blockLen: n } = this;
          for (let r = 0, i = e.length; r < i; ) {
            this.posOut >= n && this.keccak();
            let a = Math.min(n - this.posOut, i - r);
            e.set(t.subarray(this.posOut, this.posOut + a), r),
              (this.posOut += a),
              (r += a);
          }
          return e;
        }
        xofInto(e) {
          if (!this.enableXOF)
            throw Error("XOF is not possible for this instance");
          return this.writeInto(e);
        }
        xof(e) {
          return (0, i.k8)(e), this.xofInto(new Uint8Array(e));
        }
        digestInto(e) {
          if (((0, i.eB)(e, this), this.finished))
            throw Error("digest() was already called");
          return this.writeInto(e), this.destroy(), e;
        }
        digest() {
          return this.digestInto(new Uint8Array(this.outputLen));
        }
        destroy() {
          (this.destroyed = !0), (0, i.ru)(this.state);
        }
        _cloneInto(e) {
          let {
            blockLen: t,
            suffix: n,
            outputLen: r,
            rounds: i,
            enableXOF: a,
          } = this;
          return (
            e || (e = new y(t, n, r, a, i)),
            e.state32.set(this.state32),
            (e.pos = this.pos),
            (e.posOut = this.posOut),
            (e.finished = this.finished),
            (e.rounds = i),
            (e.suffix = n),
            (e.outputLen = r),
            (e.enableXOF = a),
            (e.destroyed = this.destroyed),
            e
          );
        }
      }
      let _ = (0, i.V1)(() => new y(136, 1, 32));
    },
    61714: function (e, t, n) {
      "use strict";
      n.d(t, {
        kb: function () {
          return b;
        },
        gk: function () {
          return a;
        },
        $h: function () {
          return s;
        },
        z3: function () {
          return o;
        },
        k8: function () {
          return i;
        },
        eB: function () {
          return l;
        },
        ru: function () {
          return u;
        },
        eV: function () {
          return m;
        },
        V1: function () {
          return g;
        },
        GL: function () {
          return d;
        },
        O6: function () {
          return w;
        },
        np: function () {
          return p;
        },
        Ux: function () {
          return f;
        },
        O0: function () {
          return h;
        },
        Jq: function () {
          return c;
        },
      });
      let r =
        "object" == typeof globalThis && "crypto" in globalThis
          ? globalThis.crypto
          : void 0;
      function i(e) {
        if (!Number.isSafeInteger(e) || e < 0)
          throw Error("positive integer expected, got " + e);
      }
      function a(e, ...t) {
        if (
          !(
            e instanceof Uint8Array ||
            (ArrayBuffer.isView(e) && "Uint8Array" === e.constructor.name)
          )
        )
          throw Error("Uint8Array expected");
        if (t.length > 0 && !t.includes(e.length))
          throw Error(
            "Uint8Array expected of length " + t + ", got length=" + e.length
          );
      }
      function o(e) {
        if ("function" != typeof e || "function" != typeof e.create)
          throw Error("Hash should be wrapped by utils.createHasher");
        i(e.outputLen), i(e.blockLen);
      }
      function s(e, t = !0) {
        if (e.destroyed) throw Error("Hash instance has been destroyed");
        if (t && e.finished)
          throw Error("Hash#digest() has already been called");
      }
      function l(e, t) {
        a(e);
        let n = t.outputLen;
        if (e.length < n)
          throw Error(
            "digestInto() expects output buffer of length at least " + n
          );
      }
      function c(e) {
        return new Uint32Array(
          e.buffer,
          e.byteOffset,
          Math.floor(e.byteLength / 4)
        );
      }
      function u(...e) {
        for (let t = 0; t < e.length; t++) e[t].fill(0);
      }
      function d(e) {
        return new DataView(e.buffer, e.byteOffset, e.byteLength);
      }
      function p(e, t) {
        return (e << (32 - t)) | (e >>> t);
      }
      let f =
        68 === new Uint8Array(new Uint32Array([287454020]).buffer)[0]
          ? (e) => e
          : function (e) {
              for (let n = 0; n < e.length; n++) {
                var t;
                e[n] =
                  (((t = e[n]) << 24) & 4278190080) |
                  ((t << 8) & 16711680) |
                  ((t >>> 8) & 65280) |
                  ((t >>> 24) & 255);
              }
              return e;
            };
      function h(e) {
        return (
          "string" == typeof e &&
            (e = (function (e) {
              if ("string" != typeof e) throw Error("string expected");
              return new Uint8Array(new TextEncoder().encode(e));
            })(e)),
          a(e),
          e
        );
      }
      function m(...e) {
        let t = 0;
        for (let n = 0; n < e.length; n++) {
          let r = e[n];
          a(r), (t += r.length);
        }
        let n = new Uint8Array(t);
        for (let t = 0, r = 0; t < e.length; t++) {
          let i = e[t];
          n.set(i, r), (r += i.length);
        }
        return n;
      }
      class b {}
      function g(e) {
        let t = (t) => e().update(h(t)).digest(),
          n = e();
        return (
          (t.outputLen = n.outputLen),
          (t.blockLen = n.blockLen),
          (t.create = () => e()),
          t
        );
      }
      function w(e = 32) {
        if (r && "function" == typeof r.getRandomValues)
          return r.getRandomValues(new Uint8Array(e));
        if (r && "function" == typeof r.randomBytes)
          return Uint8Array.from(r.randomBytes(e));
        throw Error("crypto.getRandomValues must be defined");
      }
    },
  },
]);
