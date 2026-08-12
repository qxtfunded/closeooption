! function(t) {
    function e(t, e, i, n) {
        var r, s, a, o, l, u, f, _ = e && e.ownerDocument,
            d = e ? e.nodeType : 9;
        if (i = i || [], "string" != typeof t || !t || 1 !== d && 9 !== d && 11 !== d) return i;
        if (!n && ((e ? e.ownerDocument || e : z) !== A && C(e), e = e || A, Y)) {
            if (11 !== d && (l = mt.exec(t)))
                if (r = l[1]) {
                    if (9 === d) {
                        if (!(a = e.getElementById(r))) return i;
                        if (a.id === r) return i.push(a), i
                    } else if (_ && (a = _.getElementById(r)) && E(e, a) && a.id === r) return i.push(a), i
                } else {
                    if (l[2]) return Q.apply(i, e.getElementsByTagName(t)), i;
                    if ((r = l[3]) && T.getElementsByClassName && e.getElementsByClassName) return Q.apply(i, e.getElementsByClassName(r)), i
                }
            if (T.qsa && !j[t + " "] && (!N || !N.test(t))) {
                if (1 !== d) _ = e, f = t;
                else if ("object" !== e.nodeName.toLowerCase()) {
                    for ((o = e.getAttribute("id")) ? o = o.replace(Tt, wt) : e.setAttribute("id", o = I), s = (u = S(t)).length; s--;) u[s] = "#" + o + " " + c(u[s]);
                    f = u.join(","), _ = gt.test(t) && h(e.parentNode) || e
                }
                if (f) try {
                    return Q.apply(i, _.querySelectorAll(f)), i
                } catch (e) {
                    j(t)
                } finally {
                    o === I && e.removeAttribute("id")
                }
            }
        }
        return D(t.replace(at, "$1"), e, i, n)
    }

    function i() {
        function t(i, n) {
            return e.push(i + " ") > w.cacheLength && delete t[e.shift()], t[i + " "] = n
        }
        var e = [];
        return t
    }

    function n(t) {
        return t[I] = !0, t
    }

    function r(t) {
        var e = A.createElement("fieldset");
        try {
            return !!t(e)
        } catch (t) {
            return !1
        } finally {
            e.parentNode && e.parentNode.removeChild(e), e = null
        }
    }

    function s(t, e) {
        for (var i = t.split("|"), n = i.length; n--;) w.attrHandle[i[n]] = e
    }

    function a(t, e) {
        var i = e && t,
            n = i && 1 === t.nodeType && 1 === e.nodeType && t.sourceIndex - e.sourceIndex;
        if (n) return n;
        if (i)
            for (; i = i.nextSibling;)
                if (i === e) return -1;
        return t ? 1 : -1
    }

    function o(t) {
        return function(e) {
            return "form" in e ? e.parentNode && !1 === e.disabled ? "label" in e ? "label" in e.parentNode ? e.parentNode.disabled === t : e.disabled === t : e.isDisabled === t || e.isDisabled !== !t && bt(e) === t : e.disabled === t : "label" in e && e.disabled === t
        }
    }

    function l(t) {
        return n(function(e) {
            return e = +e, n(function(i, n) {
                for (var r, s = t([], i.length, e), a = s.length; a--;) i[r = s[a]] && (i[r] = !(n[r] = i[r]))
            })
        })
    }

    function h(t) {
        return t && void 0 !== t.getElementsByTagName && t
    }

    function u() {}

    function c(t) {
        for (var e = 0, i = t.length, n = ""; e < i; e++) n += t[e].value;
        return n
    }

    function f(t, e, i) {
        var n = e.dir,
            r = e.next,
            s = r || n,
            a = i && "parentNode" === s,
            o = X++;
        return e.first ? function(e, i, r) {
            for (; e = e[n];)
                if (1 === e.nodeType || a) return t(e, i, r);
            return !1
        } : function(e, i, l) {
            var h, u, c, f = [U, o];
            if (l) {
                for (; e = e[n];)
                    if ((1 === e.nodeType || a) && t(e, i, l)) return !0
            } else
                for (; e = e[n];)
                    if (1 === e.nodeType || a)
                        if (c = e[I] || (e[I] = {}), u = c[e.uniqueID] || (c[e.uniqueID] = {}), r && r === e.nodeName.toLowerCase()) e = e[n] || e;
                        else {
                            if ((h = u[s]) && h[0] === U && h[1] === o) return f[2] = h[2];
                            if (u[s] = f, f[2] = t(e, i, l)) return !0
                        } return !1
        }
    }

    function _(t) {
        return t.length > 1 ? function(e, i, n) {
            for (var r = t.length; r--;)
                if (!t[r](e, i, n)) return !1;
            return !0
        } : t[0]
    }

    function d(t, i, n) {
        for (var r = 0, s = i.length; r < s; r++) e(t, i[r], n);
        return n
    }

    function p(t, e, i, n, r) {
        for (var s, a = [], o = 0, l = t.length, h = null != e; o < l; o++)(s = t[o]) && (i && !i(s, n, r) || (a.push(s), h && e.push(o)));
        return a
    }

    function m(t, e, i, r, s, a) {
        return r && !r[I] && (r = m(r)), s && !s[I] && (s = m(s, a)), n(function(n, a, o, l) {
            var h, u, c, f = [],
                _ = [],
                m = a.length,
                g = n || d(e || "*", o.nodeType ? [o] : o, []),
                y = !t || !n && e ? g : p(g, f, t, o, l),
                v = i ? s || (n ? t : m || r) ? [] : a : y;
            if (i && i(y, v, o, l), r)
                for (h = p(v, _), r(h, [], o, l), u = h.length; u--;)(c = h[u]) && (v[_[u]] = !(y[_[u]] = c));
            if (n) {
                if (s || t) {
                    if (s) {
                        for (h = [], u = v.length; u--;)(c = v[u]) && h.push(y[u] = c);
                        s(null, v = [], h, l)
                    }
                    for (u = v.length; u--;)(c = v[u]) && (h = s ? J(n, c) : f[u]) > -1 && (n[h] = !(a[h] = c))
                }
            } else v = p(v === a ? v.splice(m, v.length) : v), s ? s(null, a, v, l) : Q.apply(a, v)
        })
    }

    function g(t) {
        for (var e, i, n, r = t.length, s = w.relative[t[0].type], a = s || w.relative[" "], o = s ? 1 : 0, l = f(function(t) {
                return t === e
            }, a, !0), h = f(function(t) {
                return J(e, t) > -1
            }, a, !0), u = [function(t, i, n) {
                var r = !s && (n || i !== k) || ((e = i).nodeType ? l(t, i, n) : h(t, i, n));
                return e = null, r
            }]; o < r; o++)
            if (i = w.relative[t[o].type]) u = [f(_(u), i)];
            else {
                if ((i = w.filter[t[o].type].apply(null, t[o].matches))[I]) {
                    for (n = ++o; n < r && !w.relative[t[n].type]; n++);
                    return m(o > 1 && _(u), o > 1 && c(t.slice(0, o - 1).concat({
                        value: " " === t[o - 2].type ? "*" : ""
                    })).replace(at, "$1"), i, o < n && g(t.slice(o, n)), n < r && g(t = t.slice(n)), n < r && c(t))
                }
                u.push(i)
            }
        return _(u)
    }

    function y(t, i) {
        var r = i.length > 0,
            s = t.length > 0,
            a = function(n, a, o, l, h) {
                var u, c, f, _ = 0,
                    d = "0",
                    m = n && [],
                    g = [],
                    y = k,
                    v = n || s && w.find.TAG("*", h),
                    T = U += null == y ? 1 : Math.random() || .1,
                    x = v.length;
                for (h && (k = a === A || a || h); d !== x && null != (u = v[d]); d++) {
                    if (s && u) {
                        for (c = 0, a || u.ownerDocument === A || (C(u), o = !Y); f = t[c++];)
                            if (f(u, a || A, o)) {
                                l.push(u);
                                break
                            }
                        h && (U = T)
                    }
                    r && ((u = !f && u) && _--, n && m.push(u))
                }
                if (_ += d, r && d !== _) {
                    for (c = 0; f = i[c++];) f(m, g, a, o);
                    if (n) {
                        if (_ > 0)
                            for (; d--;) m[d] || g[d] || (g[d] = Z.call(l));
                        g = p(g)
                    }
                    Q.apply(l, g), h && !n && g.length > 0 && _ + i.length > 1 && e.uniqueSort(l)
                }
                return h && (U = T, k = y), m
            };
        return r ? n(a) : a
    }
    var v, T, w, x, b, S, P, D, k, M, O, C, A, R, Y, N, L, F, E, I = "sizzle" + 1 * new Date,
        z = t.document,
        U = 0,
        X = 0,
        B = i(),
        W = i(),
        G = i(),
        j = i(),
        q = function(t, e) {
            return t === e && (O = !0), 0
        },
        H = {}.hasOwnProperty,
        V = [],
        Z = V.pop,
        $ = V.push,
        Q = V.push,
        K = V.slice,
        J = function(t, e) {
            for (var i = 0, n = t.length; i < n; i++)
                if (t[i] === e) return i;
            return -1
        },
        tt = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",
        et = "[\\x20\\t\\r\\n\\f]",
        it = "(?:\\\\.|[\\w-]|[^\0-\\xa0])+",
        nt = "\\[" + et + "*(" + it + ")(?:" + et + "*([*^$|!~]?=)" + et + "*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" + it + "))|)" + et + "*\\]",
        rt = ":(" + it + ")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|" + nt + ")*)|.*)\\)|)",
        st = new RegExp(et + "+", "g"),
        at = new RegExp("^" + et + "+|((?:^|[^\\\\])(?:\\\\.)*)" + et + "+$", "g"),
        ot = new RegExp("^" + et + "*," + et + "*"),
        lt = new RegExp("^" + et + "*([>+~]|" + et + ")" + et + "*"),
        ht = new RegExp("=" + et + "*([^\\]'\"]*?)" + et + "*\\]", "g"),
        ut = new RegExp(rt),
        ct = new RegExp("^" + it + "$"),
        ft = {
            ID: new RegExp("^#(" + it + ")"),
            CLASS: new RegExp("^\\.(" + it + ")"),
            TAG: new RegExp("^(" + it + "|[*])"),
            ATTR: new RegExp("^" + nt),
            PSEUDO: new RegExp("^" + rt),
            CHILD: new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" + et + "*(even|odd|(([+-]|)(\\d*)n|)" + et + "*(?:([+-]|)" + et + "*(\\d+)|))" + et + "*\\)|)", "i"),
            bool: new RegExp("^(?:" + tt + ")$", "i"),
            needsContext: new RegExp("^" + et + "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + et + "*((?:-\\d)?\\d*)" + et + "*\\)|)(?=[^-]|$)", "i")
        },
        _t = /^(?:input|select|textarea|button)$/i,
        dt = /^h\d$/i,
        pt = /^[^{]+\{\s*\[native \w/,
        mt = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,
        gt = /[+~]/,
        yt = new RegExp("\\\\([\\da-f]{1,6}" + et + "?|(" + et + ")|.)", "ig"),
        vt = function(t, e, i) {
            var n = "0x" + e - 65536;
            return n != n || i ? e : n < 0 ? String.fromCharCode(n + 65536) : String.fromCharCode(n >> 10 | 55296, 1023 & n | 56320)
        },
        Tt = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,
        wt = function(t, e) {
            return e ? "\0" === t ? "�" : t.slice(0, -1) + "\\" + t.charCodeAt(t.length - 1).toString(16) + " " : "\\" + t
        },
        xt = function() {
            C()
        },
        bt = f(function(t) {
            return !0 === t.disabled && "fieldset" === t.nodeName.toLowerCase()
        }, {
            dir: "parentNode",
            next: "legend"
        });
    try {
        Q.apply(V = K.call(z.childNodes), z.childNodes), V[z.childNodes.length].nodeType
    } catch (t) {
        Q = {
            apply: V.length ? function(t, e) {
                $.apply(t, K.call(e))
            } : function(t, e) {
                for (var i = t.length, n = 0; t[i++] = e[n++];);
                t.length = i - 1
            }
        }
    }
    T = e.support = {}, b = e.isXML = function(t) {
        var e = t && (t.ownerDocument || t).documentElement;
        return !!e && "HTML" !== e.nodeName
    }, C = e.setDocument = function(t) {
        var e, i, n = t ? t.ownerDocument || t : z;
        return n !== A && 9 === n.nodeType && n.documentElement ? (A = n, R = A.documentElement, Y = !b(A), z !== A && (i = A.defaultView) && i.top !== i && (i.addEventListener ? i.addEventListener("unload", xt, !1) : i.attachEvent && i.attachEvent("onunload", xt)), T.attributes = r(function(t) {
            return t.className = "i", !t.getAttribute("className")
        }), T.getElementsByTagName = r(function(t) {
            return t.appendChild(A.createComment("")), !t.getElementsByTagName("*").length
        }), T.getElementsByClassName = pt.test(A.getElementsByClassName), T.getById = r(function(t) {
            return R.appendChild(t).id = I, !A.getElementsByName || !A.getElementsByName(I).length
        }), T.getById ? (w.filter.ID = function(t) {
            var e = t.replace(yt, vt);
            return function(t) {
                return t.getAttribute("id") === e
            }
        }, w.find.ID = function(t, e) {
            if (void 0 !== e.getElementById && Y) {
                var i = e.getElementById(t);
                return i ? [i] : []
            }
        }) : (w.filter.ID = function(t) {
            var e = t.replace(yt, vt);
            return function(t) {
                var i = void 0 !== t.getAttributeNode && t.getAttributeNode("id");
                return i && i.value === e
            }
        }, w.find.ID = function(t, e) {
            if (void 0 !== e.getElementById && Y) {
                var i, n, r, s = e.getElementById(t);
                if (s) {
                    if ((i = s.getAttributeNode("id")) && i.value === t) return [s];
                    for (r = e.getElementsByName(t), n = 0; s = r[n++];)
                        if ((i = s.getAttributeNode("id")) && i.value === t) return [s]
                }
                return []
            }
        }), w.find.TAG = T.getElementsByTagName ? function(t, e) {
            return void 0 !== e.getElementsByTagName ? e.getElementsByTagName(t) : T.qsa ? e.querySelectorAll(t) : void 0
        } : function(t, e) {
            var i, n = [],
                r = 0,
                s = e.getElementsByTagName(t);
            if ("*" === t) {
                for (; i = s[r++];) 1 === i.nodeType && n.push(i);
                return n
            }
            return s
        }, w.find.CLASS = T.getElementsByClassName && function(t, e) {
            if (void 0 !== e.getElementsByClassName && Y) return e.getElementsByClassName(t)
        }, L = [], N = [], (T.qsa = pt.test(A.querySelectorAll)) && (r(function(t) {
            R.appendChild(t).innerHTML = "<a id='" + I + "'></a><select id='" + I + "-\r\\' msallowcapture=''><option selected=''></option></select>", t.querySelectorAll("[msallowcapture^='']").length && N.push("[*^$]=" + et + "*(?:''|\"\")"), t.querySelectorAll("[selected]").length || N.push("\\[" + et + "*(?:value|" + tt + ")"), t.querySelectorAll("[id~=" + I + "-]").length || N.push("~="), t.querySelectorAll(":checked").length || N.push(":checked"), t.querySelectorAll("a#" + I + "+*").length || N.push(".#.+[+~]")
        }), r(function(t) {
            t.innerHTML = "<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
            var e = A.createElement("input");
            e.setAttribute("type", "hidden"), t.appendChild(e).setAttribute("name", "D"), t.querySelectorAll("[name=d]").length && N.push("name" + et + "*[*^$|!~]?="), 2 !== t.querySelectorAll(":enabled").length && N.push(":enabled", ":disabled"), R.appendChild(t).disabled = !0, 2 !== t.querySelectorAll(":disabled").length && N.push(":enabled", ":disabled"), t.querySelectorAll("*,:x"), N.push(",.*:")
        })), (T.matchesSelector = pt.test(F = R.matches || R.webkitMatchesSelector || R.mozMatchesSelector || R.oMatchesSelector || R.msMatchesSelector)) && r(function(t) {
            T.disconnectedMatch = F.call(t, "*"), F.call(t, "[s!='']:x"), L.push("!=", rt)
        }), N = N.length && new RegExp(N.join("|")), L = L.length && new RegExp(L.join("|")), e = pt.test(R.compareDocumentPosition), E = e || pt.test(R.contains) ? function(t, e) {
            var i = 9 === t.nodeType ? t.documentElement : t,
                n = e && e.parentNode;
            return t === n || !(!n || 1 !== n.nodeType || !(i.contains ? i.contains(n) : t.compareDocumentPosition && 16 & t.compareDocumentPosition(n)))
        } : function(t, e) {
            if (e)
                for (; e = e.parentNode;)
                    if (e === t) return !0;
            return !1
        }, q = e ? function(t, e) {
            if (t === e) return O = !0, 0;
            var i = !t.compareDocumentPosition - !e.compareDocumentPosition;
            return i || (1 & (i = (t.ownerDocument || t) === (e.ownerDocument || e) ? t.compareDocumentPosition(e) : 1) || !T.sortDetached && e.compareDocumentPosition(t) === i ? t === A || t.ownerDocument === z && E(z, t) ? -1 : e === A || e.ownerDocument === z && E(z, e) ? 1 : M ? J(M, t) - J(M, e) : 0 : 4 & i ? -1 : 1)
        } : function(t, e) {
            if (t === e) return O = !0, 0;
            var i, n = 0,
                r = t.parentNode,
                s = e.parentNode,
                o = [t],
                l = [e];
            if (!r || !s) return t === A ? -1 : e === A ? 1 : r ? -1 : s ? 1 : M ? J(M, t) - J(M, e) : 0;
            if (r === s) return a(t, e);
            for (i = t; i = i.parentNode;) o.unshift(i);
            for (i = e; i = i.parentNode;) l.unshift(i);
            for (; o[n] === l[n];) n++;
            return n ? a(o[n], l[n]) : o[n] === z ? -1 : l[n] === z ? 1 : 0
        }, A) : A
    }, e.matches = function(t, i) {
        return e(t, null, null, i)
    }, e.matchesSelector = function(t, i) {
        if ((t.ownerDocument || t) !== A && C(t), i = i.replace(ht, "='$1']"), T.matchesSelector && Y && !j[i + " "] && (!L || !L.test(i)) && (!N || !N.test(i))) try {
            var n = F.call(t, i);
            if (n || T.disconnectedMatch || t.document && 11 !== t.document.nodeType) return n
        } catch (t) {
            j(i)
        }
        return e(i, A, null, [t]).length > 0
    }, e.contains = function(t, e) {
        return (t.ownerDocument || t) !== A && C(t), E(t, e)
    }, e.attr = function(t, e) {
        (t.ownerDocument || t) !== A && C(t);
        var i = w.attrHandle[e.toLowerCase()],
            n = i && H.call(w.attrHandle, e.toLowerCase()) ? i(t, e, !Y) : void 0;
        return void 0 !== n ? n : T.attributes || !Y ? t.getAttribute(e) : (n = t.getAttributeNode(e)) && n.specified ? n.value : null
    }, e.escape = function(t) {
        return (t + "").replace(Tt, wt)
    }, e.error = function(t) {
        throw new Error("Syntax error, unrecognized expression: " + t)
    }, e.uniqueSort = function(t) {
        var e, i = [],
            n = 0,
            r = 0;
        if (O = !T.detectDuplicates, M = !T.sortStable && t.slice(0), t.sort(q), O) {
            for (; e = t[r++];) e === t[r] && (n = i.push(r));
            for (; n--;) t.splice(i[n], 1)
        }
        return M = null, t
    }, x = e.getText = function(t) {
        var e, i = "",
            n = 0,
            r = t.nodeType;
        if (r) {
            if (1 === r || 9 === r || 11 === r) {
                if ("string" == typeof t.textContent) return t.textContent;
                for (t = t.firstChild; t; t = t.nextSibling) i += x(t)
            } else if (3 === r || 4 === r) return t.nodeValue
        } else
            for (; e = t[n++];) i += x(e);
        return i
    }, (w = e.selectors = {
        cacheLength: 50,
        createPseudo: n,
        match: ft,
        attrHandle: {},
        find: {},
        relative: {
            ">": {
                dir: "parentNode",
                first: !0
            },
            " ": {
                dir: "parentNode"
            },
            "+": {
                dir: "previousSibling",
                first: !0
            },
            "~": {
                dir: "previousSibling"
            }
        },
        preFilter: {
            ATTR: function(t) {
                return t[1] = t[1].replace(yt, vt), t[3] = (t[3] || t[4] || t[5] || "").replace(yt, vt), "~=" === t[2] && (t[3] = " " + t[3] + " "), t.slice(0, 4)
            },
            CHILD: function(t) {
                return t[1] = t[1].toLowerCase(), "nth" === t[1].slice(0, 3) ? (t[3] || e.error(t[0]), t[4] = +(t[4] ? t[5] + (t[6] || 1) : 2 * ("even" === t[3] || "odd" === t[3])), t[5] = +(t[7] + t[8] || "odd" === t[3])) : t[3] && e.error(t[0]), t
            },
            PSEUDO: function(t) {
                var e, i = !t[6] && t[2];
                return ft.CHILD.test(t[0]) ? null : (t[3] ? t[2] = t[4] || t[5] || "" : i && ut.test(i) && (e = S(i, !0)) && (e = i.indexOf(")", i.length - e) - i.length) && (t[0] = t[0].slice(0, e), t[2] = i.slice(0, e)), t.slice(0, 3))
            }
        },
        filter: {
            TAG: function(t) {
                var e = t.replace(yt, vt).toLowerCase();
                return "*" === t ? function() {
                    return !0
                } : function(t) {
                    return t.nodeName && t.nodeName.toLowerCase() === e
                }
            },
            CLASS: function(t) {
                var e = B[t + " "];
                return e || (e = new RegExp("(^|" + et + ")" + t + "(" + et + "|$)")) && B(t, function(t) {
                    return e.test("string" == typeof t.className && t.className || void 0 !== t.getAttribute && t.getAttribute("class") || "")
                })
            },
            ATTR: function(t, i, n) {
                return function(r) {
                    var s = e.attr(r, t);
                    return null == s ? "!=" === i : !i || (s += "", "=" === i ? s === n : "!=" === i ? s !== n : "^=" === i ? n && 0 === s.indexOf(n) : "*=" === i ? n && s.indexOf(n) > -1 : "$=" === i ? n && s.slice(-n.length) === n : "~=" === i ? (" " + s.replace(st, " ") + " ").indexOf(n) > -1 : "|=" === i && (s === n || s.slice(0, n.length + 1) === n + "-"))
                }
            },
            CHILD: function(t, e, i, n, r) {
                var s = "nth" !== t.slice(0, 3),
                    a = "last" !== t.slice(-4),
                    o = "of-type" === e;
                return 1 === n && 0 === r ? function(t) {
                    return !!t.parentNode
                } : function(e, i, l) {
                    var h, u, c, f, _, d, p = s !== a ? "nextSibling" : "previousSibling",
                        m = e.parentNode,
                        g = o && e.nodeName.toLowerCase(),
                        y = !l && !o,
                        v = !1;
                    if (m) {
                        if (s) {
                            for (; p;) {
                                for (f = e; f = f[p];)
                                    if (o ? f.nodeName.toLowerCase() === g : 1 === f.nodeType) return !1;
                                d = p = "only" === t && !d && "nextSibling"
                            }
                            return !0
                        }
                        if (d = [a ? m.firstChild : m.lastChild], a && y) {
                            for (v = (_ = (h = (u = (c = (f = m)[I] || (f[I] = {}))[f.uniqueID] || (c[f.uniqueID] = {}))[t] || [])[0] === U && h[1]) && h[2], f = _ && m.childNodes[_]; f = ++_ && f && f[p] || (v = _ = 0) || d.pop();)
                                if (1 === f.nodeType && ++v && f === e) {
                                    u[t] = [U, _, v];
                                    break
                                }
                        } else if (y && (f = e, c = f[I] || (f[I] = {}), u = c[f.uniqueID] || (c[f.uniqueID] = {}), h = u[t] || [], _ = h[0] === U && h[1], v = _), !1 === v)
                            for (;
                                (f = ++_ && f && f[p] || (v = _ = 0) || d.pop()) && ((o ? f.nodeName.toLowerCase() !== g : 1 !== f.nodeType) || !++v || (y && (c = f[I] || (f[I] = {}), u = c[f.uniqueID] || (c[f.uniqueID] = {}), u[t] = [U, v]), f !== e)););
                        return (v -= r) === n || v % n == 0 && v / n >= 0
                    }
                }
            },
            PSEUDO: function(t, i) {
                var r, s = w.pseudos[t] || w.setFilters[t.toLowerCase()] || e.error("unsupported pseudo: " + t);
                return s[I] ? s(i) : s.length > 1 ? (r = [t, t, "", i], w.setFilters.hasOwnProperty(t.toLowerCase()) ? n(function(t, e) {
                    for (var n, r = s(t, i), a = r.length; a--;) n = J(t, r[a]), t[n] = !(e[n] = r[a])
                }) : function(t) {
                    return s(t, 0, r)
                }) : s
            }
        },
        pseudos: {
            not: n(function(t) {
                var e = [],
                    i = [],
                    r = P(t.replace(at, "$1"));
                return r[I] ? n(function(t, e, i, n) {
                    for (var s, a = r(t, null, n, []), o = t.length; o--;)(s = a[o]) && (t[o] = !(e[o] = s))
                }) : function(t, n, s) {
                    return e[0] = t, r(e, null, s, i), e[0] = null, !i.pop()
                }
            }),
            has: n(function(t) {
                return function(i) {
                    return e(t, i).length > 0
                }
            }),
            contains: n(function(t) {
                return t = t.replace(yt, vt),
                    function(e) {
                        return (e.textContent || e.innerText || x(e)).indexOf(t) > -1
                    }
            }),
            lang: n(function(t) {
                return ct.test(t || "") || e.error("unsupported lang: " + t), t = t.replace(yt, vt).toLowerCase(),
                    function(e) {
                        var i;
                        do {
                            if (i = Y ? e.lang : e.getAttribute("xml:lang") || e.getAttribute("lang")) return (i = i.toLowerCase()) === t || 0 === i.indexOf(t + "-")
                        } while ((e = e.parentNode) && 1 === e.nodeType);
                        return !1
                    }
            }),
            target: function(e) {
                var i = t.location && t.location.hash;
                return i && i.slice(1) === e.id
            },
            root: function(t) {
                return t === R
            },
            focus: function(t) {
                return t === A.activeElement && (!A.hasFocus || A.hasFocus()) && !!(t.type || t.href || ~t.tabIndex)
            },
            enabled: o(!1),
            disabled: o(!0),
            checked: function(t) {
                var e = t.nodeName.toLowerCase();
                return "input" === e && !!t.checked || "option" === e && !!t.selected
            },
            selected: function(t) {
                return t.parentNode && t.parentNode.selectedIndex, !0 === t.selected
            },
            empty: function(t) {
                for (t = t.firstChild; t; t = t.nextSibling)
                    if (t.nodeType < 6) return !1;
                return !0
            },
            parent: function(t) {
                return !w.pseudos.empty(t)
            },
            header: function(t) {
                return dt.test(t.nodeName)
            },
            input: function(t) {
                return _t.test(t.nodeName)
            },
            button: function(t) {
                var e = t.nodeName.toLowerCase();
                return "input" === e && "button" === t.type || "button" === e
            },
            text: function(t) {
                var e;
                return "input" === t.nodeName.toLowerCase() && "text" === t.type && (null == (e = t.getAttribute("type")) || "text" === e.toLowerCase())
            },
            first: l(function() {
                return [0]
            }),
            last: l(function(t, e) {
                return [e - 1]
            }),
            eq: l(function(t, e, i) {
                return [i < 0 ? i + e : i]
            }),
            even: l(function(t, e) {
                for (var i = 0; i < e; i += 2) t.push(i);
                return t
            }),
            odd: l(function(t, e) {
                for (var i = 1; i < e; i += 2) t.push(i);
                return t
            }),
            lt: l(function(t, e, i) {
                for (var n = i < 0 ? i + e : i; --n >= 0;) t.push(n);
                return t
            }),
            gt: l(function(t, e, i) {
                for (var n = i < 0 ? i + e : i; ++n < e;) t.push(n);
                return t
            })
        }
    }).pseudos.nth = w.pseudos.eq;
    for (v in {
            radio: !0,
            checkbox: !0,
            file: !0,
            password: !0,
            image: !0
        }) w.pseudos[v] = function(t) {
        return function(e) {
            return "input" === e.nodeName.toLowerCase() && e.type === t
        }
    }(v);
    for (v in {
            submit: !0,
            reset: !0
        }) w.pseudos[v] = function(t) {
        return function(e) {
            var i = e.nodeName.toLowerCase();
            return ("input" === i || "button" === i) && e.type === t
        }
    }(v);
    u.prototype = w.filters = w.pseudos, w.setFilters = new u, S = e.tokenize = function(t, i) {
        var n, r, s, a, o, l, h, u = W[t + " "];
        if (u) return i ? 0 : u.slice(0);
        for (o = t, l = [], h = w.preFilter; o;) {
            n && !(r = ot.exec(o)) || (r && (o = o.slice(r[0].length) || o), l.push(s = [])), n = !1, (r = lt.exec(o)) && (n = r.shift(), s.push({
                value: n,
                type: r[0].replace(at, " ")
            }), o = o.slice(n.length));
            for (a in w.filter) !(r = ft[a].exec(o)) || h[a] && !(r = h[a](r)) || (n = r.shift(), s.push({
                value: n,
                type: a,
                matches: r
            }), o = o.slice(n.length));
            if (!n) break
        }
        return i ? o.length : o ? e.error(t) : W(t, l).slice(0)
    }, P = e.compile = function(t, e) {
        var i, n = [],
            r = [],
            s = G[t + " "];
        if (!s) {
            for (e || (e = S(t)), i = e.length; i--;)(s = g(e[i]))[I] ? n.push(s) : r.push(s);
            (s = G(t, y(r, n))).selector = t
        }
        return s
    }, D = e.select = function(t, e, i, n) {
        var r, s, a, o, l, u = "function" == typeof t && t,
            f = !n && S(t = u.selector || t);
        if (i = i || [], 1 === f.length) {
            if ((s = f[0] = f[0].slice(0)).length > 2 && "ID" === (a = s[0]).type && 9 === e.nodeType && Y && w.relative[s[1].type]) {
                if (!(e = (w.find.ID(a.matches[0].replace(yt, vt), e) || [])[0])) return i;
                u && (e = e.parentNode), t = t.slice(s.shift().value.length)
            }
            for (r = ft.needsContext.test(t) ? 0 : s.length; r-- && (a = s[r], !w.relative[o = a.type]);)
                if ((l = w.find[o]) && (n = l(a.matches[0].replace(yt, vt), gt.test(s[0].type) && h(e.parentNode) || e))) {
                    if (s.splice(r, 1), !(t = n.length && c(s))) return Q.apply(i, n), i;
                    break
                }
        }
        return (u || P(t, f))(n, e, !Y, i, !e || gt.test(t) && h(e.parentNode) || e), i
    }, T.sortStable = I.split("").sort(q).join("") === I, T.detectDuplicates = !!O, C(), T.sortDetached = r(function(t) {
        return 1 & t.compareDocumentPosition(A.createElement("fieldset"))
    }), r(function(t) {
        return t.innerHTML = "<a href='#'></a>", "#" === t.firstChild.getAttribute("href")
    }) || s("type|href|height|width", function(t, e, i) {
        if (!i) return t.getAttribute(e, "type" === e.toLowerCase() ? 1 : 2)
    }), T.attributes && r(function(t) {
        return t.innerHTML = "<input/>", t.firstChild.setAttribute("value", ""), "" === t.firstChild.getAttribute("value")
    }) || s("value", function(t, e, i) {
        if (!i && "input" === t.nodeName.toLowerCase()) return t.defaultValue
    }), r(function(t) {
        return null == t.getAttribute("disabled")
    }) || s(tt, function(t, e, i) {
        var n;
        if (!i) return !0 === t[e] ? e.toLowerCase() : (n = t.getAttributeNode(e)) && n.specified ? n.value : null
    });
    var St = t.Sizzle;
    e.noConflict = function() {
        return t.Sizzle === e && (t.Sizzle = St), e
    }, "function" == typeof define && define.amd ? define(function() {
        return e
    }) : "undefined" != typeof module && module.exports ? module.exports = e : t.Sizzle = e
}(window);
var _gsScope = "undefined" != typeof module && module.exports && "undefined" != typeof global ? global : this || window;
(_gsScope._gsQueue || (_gsScope._gsQueue = [])).push(function() {
        "use strict";
        _gsScope._gsDefine("TweenMax", ["core.Animation", "core.SimpleTimeline", "TweenLite"], function(t, e, i) {
                var n = function(t) {
                        var e, i = [],
                            n = t.length;
                        for (e = 0; e !== n; i.push(t[e++]));
                        return i
                    },
                    r = function(t, e, n) {
                        i.call(this, t, e, n), this._cycle = 0, this._yoyo = !0 === this.vars.yoyo, this._repeat = this.vars.repeat || 0, this._repeatDelay = this.vars.repeatDelay || 0, this._dirty = !0, this.render = r.prototype.render
                    },
                    s = 1e-10,
                    a = i._internals,
                    o = a.isSelector,
                    l = a.isArray,
                    h = r.prototype = i.to({}, .1, {}),
                    u = [];
                r.version = "1.16.1", h.constructor = r, h.kill()._gc = !1, r.killTweensOf = r.killDelayedCallsTo = i.killTweensOf, r.getTweensOf = i.getTweensOf, r.lagSmoothing = i.lagSmoothing, r.ticker = i.ticker, r.render = i.render, h.invalidate = function() {
                    return this._yoyo = !0 === this.vars.yoyo, this._repeat = this.vars.repeat || 0, this._repeatDelay = this.vars.repeatDelay || 0, this._uncache(!0), i.prototype.invalidate.call(this)
                }, h.updateTo = function(t, e) {
                    var n, r = this.ratio,
                        s = this.vars.immediateRender || t.immediateRender;
                    e && this._startTime < this._timeline._time && (this._startTime = this._timeline._time, this._uncache(!1), this._gc ? this._enabled(!0, !1) : this._timeline.insert(this, this._startTime - this._delay));
                    for (n in t) this.vars[n] = t[n];
                    if (this._initted || s)
                        if (e) this._initted = !1, s && this.render(0, !0, !0);
                        else if (this._gc && this._enabled(!0, !1), this._notifyPluginsOfEnabled && this._firstPT && i._onPluginEvent("_onDisable", this), this._time / this._duration > .998) {
                        var a = this._time;
                        this.render(0, !0, !1), this._initted = !1, this.render(a, !0, !1)
                    } else if (this._time > 0 || s) {
                        this._initted = !1, this._init();
                        for (var o, l = 1 / (1 - r), h = this._firstPT; h;) o = h.s + h.c, h.c *= l, h.s = o - h.c, h = h._next
                    }
                    return this
                }, h.render = function(t, e, i) {
                    this._initted || 0 === this._duration && this.vars.repeat && this.invalidate();
                    var n, r, o, l, h, c, f, _, d = this._dirty ? this.totalDuration() : this._totalDuration,
                        p = this._time,
                        m = this._totalTime,
                        g = this._cycle,
                        y = this._duration,
                        v = this._rawPrevTime;
                    if (t >= d ? (this._totalTime = d, this._cycle = this._repeat, this._yoyo && 0 != (1 & this._cycle) ? (this._time = 0, this.ratio = this._ease._calcEnd ? this._ease.getRatio(0) : 0) : (this._time = y, this.ratio = this._ease._calcEnd ? this._ease.getRatio(1) : 1), this._reversed || (n = !0, r = "onComplete", i = i || this._timeline.autoRemoveChildren), 0 === y && (this._initted || !this.vars.lazy || i) && (this._startTime === this._timeline._duration && (t = 0), (0 === t || 0 > v || v === s) && v !== t && (i = !0, v > s && (r = "onReverseComplete")), this._rawPrevTime = _ = !e || t || v === t ? t : s)) : 1e-7 > t ? (this._totalTime = this._time = this._cycle = 0, this.ratio = this._ease._calcEnd ? this._ease.getRatio(0) : 0, (0 !== m || 0 === y && v > 0) && (r = "onReverseComplete", n = this._reversed), 0 > t && (this._active = !1, 0 === y && (this._initted || !this.vars.lazy || i) && (v >= 0 && (i = !0), this._rawPrevTime = _ = !e || t || v === t ? t : s)), this._initted || (i = !0)) : (this._totalTime = this._time = t, 0 !== this._repeat && (l = y + this._repeatDelay, this._cycle = this._totalTime / l >> 0, 0 !== this._cycle && this._cycle === this._totalTime / l && this._cycle--, this._time = this._totalTime - this._cycle * l, this._yoyo && 0 != (1 & this._cycle) && (this._time = y - this._time), this._time > y ? this._time = y : 0 > this._time && (this._time = 0)), this._easeType ? (h = this._time / y, c = this._easeType, f = this._easePower, (1 === c || 3 === c && h >= .5) && (h = 1 - h), 3 === c && (h *= 2), 1 === f ? h *= h : 2 === f ? h *= h * h : 3 === f ? h *= h * h * h : 4 === f && (h *= h * h * h * h), this.ratio = 1 === c ? 1 - h : 2 === c ? h : .5 > this._time / y ? h / 2 : 1 - h / 2) : this.ratio = this._ease.getRatio(this._time / y)), p !== this._time || i || g !== this._cycle) {
                        if (!this._initted) {
                            if (this._init(), !this._initted || this._gc) return;
                            if (!i && this._firstPT && (!1 !== this.vars.lazy && this._duration || this.vars.lazy && !this._duration)) return this._time = p, this._totalTime = m, this._rawPrevTime = v, this._cycle = g, a.lazyTweens.push(this), void(this._lazy = [t, e]);
                            this._time && !n ? this.ratio = this._ease.getRatio(this._time / y) : n && this._ease._calcEnd && (this.ratio = this._ease.getRatio(0 === this._time ? 0 : 1))
                        }
                        for (!1 !== this._lazy && (this._lazy = !1), this._active || !this._paused && this._time !== p && t >= 0 && (this._active = !0), 0 === m && (2 === this._initted && t > 0 && this._init(), this._startAt && (t >= 0 ? this._startAt.render(t, e, i) : r || (r = "_dummyGS")), this.vars.onStart && (0 !== this._totalTime || 0 === y) && (e || this.vars.onStart.apply(this.vars.onStartScope || this, this.vars.onStartParams || u))), o = this._firstPT; o;) o.f ? o.t[o.p](o.c * this.ratio + o.s) : o.t[o.p] = o.c * this.ratio + o.s, o = o._next;
                        this._onUpdate && (0 > t && this._startAt && this._startTime && this._startAt.render(t, e, i), e || (this._totalTime !== m || n) && this._onUpdate.apply(this.vars.onUpdateScope || this, this.vars.onUpdateParams || u)), this._cycle !== g && (e || this._gc || this.vars.onRepeat && this.vars.onRepeat.apply(this.vars.onRepeatScope || this, this.vars.onRepeatParams || u)), r && (!this._gc || i) && (0 > t && this._startAt && !this._onUpdate && this._startTime && this._startAt.render(t, e, i), n && (this._timeline.autoRemoveChildren && this._enabled(!1, !1), this._active = !1), !e && this.vars[r] && this.vars[r].apply(this.vars[r + "Scope"] || this, this.vars[r + "Params"] || u), 0 === y && this._rawPrevTime === s && _ !== s && (this._rawPrevTime = 0))
                    } else m !== this._totalTime && this._onUpdate && (e || this._onUpdate.apply(this.vars.onUpdateScope || this, this.vars.onUpdateParams || u))
                }, r.to = function(t, e, i) {
                    return new r(t, e, i)
                }, r.from = function(t, e, i) {
                    return i.runBackwards = !0, i.immediateRender = 0 != i.immediateRender, new r(t, e, i)
                }, r.fromTo = function(t, e, i, n) {
                    return n.startAt = i, n.immediateRender = 0 != n.immediateRender && 0 != i.immediateRender, new r(t, e, n)
                }, r.staggerTo = r.allTo = function(t, e, s, a, h, c, f) {
                    a = a || 0;
                    var _, d, p, m, g = s.delay || 0,
                        y = [];
                    for (l(t) || ("string" == typeof t && (t = i.selector(t) || t), o(t) && (t = n(t))), t = t || [], 0 > a && ((t = n(t)).reverse(), a *= -1), _ = t.length - 1, p = 0; _ >= p; p++) {
                        d = {};
                        for (m in s) d[m] = s[m];
                        d.delay = g, p === _ && h && (d.onComplete = function() {
                            s.onComplete && s.onComplete.apply(s.onCompleteScope || this, arguments), h.apply(f || this, c || u)
                        }), y[p] = new r(t[p], e, d), g += a
                    }
                    return y
                }, r.staggerFrom = r.allFrom = function(t, e, i, n, s, a, o) {
                    return i.runBackwards = !0, i.immediateRender = 0 != i.immediateRender, r.staggerTo(t, e, i, n, s, a, o)
                }, r.staggerFromTo = r.allFromTo = function(t, e, i, n, s, a, o, l) {
                    return n.startAt = i, n.immediateRender = 0 != n.immediateRender && 0 != i.immediateRender, r.staggerTo(t, e, n, s, a, o, l)
                }, r.delayedCall = function(t, e, i, n, s) {
                    return new r(e, 0, {
                        delay: t,
                        onComplete: e,
                        onCompleteParams: i,
                        onCompleteScope: n,
                        onReverseComplete: e,
                        onReverseCompleteParams: i,
                        onReverseCompleteScope: n,
                        immediateRender: !1,
                        useFrames: s,
                        overwrite: 0
                    })
                }, r.set = function(t, e) {
                    return new r(t, 0, e)
                }, r.isTweening = function(t) {
                    return i.getTweensOf(t, !0).length > 0
                };
                var c = function(t, e) {
                        for (var n = [], r = 0, s = t._first; s;) s instanceof i ? n[r++] = s : (e && (n[r++] = s), n = n.concat(c(s, e)), r = n.length), s = s._next;
                        return n
                    },
                    f = r.getAllTweens = function(e) {
                        return c(t._rootTimeline, e).concat(c(t._rootFramesTimeline, e))
                    };
                r.killAll = function(t, i, n, r) {
                    null == i && (i = !0), null == n && (n = !0);
                    var s, a, o, l = f(0 != r),
                        h = l.length,
                        u = i && n && r;
                    for (o = 0; h > o; o++) a = l[o], (u || a instanceof e || (s = a.target === a.vars.onComplete) && n || i && !s) && (t ? a.totalTime(a._reversed ? 0 : a.totalDuration()) : a._enabled(!1, !1))
                }, r.killChildTweensOf = function(t, e) {
                    if (null != t) {
                        var s, h, u, c, f, _ = a.tweenLookup;
                        if ("string" == typeof t && (t = i.selector(t) || t), o(t) && (t = n(t)), l(t))
                            for (c = t.length; --c > -1;) r.killChildTweensOf(t[c], e);
                        else {
                            s = [];
                            for (u in _)
                                for (h = _[u].target.parentNode; h;) h === t && (s = s.concat(_[u].tweens)), h = h.parentNode;
                            for (f = s.length, c = 0; f > c; c++) e && s[c].totalTime(s[c].totalDuration()), s[c]._enabled(!1, !1)
                        }
                    }
                };
                var _ = function(t, i, n, r) {
                    i = !1 !== i, n = !1 !== n;
                    for (var s, a, o = f(r = !1 !== r), l = i && n && r, h = o.length; --h > -1;) a = o[h], (l || a instanceof e || (s = a.target === a.vars.onComplete) && n || i && !s) && a.paused(t)
                };
                return r.pauseAll = function(t, e, i) {
                    _(!0, t, e, i)
                }, r.resumeAll = function(t, e, i) {
                    _(!1, t, e, i)
                }, r.globalTimeScale = function(e) {
                    var n = t._rootTimeline,
                        r = i.ticker.time;
                    return arguments.length ? (e = e || s, n._startTime = r - (r - n._startTime) * n._timeScale / e, n = t._rootFramesTimeline, r = i.ticker.frame, n._startTime = r - (r - n._startTime) * n._timeScale / e, n._timeScale = t._rootTimeline._timeScale = e, e) : n._timeScale
                }, h.progress = function(t) {
                    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && 0 != (1 & this._cycle) ? 1 - t : t) + this._cycle * (this._duration + this._repeatDelay), !1) : this._time / this.duration()
                }, h.totalProgress = function(t) {
                    return arguments.length ? this.totalTime(this.totalDuration() * t, !1) : this._totalTime / this.totalDuration()
                }, h.time = function(t, e) {
                    return arguments.length ? (this._dirty && this.totalDuration(), t > this._duration && (t = this._duration), this._yoyo && 0 != (1 & this._cycle) ? t = this._duration - t + this._cycle * (this._duration + this._repeatDelay) : 0 !== this._repeat && (t += this._cycle * (this._duration + this._repeatDelay)), this.totalTime(t, e)) : this._time
                }, h.duration = function(e) {
                    return arguments.length ? t.prototype.duration.call(this, e) : this._duration
                }, h.totalDuration = function(t) {
                    return arguments.length ? -1 === this._repeat ? this : this.duration((t - this._repeat * this._repeatDelay) / (this._repeat + 1)) : (this._dirty && (this._totalDuration = -1 === this._repeat ? 999999999999 : this._duration * (this._repeat + 1) + this._repeatDelay * this._repeat, this._dirty = !1), this._totalDuration)
                }, h.repeat = function(t) {
                    return arguments.length ? (this._repeat = t, this._uncache(!0)) : this._repeat
                }, h.repeatDelay = function(t) {
                    return arguments.length ? (this._repeatDelay = t, this._uncache(!0)) : this._repeatDelay
                }, h.yoyo = function(t) {
                    return arguments.length ? (this._yoyo = t, this) : this._yoyo
                }, r
            }, !0), _gsScope._gsDefine("TimelineLite", ["core.Animation", "core.SimpleTimeline", "TweenLite"], function(t, e, i) {
                var n = function(t) {
                        e.call(this, t), this._labels = {}, this.autoRemoveChildren = !0 === this.vars.autoRemoveChildren, this.smoothChildTiming = !0 === this.vars.smoothChildTiming, this._sortChildren = !0, this._onUpdate = this.vars.onUpdate;
                        var i, n, r = this.vars;
                        for (n in r) i = r[n], l(i) && -1 !== i.join("").indexOf("{self}") && (r[n] = this._swapSelfInParams(i));
                        l(r.tweens) && this.add(r.tweens, 0, r.align, r.stagger)
                    },
                    r = 1e-10,
                    s = i._internals,
                    a = n._internals = {},
                    o = s.isSelector,
                    l = s.isArray,
                    h = s.lazyTweens,
                    u = s.lazyRender,
                    c = [],
                    f = _gsScope._gsDefine.globals,
                    _ = function(t) {
                        var e, i = {};
                        for (e in t) i[e] = t[e];
                        return i
                    },
                    d = a.pauseCallback = function(t, e, i, n) {
                        var s, a = t._timeline,
                            o = a._totalTime,
                            l = t._startTime,
                            h = 0 > t._rawPrevTime || 0 === t._rawPrevTime && a._reversed,
                            u = h ? 0 : r,
                            f = h ? r : 0;
                        if (e || !this._forcingPlayhead) {
                            for (a.pause(l), s = t._prev; s && s._startTime === l;) s._rawPrevTime = f, s = s._prev;
                            for (s = t._next; s && s._startTime === l;) s._rawPrevTime = u, s = s._next;
                            e && e.apply(n || a, i || c), (this._forcingPlayhead || !a._paused) && a.seek(o)
                        }
                    },
                    p = function(t) {
                        var e, i = [],
                            n = t.length;
                        for (e = 0; e !== n; i.push(t[e++]));
                        return i
                    },
                    m = n.prototype = new e;
                return n.version = "1.16.1", m.constructor = n, m.kill()._gc = m._forcingPlayhead = !1, m.to = function(t, e, n, r) {
                    var s = n.repeat && f.TweenMax || i;
                    return e ? this.add(new s(t, e, n), r) : this.set(t, n, r)
                }, m.from = function(t, e, n, r) {
                    return this.add((n.repeat && f.TweenMax || i).from(t, e, n), r)
                }, m.fromTo = function(t, e, n, r, s) {
                    var a = r.repeat && f.TweenMax || i;
                    return e ? this.add(a.fromTo(t, e, n, r), s) : this.set(t, r, s)
                }, m.staggerTo = function(t, e, r, s, a, l, h, u) {
                    var c, f = new n({
                        onComplete: l,
                        onCompleteParams: h,
                        onCompleteScope: u,
                        smoothChildTiming: this.smoothChildTiming
                    });
                    for ("string" == typeof t && (t = i.selector(t) || t), o(t = t || []) && (t = p(t)), 0 > (s = s || 0) && ((t = p(t)).reverse(), s *= -1), c = 0; t.length > c; c++) r.startAt && (r.startAt = _(r.startAt)), f.to(t[c], e, _(r), c * s);
                    return this.add(f, a)
                }, m.staggerFrom = function(t, e, i, n, r, s, a, o) {
                    return i.immediateRender = 0 != i.immediateRender, i.runBackwards = !0, this.staggerTo(t, e, i, n, r, s, a, o)
                }, m.staggerFromTo = function(t, e, i, n, r, s, a, o, l) {
                    return n.startAt = i, n.immediateRender = 0 != n.immediateRender && 0 != i.immediateRender, this.staggerTo(t, e, n, r, s, a, o, l)
                }, m.call = function(t, e, n, r) {
                    return this.add(i.delayedCall(0, t, e, n), r)
                }, m.set = function(t, e, n) {
                    return n = this._parseTimeOrLabel(n, 0, !0), null == e.immediateRender && (e.immediateRender = n === this._time && !this._paused), this.add(new i(t, 0, e), n)
                }, n.exportRoot = function(t, e) {
                    null == (t = t || {}).smoothChildTiming && (t.smoothChildTiming = !0);
                    var r, s, a = new n(t),
                        o = a._timeline;
                    for (null == e && (e = !0), o._remove(a, !0), a._startTime = 0, a._rawPrevTime = a._time = a._totalTime = o._time, r = o._first; r;) s = r._next, e && r instanceof i && r.target === r.vars.onComplete || a.add(r, r._startTime - r._delay), r = s;
                    return o.add(a, 0), a
                }, m.add = function(r, s, a, o) {
                    var h, u, c, f, _, d;
                    if ("number" != typeof s && (s = this._parseTimeOrLabel(s, 0, !0, r)), !(r instanceof t)) {
                        if (r instanceof Array || r && r.push && l(r)) {
                            for (a = a || "normal", o = o || 0, h = s, u = r.length, c = 0; u > c; c++) l(f = r[c]) && (f = new n({
                                tweens: f
                            })), this.add(f, h), "string" != typeof f && "function" != typeof f && ("sequence" === a ? h = f._startTime + f.totalDuration() / f._timeScale : "start" === a && (f._startTime -= f.delay())), h += o;
                            return this._uncache(!0)
                        }
                        if ("string" == typeof r) return this.addLabel(r, s);
                        if ("function" != typeof r) throw "Cannot add " + r + " into the timeline; it is not a tween, timeline, function, or string.";
                        r = i.delayedCall(0, r)
                    }
                    if (e.prototype.add.call(this, r, s), (this._gc || this._time === this._duration) && !this._paused && this._duration < this.duration())
                        for (_ = this, d = _.rawTime() > r._startTime; _._timeline;) d && _._timeline.smoothChildTiming ? _.totalTime(_._totalTime, !0) : _._gc && _._enabled(!0, !1), _ = _._timeline;
                    return this
                }, m.remove = function(e) {
                    if (e instanceof t) return this._remove(e, !1);
                    if (e instanceof Array || e && e.push && l(e)) {
                        for (var i = e.length; --i > -1;) this.remove(e[i]);
                        return this
                    }
                    return "string" == typeof e ? this.removeLabel(e) : this.kill(null, e)
                }, m._remove = function(t, i) {
                    e.prototype._remove.call(this, t, i);
                    var n = this._last;
                    return n ? this._time > n._startTime + n._totalDuration / n._timeScale && (this._time = this.duration(), this._totalTime = this._totalDuration) : this._time = this._totalTime = this._duration = this._totalDuration = 0, this
                }, m.append = function(t, e) {
                    return this.add(t, this._parseTimeOrLabel(null, e, !0, t))
                }, m.insert = m.insertMultiple = function(t, e, i, n) {
                    return this.add(t, e || 0, i, n)
                }, m.appendMultiple = function(t, e, i, n) {
                    return this.add(t, this._parseTimeOrLabel(null, e, !0, t), i, n)
                }, m.addLabel = function(t, e) {
                    return this._labels[t] = this._parseTimeOrLabel(e), this
                }, m.addPause = function(t, e, n, r) {
                    var s = i.delayedCall(0, d, ["{self}", e, n, r], this);
                    return s.data = "isPause", this.add(s, t)
                }, m.removeLabel = function(t) {
                    return delete this._labels[t], this
                }, m.getLabelTime = function(t) {
                    return null != this._labels[t] ? this._labels[t] : -1
                }, m._parseTimeOrLabel = function(e, i, n, r) {
                    var s;
                    if (r instanceof t && r.timeline === this) this.remove(r);
                    else if (r && (r instanceof Array || r.push && l(r)))
                        for (s = r.length; --s > -1;) r[s] instanceof t && r[s].timeline === this && this.remove(r[s]);
                    if ("string" == typeof i) return this._parseTimeOrLabel(i, n && "number" == typeof e && null == this._labels[i] ? e - this.duration() : 0, n);
                    if (i = i || 0, "string" != typeof e || !isNaN(e) && null == this._labels[e]) null == e && (e = this.duration());
                    else {
                        if (-1 === (s = e.indexOf("="))) return null == this._labels[e] ? n ? this._labels[e] = this.duration() + i : i : this._labels[e] + i;
                        i = parseInt(e.charAt(s - 1) + "1", 10) * Number(e.substr(s + 1)), e = s > 1 ? this._parseTimeOrLabel(e.substr(0, s - 1), 0, n) : this.duration()
                    }
                    return Number(e) + i
                }, m.seek = function(t, e) {
                    return this.totalTime("number" == typeof t ? t : this._parseTimeOrLabel(t), !1 !== e)
                }, m.stop = function() {
                    return this.paused(!0)
                }, m.gotoAndPlay = function(t, e) {
                    return this.play(t, e)
                }, m.gotoAndStop = function(t, e) {
                    return this.pause(t, e)
                }, m.render = function(t, e, i) {
                    this._gc && this._enabled(!0, !1);
                    var n, s, a, o, l, f = this._dirty ? this.totalDuration() : this._totalDuration,
                        _ = this._time,
                        d = this._startTime,
                        p = this._timeScale,
                        m = this._paused;
                    if (t >= f) this._totalTime = this._time = f, this._reversed || this._hasPausedChild() || (s = !0, o = "onComplete", l = !!this._timeline.autoRemoveChildren, 0 === this._duration && (0 === t || 0 > this._rawPrevTime || this._rawPrevTime === r) && this._rawPrevTime !== t && this._first && (l = !0, this._rawPrevTime > r && (o = "onReverseComplete"))), this._rawPrevTime = this._duration || !e || t || this._rawPrevTime === t ? t : r, t = f + 1e-4;
                    else if (1e-7 > t)
                        if (this._totalTime = this._time = 0, (0 !== _ || 0 === this._duration && this._rawPrevTime !== r && (this._rawPrevTime > 0 || 0 > t && this._rawPrevTime >= 0)) && (o = "onReverseComplete", s = this._reversed), 0 > t) this._active = !1, this._timeline.autoRemoveChildren && this._reversed ? (l = s = !0, o = "onReverseComplete") : this._rawPrevTime >= 0 && this._first && (l = !0), this._rawPrevTime = t;
                        else {
                            if (this._rawPrevTime = this._duration || !e || t || this._rawPrevTime === t ? t : r, 0 === t && s)
                                for (n = this._first; n && 0 === n._startTime;) n._duration || (s = !1), n = n._next;
                            t = 0, this._initted || (l = !0)
                        }
                    else this._totalTime = this._time = this._rawPrevTime = t;
                    if (this._time !== _ && this._first || i || l) {
                        if (this._initted || (this._initted = !0), this._active || !this._paused && this._time !== _ && t > 0 && (this._active = !0), 0 === _ && this.vars.onStart && 0 !== this._time && (e || this.vars.onStart.apply(this.vars.onStartScope || this, this.vars.onStartParams || c)), this._time >= _)
                            for (n = this._first; n && (a = n._next, !this._paused || m);)(n._active || n._startTime <= this._time && !n._paused && !n._gc) && (n._reversed ? n.render((n._dirty ? n.totalDuration() : n._totalDuration) - (t - n._startTime) * n._timeScale, e, i) : n.render((t - n._startTime) * n._timeScale, e, i)), n = a;
                        else
                            for (n = this._last; n && (a = n._prev, !this._paused || m);)(n._active || _ >= n._startTime && !n._paused && !n._gc) && (n._reversed ? n.render((n._dirty ? n.totalDuration() : n._totalDuration) - (t - n._startTime) * n._timeScale, e, i) : n.render((t - n._startTime) * n._timeScale, e, i)), n = a;
                        this._onUpdate && (e || (h.length && u(), this._onUpdate.apply(this.vars.onUpdateScope || this, this.vars.onUpdateParams || c))), o && (this._gc || (d === this._startTime || p !== this._timeScale) && (0 === this._time || f >= this.totalDuration()) && (s && (h.length && u(), this._timeline.autoRemoveChildren && this._enabled(!1, !1), this._active = !1), !e && this.vars[o] && this.vars[o].apply(this.vars[o + "Scope"] || this, this.vars[o + "Params"] || c)))
                    }
                }, m._hasPausedChild = function() {
                    for (var t = this._first; t;) {
                        if (t._paused || t instanceof n && t._hasPausedChild()) return !0;
                        t = t._next
                    }
                    return !1
                }, m.getChildren = function(t, e, n, r) {
                    r = r || -9999999999;
                    for (var s = [], a = this._first, o = 0; a;) r > a._startTime || (a instanceof i ? !1 !== e && (s[o++] = a) : (!1 !== n && (s[o++] = a), !1 !== t && (s = s.concat(a.getChildren(!0, e, n)), o = s.length))), a = a._next;
                    return s
                }, m.getTweensOf = function(t, e) {
                    var n, r, s = this._gc,
                        a = [],
                        o = 0;
                    for (s && this._enabled(!0, !0), r = (n = i.getTweensOf(t)).length; --r > -1;)(n[r].timeline === this || e && this._contains(n[r])) && (a[o++] = n[r]);
                    return s && this._enabled(!1, !0), a
                }, m.recent = function() {
                    return this._recent
                }, m._contains = function(t) {
                    for (var e = t.timeline; e;) {
                        if (e === this) return !0;
                        e = e.timeline
                    }
                    return !1
                }, m.shiftChildren = function(t, e, i) {
                    i = i || 0;
                    for (var n, r = this._first, s = this._labels; r;) r._startTime >= i && (r._startTime += t), r = r._next;
                    if (e)
                        for (n in s) s[n] >= i && (s[n] += t);
                    return this._uncache(!0)
                }, m._kill = function(t, e) {
                    if (!t && !e) return this._enabled(!1, !1);
                    for (var i = e ? this.getTweensOf(e) : this.getChildren(!0, !0, !1), n = i.length, r = !1; --n > -1;) i[n]._kill(t, e) && (r = !0);
                    return r
                }, m.clear = function(t) {
                    var e = this.getChildren(!1, !0, !0),
                        i = e.length;
                    for (this._time = this._totalTime = 0; --i > -1;) e[i]._enabled(!1, !1);
                    return !1 !== t && (this._labels = {}), this._uncache(!0)
                }, m.invalidate = function() {
                    for (var e = this._first; e;) e.invalidate(), e = e._next;
                    return t.prototype.invalidate.call(this)
                }, m._enabled = function(t, i) {
                    if (t === this._gc)
                        for (var n = this._first; n;) n._enabled(t, !0), n = n._next;
                    return e.prototype._enabled.call(this, t, i)
                }, m.totalTime = function() {
                    this._forcingPlayhead = !0;
                    var e = t.prototype.totalTime.apply(this, arguments);
                    return this._forcingPlayhead = !1, e
                }, m.duration = function(t) {
                    return arguments.length ? (0 !== this.duration() && 0 !== t && this.timeScale(this._duration / t), this) : (this._dirty && this.totalDuration(), this._duration)
                }, m.totalDuration = function(t) {
                    if (!arguments.length) {
                        if (this._dirty) {
                            for (var e, i, n = 0, r = this._last, s = 999999999999; r;) e = r._prev, r._dirty && r.totalDuration(), r._startTime > s && this._sortChildren && !r._paused ? this.add(r, r._startTime - r._delay) : s = r._startTime, 0 > r._startTime && !r._paused && (n -= r._startTime, this._timeline.smoothChildTiming && (this._startTime += r._startTime / this._timeScale), this.shiftChildren(-r._startTime, !1, -9999999999), s = 0), (i = r._startTime + r._totalDuration / r._timeScale) > n && (n = i), r = e;
                            this._duration = this._totalDuration = n, this._dirty = !1
                        }
                        return this._totalDuration
                    }
                    return 0 !== this.totalDuration() && 0 !== t && this.timeScale(this._totalDuration / t), this
                }, m.paused = function(e) {
                    if (!e)
                        for (var i = this._first, n = this._time; i;) i._startTime === n && "isPause" === i.data && (i._rawPrevTime = 0), i = i._next;
                    return t.prototype.paused.apply(this, arguments)
                }, m.usesFrames = function() {
                    for (var e = this._timeline; e._timeline;) e = e._timeline;
                    return e === t._rootFramesTimeline
                }, m.rawTime = function() {
                    return this._paused ? this._totalTime : (this._timeline.rawTime() - this._startTime) * this._timeScale
                }, n
            }, !0), _gsScope._gsDefine("TimelineMax", ["TimelineLite", "TweenLite", "easing.Ease"], function(t, e, i) {
                var n = function(e) {
                        t.call(this, e), this._repeat = this.vars.repeat || 0, this._repeatDelay = this.vars.repeatDelay || 0, this._cycle = 0, this._yoyo = !0 === this.vars.yoyo, this._dirty = !0
                    },
                    r = 1e-10,
                    s = [],
                    a = e._internals,
                    o = a.lazyTweens,
                    l = a.lazyRender,
                    h = new i(null, null, 1, 0),
                    u = n.prototype = new t;
                return u.constructor = n, u.kill()._gc = !1, n.version = "1.16.1", u.invalidate = function() {
                    return this._yoyo = !0 === this.vars.yoyo, this._repeat = this.vars.repeat || 0, this._repeatDelay = this.vars.repeatDelay || 0, this._uncache(!0), t.prototype.invalidate.call(this)
                }, u.addCallback = function(t, i, n, r) {
                    return this.add(e.delayedCall(0, t, n, r), i)
                }, u.removeCallback = function(t, e) {
                    if (t)
                        if (null == e) this._kill(null, t);
                        else
                            for (var i = this.getTweensOf(t, !1), n = i.length, r = this._parseTimeOrLabel(e); --n > -1;) i[n]._startTime === r && i[n]._enabled(!1, !1);
                    return this
                }, u.removePause = function(e) {
                    return this.removeCallback(t._internals.pauseCallback, e)
                }, u.tweenTo = function(t, i) {
                    i = i || {};
                    var n, r, a, o = {
                        ease: h,
                        useFrames: this.usesFrames(),
                        immediateRender: !1
                    };
                    for (r in i) o[r] = i[r];
                    return o.time = this._parseTimeOrLabel(t), n = Math.abs(Number(o.time) - this._time) / this._timeScale || .001, a = new e(this, n, o), o.onStart = function() {
                        a.target.paused(!0), a.vars.time !== a.target.time() && n === a.duration() && a.duration(Math.abs(a.vars.time - a.target.time()) / a.target._timeScale), i.onStart && i.onStart.apply(i.onStartScope || a, i.onStartParams || s)
                    }, a
                }, u.tweenFromTo = function(t, e, i) {
                    i = i || {}, t = this._parseTimeOrLabel(t), i.startAt = {
                        onComplete: this.seek,
                        onCompleteParams: [t],
                        onCompleteScope: this
                    }, i.immediateRender = !1 !== i.immediateRender;
                    var n = this.tweenTo(e, i);
                    return n.duration(Math.abs(n.vars.time - t) / this._timeScale || .001)
                }, u.render = function(t, e, i) {
                    this._gc && this._enabled(!0, !1);
                    var n, a, h, u, c, f, _ = this._dirty ? this.totalDuration() : this._totalDuration,
                        d = this._duration,
                        p = this._time,
                        m = this._totalTime,
                        g = this._startTime,
                        y = this._timeScale,
                        v = this._rawPrevTime,
                        T = this._paused,
                        w = this._cycle;
                    if (t >= _) this._locked || (this._totalTime = _, this._cycle = this._repeat), this._reversed || this._hasPausedChild() || (a = !0, u = "onComplete", c = !!this._timeline.autoRemoveChildren, 0 === this._duration && (0 === t || 0 > v || v === r) && v !== t && this._first && (c = !0, v > r && (u = "onReverseComplete"))), this._rawPrevTime = this._duration || !e || t || this._rawPrevTime === t ? t : r, this._yoyo && 0 != (1 & this._cycle) ? this._time = t = 0 : (this._time = d, t = d + 1e-4);
                    else if (1e-7 > t)
                        if (this._locked || (this._totalTime = this._cycle = 0), this._time = 0, (0 !== p || 0 === d && v !== r && (v > 0 || 0 > t && v >= 0) && !this._locked) && (u = "onReverseComplete", a = this._reversed), 0 > t) this._active = !1, this._timeline.autoRemoveChildren && this._reversed ? (c = a = !0, u = "onReverseComplete") : v >= 0 && this._first && (c = !0), this._rawPrevTime = t;
                        else {
                            if (this._rawPrevTime = d || !e || t || this._rawPrevTime === t ? t : r, 0 === t && a)
                                for (n = this._first; n && 0 === n._startTime;) n._duration || (a = !1), n = n._next;
                            t = 0, this._initted || (c = !0)
                        }
                    else 0 === d && 0 > v && (c = !0), this._time = this._rawPrevTime = t, this._locked || (this._totalTime = t, 0 !== this._repeat && (f = d + this._repeatDelay, this._cycle = this._totalTime / f >> 0, 0 !== this._cycle && this._cycle === this._totalTime / f && this._cycle--, this._time = this._totalTime - this._cycle * f, this._yoyo && 0 != (1 & this._cycle) && (this._time = d - this._time), this._time > d ? (this._time = d, t = d + 1e-4) : 0 > this._time ? this._time = t = 0 : t = this._time));
                    if (this._cycle !== w && !this._locked) {
                        var x = this._yoyo && 0 != (1 & w),
                            b = x === (this._yoyo && 0 != (1 & this._cycle)),
                            S = this._totalTime,
                            P = this._cycle,
                            D = this._rawPrevTime,
                            k = this._time;
                        if (this._totalTime = w * d, w > this._cycle ? x = !x : this._totalTime += d, this._time = p, this._rawPrevTime = 0 === d ? v - 1e-4 : v, this._cycle = w, this._locked = !0, p = x ? 0 : d, this.render(p, e, 0 === d), e || this._gc || this.vars.onRepeat && this.vars.onRepeat.apply(this.vars.onRepeatScope || this, this.vars.onRepeatParams || s), b && (p = x ? d + 1e-4 : -1e-4, this.render(p, !0, !1)), this._locked = !1, this._paused && !T) return;
                        this._time = k, this._totalTime = S, this._cycle = P, this._rawPrevTime = D
                    }
                    if (this._time !== p && this._first || i || c) {
                        if (this._initted || (this._initted = !0), this._active || !this._paused && this._totalTime !== m && t > 0 && (this._active = !0), 0 === m && this.vars.onStart && 0 !== this._totalTime && (e || this.vars.onStart.apply(this.vars.onStartScope || this, this.vars.onStartParams || s)), this._time >= p)
                            for (n = this._first; n && (h = n._next, !this._paused || T);)(n._active || n._startTime <= this._time && !n._paused && !n._gc) && (n._reversed ? n.render((n._dirty ? n.totalDuration() : n._totalDuration) - (t - n._startTime) * n._timeScale, e, i) : n.render((t - n._startTime) * n._timeScale, e, i)), n = h;
                        else
                            for (n = this._last; n && (h = n._prev, !this._paused || T);)(n._active || p >= n._startTime && !n._paused && !n._gc) && (n._reversed ? n.render((n._dirty ? n.totalDuration() : n._totalDuration) - (t - n._startTime) * n._timeScale, e, i) : n.render((t - n._startTime) * n._timeScale, e, i)), n = h;
                        this._onUpdate && (e || (o.length && l(), this._onUpdate.apply(this.vars.onUpdateScope || this, this.vars.onUpdateParams || s))), u && (this._locked || this._gc || (g === this._startTime || y !== this._timeScale) && (0 === this._time || _ >= this.totalDuration()) && (a && (o.length && l(), this._timeline.autoRemoveChildren && this._enabled(!1, !1), this._active = !1), !e && this.vars[u] && this.vars[u].apply(this.vars[u + "Scope"] || this, this.vars[u + "Params"] || s)))
                    } else m !== this._totalTime && this._onUpdate && (e || this._onUpdate.apply(this.vars.onUpdateScope || this, this.vars.onUpdateParams || s))
                }, u.getActive = function(t, e, i) {
                    null == t && (t = !0), null == e && (e = !0), null == i && (i = !1);
                    var n, r, s = [],
                        a = this.getChildren(t, e, i),
                        o = 0,
                        l = a.length;
                    for (n = 0; l > n; n++)(r = a[n]).isActive() && (s[o++] = r);
                    return s
                }, u.getLabelAfter = function(t) {
                    t || 0 !== t && (t = this._time);
                    var e, i = this.getLabelsArray(),
                        n = i.length;
                    for (e = 0; n > e; e++)
                        if (i[e].time > t) return i[e].name;
                    return null
                }, u.getLabelBefore = function(t) {
                    null == t && (t = this._time);
                    for (var e = this.getLabelsArray(), i = e.length; --i > -1;)
                        if (t > e[i].time) return e[i].name;
                    return null
                }, u.getLabelsArray = function() {
                    var t, e = [],
                        i = 0;
                    for (t in this._labels) e[i++] = {
                        time: this._labels[t],
                        name: t
                    };
                    return e.sort(function(t, e) {
                        return t.time - e.time
                    }), e
                }, u.progress = function(t, e) {
                    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && 0 != (1 & this._cycle) ? 1 - t : t) + this._cycle * (this._duration + this._repeatDelay), e) : this._time / this.duration()
                }, u.totalProgress = function(t, e) {
                    return arguments.length ? this.totalTime(this.totalDuration() * t, e) : this._totalTime / this.totalDuration()
                }, u.totalDuration = function(e) {
                    return arguments.length ? -1 === this._repeat ? this : this.duration((e - this._repeat * this._repeatDelay) / (this._repeat + 1)) : (this._dirty && (t.prototype.totalDuration.call(this), this._totalDuration = -1 === this._repeat ? 999999999999 : this._duration * (this._repeat + 1) + this._repeatDelay * this._repeat), this._totalDuration)
                }, u.time = function(t, e) {
                    return arguments.length ? (this._dirty && this.totalDuration(), t > this._duration && (t = this._duration), this._yoyo && 0 != (1 & this._cycle) ? t = this._duration - t + this._cycle * (this._duration + this._repeatDelay) : 0 !== this._repeat && (t += this._cycle * (this._duration + this._repeatDelay)), this.totalTime(t, e)) : this._time
                }, u.repeat = function(t) {
                    return arguments.length ? (this._repeat = t, this._uncache(!0)) : this._repeat
                }, u.repeatDelay = function(t) {
                    return arguments.length ? (this._repeatDelay = t, this._uncache(!0)) : this._repeatDelay
                }, u.yoyo = function(t) {
                    return arguments.length ? (this._yoyo = t, this) : this._yoyo
                }, u.currentLabel = function(t) {
                    return arguments.length ? this.seek(t, !0) : this.getLabelBefore(this._time + 1e-8)
                }, n
            }, !0),
            function() {
                var t = 180 / Math.PI,
                    e = [],
                    i = [],
                    n = [],
                    r = {},
                    s = _gsScope._gsDefine.globals,
                    a = function(t, e, i, n) {
                        this.a = t, this.b = e, this.c = i, this.d = n, this.da = n - t, this.ca = i - t, this.ba = e - t
                    },
                    o = function(t, e, i, n) {
                        var r = {
                                a: t
                            },
                            s = {},
                            a = {},
                            o = {
                                c: n
                            },
                            l = (t + e) / 2,
                            h = (e + i) / 2,
                            u = (i + n) / 2,
                            c = (l + h) / 2,
                            f = (h + u) / 2,
                            _ = (f - c) / 8;
                        return r.b = l + (t - l) / 4, s.b = c + _, r.c = s.a = (r.b + s.b) / 2, s.c = a.a = (c + f) / 2, a.b = f - _, o.b = u + (n - u) / 4, a.c = o.a = (a.b + o.b) / 2, [r, s, a, o]
                    },
                    l = function(t, r, s, a, l) {
                        var h, u, c, f, _, d, p, m, g, y, v, T, w, x = t.length - 1,
                            b = 0,
                            S = t[0].a;
                        for (h = 0; x > h; h++) _ = t[b], u = _.a, c = _.d, f = t[b + 1].d, l ? (v = e[h], T = i[h], w = .25 * (T + v) * r / (a ? .5 : n[h] || .5), d = c - (c - u) * (a ? .5 * r : 0 !== v ? w / v : 0), p = c + (f - c) * (a ? .5 * r : 0 !== T ? w / T : 0), m = c - (d + ((p - d) * (3 * v / (v + T) + .5) / 4 || 0))) : (d = c - .5 * (c - u) * r, p = c + .5 * (f - c) * r, m = c - (d + p) / 2), d += m, p += m, _.c = g = d, _.b = 0 !== h ? S : S = _.a + .6 * (_.c - _.a), _.da = c - u, _.ca = g - u, _.ba = S - u, s ? (y = o(u, S, g, c), t.splice(b, 1, y[0], y[1], y[2], y[3]), b += 4) : b++, S = p;
                        (_ = t[b]).b = S, _.c = S + .4 * (_.d - S), _.da = _.d - _.a, _.ca = _.c - _.a, _.ba = S - _.a, s && (y = o(_.a, S, _.c, _.d), t.splice(b, 1, y[0], y[1], y[2], y[3]))
                    },
                    h = function(t, n, r, s) {
                        var o, l, h, u, c, f, _ = [];
                        if (s)
                            for (t = [s].concat(t), l = t.length; --l > -1;) "string" == typeof(f = t[l][n]) && "=" === f.charAt(1) && (t[l][n] = s[n] + Number(f.charAt(0) + f.substr(2)));
                        if (0 > (o = t.length - 2)) return _[0] = new a(t[0][n], 0, 0, t[-1 > o ? 0 : 1][n]), _;
                        for (l = 0; o > l; l++) h = t[l][n], u = t[l + 1][n], _[l] = new a(h, 0, 0, u), r && (c = t[l + 2][n], e[l] = (e[l] || 0) + (u - h) * (u - h), i[l] = (i[l] || 0) + (c - u) * (c - u));
                        return _[l] = new a(t[l][n], 0, 0, t[l + 1][n]), _
                    },
                    u = function(t, s, a, o, u, c) {
                        var f, _, d, p, m, g, y, v, T = {},
                            w = [],
                            x = c || t[0];
                        u = "string" == typeof u ? "," + u + "," : ",x,y,z,left,top,right,bottom,marginTop,marginLeft,marginRight,marginBottom,paddingLeft,paddingTop,paddingRight,paddingBottom,backgroundPosition,backgroundPosition_y,", null == s && (s = 1);
                        for (_ in t[0]) w.push(_);
                        if (t.length > 1) {
                            for (v = t[t.length - 1], y = !0, f = w.length; --f > -1;)
                                if (_ = w[f], Math.abs(x[_] - v[_]) > .05) {
                                    y = !1;
                                    break
                                }
                            y && (t = t.concat(), c && t.unshift(c), t.push(t[1]), c = t[t.length - 3])
                        }
                        for (e.length = i.length = n.length = 0, f = w.length; --f > -1;) _ = w[f], r[_] = -1 !== u.indexOf("," + _ + ","), T[_] = h(t, _, r[_], c);
                        for (f = e.length; --f > -1;) e[f] = Math.sqrt(e[f]), i[f] = Math.sqrt(i[f]);
                        if (!o) {
                            for (f = w.length; --f > -1;)
                                if (r[_])
                                    for (d = T[w[f]], g = d.length - 1, p = 0; g > p; p++) m = d[p + 1].da / i[p] + d[p].da / e[p], n[p] = (n[p] || 0) + m * m;
                            for (f = n.length; --f > -1;) n[f] = Math.sqrt(n[f])
                        }
                        for (f = w.length, p = a ? 4 : 1; --f > -1;) _ = w[f], d = T[_], l(d, s, a, o, r[_]), y && (d.splice(0, p), d.splice(d.length - p, p));
                        return T
                    },
                    c = function(t, e, i) {
                        var n, r, s, o, l, h, u, c, f, _, d, p = {},
                            m = "cubic" === (e = e || "soft") ? 3 : 2,
                            g = "soft" === e,
                            y = [];
                        if (g && i && (t = [i].concat(t)), null == t || m + 1 > t.length) throw "invalid Bezier data";
                        for (f in t[0]) y.push(f);
                        for (h = y.length; --h > -1;) {
                            for (p[f = y[h]] = l = [], _ = 0, c = t.length, u = 0; c > u; u++) n = null == i ? t[u][f] : "string" == typeof(d = t[u][f]) && "=" === d.charAt(1) ? i[f] + Number(d.charAt(0) + d.substr(2)) : Number(d), g && u > 1 && c - 1 > u && (l[_++] = (n + l[_ - 2]) / 2), l[_++] = n;
                            for (c = _ - m + 1, _ = 0, u = 0; c > u; u += m) n = l[u], r = l[u + 1], s = l[u + 2], o = 2 === m ? 0 : l[u + 3], l[_++] = d = 3 === m ? new a(n, r, s, o) : new a(n, (2 * r + n) / 3, (2 * r + s) / 3, s);
                            l.length = _
                        }
                        return p
                    },
                    f = function(t, e, i) {
                        for (var n, r, s, a, o, l, h, u, c, f, _, d = 1 / i, p = t.length; --p > -1;)
                            for (f = t[p], s = f.a, a = f.d - s, o = f.c - s, l = f.b - s, n = r = 0, u = 1; i >= u; u++) h = d * u, c = 1 - h, n = r - (r = (h * h * a + 3 * c * (h * o + c * l)) * h), _ = p * i + u - 1, e[_] = (e[_] || 0) + n * n
                    },
                    _ = function(t, e) {
                        var i, n, r, s, a = [],
                            o = [],
                            l = 0,
                            h = 0,
                            u = (e = e >> 0 || 6) - 1,
                            c = [],
                            _ = [];
                        for (i in t) f(t[i], a, e);
                        for (r = a.length, n = 0; r > n; n++) l += Math.sqrt(a[n]), s = n % e, _[s] = l, s === u && (h += l, s = n / e >> 0, c[s] = _, o[s] = h, l = 0, _ = []);
                        return {
                            length: h,
                            lengths: o,
                            segments: c
                        }
                    },
                    d = _gsScope._gsDefine.plugin({
                        propName: "bezier",
                        priority: -1,
                        version: "1.3.4",
                        API: 2,
                        global: !0,
                        init: function(t, e, i) {
                            this._target = t, e instanceof Array && (e = {
                                values: e
                            }), this._func = {}, this._round = {}, this._props = [], this._timeRes = null == e.timeResolution ? 6 : parseInt(e.timeResolution, 10);
                            var n, r, s, a, o, l = e.values || [],
                                h = {},
                                f = l[0],
                                d = e.autoRotate || i.vars.orientToBezier;
                            this._autoRotate = d ? d instanceof Array ? d : [
                                ["x", "y", "rotation", !0 === d ? 0 : Number(d) || 0]
                            ] : null;
                            for (n in f) this._props.push(n);
                            for (s = this._props.length; --s > -1;) n = this._props[s], this._overwriteProps.push(n), r = this._func[n] = "function" == typeof t[n], h[n] = r ? t[n.indexOf("set") || "function" != typeof t["get" + n.substr(3)] ? n : "get" + n.substr(3)]() : parseFloat(t[n]), o || h[n] !== l[0][n] && (o = h);
                            if (this._beziers = "cubic" !== e.type && "quadratic" !== e.type && "soft" !== e.type ? u(l, isNaN(e.curviness) ? 1 : e.curviness, !1, "thruBasic" === e.type, e.correlate, o) : c(l, e.type, h), this._segCount = this._beziers[n].length, this._timeRes) {
                                var p = _(this._beziers, this._timeRes);
                                this._length = p.length, this._lengths = p.lengths, this._segments = p.segments, this._l1 = this._li = this._s1 = this._si = 0, this._l2 = this._lengths[0], this._curSeg = this._segments[0], this._s2 = this._curSeg[0], this._prec = 1 / this._curSeg.length
                            }
                            if (d = this._autoRotate)
                                for (this._initialRotations = [], d[0] instanceof Array || (this._autoRotate = d = [d]), s = d.length; --s > -1;) {
                                    for (a = 0; 3 > a; a++) n = d[s][a], this._func[n] = "function" == typeof t[n] && t[n.indexOf("set") || "function" != typeof t["get" + n.substr(3)] ? n : "get" + n.substr(3)];
                                    n = d[s][2], this._initialRotations[s] = this._func[n] ? this._func[n].call(this._target) : this._target[n]
                                }
                            return this._startRatio = i.vars.runBackwards ? 1 : 0, !0
                        },
                        set: function(e) {
                            var i, n, r, s, a, o, l, h, u, c, f = this._segCount,
                                _ = this._func,
                                d = this._target,
                                p = e !== this._startRatio;
                            if (this._timeRes) {
                                if (u = this._lengths, c = this._curSeg, e *= this._length, r = this._li, e > this._l2 && f - 1 > r) {
                                    for (h = f - 1; h > r && e >= (this._l2 = u[++r]););
                                    this._l1 = u[r - 1], this._li = r, this._curSeg = c = this._segments[r], this._s2 = c[this._s1 = this._si = 0]
                                } else if (this._l1 > e && r > 0) {
                                    for (; r > 0 && (this._l1 = u[--r]) >= e;);
                                    0 === r && this._l1 > e ? this._l1 = 0 : r++, this._l2 = u[r], this._li = r, this._curSeg = c = this._segments[r], this._s1 = c[(this._si = c.length - 1) - 1] || 0, this._s2 = c[this._si]
                                }
                                if (i = r, e -= this._l1, r = this._si, e > this._s2 && c.length - 1 > r) {
                                    for (h = c.length - 1; h > r && e >= (this._s2 = c[++r]););
                                    this._s1 = c[r - 1], this._si = r
                                } else if (this._s1 > e && r > 0) {
                                    for (; r > 0 && (this._s1 = c[--r]) >= e;);
                                    0 === r && this._s1 > e ? this._s1 = 0 : r++, this._s2 = c[r], this._si = r
                                }
                                o = (r + (e - this._s1) / (this._s2 - this._s1)) * this._prec
                            } else i = 0 > e ? 0 : e >= 1 ? f - 1 : f * e >> 0, o = (e - i * (1 / f)) * f;
                            for (n = 1 - o, r = this._props.length; --r > -1;) s = this._props[r], a = this._beziers[s][i], l = (o * o * a.da + 3 * n * (o * a.ca + n * a.ba)) * o + a.a, this._round[s] && (l = Math.round(l)), _[s] ? d[s](l) : d[s] = l;
                            if (this._autoRotate) {
                                var m, g, y, v, T, w, x, b = this._autoRotate;
                                for (r = b.length; --r > -1;) s = b[r][2], w = b[r][3] || 0, x = !0 === b[r][4] ? 1 : t, a = this._beziers[b[r][0]], m = this._beziers[b[r][1]], a && m && (a = a[i], m = m[i], g = a.a + (a.b - a.a) * o, v = a.b + (a.c - a.b) * o, g += (v - g) * o, v += (a.c + (a.d - a.c) * o - v) * o, y = m.a + (m.b - m.a) * o, T = m.b + (m.c - m.b) * o, y += (T - y) * o, T += (m.c + (m.d - m.c) * o - T) * o, l = p ? Math.atan2(T - y, v - g) * x + w : this._initialRotations[r], _[s] ? d[s](l) : d[s] = l)
                            }
                        }
                    }),
                    p = d.prototype;
                d.bezierThrough = u, d.cubicToQuadratic = o, d._autoCSS = !0, d.quadraticToCubic = function(t, e, i) {
                    return new a(t, (2 * e + t) / 3, (2 * e + i) / 3, i)
                }, d._cssRegister = function() {
                    var t = s.CSSPlugin;
                    if (t) {
                        var e = t._internals,
                            i = e._parseToProxy,
                            n = e._setPluginRatio,
                            r = e.CSSPropTween;
                        e._registerComplexSpecialProp("bezier", {
                            parser: function(t, e, s, a, o, l) {
                                e instanceof Array && (e = {
                                    values: e
                                }), l = new d;
                                var h, u, c, f = e.values,
                                    _ = f.length - 1,
                                    p = [],
                                    m = {};
                                if (0 > _) return o;
                                for (h = 0; _ >= h; h++) c = i(t, f[h], a, o, l, _ !== h), p[h] = c.end;
                                for (u in e) m[u] = e[u];
                                return m.values = p, o = new r(t, "bezier", 0, 0, c.pt, 2), o.data = c, o.plugin = l, o.setRatio = n, 0 === m.autoRotate && (m.autoRotate = !0), !m.autoRotate || m.autoRotate instanceof Array || (h = !0 === m.autoRotate ? 0 : Number(m.autoRotate), m.autoRotate = null != c.end.left ? [
                                    ["left", "top", "rotation", h, !1]
                                ] : null != c.end.x && [
                                    ["x", "y", "rotation", h, !1]
                                ]), m.autoRotate && (a._transform || a._enableTransforms(!1), c.autoRotate = a._target._gsTransform), l._onInitTween(c.proxy, m, a._tween), o
                            }
                        })
                    }
                }, p._roundProps = function(t, e) {
                    for (var i = this._overwriteProps, n = i.length; --n > -1;)(t[i[n]] || t.bezier || t.bezierThrough) && (this._round[i[n]] = e)
                }, p._kill = function(t) {
                    var e, i, n = this._props;
                    for (e in this._beziers)
                        if (e in t)
                            for (delete this._beziers[e], delete this._func[e], i = n.length; --i > -1;) n[i] === e && n.splice(i, 1);
                    return this._super._kill.call(this, t)
                }
            }(), _gsScope._gsDefine("plugins.CSSPlugin", ["plugins.TweenPlugin", "TweenLite"], function(t, e) {
                var i, n, r, s, a = function() {
                        t.call(this, "css"), this._overwriteProps.length = 0, this.setRatio = a.prototype.setRatio
                    },
                    o = _gsScope._gsDefine.globals,
                    l = {},
                    h = a.prototype = new t("css");
                h.constructor = a, a.version = "1.16.1", a.API = 2, a.defaultTransformPerspective = 0, a.defaultSkewType = "compensated", h = "px", a.suffixMap = {
                    top: h,
                    right: h,
                    bottom: h,
                    left: h,
                    width: h,
                    height: h,
                    fontSize: h,
                    padding: h,
                    margin: h,
                    perspective: h,
                    lineHeight: ""
                };
                var u, c, f, _, d, p, m = /(?:\d|\-\d|\.\d|\-\.\d)+/g,
                    g = /(?:\d|\-\d|\.\d|\-\.\d|\+=\d|\-=\d|\+=.\d|\-=\.\d)+/g,
                    y = /(?:\+=|\-=|\-|\b)[\d\-\.]+[a-zA-Z0-9]*(?:%|\b)/gi,
                    v = /(?![+-]?\d*\.?\d+|[+-]|e[+-]\d+)[^0-9]/g,
                    T = /(?:\d|\-|\+|=|#|\.)*/g,
                    w = /opacity *= *([^)]*)/i,
                    x = /opacity:([^;]*)/i,
                    b = /alpha\(opacity *=.+?\)/i,
                    S = /^(rgb|hsl)/,
                    P = /([A-Z])/g,
                    D = /-([a-z])/gi,
                    k = /(^(?:url\(\"|url\())|(?:(\"\))$|\)$)/gi,
                    M = function(t, e) {
                        return e.toUpperCase()
                    },
                    O = /(?:Left|Right|Width)/i,
                    C = /(M11|M12|M21|M22)=[\d\-\.e]+/gi,
                    A = /progid\:DXImageTransform\.Microsoft\.Matrix\(.+?\)/i,
                    R = /,(?=[^\)]*(?:\(|$))/gi,
                    Y = Math.PI / 180,
                    N = 180 / Math.PI,
                    L = {},
                    F = document,
                    E = function(t) {
                        return F.createElementNS ? F.createElementNS("http://www.w3.org/1999/xhtml", t) : F.createElement(t)
                    },
                    I = E("div"),
                    z = E("img"),
                    U = a._internals = {
                        _specialProps: l
                    },
                    X = navigator.userAgent,
                    B = function() {
                        var t = X.indexOf("Android"),
                            e = E("a");
                        return f = -1 !== X.indexOf("Safari") && -1 === X.indexOf("Chrome") && (-1 === t || Number(X.substr(t + 8, 1)) > 3), d = f && 6 > Number(X.substr(X.indexOf("Version/") + 8, 1)), _ = -1 !== X.indexOf("Firefox"), (/MSIE ([0-9]{1,}[\.0-9]{0,})/.exec(X) || /Trident\/.*rv:([0-9]{1,}[\.0-9]{0,})/.exec(X)) && (p = parseFloat(RegExp.$1)), !!e && (e.style.cssText = "top:1px;opacity:.55;", /^0.55/.test(e.style.opacity))
                    }(),
                    W = function(t) {
                        return w.test("string" == typeof t ? t : (t.currentStyle ? t.currentStyle.filter : t.style.filter) || "") ? parseFloat(RegExp.$1) / 100 : 1
                    },
                    G = function(t) {
                        window.console && console.log(t)
                    },
                    j = "",
                    q = "",
                    H = function(t, e) {
                        var i, n, r = (e = e || I).style;
                        if (void 0 !== r[t]) return t;
                        for (t = t.charAt(0).toUpperCase() + t.substr(1), i = ["O", "Moz", "ms", "Ms", "Webkit"], n = 5; --n > -1 && void 0 === r[i[n] + t];);
                        return n >= 0 ? (q = 3 === n ? "ms" : i[n], j = "-" + q.toLowerCase() + "-", q + t) : null
                    },
                    V = F.defaultView ? F.defaultView.getComputedStyle : function() {},
                    Z = a.getStyle = function(t, e, i, n, r) {
                        var s;
                        return B || "opacity" !== e ? (!n && t.style[e] ? s = t.style[e] : (i = i || V(t)) ? s = i[e] || i.getPropertyValue(e) || i.getPropertyValue(e.replace(P, "-$1").toLowerCase()) : t.currentStyle && (s = t.currentStyle[e]), null == r || s && "none" !== s && "auto" !== s && "auto auto" !== s ? s : r) : W(t)
                    },
                    $ = U.convertToPixels = function(t, i, n, r, s) {
                        if ("px" === r || !r) return n;
                        if ("auto" === r || !n) return 0;
                        var o, l, h, u = O.test(i),
                            c = t,
                            f = I.style,
                            _ = 0 > n;
                        if (_ && (n = -n), "%" === r && -1 !== i.indexOf("border")) o = n / 100 * (u ? t.clientWidth : t.clientHeight);
                        else {
                            if (f.cssText = "border:0 solid red;position:" + Z(t, "position") + ";line-height:0;", "%" !== r && c.appendChild) f[u ? "borderLeftWidth" : "borderTopWidth"] = n + r;
                            else {
                                if (c = t.parentNode || F.body, l = c._gsCache, h = e.ticker.frame, l && u && l.time === h) return l.width * n / 100;
                                f[u ? "width" : "height"] = n + r
                            }
                            c.appendChild(I), o = parseFloat(I[u ? "offsetWidth" : "offsetHeight"]), c.removeChild(I), u && "%" === r && !1 !== a.cacheWidths && (l = c._gsCache = c._gsCache || {}, l.time = h, l.width = o / n * 100), 0 !== o || s || (o = $(t, i, n, r, !0))
                        }
                        return _ ? -o : o
                    },
                    Q = U.calculateOffset = function(t, e, i) {
                        if ("absolute" !== Z(t, "position", i)) return 0;
                        var n = "left" === e ? "Left" : "Top",
                            r = Z(t, "margin" + n, i);
                        return t["offset" + n] - ($(t, e, parseFloat(r), r.replace(T, "")) || 0)
                    },
                    K = function(t, e) {
                        var i, n, r, s = {};
                        if (e = e || V(t, null))
                            if (i = e.length)
                                for (; --i > -1;)(-1 === (r = e[i]).indexOf("-transform") || xt === r) && (s[r.replace(D, M)] = e.getPropertyValue(r));
                            else
                                for (i in e)(-1 === i.indexOf("Transform") || wt === i) && (s[i] = e[i]);
                        else if (e = t.currentStyle || t.style)
                            for (i in e) "string" == typeof i && void 0 === s[i] && (s[i.replace(D, M)] = e[i]);
                        return B || (s.opacity = W(t)), n = At(t, e, !1), s.rotation = n.rotation, s.skewX = n.skewX, s.scaleX = n.scaleX, s.scaleY = n.scaleY, s.x = n.x, s.y = n.y, St && (s.z = n.z, s.rotationX = n.rotationX, s.rotationY = n.rotationY, s.scaleZ = n.scaleZ), s.filters && delete s.filters, s
                    },
                    J = function(t, e, i, n, r) {
                        var s, a, o, l = {},
                            h = t.style;
                        for (a in i) "cssText" !== a && "length" !== a && isNaN(a) && (e[a] !== (s = i[a]) || r && r[a]) && -1 === a.indexOf("Origin") && ("number" == typeof s || "string" == typeof s) && (l[a] = "auto" !== s || "left" !== a && "top" !== a ? "" !== s && "auto" !== s && "none" !== s || "string" != typeof e[a] || "" === e[a].replace(v, "") ? s : 0 : Q(t, a), void 0 !== h[a] && (o = new _t(h, a, h[a], o)));
                        if (n)
                            for (a in n) "className" !== a && (l[a] = n[a]);
                        return {
                            difs: l,
                            firstMPT: o
                        }
                    },
                    tt = {
                        width: ["Left", "Right"],
                        height: ["Top", "Bottom"]
                    },
                    et = ["marginLeft", "marginRight", "marginTop", "marginBottom"],
                    it = function(t, e, i) {
                        var n = parseFloat("width" === e ? t.offsetWidth : t.offsetHeight),
                            r = tt[e],
                            s = r.length;
                        for (i = i || V(t, null); --s > -1;) n -= parseFloat(Z(t, "padding" + r[s], i, !0)) || 0, n -= parseFloat(Z(t, "border" + r[s] + "Width", i, !0)) || 0;
                        return n
                    },
                    nt = function(t, e) {
                        (null == t || "" === t || "auto" === t || "auto auto" === t) && (t = "0 0");
                        var i = t.split(" "),
                            n = -1 !== t.indexOf("left") ? "0%" : -1 !== t.indexOf("right") ? "100%" : i[0],
                            r = -1 !== t.indexOf("top") ? "0%" : -1 !== t.indexOf("bottom") ? "100%" : i[1];
                        return null == r ? r = "center" === n ? "50%" : "0" : "center" === r && (r = "50%"), ("center" === n || isNaN(parseFloat(n)) && -1 === (n + "").indexOf("=")) && (n = "50%"), t = n + " " + r + (i.length > 2 ? " " + i[2] : ""), e && (e.oxp = -1 !== n.indexOf("%"), e.oyp = -1 !== r.indexOf("%"), e.oxr = "=" === n.charAt(1), e.oyr = "=" === r.charAt(1), e.ox = parseFloat(n.replace(v, "")), e.oy = parseFloat(r.replace(v, "")), e.v = t), e || t
                    },
                    rt = function(t, e) {
                        return "string" == typeof t && "=" === t.charAt(1) ? parseInt(t.charAt(0) + "1", 10) * parseFloat(t.substr(2)) : parseFloat(t) - parseFloat(e)
                    },
                    st = function(t, e) {
                        return null == t ? e : "string" == typeof t && "=" === t.charAt(1) ? parseInt(t.charAt(0) + "1", 10) * parseFloat(t.substr(2)) + e : parseFloat(t)
                    },
                    at = function(t, e, i, n) {
                        var r, s, a, o, l;
                        return null == t ? o = e : "number" == typeof t ? o = t : (r = 360, s = t.split("_"), l = "=" === t.charAt(1), a = (l ? parseInt(t.charAt(0) + "1", 10) * parseFloat(s[0].substr(2)) : parseFloat(s[0])) * (-1 === t.indexOf("rad") ? 1 : N) - (l ? 0 : e), s.length && (n && (n[i] = e + a), -1 !== t.indexOf("short") && (a %= r) != a % (r / 2) && (a = 0 > a ? a + r : a - r), -1 !== t.indexOf("_cw") && 0 > a ? a = (a + 9999999999 * r) % r - (0 | a / r) * r : -1 !== t.indexOf("ccw") && a > 0 && (a = (a - 9999999999 * r) % r - (0 | a / r) * r)), o = e + a), 1e-6 > o && o > -1e-6 && (o = 0), o
                    },
                    ot = {
                        aqua: [0, 255, 255],
                        lime: [0, 255, 0],
                        silver: [192, 192, 192],
                        black: [0, 0, 0],
                        maroon: [128, 0, 0],
                        teal: [0, 128, 128],
                        blue: [0, 0, 255],
                        navy: [0, 0, 128],
                        white: [255, 255, 255],
                        fuchsia: [255, 0, 255],
                        olive: [128, 128, 0],
                        yellow: [255, 255, 0],
                        orange: [255, 165, 0],
                        gray: [128, 128, 128],
                        purple: [128, 0, 128],
                        green: [0, 128, 0],
                        red: [255, 0, 0],
                        pink: [255, 192, 203],
                        cyan: [0, 255, 255],
                        transparent: [255, 255, 255, 0]
                    },
                    lt = function(t, e, i) {
                        return 0 | 255 * (1 > 6 * (t = 0 > t ? t + 1 : t > 1 ? t - 1 : t) ? e + 6 * (i - e) * t : .5 > t ? i : 2 > 3 * t ? e + 6 * (i - e) * (2 / 3 - t) : e) + .5
                    },
                    ht = a.parseColor = function(t) {
                        var e, i, n, r, s, a;
                        return t && "" !== t ? "number" == typeof t ? [t >> 16, 255 & t >> 8, 255 & t] : ("," === t.charAt(t.length - 1) && (t = t.substr(0, t.length - 1)), ot[t] ? ot[t] : "#" === t.charAt(0) ? (4 === t.length && (e = t.charAt(1), i = t.charAt(2), n = t.charAt(3), t = "#" + e + e + i + i + n + n), t = parseInt(t.substr(1), 16), [t >> 16, 255 & t >> 8, 255 & t]) : "hsl" === t.substr(0, 3) ? (t = t.match(m), r = Number(t[0]) % 360 / 360, s = Number(t[1]) / 100, a = Number(t[2]) / 100, i = .5 >= a ? a * (s + 1) : a + s - a * s, e = 2 * a - i, t.length > 3 && (t[3] = Number(t[3])), t[0] = lt(r + 1 / 3, e, i), t[1] = lt(r, e, i), t[2] = lt(r - 1 / 3, e, i), t) : (t = t.match(m) || ot.transparent, t[0] = Number(t[0]), t[1] = Number(t[1]), t[2] = Number(t[2]), t.length > 3 && (t[3] = Number(t[3])), t)) : ot.black
                    },
                    ut = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#.+?\\b";
                for (h in ot) ut += "|" + h + "\\b";
                ut = RegExp(ut + ")", "gi");
                var ct = function(t, e, i, n) {
                        if (null == t) return function(t) {
                            return t
                        };
                        var r, s = e ? (t.match(ut) || [""])[0] : "",
                            a = t.split(s).join("").match(y) || [],
                            o = t.substr(0, t.indexOf(a[0])),
                            l = ")" === t.charAt(t.length - 1) ? ")" : "",
                            h = -1 !== t.indexOf(" ") ? " " : ",",
                            u = a.length,
                            c = u > 0 ? a[0].replace(m, "") : "";
                        return u ? r = e ? function(t) {
                            var e, f, _, d;
                            if ("number" == typeof t) t += c;
                            else if (n && R.test(t)) {
                                for (d = t.replace(R, "|").split("|"), _ = 0; d.length > _; _++) d[_] = r(d[_]);
                                return d.join(",")
                            }
                            if (e = (t.match(ut) || [s])[0], f = t.split(e).join("").match(y) || [], _ = f.length, u > _--)
                                for (; u > ++_;) f[_] = i ? f[0 | (_ - 1) / 2] : a[_];
                            return o + f.join(h) + h + e + l + (-1 !== t.indexOf("inset") ? " inset" : "")
                        } : function(t) {
                            var e, s, f;
                            if ("number" == typeof t) t += c;
                            else if (n && R.test(t)) {
                                for (s = t.replace(R, "|").split("|"), f = 0; s.length > f; f++) s[f] = r(s[f]);
                                return s.join(",")
                            }
                            if (e = t.match(y) || [], f = e.length, u > f--)
                                for (; u > ++f;) e[f] = i ? e[0 | (f - 1) / 2] : a[f];
                            return o + e.join(h) + l
                        } : function(t) {
                            return t
                        }
                    },
                    ft = function(t) {
                        return t = t.split(","),
                            function(e, i, n, r, s, a, o) {
                                var l, h = (i + "").split(" ");
                                for (o = {}, l = 0; 4 > l; l++) o[t[l]] = h[l] = h[l] || h[(l - 1) / 2 >> 0];
                                return r.parse(e, o, s, a)
                            }
                    },
                    _t = (U._setPluginRatio = function(t) {
                        this.plugin.setRatio(t);
                        for (var e, i, n, r, s = this.data, a = s.proxy, o = s.firstMPT; o;) e = a[o.v], o.r ? e = Math.round(e) : 1e-6 > e && e > -1e-6 && (e = 0), o.t[o.p] = e, o = o._next;
                        if (s.autoRotate && (s.autoRotate.rotation = a.rotation), 1 === t)
                            for (o = s.firstMPT; o;) {
                                if ((i = o.t).type) {
                                    if (1 === i.type) {
                                        for (r = i.xs0 + i.s + i.xs1, n = 1; i.l > n; n++) r += i["xn" + n] + i["xs" + (n + 1)];
                                        i.e = r
                                    }
                                } else i.e = i.s + i.xs0;
                                o = o._next
                            }
                    }, function(t, e, i, n, r) {
                        this.t = t, this.p = e, this.v = i, this.r = r, n && (n._prev = this, this._next = n)
                    }),
                    dt = (U._parseToProxy = function(t, e, i, n, r, s) {
                        var a, o, l, h, u, c = n,
                            f = {},
                            _ = {},
                            d = i._transform,
                            p = L;
                        for (i._transform = null, L = e, n = u = i.parse(t, e, n, r), L = p, s && (i._transform = d, c && (c._prev = null, c._prev && (c._prev._next = null))); n && n !== c;) {
                            if (1 >= n.type && (o = n.p, _[o] = n.s + n.c, f[o] = n.s, s || (h = new _t(n, "s", o, h, n.r), n.c = 0), 1 === n.type))
                                for (a = n.l; --a > 0;) l = "xn" + a, o = n.p + "_" + l, _[o] = n.data[l], f[o] = n[l], s || (h = new _t(n, l, o, h, n.rxp[l]));
                            n = n._next
                        }
                        return {
                            proxy: f,
                            end: _,
                            firstMPT: h,
                            pt: u
                        }
                    }, U.CSSPropTween = function(t, e, n, r, a, o, l, h, u, c, f) {
                        this.t = t, this.p = e, this.s = n, this.c = r, this.n = l || e, t instanceof dt || s.push(this.n), this.r = h, this.type = o || 0, u && (this.pr = u, i = !0), this.b = void 0 === c ? n : c, this.e = void 0 === f ? n + r : f, a && (this._next = a, a._prev = this)
                    }),
                    pt = a.parseComplex = function(t, e, i, n, r, s, a, o, l, h) {
                        i = i || s || "", a = new dt(t, e, 0, 0, a, h ? 2 : 1, null, !1, o, i, n), n += "";
                        var c, f, _, d, p, y, v, T, w, x, b, P, D = i.split(", ").join(",").split(" "),
                            k = n.split(", ").join(",").split(" "),
                            M = D.length,
                            O = !1 !== u;
                        for ((-1 !== n.indexOf(",") || -1 !== i.indexOf(",")) && (D = D.join(" ").replace(R, ", ").split(" "), k = k.join(" ").replace(R, ", ").split(" "), M = D.length), M !== k.length && (D = (s || "").split(" "), M = D.length), a.plugin = l, a.setRatio = h, c = 0; M > c; c++)
                            if (d = D[c], p = k[c], (T = parseFloat(d)) || 0 === T) a.appendXtra("", T, rt(p, T), p.replace(g, ""), O && -1 !== p.indexOf("px"), !0);
                            else if (r && ("#" === d.charAt(0) || ot[d] || S.test(d))) P = "," === p.charAt(p.length - 1) ? ")," : ")", d = ht(d), p = ht(p), (w = d.length + p.length > 6) && !B && 0 === p[3] ? (a["xs" + a.l] += a.l ? " transparent" : "transparent", a.e = a.e.split(k[c]).join("transparent")) : (B || (w = !1), a.appendXtra(w ? "rgba(" : "rgb(", d[0], p[0] - d[0], ",", !0, !0).appendXtra("", d[1], p[1] - d[1], ",", !0).appendXtra("", d[2], p[2] - d[2], w ? "," : P, !0), w && (d = 4 > d.length ? 1 : d[3], a.appendXtra("", d, (4 > p.length ? 1 : p[3]) - d, P, !1)));
                        else if (y = d.match(m)) {
                            if (!(v = p.match(g)) || v.length !== y.length) return a;
                            for (_ = 0, f = 0; y.length > f; f++) b = y[f], x = d.indexOf(b, _), a.appendXtra(d.substr(_, x - _), Number(b), rt(v[f], b), "", O && "px" === d.substr(x + b.length, 2), 0 === f), _ = x + b.length;
                            a["xs" + a.l] += d.substr(_)
                        } else a["xs" + a.l] += a.l ? " " + d : d;
                        if (-1 !== n.indexOf("=") && a.data) {
                            for (P = a.xs0 + a.data.s, c = 1; a.l > c; c++) P += a["xs" + c] + a.data["xn" + c];
                            a.e = P + a["xs" + c]
                        }
                        return a.l || (a.type = -1, a.xs0 = a.e), a.xfirst || a
                    },
                    mt = 9;
                for ((h = dt.prototype).l = h.pr = 0; --mt > 0;) h["xn" + mt] = 0, h["xs" + mt] = "";
                h.xs0 = "", h._next = h._prev = h.xfirst = h.data = h.plugin = h.setRatio = h.rxp = null, h.appendXtra = function(t, e, i, n, r, s) {
                    var a = this,
                        o = a.l;
                    return a["xs" + o] += s && o ? " " + t : t || "", i || 0 === o || a.plugin ? (a.l++, a.type = a.setRatio ? 2 : 1, a["xs" + a.l] = n || "", o > 0 ? (a.data["xn" + o] = e + i, a.rxp["xn" + o] = r, a["xn" + o] = e, a.plugin || (a.xfirst = new dt(a, "xn" + o, e, i, a.xfirst || a, 0, a.n, r, a.pr), a.xfirst.xs0 = 0), a) : (a.data = {
                        s: e + i
                    }, a.rxp = {}, a.s = e, a.c = i, a.r = r, a)) : (a["xs" + o] += e + (n || ""), a)
                };
                var gt = function(t, e) {
                        e = e || {}, this.p = e.prefix ? H(t) || t : t, l[t] = l[this.p] = this, this.format = e.formatter || ct(e.defaultValue, e.color, e.collapsible, e.multi), e.parser && (this.parse = e.parser), this.clrs = e.color, this.multi = e.multi, this.keyword = e.keyword, this.dflt = e.defaultValue, this.pr = e.priority || 0
                    },
                    yt = U._registerComplexSpecialProp = function(t, e, i) {
                        "object" != typeof e && (e = {
                            parser: i
                        });
                        var n, r = t.split(","),
                            s = e.defaultValue;
                        for (i = i || [s], n = 0; r.length > n; n++) e.prefix = 0 === n && e.prefix, e.defaultValue = i[n] || s, new gt(r[n], e)
                    };
                (h = gt.prototype).parseComplex = function(t, e, i, n, r, s) {
                    var a, o, l, h, u, c, f = this.keyword;
                    if (this.multi && (R.test(i) || R.test(e) ? (o = e.replace(R, "|").split("|"), l = i.replace(R, "|").split("|")) : f && (o = [e], l = [i])), l) {
                        for (h = l.length > o.length ? l.length : o.length, a = 0; h > a; a++) e = o[a] = o[a] || this.dflt, i = l[a] = l[a] || this.dflt, f && (u = e.indexOf(f), c = i.indexOf(f), u !== c && (-1 === c ? o[a] = o[a].split(f).join("") : -1 === u && (o[a] += " " + f)));
                        e = o.join(", "), i = l.join(", ")
                    }
                    return pt(t, this.p, e, i, this.clrs, this.dflt, n, this.pr, r, s)
                }, h.parse = function(t, e, i, n, s, a) {
                    return this.parseComplex(t.style, this.format(Z(t, this.p, r, !1, this.dflt)), this.format(e), s, a)
                }, a.registerSpecialProp = function(t, e, i) {
                    yt(t, {
                        parser: function(t, n, r, s, a, o) {
                            var l = new dt(t, r, 0, 0, a, 2, r, !1, i);
                            return l.plugin = o, l.setRatio = e(t, n, s._tween, r), l
                        },
                        priority: i
                    })
                }, a.useSVGTransformAttr = f;
                var vt, Tt = "scaleX,scaleY,scaleZ,x,y,z,skewX,skewY,rotation,rotationX,rotationY,perspective,xPercent,yPercent".split(","),
                    wt = H("transform"),
                    xt = j + "transform",
                    bt = H("transformOrigin"),
                    St = null !== H("perspective"),
                    Pt = U.Transform = function() {
                        this.perspective = parseFloat(a.defaultTransformPerspective) || 0, this.force3D = !(!1 === a.defaultForce3D || !St) && (a.defaultForce3D || "auto")
                    },
                    Dt = window.SVGElement,
                    kt = function(t, e, i) {
                        var n, r = F.createElementNS("http://www.w3.org/2000/svg", t),
                            s = /([a-z])([A-Z])/g;
                        for (n in i) r.setAttributeNS(null, n.replace(s, "$1-$2").toLowerCase(), i[n]);
                        return e.appendChild(r), r
                    },
                    Mt = F.documentElement,
                    Ot = function() {
                        var t, e, i, n = p || /Android/i.test(X) && !window.chrome;
                        return F.createElementNS && !n && (t = kt("svg", Mt), e = kt("rect", t, {
                            width: 100,
                            height: 50,
                            x: 100
                        }), i = e.getBoundingClientRect().width, e.style[bt] = "50% 50%", e.style[wt] = "scaleX(0.5)", n = i === e.getBoundingClientRect().width && !(_ && St), Mt.removeChild(t)), n
                    }(),
                    Ct = function(t, e, i, n) {
                        var r, s;
                        n && (s = n.split(" ")).length || (r = t.getBBox(), e = nt(e).split(" "), s = [(-1 !== e[0].indexOf("%") ? parseFloat(e[0]) / 100 * r.width : parseFloat(e[0])) + r.x, (-1 !== e[1].indexOf("%") ? parseFloat(e[1]) / 100 * r.height : parseFloat(e[1])) + r.y]), i.xOrigin = parseFloat(s[0]), i.yOrigin = parseFloat(s[1]), t.setAttribute("data-svg-origin", s.join(" "))
                    },
                    At = U.getTransform = function(t, e, i, n) {
                        if (t._gsTransform && i && !n) return t._gsTransform;
                        var s, o, l, h, u, c, f, _, d, p, m = i ? t._gsTransform || new Pt : new Pt,
                            g = 0 > m.scaleX,
                            y = 1e5,
                            v = St ? parseFloat(Z(t, bt, e, !1, "0 0 0").split(" ")[2]) || m.zOrigin || 0 : 0,
                            T = parseFloat(a.defaultTransformPerspective) || 0;
                        if (wt ? o = Z(t, xt, e, !0) : t.currentStyle && (o = t.currentStyle.filter.match(C), o = o && 4 === o.length ? [o[0].substr(4), Number(o[2].substr(4)), Number(o[1].substr(4)), o[3].substr(4), m.x || 0, m.y || 0].join(",") : ""), s = !o || "none" === o || "matrix(1, 0, 0, 1, 0, 0)" === o, m.svg = !!(Dt && "function" == typeof t.getBBox && t.getCTM && (!t.parentNode || t.parentNode.getBBox && t.parentNode.getCTM)), m.svg && (s && -1 !== (t.style[wt] + "").indexOf("matrix") && (o = t.style[wt], s = !1), Ct(t, Z(t, bt, r, !1, "50% 50%") + "", m, t.getAttribute("data-svg-origin")), vt = a.useSVGTransformAttr || Ot, l = t.getAttribute("transform"), s && l && -1 !== l.indexOf("matrix") && (o = l, s = 0)), !s) {
                            for (h = (l = (o || "").match(/(?:\-|\b)[\d\-\.e]+\b/gi) || []).length; --h > -1;) u = Number(l[h]), l[h] = (c = u - (u |= 0)) ? (0 | c * y + (0 > c ? -.5 : .5)) / y + u : u;
                            if (16 === l.length) {
                                var w, x, b, S, P, D = l[0],
                                    k = l[1],
                                    M = l[2],
                                    O = l[3],
                                    A = l[4],
                                    R = l[5],
                                    Y = l[6],
                                    L = l[7],
                                    F = l[8],
                                    E = l[9],
                                    I = l[10],
                                    z = l[12],
                                    U = l[13],
                                    X = l[14],
                                    B = l[11],
                                    W = Math.atan2(Y, I);
                                m.zOrigin && (X = -m.zOrigin, z = F * X - l[12], U = E * X - l[13], X = I * X + m.zOrigin - l[14]), m.rotationX = W * N, W && (S = Math.cos(-W), P = Math.sin(-W), w = A * S + F * P, x = R * S + E * P, b = Y * S + I * P, F = A * -P + F * S, E = R * -P + E * S, I = Y * -P + I * S, B = L * -P + B * S, A = w, R = x, Y = b), W = Math.atan2(F, I), m.rotationY = W * N, W && (S = Math.cos(-W), P = Math.sin(-W), w = D * S - F * P, x = k * S - E * P, b = M * S - I * P, E = k * P + E * S, I = M * P + I * S, B = O * P + B * S, D = w, k = x, M = b), W = Math.atan2(k, D), m.rotation = W * N, W && (S = Math.cos(-W), P = Math.sin(-W), D = D * S + A * P, x = k * S + R * P, R = k * -P + R * S, Y = M * -P + Y * S, k = x), m.rotationX && Math.abs(m.rotationX) + Math.abs(m.rotation) > 359.9 && (m.rotationX = m.rotation = 0, m.rotationY += 180), m.scaleX = (0 | Math.sqrt(D * D + k * k) * y + .5) / y, m.scaleY = (0 | Math.sqrt(R * R + E * E) * y + .5) / y, m.scaleZ = (0 | Math.sqrt(Y * Y + I * I) * y + .5) / y, m.skewX = 0, m.perspective = B ? 1 / (0 > B ? -B : B) : 0, m.x = z, m.y = U, m.z = X, m.svg && (m.x -= m.xOrigin - (m.xOrigin * D - m.yOrigin * A), m.y -= m.yOrigin - (m.yOrigin * k - m.xOrigin * R))
                            } else if (!(St && !n && l.length && m.x === l[4] && m.y === l[5] && (m.rotationX || m.rotationY) || void 0 !== m.x && "none" === Z(t, "display", e))) {
                                var G = l.length >= 6,
                                    j = G ? l[0] : 1,
                                    q = l[1] || 0,
                                    H = l[2] || 0,
                                    V = G ? l[3] : 1;
                                m.x = l[4] || 0, m.y = l[5] || 0, f = Math.sqrt(j * j + q * q), _ = Math.sqrt(V * V + H * H), d = j || q ? Math.atan2(q, j) * N : m.rotation || 0, p = H || V ? Math.atan2(H, V) * N + d : m.skewX || 0, Math.abs(p) > 90 && 270 > Math.abs(p) && (g ? (f *= -1, p += 0 >= d ? 180 : -180, d += 0 >= d ? 180 : -180) : (_ *= -1, p += 0 >= p ? 180 : -180)), m.scaleX = f, m.scaleY = _, m.rotation = d, m.skewX = p, St && (m.rotationX = m.rotationY = m.z = 0, m.perspective = T, m.scaleZ = 1), m.svg && (m.x -= m.xOrigin - (m.xOrigin * j - m.yOrigin * q), m.y -= m.yOrigin - (m.yOrigin * V - m.xOrigin * H))
                            }
                            m.zOrigin = v;
                            for (h in m) 2e-5 > m[h] && m[h] > -2e-5 && (m[h] = 0)
                        }
                        return i && (t._gsTransform = m, m.svg && (vt && t.style[wt] ? Lt(t.style, wt) : !vt && t.getAttribute("transform") && t.removeAttribute("transform"))), m
                    },
                    Rt = function(t) {
                        var e, i, n = this.data,
                            r = -n.rotation * Y,
                            s = r + n.skewX * Y,
                            a = 1e5,
                            o = (0 | Math.cos(r) * n.scaleX * a) / a,
                            l = (0 | Math.sin(r) * n.scaleX * a) / a,
                            h = (0 | Math.sin(s) * -n.scaleY * a) / a,
                            u = (0 | Math.cos(s) * n.scaleY * a) / a,
                            c = this.t.style,
                            f = this.t.currentStyle;
                        if (f) {
                            i = l, l = -h, h = -i, e = f.filter, c.filter = "";
                            var _, d, m = this.t.offsetWidth,
                                g = this.t.offsetHeight,
                                y = "absolute" !== f.position,
                                v = "progid:DXImageTransform.Microsoft.Matrix(M11=" + o + ", M12=" + l + ", M21=" + h + ", M22=" + u,
                                x = n.x + m * n.xPercent / 100,
                                b = n.y + g * n.yPercent / 100;
                            if (null != n.ox && (_ = (n.oxp ? .01 * m * n.ox : n.ox) - m / 2, d = (n.oyp ? .01 * g * n.oy : n.oy) - g / 2, x += _ - (_ * o + d * l), b += d - (_ * h + d * u)), y ? (_ = m / 2, d = g / 2, v += ", Dx=" + (_ - (_ * o + d * l) + x) + ", Dy=" + (d - (_ * h + d * u) + b) + ")") : v += ", sizingMethod='auto expand')", c.filter = -1 !== e.indexOf("DXImageTransform.Microsoft.Matrix(") ? e.replace(A, v) : v + " " + e, (0 === t || 1 === t) && 1 === o && 0 === l && 0 === h && 1 === u && (y && -1 === v.indexOf("Dx=0, Dy=0") || w.test(e) && 100 !== parseFloat(RegExp.$1) || -1 === e.indexOf(e.indexOf("Alpha")) && c.removeAttribute("filter")), !y) {
                                var S, P, D, k = 8 > p ? 1 : -1;
                                for (_ = n.ieOffsetX || 0, d = n.ieOffsetY || 0, n.ieOffsetX = Math.round((m - ((0 > o ? -o : o) * m + (0 > l ? -l : l) * g)) / 2 + x), n.ieOffsetY = Math.round((g - ((0 > u ? -u : u) * g + (0 > h ? -h : h) * m)) / 2 + b), mt = 0; 4 > mt; mt++) P = et[mt], S = f[P], i = -1 !== S.indexOf("px") ? parseFloat(S) : $(this.t, P, parseFloat(S), S.replace(T, "")) || 0, D = i !== n[P] ? 2 > mt ? -n.ieOffsetX : -n.ieOffsetY : 2 > mt ? _ - n.ieOffsetX : d - n.ieOffsetY, c[P] = (n[P] = Math.round(i - D * (0 === mt || 2 === mt ? 1 : k))) + "px"
                            }
                        }
                    },
                    Yt = U.set3DTransformRatio = U.setTransformRatio = function(t) {
                        var e, i, n, r, s, a, o, l, h, u, c, f, d, p, m, g, y, v, T, w, x, b, S, P = this.data,
                            D = this.t.style,
                            k = P.rotation,
                            M = P.rotationX,
                            O = P.rotationY,
                            C = P.scaleX,
                            A = P.scaleY,
                            R = P.scaleZ,
                            N = P.x,
                            L = P.y,
                            F = P.z,
                            E = P.svg,
                            I = P.perspective,
                            z = P.force3D;
                        if (!((1 !== t && 0 !== t || "auto" !== z || this.tween._totalTime !== this.tween._totalDuration && this.tween._totalTime) && z || F || I || O || M) || vt && E || !St) k || P.skewX || E ? (k *= Y, b = P.skewX * Y, S = 1e5, e = Math.cos(k) * C, r = Math.sin(k) * C, i = Math.sin(k - b) * -A, s = Math.cos(k - b) * A, b && "simple" === P.skewType && (y = Math.tan(b), y = Math.sqrt(1 + y * y), i *= y, s *= y), E && (N += P.xOrigin - (P.xOrigin * e + P.yOrigin * i), L += P.yOrigin - (P.xOrigin * r + P.yOrigin * s), (p = 1e-6) > N && N > -p && (N = 0), p > L && L > -p && (L = 0)), T = (0 | e * S) / S + "," + (0 | r * S) / S + "," + (0 | i * S) / S + "," + (0 | s * S) / S + "," + N + "," + L + ")", E && vt ? this.t.setAttribute("transform", "matrix(" + T) : D[wt] = (P.xPercent || P.yPercent ? "translate(" + P.xPercent + "%," + P.yPercent + "%) matrix(" : "matrix(") + T) : D[wt] = (P.xPercent || P.yPercent ? "translate(" + P.xPercent + "%," + P.yPercent + "%) matrix(" : "matrix(") + C + ",0,0," + A + "," + N + "," + L + ")";
                        else {
                            if (_ && ((p = 1e-4) > C && C > -p && (C = R = 2e-5), p > A && A > -p && (A = R = 2e-5), !I || P.z || P.rotationX || P.rotationY || (I = 0)), k || P.skewX) k *= Y, m = e = Math.cos(k), g = r = Math.sin(k), P.skewX && (k -= P.skewX * Y, m = Math.cos(k), g = Math.sin(k), "simple" === P.skewType && (y = Math.tan(P.skewX * Y), y = Math.sqrt(1 + y * y), m *= y, g *= y)), i = -g, s = m;
                            else {
                                if (!(O || M || 1 !== R || I || E)) return void(D[wt] = (P.xPercent || P.yPercent ? "translate(" + P.xPercent + "%," + P.yPercent + "%) translate3d(" : "translate3d(") + N + "px," + L + "px," + F + "px)" + (1 !== C || 1 !== A ? " scale(" + C + "," + A + ")" : ""));
                                e = s = 1, i = r = 0
                            }
                            h = 1, n = a = o = l = u = c = 0, f = I ? -1 / I : 0, d = P.zOrigin, p = 1e-6, w = ",", x = "0", (k = O * Y) && (m = Math.cos(k), g = Math.sin(k), o = -g, u = f * -g, n = e * g, a = r * g, h = m, f *= m, e *= m, r *= m), (k = M * Y) && (m = Math.cos(k), g = Math.sin(k), y = i * m + n * g, v = s * m + a * g, l = h * g, c = f * g, n = i * -g + n * m, a = s * -g + a * m, h *= m, f *= m, i = y, s = v), 1 !== R && (n *= R, a *= R, h *= R, f *= R), 1 !== A && (i *= A, s *= A, l *= A, c *= A), 1 !== C && (e *= C, r *= C, o *= C, u *= C), (d || E) && (d && (N += n * -d, L += a * -d, F += h * -d + d), E && (N += P.xOrigin - (P.xOrigin * e + P.yOrigin * i), L += P.yOrigin - (P.xOrigin * r + P.yOrigin * s)), p > N && N > -p && (N = x), p > L && L > -p && (L = x), p > F && F > -p && (F = 0)), T = P.xPercent || P.yPercent ? "translate(" + P.xPercent + "%," + P.yPercent + "%) matrix3d(" : "matrix3d(", T += (p > e && e > -p ? x : e) + w + (p > r && r > -p ? x : r) + w + (p > o && o > -p ? x : o), T += w + (p > u && u > -p ? x : u) + w + (p > i && i > -p ? x : i) + w + (p > s && s > -p ? x : s), M || O ? (T += w + (p > l && l > -p ? x : l) + w + (p > c && c > -p ? x : c) + w + (p > n && n > -p ? x : n), T += w + (p > a && a > -p ? x : a) + w + (p > h && h > -p ? x : h) + w + (p > f && f > -p ? x : f) + w) : T += ",0,0,0,0,1,0,", T += N + w + L + w + F + w + (I ? 1 + -F / I : 1) + ")", D[wt] = T
                        }
                    };
                (h = Pt.prototype).x = h.y = h.z = h.skewX = h.skewY = h.rotation = h.rotationX = h.rotationY = h.zOrigin = h.xPercent = h.yPercent = 0, h.scaleX = h.scaleY = h.scaleZ = 1, yt("transform,scale,scaleX,scaleY,scaleZ,x,y,z,rotation,rotationX,rotationY,rotationZ,skewX,skewY,shortRotation,shortRotationX,shortRotationY,shortRotationZ,transformOrigin,svgOrigin,transformPerspective,directionalRotation,parseTransform,force3D,skewType,xPercent,yPercent", {
                    parser: function(t, e, i, n, s, o, l) {
                        if (n._lastParsedTransform === l) return s;
                        n._lastParsedTransform = l;
                        var h, u, c, f, _, d, p, m = n._transform = At(t, r, !0, l.parseTransform),
                            g = t.style,
                            y = Tt.length,
                            v = l,
                            T = {};
                        if ("string" == typeof v.transform && wt) c = I.style, c[wt] = v.transform, c.display = "block", c.position = "absolute", F.body.appendChild(I), h = At(I, null, !1), F.body.removeChild(I);
                        else if ("object" == typeof v) {
                            if (h = {
                                    scaleX: st(null != v.scaleX ? v.scaleX : v.scale, m.scaleX),
                                    scaleY: st(null != v.scaleY ? v.scaleY : v.scale, m.scaleY),
                                    scaleZ: st(v.scaleZ, m.scaleZ),
                                    x: st(v.x, m.x),
                                    y: st(v.y, m.y),
                                    z: st(v.z, m.z),
                                    xPercent: st(v.xPercent, m.xPercent),
                                    yPercent: st(v.yPercent, m.yPercent),
                                    perspective: st(v.transformPerspective, m.perspective)
                                }, null != (p = v.directionalRotation))
                                if ("object" == typeof p)
                                    for (c in p) v[c] = p[c];
                                else v.rotation = p;
                            "string" == typeof v.x && -1 !== v.x.indexOf("%") && (h.x = 0, h.xPercent = st(v.x, m.xPercent)), "string" == typeof v.y && -1 !== v.y.indexOf("%") && (h.y = 0, h.yPercent = st(v.y, m.yPercent)), h.rotation = at("rotation" in v ? v.rotation : "shortRotation" in v ? v.shortRotation + "_short" : "rotationZ" in v ? v.rotationZ : m.rotation, m.rotation, "rotation", T), St && (h.rotationX = at("rotationX" in v ? v.rotationX : "shortRotationX" in v ? v.shortRotationX + "_short" : m.rotationX || 0, m.rotationX, "rotationX", T), h.rotationY = at("rotationY" in v ? v.rotationY : "shortRotationY" in v ? v.shortRotationY + "_short" : m.rotationY || 0, m.rotationY, "rotationY", T)), h.skewX = null == v.skewX ? m.skewX : at(v.skewX, m.skewX), h.skewY = null == v.skewY ? m.skewY : at(v.skewY, m.skewY), (u = h.skewY - m.skewY) && (h.skewX += u, h.rotation += u)
                        }
                        for (St && null != v.force3D && (m.force3D = v.force3D, d = !0), m.skewType = v.skewType || m.skewType || a.defaultSkewType, (_ = m.force3D || m.z || m.rotationX || m.rotationY || h.z || h.rotationX || h.rotationY || h.perspective) || null == v.scale || (h.scaleZ = 1); --y > -1;) i = Tt[y], ((f = h[i] - m[i]) > 1e-6 || -1e-6 > f || null != v[i] || null != L[i]) && (d = !0, s = new dt(m, i, m[i], f, s), i in T && (s.e = T[i]), s.xs0 = 0, s.plugin = o, n._overwriteProps.push(s.n));
                        return f = v.transformOrigin, m.svg && (f || v.svgOrigin) && (Ct(t, nt(f), h, v.svgOrigin), s = new dt(m, "xOrigin", m.xOrigin, h.xOrigin - m.xOrigin, s, -1, "transformOrigin"), s.b = m.xOrigin, s.e = s.xs0 = h.xOrigin, s = new dt(m, "yOrigin", m.yOrigin, h.yOrigin - m.yOrigin, s, -1, "transformOrigin"), s.b = m.yOrigin, s.e = s.xs0 = h.yOrigin, f = vt ? null : "0px 0px"), (f || St && _ && m.zOrigin) && (wt ? (d = !0, i = bt, f = (f || Z(t, i, r, !1, "50% 50%")) + "", s = new dt(g, i, 0, 0, s, -1, "transformOrigin"), s.b = g[i], s.plugin = o, St ? (c = m.zOrigin, f = f.split(" "), m.zOrigin = (f.length > 2 && (0 === c || "0px" !== f[2]) ? parseFloat(f[2]) : c) || 0, s.xs0 = s.e = f[0] + " " + (f[1] || "50%") + " 0px", s = new dt(m, "zOrigin", 0, 0, s, -1, s.n), s.b = c, s.xs0 = s.e = m.zOrigin) : s.xs0 = s.e = f) : nt(f + "", m)), d && (n._transformType = m.svg && vt || !_ && 3 !== this._transformType ? 2 : 3), s
                    },
                    prefix: !0
                }), yt("boxShadow", {
                    defaultValue: "0px 0px 0px 0px #999",
                    prefix: !0,
                    color: !0,
                    multi: !0,
                    keyword: "inset"
                }), yt("borderRadius", {
                    defaultValue: "0px",
                    parser: function(t, e, i, s, a) {
                        e = this.format(e);
                        var o, l, h, u, c, f, _, d, p, m, g, y, v, T, w, x, b = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"],
                            S = t.style;
                        for (p = parseFloat(t.offsetWidth), m = parseFloat(t.offsetHeight), o = e.split(" "), l = 0; b.length > l; l++) this.p.indexOf("border") && (b[l] = H(b[l])), -1 !== (c = u = Z(t, b[l], r, !1, "0px")).indexOf(" ") && (u = c.split(" "), c = u[0], u = u[1]), f = h = o[l], _ = parseFloat(c), y = c.substr((_ + "").length), (v = "=" === f.charAt(1)) ? (d = parseInt(f.charAt(0) + "1", 10), f = f.substr(2), d *= parseFloat(f), g = f.substr((d + "").length - (0 > d ? 1 : 0)) || "") : (d = parseFloat(f), g = f.substr((d + "").length)), "" === g && (g = n[i] || y), g !== y && (T = $(t, "borderLeft", _, y), w = $(t, "borderTop", _, y), "%" === g ? (c = T / p * 100 + "%", u = w / m * 100 + "%") : "em" === g ? (x = $(t, "borderLeft", 1, "em"), c = T / x + "em", u = w / x + "em") : (c = T + "px", u = w + "px"), v && (f = parseFloat(c) + d + g, h = parseFloat(u) + d + g)), a = pt(S, b[l], c + " " + u, f + " " + h, !1, "0px", a);
                        return a
                    },
                    prefix: !0,
                    formatter: ct("0px 0px 0px 0px", !1, !0)
                }), yt("backgroundPosition", {
                    defaultValue: "0 0",
                    parser: function(t, e, i, n, s, a) {
                        var o, l, h, u, c, f, _ = "background-position",
                            d = r || V(t, null),
                            m = this.format((d ? p ? d.getPropertyValue(_ + "-x") + " " + d.getPropertyValue(_ + "-y") : d.getPropertyValue(_) : t.currentStyle.backgroundPositionX + " " + t.currentStyle.backgroundPositionY) || "0 0"),
                            g = this.format(e);
                        if (-1 !== m.indexOf("%") != (-1 !== g.indexOf("%")) && (f = Z(t, "backgroundImage").replace(k, "")) && "none" !== f) {
                            for (o = m.split(" "), l = g.split(" "), z.setAttribute("src", f), h = 2; --h > -1;) m = o[h], (u = -1 !== m.indexOf("%")) !== (-1 !== l[h].indexOf("%")) && (c = 0 === h ? t.offsetWidth - z.width : t.offsetHeight - z.height, o[h] = u ? parseFloat(m) / 100 * c + "px" : parseFloat(m) / c * 100 + "%");
                            m = o.join(" ")
                        }
                        return this.parseComplex(t.style, m, g, s, a)
                    },
                    formatter: nt
                }), yt("backgroundSize", {
                    defaultValue: "0 0",
                    formatter: nt
                }), yt("perspective", {
                    defaultValue: "0px",
                    prefix: !0
                }), yt("perspectiveOrigin", {
                    defaultValue: "50% 50%",
                    prefix: !0
                }), yt("transformStyle", {
                    prefix: !0
                }), yt("backfaceVisibility", {
                    prefix: !0
                }), yt("userSelect", {
                    prefix: !0
                }), yt("margin", {
                    parser: ft("marginTop,marginRight,marginBottom,marginLeft")
                }), yt("padding", {
                    parser: ft("paddingTop,paddingRight,paddingBottom,paddingLeft")
                }), yt("clip", {
                    defaultValue: "rect(0px,0px,0px,0px)",
                    parser: function(t, e, i, n, s, a) {
                        var o, l, h;
                        return 9 > p ? (l = t.currentStyle, h = 8 > p ? " " : ",", o = "rect(" + l.clipTop + h + l.clipRight + h + l.clipBottom + h + l.clipLeft + ")", e = this.format(e).split(",").join(h)) : (o = this.format(Z(t, this.p, r, !1, this.dflt)), e = this.format(e)), this.parseComplex(t.style, o, e, s, a)
                    }
                }), yt("textShadow", {
                    defaultValue: "0px 0px 0px #999",
                    color: !0,
                    multi: !0
                }), yt("autoRound,strictUnits", {
                    parser: function(t, e, i, n, r) {
                        return r
                    }
                }), yt("border", {
                    defaultValue: "0px solid #000",
                    parser: function(t, e, i, n, s, a) {
                        return this.parseComplex(t.style, this.format(Z(t, "borderTopWidth", r, !1, "0px") + " " + Z(t, "borderTopStyle", r, !1, "solid") + " " + Z(t, "borderTopColor", r, !1, "#000")), this.format(e), s, a)
                    },
                    color: !0,
                    formatter: function(t) {
                        var e = t.split(" ");
                        return e[0] + " " + (e[1] || "solid") + " " + (t.match(ut) || ["#000"])[0]
                    }
                }), yt("borderWidth", {
                    parser: ft("borderTopWidth,borderRightWidth,borderBottomWidth,borderLeftWidth")
                }), yt("float,cssFloat,styleFloat", {
                    parser: function(t, e, i, n, r) {
                        var s = t.style,
                            a = "cssFloat" in s ? "cssFloat" : "styleFloat";
                        return new dt(s, a, 0, 0, r, -1, i, !1, 0, s[a], e)
                    }
                });
                var Nt = function(t) {
                    var e, i = this.t,
                        n = i.filter || Z(this.data, "filter") || "",
                        r = 0 | this.s + this.c * t;
                    100 === r && (-1 === n.indexOf("atrix(") && -1 === n.indexOf("radient(") && -1 === n.indexOf("oader(") ? (i.removeAttribute("filter"), e = !Z(this.data, "filter")) : (i.filter = n.replace(b, ""), e = !0)), e || (this.xn1 && (i.filter = n = n || "alpha(opacity=" + r + ")"), -1 === n.indexOf("pacity") ? 0 === r && this.xn1 || (i.filter = n + " alpha(opacity=" + r + ")") : i.filter = n.replace(w, "opacity=" + r))
                };
                yt("opacity,alpha,autoAlpha", {
                    defaultValue: "1",
                    parser: function(t, e, i, n, s, a) {
                        var o = parseFloat(Z(t, "opacity", r, !1, "1")),
                            l = t.style,
                            h = "autoAlpha" === i;
                        return "string" == typeof e && "=" === e.charAt(1) && (e = ("-" === e.charAt(0) ? -1 : 1) * parseFloat(e.substr(2)) + o), h && 1 === o && "hidden" === Z(t, "visibility", r) && 0 !== e && (o = 0), B ? s = new dt(l, "opacity", o, e - o, s) : (s = new dt(l, "opacity", 100 * o, 100 * (e - o), s), s.xn1 = h ? 1 : 0, l.zoom = 1, s.type = 2, s.b = "alpha(opacity=" + s.s + ")", s.e = "alpha(opacity=" + (s.s + s.c) + ")", s.data = t, s.plugin = a, s.setRatio = Nt), h && (s = new dt(l, "visibility", 0, 0, s, -1, null, !1, 0, 0 !== o ? "inherit" : "hidden", 0 === e ? "hidden" : "inherit"), s.xs0 = "inherit", n._overwriteProps.push(s.n), n._overwriteProps.push(i)), s
                    }
                });
                var Lt = function(t, e) {
                        e && (t.removeProperty ? (("ms" === e.substr(0, 2) || "webkit" === e.substr(0, 6)) && (e = "-" + e), t.removeProperty(e.replace(P, "-$1").toLowerCase())) : t.removeAttribute(e))
                    },
                    Ft = function(t) {
                        if (this.t._gsClassPT = this, 1 === t || 0 === t) {
                            this.t.setAttribute("class", 0 === t ? this.b : this.e);
                            for (var e = this.data, i = this.t.style; e;) e.v ? i[e.p] = e.v : Lt(i, e.p), e = e._next;
                            1 === t && this.t._gsClassPT === this && (this.t._gsClassPT = null)
                        } else this.t.getAttribute("class") !== this.e && this.t.setAttribute("class", this.e)
                    };
                yt("className", {
                    parser: function(t, e, n, s, a, o, l) {
                        var h, u, c, f, _, d = t.getAttribute("class") || "",
                            p = t.style.cssText;
                        if (a = s._classNamePT = new dt(t, n, 0, 0, a, 2), a.setRatio = Ft, a.pr = -11, i = !0, a.b = d, u = K(t, r), c = t._gsClassPT) {
                            for (f = {}, _ = c.data; _;) f[_.p] = 1, _ = _._next;
                            c.setRatio(1)
                        }
                        return t._gsClassPT = a, a.e = "=" !== e.charAt(1) ? e : d.replace(RegExp("\\s*\\b" + e.substr(2) + "\\b"), "") + ("+" === e.charAt(0) ? " " + e.substr(2) : ""), t.setAttribute("class", a.e), h = J(t, u, K(t), l, f), t.setAttribute("class", d), a.data = h.firstMPT, t.style.cssText = p, a = a.xfirst = s.parse(t, h.difs, a, o)
                    }
                });
                var Et = function(t) {
                    if ((1 === t || 0 === t) && this.data._totalTime === this.data._totalDuration && "isFromStart" !== this.data.data) {
                        var e, i, n, r, s, a = this.t.style,
                            o = l.transform.parse;
                        if ("all" === this.e) a.cssText = "", r = !0;
                        else
                            for (e = this.e.split(" ").join("").split(","), n = e.length; --n > -1;) i = e[n], l[i] && (l[i].parse === o ? r = !0 : i = "transformOrigin" === i ? bt : l[i].p), Lt(a, i);
                        r && (Lt(a, wt), (s = this.t._gsTransform) && (s.svg && this.t.removeAttribute("data-svg-origin"), delete this.t._gsTransform))
                    }
                };
                for (yt("clearProps", {
                        parser: function(t, e, n, r, s) {
                            return s = new dt(t, n, 0, 0, s, 2), s.setRatio = Et, s.e = e, s.pr = -10, s.data = r._tween, i = !0, s
                        }
                    }), h = "bezier,throwProps,physicsProps,physics2D".split(","), mt = h.length; mt--;) ! function(t) {
                    if (!l[t]) {
                        var e = t.charAt(0).toUpperCase() + t.substr(1) + "Plugin";
                        yt(t, {
                            parser: function(t, i, n, r, s, a, h) {
                                var u = o.com.greensock.plugins[e];
                                return u ? (u._cssRegister(), l[n].parse(t, i, n, r, s, a, h)) : (G("Error: " + e + " js file not loaded."), s)
                            }
                        })
                    }
                }(h[mt]);
                (h = a.prototype)._firstPT = h._lastParsedTransform = h._transform = null, h._onInitTween = function(t, e, o) {
                    if (!t.nodeType) return !1;
                    this._target = t, this._tween = o, this._vars = e, u = e.autoRound, i = !1, n = e.suffixMap || a.suffixMap, r = V(t, ""), s = this._overwriteProps;
                    var h, _, p, m, g, y, v, T, w, b = t.style;
                    if (c && "" === b.zIndex && ("auto" === (h = Z(t, "zIndex", r)) || "" === h) && this._addLazySet(b, "zIndex", 0), "string" == typeof e && (m = b.cssText, h = K(t, r), b.cssText = m + ";" + e, h = J(t, h, K(t)).difs, !B && x.test(e) && (h.opacity = parseFloat(RegExp.$1)), e = h, b.cssText = m), this._firstPT = _ = e.className ? l.className.parse(t, e.className, "className", this, null, null, e) : this.parse(t, e, null), this._transformType) {
                        for (w = 3 === this._transformType, wt ? f && (c = !0, "" === b.zIndex && ("auto" === (v = Z(t, "zIndex", r)) || "" === v) && this._addLazySet(b, "zIndex", 0), d && this._addLazySet(b, "WebkitBackfaceVisibility", this._vars.WebkitBackfaceVisibility || (w ? "visible" : "hidden"))) : b.zoom = 1, p = _; p && p._next;) p = p._next;
                        T = new dt(t, "transform", 0, 0, null, 2), this._linkCSSP(T, null, p), T.setRatio = wt ? Yt : Rt, T.data = this._transform || At(t, r, !0), T.tween = o, T.pr = -1, s.pop()
                    }
                    if (i) {
                        for (; _;) {
                            for (y = _._next, p = m; p && p.pr > _.pr;) p = p._next;
                            (_._prev = p ? p._prev : g) ? _._prev._next = _: m = _, (_._next = p) ? p._prev = _ : g = _, _ = y
                        }
                        this._firstPT = m
                    }
                    return !0
                }, h.parse = function(t, e, i, s) {
                    var a, o, h, c, f, _, d, p, m, g, y = t.style;
                    for (a in e) _ = e[a], (o = l[a]) ? i = o.parse(t, _, a, this, i, s, e) : (f = Z(t, a, r) + "", m = "string" == typeof _, "color" === a || "fill" === a || "stroke" === a || -1 !== a.indexOf("Color") || m && S.test(_) ? (m || (_ = ht(_), _ = (_.length > 3 ? "rgba(" : "rgb(") + _.join(",") + ")"), i = pt(y, a, f, _, !0, "transparent", i, 0, s)) : !m || -1 === _.indexOf(" ") && -1 === _.indexOf(",") ? (h = parseFloat(f), d = h || 0 === h ? f.substr((h + "").length) : "", ("" === f || "auto" === f) && ("width" === a || "height" === a ? (h = it(t, a, r), d = "px") : "left" === a || "top" === a ? (h = Q(t, a, r), d = "px") : (h = "opacity" !== a ? 0 : 1, d = "")), (g = m && "=" === _.charAt(1)) ? (c = parseInt(_.charAt(0) + "1", 10), _ = _.substr(2), c *= parseFloat(_), p = _.replace(T, "")) : (c = parseFloat(_), p = m ? _.replace(T, "") : ""), "" === p && (p = a in n ? n[a] : d), _ = c || 0 === c ? (g ? c + h : c) + p : e[a], d !== p && "" !== p && (c || 0 === c) && h && (h = $(t, a, h, d), "%" === p ? (h /= $(t, a, 100, "%") / 100, !0 !== e.strictUnits && (f = h + "%")) : "em" === p ? h /= $(t, a, 1, "em") : "px" !== p && (c = $(t, a, c, p), p = "px"), g && (c || 0 === c) && (_ = c + h + p)), g && (c += h), !h && 0 !== h || !c && 0 !== c ? void 0 !== y[a] && (_ || "NaN" != _ + "" && null != _) ? (i = new dt(y, a, c || h || 0, 0, i, -1, a, !1, 0, f, _), i.xs0 = "none" !== _ || "display" !== a && -1 === a.indexOf("Style") ? _ : f) : G("invalid " + a + " tween value: " + e[a]) : (i = new dt(y, a, h, c - h, i, 0, a, !1 !== u && ("px" === p || "zIndex" === a), 0, f, _), i.xs0 = p)) : i = pt(y, a, f, _, !0, null, i, 0, s)), s && i && !i.plugin && (i.plugin = s);
                    return i
                }, h.setRatio = function(t) {
                    var e, i, n, r = this._firstPT;
                    if (1 !== t || this._tween._time !== this._tween._duration && 0 !== this._tween._time)
                        if (t || this._tween._time !== this._tween._duration && 0 !== this._tween._time || -1e-6 === this._tween._rawPrevTime)
                            for (; r;) {
                                if (e = r.c * t + r.s, r.r ? e = Math.round(e) : 1e-6 > e && e > -1e-6 && (e = 0), r.type)
                                    if (1 === r.type)
                                        if (2 === (n = r.l)) r.t[r.p] = r.xs0 + e + r.xs1 + r.xn1 + r.xs2;
                                        else if (3 === n) r.t[r.p] = r.xs0 + e + r.xs1 + r.xn1 + r.xs2 + r.xn2 + r.xs3;
                                else if (4 === n) r.t[r.p] = r.xs0 + e + r.xs1 + r.xn1 + r.xs2 + r.xn2 + r.xs3 + r.xn3 + r.xs4;
                                else if (5 === n) r.t[r.p] = r.xs0 + e + r.xs1 + r.xn1 + r.xs2 + r.xn2 + r.xs3 + r.xn3 + r.xs4 + r.xn4 + r.xs5;
                                else {
                                    for (i = r.xs0 + e + r.xs1, n = 1; r.l > n; n++) i += r["xn" + n] + r["xs" + (n + 1)];
                                    r.t[r.p] = i
                                } else -1 === r.type ? r.t[r.p] = r.xs0 : r.setRatio && r.setRatio(t);
                                else r.t[r.p] = e + r.xs0;
                                r = r._next
                            } else
                                for (; r;) 2 !== r.type ? r.t[r.p] = r.b : r.setRatio(t), r = r._next;
                        else
                            for (; r;) 2 !== r.type ? r.t[r.p] = r.e : r.setRatio(t), r = r._next
                }, h._enableTransforms = function(t) {
                    this._transform = this._transform || At(this._target, r, !0), this._transformType = this._transform.svg && vt || !t && 3 !== this._transformType ? 2 : 3
                };
                var It = function() {
                    this.t[this.p] = this.e, this.data._linkCSSP(this, this._next, null, !0)
                };
                h._addLazySet = function(t, e, i) {
                    var n = this._firstPT = new dt(t, e, 0, 0, this._firstPT, 2);
                    n.e = i, n.setRatio = It, n.data = this
                }, h._linkCSSP = function(t, e, i, n) {
                    return t && (e && (e._prev = t), t._next && (t._next._prev = t._prev), t._prev ? t._prev._next = t._next : this._firstPT === t && (this._firstPT = t._next, n = !0), i ? i._next = t : n || null !== this._firstPT || (this._firstPT = t), t._next = e, t._prev = i), t
                }, h._kill = function(e) {
                    var i, n, r, s = e;
                    if (e.autoAlpha || e.alpha) {
                        s = {};
                        for (n in e) s[n] = e[n];
                        s.opacity = 1, s.autoAlpha && (s.visibility = 1)
                    }
                    return e.className && (i = this._classNamePT) && ((r = i.xfirst) && r._prev ? this._linkCSSP(r._prev, i._next, r._prev._prev) : r === this._firstPT && (this._firstPT = i._next), i._next && this._linkCSSP(i._next, i._next._next, r._prev), this._classNamePT = null), t.prototype._kill.call(this, s)
                };
                var zt = function(t, e, i) {
                    var n, r, s, a;
                    if (t.slice)
                        for (r = t.length; --r > -1;) zt(t[r], e, i);
                    else
                        for (n = t.childNodes, r = n.length; --r > -1;) s = n[r], a = s.type, s.style && (e.push(K(s)), i && i.push(s)), 1 !== a && 9 !== a && 11 !== a || !s.childNodes.length || zt(s, e, i)
                };
                return a.cascadeTo = function(t, i, n) {
                    var r, s, a, o, l = e.to(t, i, n),
                        h = [l],
                        u = [],
                        c = [],
                        f = [],
                        _ = e._internals.reservedProps;
                    for (t = l._targets || l.target, zt(t, u, f), l.render(i, !0, !0), zt(t, c), l.render(0, !0, !0), l._enabled(!0), r = f.length; --r > -1;)
                        if ((s = J(f[r], u[r], c[r])).firstMPT) {
                            s = s.difs;
                            for (a in n) _[a] && (s[a] = n[a]);
                            o = {};
                            for (a in s) o[a] = u[r][a];
                            h.push(e.fromTo(f[r], i, o, s))
                        }
                    return h
                }, t.activate([a]), a
            }, !0),
            function() {
                var t = _gsScope._gsDefine.plugin({
                    propName: "roundProps",
                    priority: -1,
                    API: 2,
                    init: function(t, e, i) {
                        return this._tween = i, !0
                    }
                }).prototype;
                t._onInitAllProps = function() {
                    for (var t, e, i, n = this._tween, r = n.vars.roundProps instanceof Array ? n.vars.roundProps : n.vars.roundProps.split(","), s = r.length, a = {}, o = n._propLookup.roundProps; --s > -1;) a[r[s]] = 1;
                    for (s = r.length; --s > -1;)
                        for (t = r[s], e = n._firstPT; e;) i = e._next, e.pg ? e.t._roundProps(a, !0) : e.n === t && (this._add(e.t, t, e.s, e.c), i && (i._prev = e._prev), e._prev ? e._prev._next = i : n._firstPT === e && (n._firstPT = i), e._next = e._prev = null, n._propLookup[t] = o), e = i;
                    return !1
                }, t._add = function(t, e, i, n) {
                    this._addTween(t, e, i, i + n, e, !0), this._overwriteProps.push(e)
                }
            }(), _gsScope._gsDefine.plugin({
                propName: "attr",
                API: 2,
                version: "0.3.3",
                init: function(t, e) {
                    var i, n, r;
                    if ("function" != typeof t.setAttribute) return !1;
                    this._target = t, this._proxy = {}, this._start = {}, this._end = {};
                    for (i in e) this._start[i] = this._proxy[i] = n = t.getAttribute(i), r = this._addTween(this._proxy, i, parseFloat(n), e[i], i), this._end[i] = r ? r.s + r.c : e[i], this._overwriteProps.push(i);
                    return !0
                },
                set: function(t) {
                    this._super.setRatio.call(this, t);
                    for (var e, i = this._overwriteProps, n = i.length, r = 1 === t ? this._end : t ? this._proxy : this._start; --n > -1;) e = i[n], this._target.setAttribute(e, r[e] + "")
                }
            }), _gsScope._gsDefine.plugin({
                propName: "directionalRotation",
                version: "0.2.1",
                API: 2,
                init: function(t, e) {
                    "object" != typeof e && (e = {
                        rotation: e
                    }), this.finals = {};
                    var i, n, r, s, a, o, l = !0 === e.useRadians ? 2 * Math.PI : 360;
                    for (i in e) "useRadians" !== i && (o = (e[i] + "").split("_"), n = o[0], r = parseFloat("function" != typeof t[i] ? t[i] : t[i.indexOf("set") || "function" != typeof t["get" + i.substr(3)] ? i : "get" + i.substr(3)]()), s = this.finals[i] = "string" == typeof n && "=" === n.charAt(1) ? r + parseInt(n.charAt(0) + "1", 10) * Number(n.substr(2)) : Number(n) || 0, a = s - r, o.length && (-1 !== (n = o.join("_")).indexOf("short") && (a %= l) != a % (l / 2) && (a = 0 > a ? a + l : a - l), -1 !== n.indexOf("_cw") && 0 > a ? a = (a + 9999999999 * l) % l - (0 | a / l) * l : -1 !== n.indexOf("ccw") && a > 0 && (a = (a - 9999999999 * l) % l - (0 | a / l) * l)), (a > 1e-6 || -1e-6 > a) && (this._addTween(t, i, r, r + a, i), this._overwriteProps.push(i)));
                    return !0
                },
                set: function(t) {
                    var e;
                    if (1 !== t) this._super.setRatio.call(this, t);
                    else
                        for (e = this._firstPT; e;) e.f ? e.t[e.p](this.finals[e.p]) : e.t[e.p] = this.finals[e.p], e = e._next
                }
            })._autoCSS = !0, _gsScope._gsDefine("easing.Back", ["easing.Ease"], function(t) {
                var e, i, n, r = _gsScope.GreenSockGlobals || _gsScope,
                    s = r.com.greensock,
                    a = 2 * Math.PI,
                    o = Math.PI / 2,
                    l = s._class,
                    h = function(e, i) {
                        var n = l("easing." + e, function() {}, !0),
                            r = n.prototype = new t;
                        return r.constructor = n, r.getRatio = i, n
                    },
                    u = t.register || function() {},
                    c = function(t, e, i, n) {
                        var r = l("easing." + t, {
                            easeOut: new e,
                            easeIn: new i,
                            easeInOut: new n
                        }, !0);
                        return u(r, t), r
                    },
                    f = function(t, e, i) {
                        this.t = t, this.v = e, i && (this.next = i, i.prev = this, this.c = i.v - e, this.gap = i.t - t)
                    },
                    _ = function(e, i) {
                        var n = l("easing." + e, function(t) {
                                this._p1 = t || 0 === t ? t : 1.70158, this._p2 = 1.525 * this._p1
                            }, !0),
                            r = n.prototype = new t;
                        return r.constructor = n, r.getRatio = i, r.config = function(t) {
                            return new n(t)
                        }, n
                    },
                    d = c("Back", _("BackOut", function(t) {
                        return (t -= 1) * t * ((this._p1 + 1) * t + this._p1) + 1
                    }), _("BackIn", function(t) {
                        return t * t * ((this._p1 + 1) * t - this._p1)
                    }), _("BackInOut", function(t) {
                        return 1 > (t *= 2) ? .5 * t * t * ((this._p2 + 1) * t - this._p2) : .5 * ((t -= 2) * t * ((this._p2 + 1) * t + this._p2) + 2)
                    })),
                    p = l("easing.SlowMo", function(t, e, i) {
                        e = e || 0 === e ? e : .7, null == t ? t = .7 : t > 1 && (t = 1), this._p = 1 !== t ? e : 0, this._p1 = (1 - t) / 2, this._p2 = t, this._p3 = this._p1 + this._p2, this._calcEnd = !0 === i
                    }, !0),
                    m = p.prototype = new t;
                return m.constructor = p, m.getRatio = function(t) {
                    var e = t + (.5 - t) * this._p;
                    return this._p1 > t ? this._calcEnd ? 1 - (t = 1 - t / this._p1) * t : e - (t = 1 - t / this._p1) * t * t * t * e : t > this._p3 ? this._calcEnd ? 1 - (t = (t - this._p3) / this._p1) * t : e + (t - e) * (t = (t - this._p3) / this._p1) * t * t * t : this._calcEnd ? 1 : e
                }, p.ease = new p(.7, .7), m.config = p.config = function(t, e, i) {
                    return new p(t, e, i)
                }, e = l("easing.SteppedEase", function(t) {
                    t = t || 1, this._p1 = 1 / t, this._p2 = t + 1
                }, !0), m = e.prototype = new t, m.constructor = e, m.getRatio = function(t) {
                    return 0 > t ? t = 0 : t >= 1 && (t = .999999999), (this._p2 * t >> 0) * this._p1
                }, m.config = e.config = function(t) {
                    return new e(t)
                }, i = l("easing.RoughEase", function(e) {
                    for (var i, n, r, s, a, o, l = (e = e || {}).taper || "none", h = [], u = 0, c = 0 | (e.points || 20), _ = c, d = !1 !== e.randomize, p = !0 === e.clamp, m = e.template instanceof t ? e.template : null, g = "number" == typeof e.strength ? .4 * e.strength : .4; --_ > -1;) i = d ? Math.random() : 1 / c * _, n = m ? m.getRatio(i) : i, "none" === l ? r = g : "out" === l ? (s = 1 - i, r = s * s * g) : "in" === l ? r = i * i * g : .5 > i ? (s = 2 * i, r = .5 * s * s * g) : (s = 2 * (1 - i), r = .5 * s * s * g), d ? n += Math.random() * r - .5 * r : _ % 2 ? n += .5 * r : n -= .5 * r, p && (n > 1 ? n = 1 : 0 > n && (n = 0)), h[u++] = {
                        x: i,
                        y: n
                    };
                    for (h.sort(function(t, e) {
                            return t.x - e.x
                        }), o = new f(1, 1, null), _ = c; --_ > -1;) a = h[_], o = new f(a.x, a.y, o);
                    this._prev = new f(0, 0, 0 !== o.t ? o : o.next)
                }, !0), m = i.prototype = new t, m.constructor = i, m.getRatio = function(t) {
                    var e = this._prev;
                    if (t > e.t) {
                        for (; e.next && t >= e.t;) e = e.next;
                        e = e.prev
                    } else
                        for (; e.prev && e.t >= t;) e = e.prev;
                    return this._prev = e, e.v + (t - e.t) / e.gap * e.c
                }, m.config = function(t) {
                    return new i(t)
                }, i.ease = new i, c("Bounce", h("BounceOut", function(t) {
                    return 1 / 2.75 > t ? 7.5625 * t * t : 2 / 2.75 > t ? 7.5625 * (t -= 1.5 / 2.75) * t + .75 : 2.5 / 2.75 > t ? 7.5625 * (t -= 2.25 / 2.75) * t + .9375 : 7.5625 * (t -= 2.625 / 2.75) * t + .984375
                }), h("BounceIn", function(t) {
                    return 1 / 2.75 > (t = 1 - t) ? 1 - 7.5625 * t * t : 2 / 2.75 > t ? 1 - (7.5625 * (t -= 1.5 / 2.75) * t + .75) : 2.5 / 2.75 > t ? 1 - (7.5625 * (t -= 2.25 / 2.75) * t + .9375) : 1 - (7.5625 * (t -= 2.625 / 2.75) * t + .984375)
                }), h("BounceInOut", function(t) {
                    var e = .5 > t;
                    return t = e ? 1 - 2 * t : 2 * t - 1, t = 1 / 2.75 > t ? 7.5625 * t * t : 2 / 2.75 > t ? 7.5625 * (t -= 1.5 / 2.75) * t + .75 : 2.5 / 2.75 > t ? 7.5625 * (t -= 2.25 / 2.75) * t + .9375 : 7.5625 * (t -= 2.625 / 2.75) * t + .984375, e ? .5 * (1 - t) : .5 * t + .5
                })), c("Circ", h("CircOut", function(t) {
                    return Math.sqrt(1 - (t -= 1) * t)
                }), h("CircIn", function(t) {
                    return -(Math.sqrt(1 - t * t) - 1)
                }), h("CircInOut", function(t) {
                    return 1 > (t *= 2) ? -.5 * (Math.sqrt(1 - t * t) - 1) : .5 * (Math.sqrt(1 - (t -= 2) * t) + 1)
                })), n = function(e, i, n) {
                    var r = l("easing." + e, function(t, e) {
                            this._p1 = t >= 1 ? t : 1, this._p2 = (e || n) / (1 > t ? t : 1), this._p3 = this._p2 / a * (Math.asin(1 / this._p1) || 0), this._p2 = a / this._p2
                        }, !0),
                        s = r.prototype = new t;
                    return s.constructor = r, s.getRatio = i, s.config = function(t, e) {
                        return new r(t, e)
                    }, r
                }, c("Elastic", n("ElasticOut", function(t) {
                    return this._p1 * Math.pow(2, -10 * t) * Math.sin((t - this._p3) * this._p2) + 1
                }, .3), n("ElasticIn", function(t) {
                    return -this._p1 * Math.pow(2, 10 * (t -= 1)) * Math.sin((t - this._p3) * this._p2)
                }, .3), n("ElasticInOut", function(t) {
                    return 1 > (t *= 2) ? -.5 * this._p1 * Math.pow(2, 10 * (t -= 1)) * Math.sin((t - this._p3) * this._p2) : .5 * this._p1 * Math.pow(2, -10 * (t -= 1)) * Math.sin((t - this._p3) * this._p2) + 1
                }, .45)), c("Expo", h("ExpoOut", function(t) {
                    return 1 - Math.pow(2, -10 * t)
                }), h("ExpoIn", function(t) {
                    return Math.pow(2, 10 * (t - 1)) - .001
                }), h("ExpoInOut", function(t) {
                    return 1 > (t *= 2) ? .5 * Math.pow(2, 10 * (t - 1)) : .5 * (2 - Math.pow(2, -10 * (t - 1)))
                })), c("Sine", h("SineOut", function(t) {
                    return Math.sin(t * o)
                }), h("SineIn", function(t) {
                    return 1 - Math.cos(t * o)
                }), h("SineInOut", function(t) {
                    return -.5 * (Math.cos(Math.PI * t) - 1)
                })), l("easing.EaseLookup", {
                    find: function(e) {
                        return t.map[e]
                    }
                }, !0), u(r.SlowMo, "SlowMo", "ease,"), u(i, "RoughEase", "ease,"), u(e, "SteppedEase", "ease,"), d
            }, !0)
    }), _gsScope._gsDefine && _gsScope._gsQueue.pop()(),
    function(t, e) {
        "use strict";
        var i = t.GreenSockGlobals = t.GreenSockGlobals || t;
        if (!i.TweenLite) {
            var n, r, s, a, o, l = function(t) {
                    var e, n = t.split("."),
                        r = i;
                    for (e = 0; n.length > e; e++) r[n[e]] = r = r[n[e]] || {};
                    return r
                },
                h = l("com.greensock"),
                u = 1e-10,
                c = function(t) {
                    var e, i = [],
                        n = t.length;
                    for (e = 0; e !== n; i.push(t[e++]));
                    return i
                },
                f = function() {},
                _ = function() {
                    var t = Object.prototype.toString,
                        e = t.call([]);
                    return function(i) {
                        return null != i && (i instanceof Array || "object" == typeof i && !!i.push && t.call(i) === e)
                    }
                }(),
                d = {},
                p = function(e, n, r, s) {
                    this.sc = d[e] ? d[e].sc : [], d[e] = this, this.gsClass = null, this.func = r;
                    var a = [];
                    this.check = function(o) {
                        for (var h, u, c, f, _ = n.length, m = _; --_ > -1;)(h = d[n[_]] || new p(n[_], [])).gsClass ? (a[_] = h.gsClass, m--) : o && h.sc.push(this);
                        if (0 === m && r)
                            for (u = ("com.greensock." + e).split("."), c = u.pop(), f = l(u.join("."))[c] = this.gsClass = r.apply(r, a), s && (i[c] = f, "function" == typeof define && define.amd ? define((t.GreenSockAMDPath ? t.GreenSockAMDPath + "/" : "") + e.split(".").pop(), [], function() {
                                    return f
                                }) : "TweenMax" === e && "undefined" != typeof module && module.exports && (module.exports = f)), _ = 0; this.sc.length > _; _++) this.sc[_].check()
                    }, this.check(!0)
                },
                m = t._gsDefine = function(t, e, i, n) {
                    return new p(t, e, i, n)
                },
                g = h._class = function(t, e, i) {
                    return e = e || function() {}, m(t, [], function() {
                        return e
                    }, i), e
                };
            m.globals = i;
            var y = [0, 0, 1, 1],
                v = [],
                T = g("easing.Ease", function(t, e, i, n) {
                    this._func = t, this._type = i || 0, this._power = n || 0, this._params = e ? y.concat(e) : y
                }, !0),
                w = T.map = {},
                x = T.register = function(t, e, i, n) {
                    for (var r, s, a, o, l = e.split(","), u = l.length, c = (i || "easeIn,easeOut,easeInOut").split(","); --u > -1;)
                        for (s = l[u], r = n ? g("easing." + s, null, !0) : h.easing[s] || {}, a = c.length; --a > -1;) o = c[a], w[s + "." + o] = w[o + s] = r[o] = t.getRatio ? t : t[o] || new t
                };
            for ((s = T.prototype)._calcEnd = !1, s.getRatio = function(t) {
                    if (this._func) return this._params[0] = t, this._func.apply(null, this._params);
                    var e = this._type,
                        i = this._power,
                        n = 1 === e ? 1 - t : 2 === e ? t : .5 > t ? 2 * t : 2 * (1 - t);
                    return 1 === i ? n *= n : 2 === i ? n *= n * n : 3 === i ? n *= n * n * n : 4 === i && (n *= n * n * n * n), 1 === e ? 1 - n : 2 === e ? n : .5 > t ? n / 2 : 1 - n / 2
                }, r = (n = ["Linear", "Quad", "Cubic", "Quart", "Quint,Strong"]).length; --r > -1;) s = n[r] + ",Power" + r, x(new T(null, null, 1, r), s, "easeOut", !0), x(new T(null, null, 2, r), s, "easeIn" + (0 === r ? ",easeNone" : "")), x(new T(null, null, 3, r), s, "easeInOut");
            w.linear = h.easing.Linear.easeIn, w.swing = h.easing.Quad.easeInOut;
            var b = g("events.EventDispatcher", function(t) {
                this._listeners = {}, this._eventTarget = t || this
            });
            (s = b.prototype).addEventListener = function(t, e, i, n, r) {
                r = r || 0;
                var s, l, h = this._listeners[t],
                    u = 0;
                for (null == h && (this._listeners[t] = h = []), l = h.length; --l > -1;)(s = h[l]).c === e && s.s === i ? h.splice(l, 1) : 0 === u && r > s.pr && (u = l + 1);
                h.splice(u, 0, {
                    c: e,
                    s: i,
                    up: n,
                    pr: r
                }), this !== a || o || a.wake()
            }, s.removeEventListener = function(t, e) {
                var i, n = this._listeners[t];
                if (n)
                    for (i = n.length; --i > -1;)
                        if (n[i].c === e) return void n.splice(i, 1)
            }, s.dispatchEvent = function(t) {
                var e, i, n, r = this._listeners[t];
                if (r)
                    for (e = r.length, i = this._eventTarget; --e > -1;)(n = r[e]) && (n.up ? n.c.call(n.s || i, {
                        type: t,
                        target: i
                    }) : n.c.call(n.s || i))
            };
            var S = t.requestAnimationFrame,
                P = t.cancelAnimationFrame,
                D = Date.now || function() {
                    return (new Date).getTime()
                },
                k = D();
            for (r = (n = ["ms", "moz", "webkit", "o"]).length; --r > -1 && !S;) S = t[n[r] + "RequestAnimationFrame"], P = t[n[r] + "CancelAnimationFrame"] || t[n[r] + "CancelRequestAnimationFrame"];
            g("Ticker", function(t, e) {
                var i, n, r, s, l, h = this,
                    c = D(),
                    _ = !1 !== e && S,
                    d = 500,
                    p = 33,
                    m = function(t) {
                        var e, a, o = D() - k;
                        o > d && (c += o - p), k += o, h.time = (k - c) / 1e3, e = h.time - l, (!i || e > 0 || !0 === t) && (h.frame++, l += e + (e >= s ? .004 : s - e), a = !0), !0 !== t && (r = n(m)), a && h.dispatchEvent("tick")
                    };
                b.call(h), h.time = h.frame = 0, h.tick = function() {
                    m(!0)
                }, h.lagSmoothing = function(t, e) {
                    d = t || 1 / u, p = Math.min(e, d, 0)
                }, h.sleep = function() {
                    null != r && (_ && P ? P(r) : clearTimeout(r), n = f, r = null, h === a && (o = !1))
                }, h.wake = function() {
                    null !== r ? h.sleep() : h.frame > 10 && (k = D() - d + 5), n = 0 === i ? f : _ && S ? S : function(t) {
                        return setTimeout(t, 0 | 1e3 * (l - h.time) + 1)
                    }, h === a && (o = !0), m(2)
                }, h.fps = function(t) {
                    return arguments.length ? (i = t, s = 1 / (i || 60), l = this.time + s, void h.wake()) : i
                }, h.useRAF = function(t) {
                    return arguments.length ? (h.sleep(), _ = t, void h.fps(i)) : _
                }, h.fps(t), setTimeout(function() {
                    _ && 5 > h.frame && h.useRAF(!1)
                }, 1500)
            }), (s = h.Ticker.prototype = new h.events.EventDispatcher).constructor = h.Ticker;
            var M = g("core.Animation", function(t, e) {
                if (this.vars = e = e || {}, this._duration = this._totalDuration = t || 0, this._delay = Number(e.delay) || 0, this._timeScale = 1, this._active = !0 === e.immediateRender, this.data = e.data, this._reversed = !0 === e.reversed, W) {
                    o || a.wake();
                    var i = this.vars.useFrames ? B : W;
                    i.add(this, i._time), this.vars.paused && this.paused(!0)
                }
            });
            a = M.ticker = new h.Ticker, (s = M.prototype)._dirty = s._gc = s._initted = s._paused = !1, s._totalTime = s._time = 0, s._rawPrevTime = -1, s._next = s._last = s._onUpdate = s._timeline = s.timeline = null, s._paused = !1;
            var O = function() {
                o && D() - k > 2e3 && a.wake(), setTimeout(O, 2e3)
            };
            O(), s.play = function(t, e) {
                return null != t && this.seek(t, e), this.reversed(!1).paused(!1)
            }, s.pause = function(t, e) {
                return null != t && this.seek(t, e), this.paused(!0)
            }, s.resume = function(t, e) {
                return null != t && this.seek(t, e), this.paused(!1)
            }, s.seek = function(t, e) {
                return this.totalTime(Number(t), !1 !== e)
            }, s.restart = function(t, e) {
                return this.reversed(!1).paused(!1).totalTime(t ? -this._delay : 0, !1 !== e, !0)
            }, s.reverse = function(t, e) {
                return null != t && this.seek(t || this.totalDuration(), e), this.reversed(!0).paused(!1)
            }, s.render = function() {}, s.invalidate = function() {
                return this._time = this._totalTime = 0, this._initted = this._gc = !1, this._rawPrevTime = -1, (this._gc || !this.timeline) && this._enabled(!0), this
            }, s.isActive = function() {
                var t, e = this._timeline,
                    i = this._startTime;
                return !e || !this._gc && !this._paused && e.isActive() && (t = e.rawTime()) >= i && i + this.totalDuration() / this._timeScale > t
            }, s._enabled = function(t, e) {
                return o || a.wake(), this._gc = !t, this._active = this.isActive(), !0 !== e && (t && !this.timeline ? this._timeline.add(this, this._startTime - this._delay) : !t && this.timeline && this._timeline._remove(this, !0)), !1
            }, s._kill = function() {
                return this._enabled(!1, !1)
            }, s.kill = function(t, e) {
                return this._kill(t, e), this
            }, s._uncache = function(t) {
                for (var e = t ? this : this.timeline; e;) e._dirty = !0, e = e.timeline;
                return this
            }, s._swapSelfInParams = function(t) {
                for (var e = t.length, i = t.concat(); --e > -1;) "{self}" === t[e] && (i[e] = this);
                return i
            }, s.eventCallback = function(t, e, i, n) {
                if ("on" === (t || "").substr(0, 2)) {
                    var r = this.vars;
                    if (1 === arguments.length) return r[t];
                    null == e ? delete r[t] : (r[t] = e, r[t + "Params"] = _(i) && -1 !== i.join("").indexOf("{self}") ? this._swapSelfInParams(i) : i, r[t + "Scope"] = n), "onUpdate" === t && (this._onUpdate = e)
                }
                return this
            }, s.delay = function(t) {
                return arguments.length ? (this._timeline.smoothChildTiming && this.startTime(this._startTime + t - this._delay), this._delay = t, this) : this._delay
            }, s.duration = function(t) {
                return arguments.length ? (this._duration = this._totalDuration = t, this._uncache(!0), this._timeline.smoothChildTiming && this._time > 0 && this._time < this._duration && 0 !== t && this.totalTime(this._totalTime * (t / this._duration), !0), this) : (this._dirty = !1, this._duration)
            }, s.totalDuration = function(t) {
                return this._dirty = !1, arguments.length ? this.duration(t) : this._totalDuration
            }, s.time = function(t, e) {
                return arguments.length ? (this._dirty && this.totalDuration(), this.totalTime(t > this._duration ? this._duration : t, e)) : this._time
            }, s.totalTime = function(t, e, i) {
                if (o || a.wake(), !arguments.length) return this._totalTime;
                if (this._timeline) {
                    if (0 > t && !i && (t += this.totalDuration()), this._timeline.smoothChildTiming) {
                        this._dirty && this.totalDuration();
                        var n = this._totalDuration,
                            r = this._timeline;
                        if (t > n && !i && (t = n), this._startTime = (this._paused ? this._pauseTime : r._time) - (this._reversed ? n - t : t) / this._timeScale, r._dirty || this._uncache(!1), r._timeline)
                            for (; r._timeline;) r._timeline._time !== (r._startTime + r._totalTime) / r._timeScale && r.totalTime(r._totalTime, !0), r = r._timeline
                    }
                    this._gc && this._enabled(!0, !1), (this._totalTime !== t || 0 === this._duration) && (this.render(t, e, !1), N.length && j())
                }
                return this
            }, s.progress = s.totalProgress = function(t, e) {
                return arguments.length ? this.totalTime(this.duration() * t, e) : this._time / this.duration()
            }, s.startTime = function(t) {
                return arguments.length ? (t !== this._startTime && (this._startTime = t, this.timeline && this.timeline._sortChildren && this.timeline.add(this, t - this._delay)), this) : this._startTime
            }, s.endTime = function(t) {
                return this._startTime + (0 != t ? this.totalDuration() : this.duration()) / this._timeScale
            }, s.timeScale = function(t) {
                if (!arguments.length) return this._timeScale;
                if (t = t || u, this._timeline && this._timeline.smoothChildTiming) {
                    var e = this._pauseTime,
                        i = e || 0 === e ? e : this._timeline.totalTime();
                    this._startTime = i - (i - this._startTime) * this._timeScale / t
                }
                return this._timeScale = t, this._uncache(!1)
            }, s.reversed = function(t) {
                return arguments.length ? (t != this._reversed && (this._reversed = t, this.totalTime(this._timeline && !this._timeline.smoothChildTiming ? this.totalDuration() - this._totalTime : this._totalTime, !0)), this) : this._reversed
            }, s.paused = function(t) {
                if (!arguments.length) return this._paused;
                var e, i, n = this._timeline;
                return t != this._paused && n && (o || t || a.wake(), e = n.rawTime(), i = e - this._pauseTime, !t && n.smoothChildTiming && (this._startTime += i, this._uncache(!1)), this._pauseTime = t ? e : null, this._paused = t, this._active = this.isActive(), !t && 0 !== i && this._initted && this.duration() && this.render(n.smoothChildTiming ? this._totalTime : (e - this._startTime) / this._timeScale, !0, !0)), this._gc && !t && this._enabled(!0, !1), this
            };
            var C = g("core.SimpleTimeline", function(t) {
                M.call(this, 0, t), this.autoRemoveChildren = this.smoothChildTiming = !0
            });
            (s = C.prototype = new M).constructor = C, s.kill()._gc = !1, s._first = s._last = s._recent = null, s._sortChildren = !1, s.add = s.insert = function(t, e) {
                var i, n;
                if (t._startTime = Number(e || 0) + t._delay, t._paused && this !== t._timeline && (t._pauseTime = t._startTime + (this.rawTime() - t._startTime) / t._timeScale), t.timeline && t.timeline._remove(t, !0), t.timeline = t._timeline = this, t._gc && t._enabled(!0, !0), i = this._last, this._sortChildren)
                    for (n = t._startTime; i && i._startTime > n;) i = i._prev;
                return i ? (t._next = i._next, i._next = t) : (t._next = this._first, this._first = t), t._next ? t._next._prev = t : this._last = t, t._prev = i, this._recent = t, this._timeline && this._uncache(!0), this
            }, s._remove = function(t, e) {
                return t.timeline === this && (e || t._enabled(!1, !0), t._prev ? t._prev._next = t._next : this._first === t && (this._first = t._next), t._next ? t._next._prev = t._prev : this._last === t && (this._last = t._prev), t._next = t._prev = t.timeline = null, t === this._recent && (this._recent = this._last), this._timeline && this._uncache(!0)), this
            }, s.render = function(t, e, i) {
                var n, r = this._first;
                for (this._totalTime = this._time = this._rawPrevTime = t; r;) n = r._next, (r._active || t >= r._startTime && !r._paused) && (r._reversed ? r.render((r._dirty ? r.totalDuration() : r._totalDuration) - (t - r._startTime) * r._timeScale, e, i) : r.render((t - r._startTime) * r._timeScale, e, i)), r = n
            }, s.rawTime = function() {
                return o || a.wake(), this._totalTime
            };
            var A = g("TweenLite", function(e, i, n) {
                    if (M.call(this, i, n), this.render = A.prototype.render, null == e) throw "Cannot tween a null target.";
                    this.target = e = "string" != typeof e ? e : A.selector(e) || e;
                    var r, s, a, o = e.jquery || e.length && e !== t && e[0] && (e[0] === t || e[0].nodeType && e[0].style && !e.nodeType),
                        l = this.vars.overwrite;
                    if (this._overwrite = l = null == l ? X[A.defaultOverwrite] : "number" == typeof l ? l >> 0 : X[l], (o || e instanceof Array || e.push && _(e)) && "number" != typeof e[0])
                        for (this._targets = a = c(e), this._propLookup = [], this._siblings = [], r = 0; a.length > r; r++)(s = a[r]) ? "string" != typeof s ? s.length && s !== t && s[0] && (s[0] === t || s[0].nodeType && s[0].style && !s.nodeType) ? (a.splice(r--, 1), this._targets = a = a.concat(c(s))) : (this._siblings[r] = q(s, this, !1), 1 === l && this._siblings[r].length > 1 && V(s, this, null, 1, this._siblings[r])) : "string" == typeof(s = a[r--] = A.selector(s)) && a.splice(r + 1, 1) : a.splice(r--, 1);
                    else this._propLookup = {}, this._siblings = q(e, this, !1), 1 === l && this._siblings.length > 1 && V(e, this, null, 1, this._siblings);
                    (this.vars.immediateRender || 0 === i && 0 === this._delay && !1 !== this.vars.immediateRender) && (this._time = -u, this.render(-this._delay))
                }, !0),
                R = function(e) {
                    return e && e.length && e !== t && e[0] && (e[0] === t || e[0].nodeType && e[0].style && !e.nodeType)
                },
                Y = function(t, e) {
                    var i, n = {};
                    for (i in t) U[i] || i in e && "transform" !== i && "x" !== i && "y" !== i && "width" !== i && "height" !== i && "className" !== i && "border" !== i || !(!E[i] || E[i] && E[i]._autoCSS) || (n[i] = t[i], delete t[i]);
                    t.css = n
                };
            (s = A.prototype = new M).constructor = A, s.kill()._gc = !1, s.ratio = 0, s._firstPT = s._targets = s._overwrittenProps = s._startAt = null, s._notifyPluginsOfEnabled = s._lazy = !1, A.version = "1.16.1", A.defaultEase = s._ease = new T(null, null, 1, 1), A.defaultOverwrite = "auto", A.ticker = a, A.autoSleep = 120, A.lagSmoothing = function(t, e) {
                a.lagSmoothing(t, e)
            }, A.selector = t.$ || t.jQuery || function(e) {
                var i = t.$ || t.jQuery;
                return i ? (A.selector = i, i(e)) : "undefined" == typeof document ? e : document.querySelectorAll ? document.querySelectorAll(e) : document.getElementById("#" === e.charAt(0) ? e.substr(1) : e)
            };
            var N = [],
                L = {},
                F = A._internals = {
                    isArray: _,
                    isSelector: R,
                    lazyTweens: N
                },
                E = A._plugins = {},
                I = F.tweenLookup = {},
                z = 0,
                U = F.reservedProps = {
                    ease: 1,
                    delay: 1,
                    overwrite: 1,
                    onComplete: 1,
                    onCompleteParams: 1,
                    onCompleteScope: 1,
                    useFrames: 1,
                    runBackwards: 1,
                    startAt: 1,
                    onUpdate: 1,
                    onUpdateParams: 1,
                    onUpdateScope: 1,
                    onStart: 1,
                    onStartParams: 1,
                    onStartScope: 1,
                    onReverseComplete: 1,
                    onReverseCompleteParams: 1,
                    onReverseCompleteScope: 1,
                    onRepeat: 1,
                    onRepeatParams: 1,
                    onRepeatScope: 1,
                    easeParams: 1,
                    yoyo: 1,
                    immediateRender: 1,
                    repeat: 1,
                    repeatDelay: 1,
                    data: 1,
                    paused: 1,
                    reversed: 1,
                    autoCSS: 1,
                    lazy: 1,
                    onOverwrite: 1
                },
                X = {
                    none: 0,
                    all: 1,
                    auto: 2,
                    concurrent: 3,
                    allOnStart: 4,
                    preexisting: 5,
                    true: 1,
                    false: 0
                },
                B = M._rootFramesTimeline = new C,
                W = M._rootTimeline = new C,
                G = 30,
                j = F.lazyRender = function() {
                    var t, e = N.length;
                    for (L = {}; --e > -1;)(t = N[e]) && !1 !== t._lazy && (t.render(t._lazy[0], t._lazy[1], !0), t._lazy = !1);
                    N.length = 0
                };
            W._startTime = a.time, B._startTime = a.frame, W._active = B._active = !0, setTimeout(j, 1), M._updateRoot = A.render = function() {
                var t, e, i;
                if (N.length && j(), W.render((a.time - W._startTime) * W._timeScale, !1, !1), B.render((a.frame - B._startTime) * B._timeScale, !1, !1), N.length && j(), a.frame >= G) {
                    G = a.frame + (parseInt(A.autoSleep, 10) || 120);
                    for (i in I) {
                        for (t = (e = I[i].tweens).length; --t > -1;) e[t]._gc && e.splice(t, 1);
                        0 === e.length && delete I[i]
                    }
                    if ((!(i = W._first) || i._paused) && A.autoSleep && !B._first && 1 === a._listeners.tick.length) {
                        for (; i && i._paused;) i = i._next;
                        i || a.sleep()
                    }
                }
            }, a.addEventListener("tick", M._updateRoot);
            var q = function(t, e, i) {
                    var n, r, s = t._gsTweenID;
                    if (I[s || (t._gsTweenID = s = "t" + z++)] || (I[s] = {
                            target: t,
                            tweens: []
                        }), e && (n = I[s].tweens, n[r = n.length] = e, i))
                        for (; --r > -1;) n[r] === e && n.splice(r, 1);
                    return I[s].tweens
                },
                H = function(t, e, i, n) {
                    var r, s, a = t.vars.onOverwrite;
                    return a && (r = a(t, e, i, n)), (a = A.onOverwrite) && (s = a(t, e, i, n)), !1 !== r && !1 !== s
                },
                V = function(t, e, i, n, r) {
                    var s, a, o, l;
                    if (1 === n || n >= 4) {
                        for (l = r.length, s = 0; l > s; s++)
                            if ((o = r[s]) !== e) o._gc || H(o, e) && o._enabled(!1, !1) && (a = !0);
                            else if (5 === n) break;
                        return a
                    }
                    var h, c = e._startTime + u,
                        f = [],
                        _ = 0,
                        d = 0 === e._duration;
                    for (s = r.length; --s > -1;)(o = r[s]) === e || o._gc || o._paused || (o._timeline !== e._timeline ? (h = h || Z(e, 0, d), 0 === Z(o, h, d) && (f[_++] = o)) : c >= o._startTime && o._startTime + o.totalDuration() / o._timeScale > c && ((d || !o._initted) && 2e-10 >= c - o._startTime || (f[_++] = o)));
                    for (s = _; --s > -1;)
                        if (o = f[s], 2 === n && o._kill(i, t, e) && (a = !0), 2 !== n || !o._firstPT && o._initted) {
                            if (2 !== n && !H(o, e)) continue;
                            o._enabled(!1, !1) && (a = !0)
                        }
                    return a
                },
                Z = function(t, e, i) {
                    for (var n = t._timeline, r = n._timeScale, s = t._startTime; n._timeline;) {
                        if (s += n._startTime, r *= n._timeScale, n._paused) return -100;
                        n = n._timeline
                    }
                    return (s /= r) > e ? s - e : i && s === e || !t._initted && 2 * u > s - e ? u : (s += t.totalDuration() / t._timeScale / r) > e + u ? 0 : s - e - u
                };
            s._init = function() {
                var t, e, i, n, r, s = this.vars,
                    a = this._overwrittenProps,
                    o = this._duration,
                    l = !!s.immediateRender,
                    h = s.ease;
                if (s.startAt) {
                    this._startAt && (this._startAt.render(-1, !0), this._startAt.kill()), r = {};
                    for (n in s.startAt) r[n] = s.startAt[n];
                    if (r.overwrite = !1, r.immediateRender = !0, r.lazy = l && !1 !== s.lazy, r.startAt = r.delay = null, this._startAt = A.to(this.target, 0, r), l)
                        if (this._time > 0) this._startAt = null;
                        else if (0 !== o) return
                } else if (s.runBackwards && 0 !== o)
                    if (this._startAt) this._startAt.render(-1, !0), this._startAt.kill(), this._startAt = null;
                    else {
                        0 !== this._time && (l = !1), i = {};
                        for (n in s) U[n] && "autoCSS" !== n || (i[n] = s[n]);
                        if (i.overwrite = 0, i.data = "isFromStart", i.lazy = l && !1 !== s.lazy, i.immediateRender = l, this._startAt = A.to(this.target, 0, i), l) {
                            if (0 === this._time) return
                        } else this._startAt._init(), this._startAt._enabled(!1), this.vars.immediateRender && (this._startAt = null)
                    }
                if (this._ease = h = h ? h instanceof T ? h : "function" == typeof h ? new T(h, s.easeParams) : w[h] || A.defaultEase : A.defaultEase, s.easeParams instanceof Array && h.config && (this._ease = h.config.apply(h, s.easeParams)), this._easeType = this._ease._type, this._easePower = this._ease._power, this._firstPT = null, this._targets)
                    for (t = this._targets.length; --t > -1;) this._initProps(this._targets[t], this._propLookup[t] = {}, this._siblings[t], a ? a[t] : null) && (e = !0);
                else e = this._initProps(this.target, this._propLookup, this._siblings, a);
                if (e && A._onPluginEvent("_onInitAllProps", this), a && (this._firstPT || "function" != typeof this.target && this._enabled(!1, !1)), s.runBackwards)
                    for (i = this._firstPT; i;) i.s += i.c, i.c = -i.c, i = i._next;
                this._onUpdate = s.onUpdate, this._initted = !0
            }, s._initProps = function(e, i, n, r) {
                var s, a, o, l, h, u;
                if (null == e) return !1;
                L[e._gsTweenID] && j(), this.vars.css || e.style && e !== t && e.nodeType && E.css && !1 !== this.vars.autoCSS && Y(this.vars, e);
                for (s in this.vars) {
                    if (u = this.vars[s], U[s]) u && (u instanceof Array || u.push && _(u)) && -1 !== u.join("").indexOf("{self}") && (this.vars[s] = u = this._swapSelfInParams(u, this));
                    else if (E[s] && (l = new E[s])._onInitTween(e, this.vars[s], this)) {
                        for (this._firstPT = h = {
                                _next: this._firstPT,
                                t: l,
                                p: "setRatio",
                                s: 0,
                                c: 1,
                                f: !0,
                                n: s,
                                pg: !0,
                                pr: l._priority
                            }, a = l._overwriteProps.length; --a > -1;) i[l._overwriteProps[a]] = this._firstPT;
                        (l._priority || l._onInitAllProps) && (o = !0), (l._onDisable || l._onEnable) && (this._notifyPluginsOfEnabled = !0)
                    } else this._firstPT = i[s] = h = {
                        _next: this._firstPT,
                        t: e,
                        p: s,
                        f: "function" == typeof e[s],
                        n: s,
                        pg: !1,
                        pr: 0
                    }, h.s = h.f ? e[s.indexOf("set") || "function" != typeof e["get" + s.substr(3)] ? s : "get" + s.substr(3)]() : parseFloat(e[s]), h.c = "string" == typeof u && "=" === u.charAt(1) ? parseInt(u.charAt(0) + "1", 10) * Number(u.substr(2)) : Number(u) - h.s || 0;
                    h && h._next && (h._next._prev = h)
                }
                return r && this._kill(r, e) ? this._initProps(e, i, n, r) : this._overwrite > 1 && this._firstPT && n.length > 1 && V(e, this, i, this._overwrite, n) ? (this._kill(i, e), this._initProps(e, i, n, r)) : (this._firstPT && (!1 !== this.vars.lazy && this._duration || this.vars.lazy && !this._duration) && (L[e._gsTweenID] = !0), o)
            }, s.render = function(t, e, i) {
                var n, r, s, a, o = this._time,
                    l = this._duration,
                    h = this._rawPrevTime;
                if (t >= l) this._totalTime = this._time = l, this.ratio = this._ease._calcEnd ? this._ease.getRatio(1) : 1, this._reversed || (n = !0, r = "onComplete", i = i || this._timeline.autoRemoveChildren), 0 === l && (this._initted || !this.vars.lazy || i) && (this._startTime === this._timeline._duration && (t = 0), (0 === t || 0 > h || h === u && "isPause" !== this.data) && h !== t && (i = !0, h > u && (r = "onReverseComplete")), this._rawPrevTime = a = !e || t || h === t ? t : u);
                else if (1e-7 > t) this._totalTime = this._time = 0, this.ratio = this._ease._calcEnd ? this._ease.getRatio(0) : 0, (0 !== o || 0 === l && h > 0) && (r = "onReverseComplete", n = this._reversed), 0 > t && (this._active = !1, 0 === l && (this._initted || !this.vars.lazy || i) && (h >= 0 && (h !== u || "isPause" !== this.data) && (i = !0), this._rawPrevTime = a = !e || t || h === t ? t : u)), this._initted || (i = !0);
                else if (this._totalTime = this._time = t, this._easeType) {
                    var c = t / l,
                        f = this._easeType,
                        _ = this._easePower;
                    (1 === f || 3 === f && c >= .5) && (c = 1 - c), 3 === f && (c *= 2), 1 === _ ? c *= c : 2 === _ ? c *= c * c : 3 === _ ? c *= c * c * c : 4 === _ && (c *= c * c * c * c), this.ratio = 1 === f ? 1 - c : 2 === f ? c : .5 > t / l ? c / 2 : 1 - c / 2
                } else this.ratio = this._ease.getRatio(t / l);
                if (this._time !== o || i) {
                    if (!this._initted) {
                        if (this._init(), !this._initted || this._gc) return;
                        if (!i && this._firstPT && (!1 !== this.vars.lazy && this._duration || this.vars.lazy && !this._duration)) return this._time = this._totalTime = o, this._rawPrevTime = h, N.push(this), void(this._lazy = [t, e]);
                        this._time && !n ? this.ratio = this._ease.getRatio(this._time / l) : n && this._ease._calcEnd && (this.ratio = this._ease.getRatio(0 === this._time ? 0 : 1))
                    }
                    for (!1 !== this._lazy && (this._lazy = !1), this._active || !this._paused && this._time !== o && t >= 0 && (this._active = !0), 0 === o && (this._startAt && (t >= 0 ? this._startAt.render(t, e, i) : r || (r = "_dummyGS")), this.vars.onStart && (0 !== this._time || 0 === l) && (e || this.vars.onStart.apply(this.vars.onStartScope || this, this.vars.onStartParams || v))), s = this._firstPT; s;) s.f ? s.t[s.p](s.c * this.ratio + s.s) : s.t[s.p] = s.c * this.ratio + s.s, s = s._next;
                    this._onUpdate && (0 > t && this._startAt && -1e-4 !== t && this._startAt.render(t, e, i), e || (this._time !== o || n) && this._onUpdate.apply(this.vars.onUpdateScope || this, this.vars.onUpdateParams || v)), r && (!this._gc || i) && (0 > t && this._startAt && !this._onUpdate && -1e-4 !== t && this._startAt.render(t, e, i), n && (this._timeline.autoRemoveChildren && this._enabled(!1, !1), this._active = !1), !e && this.vars[r] && this.vars[r].apply(this.vars[r + "Scope"] || this, this.vars[r + "Params"] || v), 0 === l && this._rawPrevTime === u && a !== u && (this._rawPrevTime = 0))
                }
            }, s._kill = function(t, e, i) {
                if ("all" === t && (t = null), null == t && (null == e || e === this.target)) return this._lazy = !1, this._enabled(!1, !1);
                e = "string" != typeof e ? e || this._targets || this.target : A.selector(e) || e;
                var n, r, s, a, o, l, h, u, c;
                if ((_(e) || R(e)) && "number" != typeof e[0])
                    for (n = e.length; --n > -1;) this._kill(t, e[n]) && (l = !0);
                else {
                    if (this._targets) {
                        for (n = this._targets.length; --n > -1;)
                            if (e === this._targets[n]) {
                                o = this._propLookup[n] || {}, this._overwrittenProps = this._overwrittenProps || [], r = this._overwrittenProps[n] = t ? this._overwrittenProps[n] || {} : "all";
                                break
                            }
                    } else {
                        if (e !== this.target) return !1;
                        o = this._propLookup, r = this._overwrittenProps = t ? this._overwrittenProps || {} : "all"
                    }
                    if (o) {
                        if (h = t || o, u = t !== r && "all" !== r && t !== o && ("object" != typeof t || !t._tempKill), i && (A.onOverwrite || this.vars.onOverwrite)) {
                            for (s in h) o[s] && (c || (c = []), c.push(s));
                            if (!H(this, i, e, c)) return !1
                        }
                        for (s in h)(a = o[s]) && (a.pg && a.t._kill(h) && (l = !0), a.pg && 0 !== a.t._overwriteProps.length || (a._prev ? a._prev._next = a._next : a === this._firstPT && (this._firstPT = a._next), a._next && (a._next._prev = a._prev), a._next = a._prev = null), delete o[s]), u && (r[s] = 1);
                        !this._firstPT && this._initted && this._enabled(!1, !1)
                    }
                }
                return l
            }, s.invalidate = function() {
                return this._notifyPluginsOfEnabled && A._onPluginEvent("_onDisable", this), this._firstPT = this._overwrittenProps = this._startAt = this._onUpdate = null, this._notifyPluginsOfEnabled = this._active = this._lazy = !1, this._propLookup = this._targets ? {} : [], M.prototype.invalidate.call(this), this.vars.immediateRender && (this._time = -u, this.render(-this._delay)), this
            }, s._enabled = function(t, e) {
                if (o || a.wake(), t && this._gc) {
                    var i, n = this._targets;
                    if (n)
                        for (i = n.length; --i > -1;) this._siblings[i] = q(n[i], this, !0);
                    else this._siblings = q(this.target, this, !0)
                }
                return M.prototype._enabled.call(this, t, e), !(!this._notifyPluginsOfEnabled || !this._firstPT) && A._onPluginEvent(t ? "_onEnable" : "_onDisable", this)
            }, A.to = function(t, e, i) {
                return new A(t, e, i)
            }, A.from = function(t, e, i) {
                return i.runBackwards = !0, i.immediateRender = 0 != i.immediateRender, new A(t, e, i)
            }, A.fromTo = function(t, e, i, n) {
                return n.startAt = i, n.immediateRender = 0 != n.immediateRender && 0 != i.immediateRender, new A(t, e, n)
            }, A.delayedCall = function(t, e, i, n, r) {
                return new A(e, 0, {
                    delay: t,
                    onComplete: e,
                    onCompleteParams: i,
                    onCompleteScope: n,
                    onReverseComplete: e,
                    onReverseCompleteParams: i,
                    onReverseCompleteScope: n,
                    immediateRender: !1,
                    lazy: !1,
                    useFrames: r,
                    overwrite: 0
                })
            }, A.set = function(t, e) {
                return new A(t, 0, e)
            }, A.getTweensOf = function(t, e) {
                if (null == t) return [];
                t = "string" != typeof t ? t : A.selector(t) || t;
                var i, n, r, s;
                if ((_(t) || R(t)) && "number" != typeof t[0]) {
                    for (i = t.length, n = []; --i > -1;) n = n.concat(A.getTweensOf(t[i], e));
                    for (i = n.length; --i > -1;)
                        for (s = n[i], r = i; --r > -1;) s === n[r] && n.splice(i, 1)
                } else
                    for (n = q(t).concat(), i = n.length; --i > -1;)(n[i]._gc || e && !n[i].isActive()) && n.splice(i, 1);
                return n
            }, A.killTweensOf = A.killDelayedCallsTo = function(t, e, i) {
                "object" == typeof e && (i = e, e = !1);
                for (var n = A.getTweensOf(t, e), r = n.length; --r > -1;) n[r]._kill(i, t)
            };
            var $ = g("plugins.TweenPlugin", function(t, e) {
                this._overwriteProps = (t || "").split(","), this._propName = this._overwriteProps[0], this._priority = e || 0, this._super = $.prototype
            }, !0);
            if (s = $.prototype, $.version = "1.10.1", $.API = 2, s._firstPT = null, s._addTween = function(t, e, i, n, r, s) {
                    var a, o;
                    return null != n && (a = "number" == typeof n || "=" !== n.charAt(1) ? Number(n) - i : parseInt(n.charAt(0) + "1", 10) * Number(n.substr(2))) ? (this._firstPT = o = {
                        _next: this._firstPT,
                        t: t,
                        p: e,
                        s: i,
                        c: a,
                        f: "function" == typeof t[e],
                        n: r || e,
                        r: s
                    }, o._next && (o._next._prev = o), o) : void 0
                }, s.setRatio = function(t) {
                    for (var e, i = this._firstPT; i;) e = i.c * t + i.s, i.r ? e = Math.round(e) : 1e-6 > e && e > -1e-6 && (e = 0), i.f ? i.t[i.p](e) : i.t[i.p] = e, i = i._next
                }, s._kill = function(t) {
                    var e, i = this._overwriteProps,
                        n = this._firstPT;
                    if (null != t[this._propName]) this._overwriteProps = [];
                    else
                        for (e = i.length; --e > -1;) null != t[i[e]] && i.splice(e, 1);
                    for (; n;) null != t[n.n] && (n._next && (n._next._prev = n._prev), n._prev ? (n._prev._next = n._next, n._prev = null) : this._firstPT === n && (this._firstPT = n._next)), n = n._next;
                    return !1
                }, s._roundProps = function(t, e) {
                    for (var i = this._firstPT; i;)(t[this._propName] || null != i.n && t[i.n.split(this._propName + "_").join("")]) && (i.r = e), i = i._next
                }, A._onPluginEvent = function(t, e) {
                    var i, n, r, s, a, o = e._firstPT;
                    if ("_onInitAllProps" === t) {
                        for (; o;) {
                            for (a = o._next, n = r; n && n.pr > o.pr;) n = n._next;
                            (o._prev = n ? n._prev : s) ? o._prev._next = o: r = o, (o._next = n) ? n._prev = o : s = o, o = a
                        }
                        o = e._firstPT = r
                    }
                    for (; o;) o.pg && "function" == typeof o.t[t] && o.t[t]() && (i = !0), o = o._next;
                    return i
                }, $.activate = function(t) {
                    for (var e = t.length; --e > -1;) t[e].API === $.API && (E[(new t[e])._propName] = t[e]);
                    return !0
                }, m.plugin = function(t) {
                    if (!(t && t.propName && t.init && t.API)) throw "illegal plugin definition.";
                    var e, i = t.propName,
                        n = t.priority || 0,
                        r = t.overwriteProps,
                        s = {
                            init: "_onInitTween",
                            set: "setRatio",
                            kill: "_kill",
                            round: "_roundProps",
                            initAll: "_onInitAllProps"
                        },
                        a = g("plugins." + i.charAt(0).toUpperCase() + i.substr(1) + "Plugin", function() {
                            $.call(this, i, n), this._overwriteProps = r || []
                        }, !0 === t.global),
                        o = a.prototype = new $(i);
                    o.constructor = a, a.API = t.API;
                    for (e in s) "function" == typeof t[e] && (o[s[e]] = t[e]);
                    return a.version = t.version, $.activate([a]), a
                }, n = t._gsQueue) {
                for (r = 0; n.length > r; r++) n[r]();
                for (s in d) d[s].func || t.console.log("GSAP encountered missing dependency: com.greensock." + s)
            }
            o = !1
        }
    }("undefined" != typeof module && module.exports && "undefined" != typeof global ? global : this || window),
    function(t, e) {
        "object" == typeof exports && "undefined" != typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define(e) : t.moment = e()
    }(this, function() {
        "use strict";

        function t() {
            return Jt.apply(null, arguments)
        }

        function e(t) {
            return "[object Array]" === Object.prototype.toString.call(t)
        }

        function i(t) {
            return t instanceof Date || "[object Date]" === Object.prototype.toString.call(t)
        }

        function n(t, e) {
            var i, n = [];
            for (i = 0; i < t.length; ++i) n.push(e(t[i], i));
            return n
        }

        function r(t, e) {
            return Object.prototype.hasOwnProperty.call(t, e)
        }

        function s(t, e) {
            for (var i in e) r(e, i) && (t[i] = e[i]);
            return r(e, "toString") && (t.toString = e.toString), r(e, "valueOf") && (t.valueOf = e.valueOf), t
        }

        function a(t, e, i, n) {
            return mt(t, e, i, n, !0).utc()
        }

        function o() {
            return {
                empty: !1,
                unusedTokens: [],
                unusedInput: [],
                overflow: -2,
                charsLeftOver: 0,
                nullInput: !1,
                invalidMonth: null,
                invalidFormat: !1,
                userInvalidated: !1,
                iso: !1
            }
        }

        function l(t) {
            return null == t._pf && (t._pf = o()), t._pf
        }

        function h(t) {
            if (null == t._isValid) {
                var e = l(t);
                t._isValid = !(isNaN(t._d.getTime()) || !(e.overflow < 0) || e.empty || e.invalidMonth || e.invalidWeekday || e.nullInput || e.invalidFormat || e.userInvalidated), t._strict && (t._isValid = t._isValid && 0 === e.charsLeftOver && 0 === e.unusedTokens.length && void 0 === e.bigHour)
            }
            return t._isValid
        }

        function u(t) {
            var e = a(NaN);
            return null != t ? s(l(e), t) : l(e).userInvalidated = !0, e
        }

        function c(t, e) {
            var i, n, r;
            if (void 0 !== e._isAMomentObject && (t._isAMomentObject = e._isAMomentObject), void 0 !== e._i && (t._i = e._i), void 0 !== e._f && (t._f = e._f), void 0 !== e._l && (t._l = e._l), void 0 !== e._strict && (t._strict = e._strict), void 0 !== e._tzm && (t._tzm = e._tzm), void 0 !== e._isUTC && (t._isUTC = e._isUTC), void 0 !== e._offset && (t._offset = e._offset), void 0 !== e._pf && (t._pf = l(e)), void 0 !== e._locale && (t._locale = e._locale), ee.length > 0)
                for (i in ee) void 0 !== (r = e[n = ee[i]]) && (t[n] = r);
            return t
        }

        function f(e) {
            c(this, e), this._d = new Date(null != e._d ? e._d.getTime() : NaN), !1 === ie && (ie = !0, t.updateOffset(this), ie = !1)
        }

        function _(t) {
            return t instanceof f || null != t && null != t._isAMomentObject
        }

        function d(t) {
            return t < 0 ? Math.ceil(t) : Math.floor(t)
        }

        function p(t) {
            var e = +t,
                i = 0;
            return 0 !== e && isFinite(e) && (i = d(e)), i
        }

        function m(t, e, i) {
            var n, r = Math.min(t.length, e.length),
                s = Math.abs(t.length - e.length),
                a = 0;
            for (n = 0; n < r; n++)(i && t[n] !== e[n] || !i && p(t[n]) !== p(e[n])) && a++;
            return a + s
        }

        function g() {}

        function y(t) {
            return t ? t.toLowerCase().replace("_", "-") : t
        }

        function v(t) {
            for (var e, i, n, r, s = 0; s < t.length;) {
                for (e = (r = y(t[s]).split("-")).length, i = (i = y(t[s + 1])) ? i.split("-") : null; e > 0;) {
                    if (n = T(r.slice(0, e).join("-"))) return n;
                    if (i && i.length >= e && m(r, i, !0) >= e - 1) break;
                    e--
                }
                s++
            }
            return null
        }

        function T(t) {
            var e = null;
            if (!ne[t] && "undefined" != typeof module && module && module.exports) try {
                e = te._abbr, require("./locale/" + t), w(e)
            } catch (t) {}
            return ne[t]
        }

        function w(t, e) {
            var i;
            return t && (i = void 0 === e ? b(t) : x(t, e)) && (te = i), te._abbr
        }

        function x(t, e) {
            return null !== e ? (e.abbr = t, ne[t] = ne[t] || new g, ne[t].set(e), w(t), ne[t]) : (delete ne[t], null)
        }

        function b(t) {
            var i;
            if (t && t._locale && t._locale._abbr && (t = t._locale._abbr), !t) return te;
            if (!e(t)) {
                if (i = T(t)) return i;
                t = [t]
            }
            return v(t)
        }

        function S(t, e) {
            var i = t.toLowerCase();
            re[i] = re[i + "s"] = re[e] = t
        }

        function P(t) {
            return "string" == typeof t ? re[t] || re[t.toLowerCase()] : void 0
        }

        function D(t) {
            var e, i, n = {};
            for (i in t) r(t, i) && (e = P(i)) && (n[e] = t[i]);
            return n
        }

        function k(e, i) {
            return function(n) {
                return null != n ? (O(this, e, n), t.updateOffset(this, i), this) : M(this, e)
            }
        }

        function M(t, e) {
            return t._d["get" + (t._isUTC ? "UTC" : "") + e]()
        }

        function O(t, e, i) {
            return t._d["set" + (t._isUTC ? "UTC" : "") + e](i)
        }

        function C(t, e) {
            var i;
            if ("object" == typeof t)
                for (i in t) this.set(i, t[i]);
            else if (t = P(t), "function" == typeof this[t]) return this[t](e);
            return this
        }

        function A(t, e, i) {
            var n = "" + Math.abs(t),
                r = e - n.length;
            return (t >= 0 ? i ? "+" : "" : "-") + Math.pow(10, Math.max(0, r)).toString().substr(1) + n
        }

        function R(t, e, i, n) {
            var r = n;
            "string" == typeof n && (r = function() {
                return this[n]()
            }), t && (le[t] = r), e && (le[e[0]] = function() {
                return A(r.apply(this, arguments), e[1], e[2])
            }), i && (le[i] = function() {
                return this.localeData().ordinal(r.apply(this, arguments), t)
            })
        }

        function Y(t) {
            return t.match(/\[[\s\S]/) ? t.replace(/^\[|\]$/g, "") : t.replace(/\\/g, "")
        }

        function N(t) {
            var e, i, n = t.match(se);
            for (e = 0, i = n.length; e < i; e++) le[n[e]] ? n[e] = le[n[e]] : n[e] = Y(n[e]);
            return function(r) {
                var s = "";
                for (e = 0; e < i; e++) s += n[e] instanceof Function ? n[e].call(r, t) : n[e];
                return s
            }
        }

        function L(t, e) {
            return t.isValid() ? (e = F(e, t.localeData()), oe[e] = oe[e] || N(e), oe[e](t)) : t.localeData().invalidDate()
        }

        function F(t, e) {
            var i = 5;
            for (ae.lastIndex = 0; i >= 0 && ae.test(t);) t = t.replace(ae, function(t) {
                return e.longDateFormat(t) || t
            }), ae.lastIndex = 0, i -= 1;
            return t
        }

        function E(t) {
            return "function" == typeof t && "[object Function]" === Object.prototype.toString.call(t)
        }

        function I(t, e, i) {
            xe[t] = E(e) ? e : function(t) {
                return t && i ? i : e
            }
        }

        function z(t, e) {
            return r(xe, t) ? xe[t](e._strict, e._locale) : new RegExp(U(t))
        }

        function U(t) {
            return t.replace("\\", "").replace(/\\(\[)|\\(\])|\[([^\]\[]*)\]|\\(.)/g, function(t, e, i, n, r) {
                return e || i || n || r
            }).replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&")
        }

        function X(t, e) {
            var i, n = e;
            for ("string" == typeof t && (t = [t]), "number" == typeof e && (n = function(t, i) {
                    i[e] = p(t)
                }), i = 0; i < t.length; i++) be[t[i]] = n
        }

        function B(t, e) {
            X(t, function(t, i, n, r) {
                n._w = n._w || {}, e(t, n._w, n, r)
            })
        }

        function W(t, e, i) {
            null != e && r(be, t) && be[t](e, i._a, i, t)
        }

        function G(t, e) {
            return new Date(Date.UTC(t, e + 1, 0)).getUTCDate()
        }

        function j(t, e) {
            var i;
            return "string" == typeof e && "number" != typeof(e = t.localeData().monthsParse(e)) ? t : (i = Math.min(t.date(), G(t.year(), e)), t._d["set" + (t._isUTC ? "UTC" : "") + "Month"](e, i), t)
        }

        function q(e) {
            return null != e ? (j(this, e), t.updateOffset(this, !0), this) : M(this, "Month")
        }

        function H(t) {
            var e, i = t._a;
            return i && -2 === l(t).overflow && (e = i[Pe] < 0 || i[Pe] > 11 ? Pe : i[De] < 1 || i[De] > G(i[Se], i[Pe]) ? De : i[ke] < 0 || i[ke] > 24 || 24 === i[ke] && (0 !== i[Me] || 0 !== i[Oe] || 0 !== i[Ce]) ? ke : i[Me] < 0 || i[Me] > 59 ? Me : i[Oe] < 0 || i[Oe] > 59 ? Oe : i[Ce] < 0 || i[Ce] > 999 ? Ce : -1, l(t)._overflowDayOfYear && (e < Se || e > De) && (e = De), l(t).overflow = e), t
        }

        function V(e) {
            !1 === t.suppressDeprecationWarnings && "undefined" != typeof console && console.warn && console.warn("Deprecation warning: " + e)
        }

        function Z(t, e) {
            var i = !0;
            return s(function() {
                return i && (V(t + "\n" + (new Error).stack), i = !1), e.apply(this, arguments)
            }, e)
        }

        function $(t, e) {
            Ye[t] || (V(e), Ye[t] = !0)
        }

        function Q(t) {
            var e, i, n = t._i,
                r = Ne.exec(n);
            if (r) {
                for (l(t).iso = !0, e = 0, i = Le.length; e < i; e++)
                    if (Le[e][1].exec(n)) {
                        t._f = Le[e][0];
                        break
                    }
                for (e = 0, i = Fe.length; e < i; e++)
                    if (Fe[e][1].exec(n)) {
                        t._f += (r[6] || " ") + Fe[e][0];
                        break
                    }
                n.match(Te) && (t._f += "Z"), ht(t)
            } else t._isValid = !1
        }

        function K(e) {
            var i = Ee.exec(e._i);
            null === i ? (Q(e), !1 === e._isValid && (delete e._isValid, t.createFromInputFallback(e))) : e._d = new Date(+i[1])
        }

        function J(t, e, i, n, r, s, a) {
            var o = new Date(t, e, i, n, r, s, a);
            return t < 1970 && o.setFullYear(t), o
        }

        function tt(t) {
            var e = new Date(Date.UTC.apply(null, arguments));
            return t < 1970 && e.setUTCFullYear(t), e
        }

        function et(t) {
            return it(t) ? 366 : 365
        }

        function it(t) {
            return t % 4 == 0 && t % 100 != 0 || t % 400 == 0
        }

        function nt(t, e, i) {
            var n, r = i - e,
                s = i - t.day();
            return s > r && (s -= 7), s < r - 7 && (s += 7), n = gt(t).add(s, "d"), {
                week: Math.ceil(n.dayOfYear() / 7),
                year: n.year()
            }
        }

        function rt(t, e, i, n, r) {
            var s, a = 6 + r - n,
                o = tt(t, 0, 1 + a).getUTCDay();
            return o < r && (o += 7), i = null != i ? 1 * i : r, s = 1 + a + 7 * (e - 1) - o + i, {
                year: s > 0 ? t : t - 1,
                dayOfYear: s > 0 ? s : et(t - 1) + s
            }
        }

        function st(t, e, i) {
            return null != t ? t : null != e ? e : i
        }

        function at(t) {
            var e = new Date;
            return t._useUTC ? [e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()] : [e.getFullYear(), e.getMonth(), e.getDate()]
        }

        function ot(t) {
            var e, i, n, r, s = [];
            if (!t._d) {
                for (n = at(t), t._w && null == t._a[De] && null == t._a[Pe] && lt(t), t._dayOfYear && (r = st(t._a[Se], n[Se]), t._dayOfYear > et(r) && (l(t)._overflowDayOfYear = !0), i = tt(r, 0, t._dayOfYear), t._a[Pe] = i.getUTCMonth(), t._a[De] = i.getUTCDate()), e = 0; e < 3 && null == t._a[e]; ++e) t._a[e] = s[e] = n[e];
                for (; e < 7; e++) t._a[e] = s[e] = null == t._a[e] ? 2 === e ? 1 : 0 : t._a[e];
                24 === t._a[ke] && 0 === t._a[Me] && 0 === t._a[Oe] && 0 === t._a[Ce] && (t._nextDay = !0, t._a[ke] = 0), t._d = (t._useUTC ? tt : J).apply(null, s), null != t._tzm && t._d.setUTCMinutes(t._d.getUTCMinutes() - t._tzm), t._nextDay && (t._a[ke] = 24)
            }
        }

        function lt(t) {
            var e, i, n, r, s, a, o;
            null != (e = t._w).GG || null != e.W || null != e.E ? (s = 1, a = 4, i = st(e.GG, t._a[Se], nt(gt(), 1, 4).year), n = st(e.W, 1), r = st(e.E, 1)) : (s = t._locale._week.dow, a = t._locale._week.doy, i = st(e.gg, t._a[Se], nt(gt(), s, a).year), n = st(e.w, 1), null != e.d ? (r = e.d) < s && ++n : r = null != e.e ? e.e + s : s), o = rt(i, n, r, a, s), t._a[Se] = o.year, t._dayOfYear = o.dayOfYear
        }

        function ht(e) {
            if (e._f !== t.ISO_8601) {
                e._a = [], l(e).empty = !0;
                var i, n, r, s, a, o = "" + e._i,
                    h = o.length,
                    u = 0;
                for (r = F(e._f, e._locale).match(se) || [], i = 0; i < r.length; i++) s = r[i], (n = (o.match(z(s, e)) || [])[0]) && ((a = o.substr(0, o.indexOf(n))).length > 0 && l(e).unusedInput.push(a), o = o.slice(o.indexOf(n) + n.length), u += n.length), le[s] ? (n ? l(e).empty = !1 : l(e).unusedTokens.push(s), W(s, n, e)) : e._strict && !n && l(e).unusedTokens.push(s);
                l(e).charsLeftOver = h - u, o.length > 0 && l(e).unusedInput.push(o), !0 === l(e).bigHour && e._a[ke] <= 12 && e._a[ke] > 0 && (l(e).bigHour = void 0), e._a[ke] = ut(e._locale, e._a[ke], e._meridiem), ot(e), H(e)
            } else Q(e)
        }

        function ut(t, e, i) {
            var n;
            return null == i ? e : null != t.meridiemHour ? t.meridiemHour(e, i) : null != t.isPM ? ((n = t.isPM(i)) && e < 12 && (e += 12), n || 12 !== e || (e = 0), e) : e
        }

        function ct(t) {
            var e, i, n, r, a;
            if (0 === t._f.length) return l(t).invalidFormat = !0, void(t._d = new Date(NaN));
            for (r = 0; r < t._f.length; r++) a = 0, e = c({}, t), null != t._useUTC && (e._useUTC = t._useUTC), e._f = t._f[r], ht(e), h(e) && (a += l(e).charsLeftOver, a += 10 * l(e).unusedTokens.length, l(e).score = a, (null == n || a < n) && (n = a, i = e));
            s(t, i || e)
        }

        function ft(t) {
            if (!t._d) {
                var e = D(t._i);
                t._a = [e.year, e.month, e.day || e.date, e.hour, e.minute, e.second, e.millisecond], ot(t)
            }
        }

        function _t(t) {
            var e = new f(H(dt(t)));
            return e._nextDay && (e.add(1, "d"), e._nextDay = void 0), e
        }

        function dt(t) {
            var n = t._i,
                r = t._f;
            return t._locale = t._locale || b(t._l), null === n || void 0 === r && "" === n ? u({
                nullInput: !0
            }) : ("string" == typeof n && (t._i = n = t._locale.preparse(n)), _(n) ? new f(H(n)) : (e(r) ? ct(t) : r ? ht(t) : i(n) ? t._d = n : pt(t), t))
        }

        function pt(r) {
            var s = r._i;
            void 0 === s ? r._d = new Date : i(s) ? r._d = new Date(+s) : "string" == typeof s ? K(r) : e(s) ? (r._a = n(s.slice(0), function(t) {
                return parseInt(t, 10)
            }), ot(r)) : "object" == typeof s ? ft(r) : "number" == typeof s ? r._d = new Date(s) : t.createFromInputFallback(r)
        }

        function mt(t, e, i, n, r) {
            var s = {};
            return "boolean" == typeof i && (n = i, i = void 0), s._isAMomentObject = !0, s._useUTC = s._isUTC = r, s._l = i, s._i = t, s._f = e, s._strict = n, _t(s)
        }

        function gt(t, e, i, n) {
            return mt(t, e, i, n, !1)
        }

        function yt(t, i) {
            var n, r;
            if (1 === i.length && e(i[0]) && (i = i[0]), !i.length) return gt();
            for (n = i[0], r = 1; r < i.length; ++r) i[r].isValid() && !i[r][t](n) || (n = i[r]);
            return n
        }

        function vt(t) {
            var e = D(t),
                i = e.year || 0,
                n = e.quarter || 0,
                r = e.month || 0,
                s = e.week || 0,
                a = e.day || 0,
                o = e.hour || 0,
                l = e.minute || 0,
                h = e.second || 0,
                u = e.millisecond || 0;
            this._milliseconds = +u + 1e3 * h + 6e4 * l + 36e5 * o, this._days = +a + 7 * s, this._months = +r + 3 * n + 12 * i, this._data = {}, this._locale = b(), this._bubble()
        }

        function Tt(t) {
            return t instanceof vt
        }

        function wt(t, e) {
            R(t, 0, 0, function() {
                var t = this.utcOffset(),
                    i = "+";
                return t < 0 && (t = -t, i = "-"), i + A(~~(t / 60), 2) + e + A(~~t % 60, 2)
            })
        }

        function xt(t) {
            var e = (t || "").match(Te) || [],
                i = ((e[e.length - 1] || []) + "").match(Xe) || ["-", 0, 0],
                n = 60 * i[1] + p(i[2]);
            return "+" === i[0] ? n : -n
        }

        function bt(e, n) {
            var r, s;
            return n._isUTC ? (r = n.clone(), s = (_(e) || i(e) ? +e : +gt(e)) - +r, r._d.setTime(+r._d + s), t.updateOffset(r, !1), r) : gt(e).local()
        }

        function St(t) {
            return 15 * -Math.round(t._d.getTimezoneOffset() / 15)
        }

        function Pt() {
            return this._isUTC && 0 === this._offset
        }

        function Dt(t, e) {
            var i, n, s, a = t,
                o = null;
            return Tt(t) ? a = {
                ms: t._milliseconds,
                d: t._days,
                M: t._months
            } : "number" == typeof t ? (a = {}, e ? a[e] = t : a.milliseconds = t) : (o = Be.exec(t)) ? (i = "-" === o[1] ? -1 : 1, a = {
                y: 0,
                d: p(o[De]) * i,
                h: p(o[ke]) * i,
                m: p(o[Me]) * i,
                s: p(o[Oe]) * i,
                ms: p(o[Ce]) * i
            }) : (o = We.exec(t)) ? (i = "-" === o[1] ? -1 : 1, a = {
                y: kt(o[2], i),
                M: kt(o[3], i),
                d: kt(o[4], i),
                h: kt(o[5], i),
                m: kt(o[6], i),
                s: kt(o[7], i),
                w: kt(o[8], i)
            }) : null == a ? a = {} : "object" == typeof a && ("from" in a || "to" in a) && (s = Ot(gt(a.from), gt(a.to)), (a = {}).ms = s.milliseconds, a.M = s.months), n = new vt(a), Tt(t) && r(t, "_locale") && (n._locale = t._locale), n
        }

        function kt(t, e) {
            var i = t && parseFloat(t.replace(",", "."));
            return (isNaN(i) ? 0 : i) * e
        }

        function Mt(t, e) {
            var i = {
                milliseconds: 0,
                months: 0
            };
            return i.months = e.month() - t.month() + 12 * (e.year() - t.year()), t.clone().add(i.months, "M").isAfter(e) && --i.months, i.milliseconds = +e - +t.clone().add(i.months, "M"), i
        }

        function Ot(t, e) {
            var i;
            return e = bt(e, t), t.isBefore(e) ? i = Mt(t, e) : ((i = Mt(e, t)).milliseconds = -i.milliseconds, i.months = -i.months), i
        }

        function Ct(t, e) {
            return function(i, n) {
                var r, s;
                return null === n || isNaN(+n) || ($(e, "moment()." + e + "(period, number) is deprecated. Please use moment()." + e + "(number, period)."), s = i, i = n, n = s), i = "string" == typeof i ? +i : i, r = Dt(i, n), At(this, r, t), this
            }
        }

        function At(e, i, n, r) {
            var s = i._milliseconds,
                a = i._days,
                o = i._months;
            r = null == r || r, s && e._d.setTime(+e._d + s * n), a && O(e, "Date", M(e, "Date") + a * n), o && j(e, M(e, "Month") + o * n), r && t.updateOffset(e, a || o)
        }

        function Rt(t, e) {
            var i, n = 12 * (e.year() - t.year()) + (e.month() - t.month()),
                r = t.clone().add(n, "months");
            return i = e - r < 0 ? (e - r) / (r - t.clone().add(n - 1, "months")) : (e - r) / (t.clone().add(n + 1, "months") - r), -(n + i)
        }

        function Yt() {
            var t = this.clone().utc();
            return 0 < t.year() && t.year() <= 9999 ? "function" == typeof Date.prototype.toISOString ? this.toDate().toISOString() : L(t, "YYYY-MM-DD[T]HH:mm:ss.SSS[Z]") : L(t, "YYYYYY-MM-DD[T]HH:mm:ss.SSS[Z]")
        }

        function Nt(t) {
            var e;
            return void 0 === t ? this._locale._abbr : (null != (e = b(t)) && (this._locale = e), this)
        }

        function Lt() {
            return this._locale
        }

        function Ft(t, e) {
            R(0, [t, t.length], 0, e)
        }

        function Et(t, e, i) {
            return nt(gt([t, 11, 31 + e - i]), e, i).week
        }

        function It(t, e) {
            return "string" != typeof t ? t : isNaN(t) ? "number" == typeof(t = e.weekdaysParse(t)) ? t : null : parseInt(t, 10)
        }

        function zt(t, e) {
            R(t, 0, 0, function() {
                return this.localeData().meridiem(this.hours(), this.minutes(), e)
            })
        }

        function Ut(t, e) {
            return e._meridiemParse
        }

        function Xt(t) {
            return t
        }

        function Bt(t, e, i, n) {
            var r = b(),
                s = a().set(n, e);
            return r[i](s, t)
        }

        function Wt(t, e, i, n, r) {
            if ("number" == typeof t && (e = t, t = void 0), t = t || "", null != e) return Bt(t, e, i, r);
            var s, a = [];
            for (s = 0; s < n; s++) a[s] = Bt(t, s, i, r);
            return a
        }

        function Gt(t, e, i, n) {
            var r = Dt(e, i);
            return t._milliseconds += n * r._milliseconds, t._days += n * r._days, t._months += n * r._months, t._bubble()
        }

        function jt(t) {
            return t < 0 ? Math.floor(t) : Math.ceil(t)
        }

        function qt(t) {
            return 4800 * t / 146097
        }

        function Ht(t) {
            return 146097 * t / 4800
        }

        function Vt(t) {
            return function() {
                return this.as(t)
            }
        }

        function Zt(t) {
            return function() {
                return this._data[t]
            }
        }

        function $t(t, e, i, n, r) {
            return r.relativeTime(e || 1, !!i, t, n)
        }

        function Qt(t, e, i) {
            var n = Dt(t).abs(),
                r = wi(n.as("s")),
                s = wi(n.as("m")),
                a = wi(n.as("h")),
                o = wi(n.as("d")),
                l = wi(n.as("M")),
                h = wi(n.as("y")),
                u = r < xi.s && ["s", r] || 1 === s && ["m"] || s < xi.m && ["mm", s] || 1 === a && ["h"] || a < xi.h && ["hh", a] || 1 === o && ["d"] || o < xi.d && ["dd", o] || 1 === l && ["M"] || l < xi.M && ["MM", l] || 1 === h && ["y"] || ["yy", h];
            return u[2] = e, u[3] = +t > 0, u[4] = i, $t.apply(null, u)
        }

        function Kt() {
            var t, e, i, n = bi(this._milliseconds) / 1e3,
                r = bi(this._days),
                s = bi(this._months);
            e = d((t = d(n / 60)) / 60), n %= 60, t %= 60;
            var a = i = d(s / 12),
                o = s %= 12,
                l = r,
                h = e,
                u = t,
                c = n,
                f = this.asSeconds();
            return f ? (f < 0 ? "-" : "") + "P" + (a ? a + "Y" : "") + (o ? o + "M" : "") + (l ? l + "D" : "") + (h || u || c ? "T" : "") + (h ? h + "H" : "") + (u ? u + "M" : "") + (c ? c + "S" : "") : "P0D"
        }
        var Jt, te, ee = t.momentProperties = [],
            ie = !1,
            ne = {},
            re = {},
            se = /(\[[^\[]*\])|(\\)?(Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Q|YYYYYY|YYYYY|YYYY|YY|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g,
            ae = /(\[[^\[]*\])|(\\)?(LTS|LT|LL?L?L?|l{1,4})/g,
            oe = {},
            le = {},
            he = /\d/,
            ue = /\d\d/,
            ce = /\d{3}/,
            fe = /\d{4}/,
            _e = /[+-]?\d{6}/,
            de = /\d\d?/,
            pe = /\d{1,3}/,
            me = /\d{1,4}/,
            ge = /[+-]?\d{1,6}/,
            ye = /\d+/,
            ve = /[+-]?\d+/,
            Te = /Z|[+-]\d\d:?\d\d/gi,
            we = /[0-9]*['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+|[\u0600-\u06FF\/]+(\s*?[\u0600-\u06FF]+){1,2}/i,
            xe = {},
            be = {},
            Se = 0,
            Pe = 1,
            De = 2,
            ke = 3,
            Me = 4,
            Oe = 5,
            Ce = 6;
        R("M", ["MM", 2], "Mo", function() {
            return this.month() + 1
        }), R("MMM", 0, 0, function(t) {
            return this.localeData().monthsShort(this, t)
        }), R("MMMM", 0, 0, function(t) {
            return this.localeData().months(this, t)
        }), S("month", "M"), I("M", de), I("MM", de, ue), I("MMM", we), I("MMMM", we), X(["M", "MM"], function(t, e) {
            e[Pe] = p(t) - 1
        }), X(["MMM", "MMMM"], function(t, e, i, n) {
            var r = i._locale.monthsParse(t, n, i._strict);
            null != r ? e[Pe] = r : l(i).invalidMonth = t
        });
        var Ae = "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
            Re = "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
            Ye = {};
        t.suppressDeprecationWarnings = !1;
        var Ne = /^\s*(?:[+-]\d{6}|\d{4})-(?:(\d\d-\d\d)|(W\d\d$)|(W\d\d-\d)|(\d\d\d))((T| )(\d\d(:\d\d(:\d\d(\.\d+)?)?)?)?([\+\-]\d\d(?::?\d\d)?|\s*Z)?)?$/,
            Le = [
                ["YYYYYY-MM-DD", /[+-]\d{6}-\d{2}-\d{2}/],
                ["YYYY-MM-DD", /\d{4}-\d{2}-\d{2}/],
                ["GGGG-[W]WW-E", /\d{4}-W\d{2}-\d/],
                ["GGGG-[W]WW", /\d{4}-W\d{2}/],
                ["YYYY-DDD", /\d{4}-\d{3}/]
            ],
            Fe = [
                ["HH:mm:ss.SSSS", /(T| )\d\d:\d\d:\d\d\.\d+/],
                ["HH:mm:ss", /(T| )\d\d:\d\d:\d\d/],
                ["HH:mm", /(T| )\d\d:\d\d/],
                ["HH", /(T| )\d\d/]
            ],
            Ee = /^\/?Date\((\-?\d+)/i;
        t.createFromInputFallback = Z("moment construction falls back to js Date. This is discouraged and will be removed in upcoming major release. Please refer to https://github.com/moment/moment/issues/1407 for more info.", function(t) {
            t._d = new Date(t._i + (t._useUTC ? " UTC" : ""))
        }), R(0, ["YY", 2], 0, function() {
            return this.year() % 100
        }), R(0, ["YYYY", 4], 0, "year"), R(0, ["YYYYY", 5], 0, "year"), R(0, ["YYYYYY", 6, !0], 0, "year"), S("year", "y"), I("Y", ve), I("YY", de, ue), I("YYYY", me, fe), I("YYYYY", ge, _e), I("YYYYYY", ge, _e), X(["YYYYY", "YYYYYY"], Se), X("YYYY", function(e, i) {
            i[Se] = 2 === e.length ? t.parseTwoDigitYear(e) : p(e)
        }), X("YY", function(e, i) {
            i[Se] = t.parseTwoDigitYear(e)
        }), t.parseTwoDigitYear = function(t) {
            return p(t) + (p(t) > 68 ? 1900 : 2e3)
        };
        var Ie = k("FullYear", !1);
        R("w", ["ww", 2], "wo", "week"), R("W", ["WW", 2], "Wo", "isoWeek"), S("week", "w"), S("isoWeek", "W"), I("w", de), I("ww", de, ue), I("W", de), I("WW", de, ue), B(["w", "ww", "W", "WW"], function(t, e, i, n) {
            e[n.substr(0, 1)] = p(t)
        });
        R("DDD", ["DDDD", 3], "DDDo", "dayOfYear"), S("dayOfYear", "DDD"), I("DDD", pe), I("DDDD", ce), X(["DDD", "DDDD"], function(t, e, i) {
            i._dayOfYear = p(t)
        }), t.ISO_8601 = function() {};
        var ze = Z("moment().min is deprecated, use moment.min instead. https://github.com/moment/moment/issues/1548", function() {
                var t = gt.apply(null, arguments);
                return t < this ? this : t
            }),
            Ue = Z("moment().max is deprecated, use moment.max instead. https://github.com/moment/moment/issues/1548", function() {
                var t = gt.apply(null, arguments);
                return t > this ? this : t
            });
        wt("Z", ":"), wt("ZZ", ""), I("Z", Te), I("ZZ", Te), X(["Z", "ZZ"], function(t, e, i) {
            i._useUTC = !0, i._tzm = xt(t)
        });
        var Xe = /([\+\-]|\d\d)/gi;
        t.updateOffset = function() {};
        var Be = /(\-)?(?:(\d*)\.)?(\d+)\:(\d+)(?:\:(\d+)\.?(\d{3})?)?/,
            We = /^(-)?P(?:(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?|([0-9,.]*)W)$/;
        Dt.fn = vt.prototype;
        var Ge = Ct(1, "add"),
            je = Ct(-1, "subtract");
        t.defaultFormat = "YYYY-MM-DDTHH:mm:ssZ";
        var qe = Z("moment().lang() is deprecated. Instead, use moment().localeData() to get the language configuration. Use moment().locale() to change languages.", function(t) {
            return void 0 === t ? this.localeData() : this.locale(t)
        });
        R(0, ["gg", 2], 0, function() {
            return this.weekYear() % 100
        }), R(0, ["GG", 2], 0, function() {
            return this.isoWeekYear() % 100
        }), Ft("gggg", "weekYear"), Ft("ggggg", "weekYear"), Ft("GGGG", "isoWeekYear"), Ft("GGGGG", "isoWeekYear"), S("weekYear", "gg"), S("isoWeekYear", "GG"), I("G", ve), I("g", ve), I("GG", de, ue), I("gg", de, ue), I("GGGG", me, fe), I("gggg", me, fe), I("GGGGG", ge, _e), I("ggggg", ge, _e), B(["gggg", "ggggg", "GGGG", "GGGGG"], function(t, e, i, n) {
            e[n.substr(0, 2)] = p(t)
        }), B(["gg", "GG"], function(e, i, n, r) {
            i[r] = t.parseTwoDigitYear(e)
        }), R("Q", 0, 0, "quarter"), S("quarter", "Q"), I("Q", he), X("Q", function(t, e) {
            e[Pe] = 3 * (p(t) - 1)
        }), R("D", ["DD", 2], "Do", "date"), S("date", "D"), I("D", de), I("DD", de, ue), I("Do", function(t, e) {
            return t ? e._ordinalParse : e._ordinalParseLenient
        }), X(["D", "DD"], De), X("Do", function(t, e) {
            e[De] = p(t.match(de)[0], 10)
        });
        var He = k("Date", !0);
        R("d", 0, "do", "day"), R("dd", 0, 0, function(t) {
            return this.localeData().weekdaysMin(this, t)
        }), R("ddd", 0, 0, function(t) {
            return this.localeData().weekdaysShort(this, t)
        }), R("dddd", 0, 0, function(t) {
            return this.localeData().weekdays(this, t)
        }), R("e", 0, 0, "weekday"), R("E", 0, 0, "isoWeekday"), S("day", "d"), S("weekday", "e"), S("isoWeekday", "E"), I("d", de), I("e", de), I("E", de), I("dd", we), I("ddd", we), I("dddd", we), B(["dd", "ddd", "dddd"], function(t, e, i) {
            var n = i._locale.weekdaysParse(t);
            null != n ? e.d = n : l(i).invalidWeekday = t
        }), B(["d", "e", "E"], function(t, e, i, n) {
            e[n] = p(t)
        });
        var Ve = "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
            Ze = "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
            $e = "Su_Mo_Tu_We_Th_Fr_Sa".split("_");
        R("H", ["HH", 2], 0, "hour"), R("h", ["hh", 2], 0, function() {
            return this.hours() % 12 || 12
        }), zt("a", !0), zt("A", !1), S("hour", "h"), I("a", Ut), I("A", Ut), I("H", de), I("h", de), I("HH", de, ue), I("hh", de, ue), X(["H", "HH"], ke), X(["a", "A"], function(t, e, i) {
            i._isPm = i._locale.isPM(t), i._meridiem = t
        }), X(["h", "hh"], function(t, e, i) {
            e[ke] = p(t), l(i).bigHour = !0
        });
        var Qe = k("Hours", !0);
        R("m", ["mm", 2], 0, "minute"), S("minute", "m"), I("m", de), I("mm", de, ue), X(["m", "mm"], Me);
        var Ke = k("Minutes", !1);
        R("s", ["ss", 2], 0, "second"), S("second", "s"), I("s", de), I("ss", de, ue), X(["s", "ss"], Oe);
        var Je = k("Seconds", !1);
        R("S", 0, 0, function() {
            return ~~(this.millisecond() / 100)
        }), R(0, ["SS", 2], 0, function() {
            return ~~(this.millisecond() / 10)
        }), R(0, ["SSS", 3], 0, "millisecond"), R(0, ["SSSS", 4], 0, function() {
            return 10 * this.millisecond()
        }), R(0, ["SSSSS", 5], 0, function() {
            return 100 * this.millisecond()
        }), R(0, ["SSSSSS", 6], 0, function() {
            return 1e3 * this.millisecond()
        }), R(0, ["SSSSSSS", 7], 0, function() {
            return 1e4 * this.millisecond()
        }), R(0, ["SSSSSSSS", 8], 0, function() {
            return 1e5 * this.millisecond()
        }), R(0, ["SSSSSSSSS", 9], 0, function() {
            return 1e6 * this.millisecond()
        }), S("millisecond", "ms"), I("S", pe, he), I("SS", pe, ue), I("SSS", pe, ce);
        var ti;
        for (ti = "SSSS"; ti.length <= 9; ti += "S") I(ti, ye);
        for (ti = "S"; ti.length <= 9; ti += "S") X(ti, function(t, e) {
            e[Ce] = p(1e3 * ("0." + t))
        });
        var ei = k("Milliseconds", !1);
        R("z", 0, 0, "zoneAbbr"), R("zz", 0, 0, "zoneName");
        var ii = f.prototype;
        ii.add = Ge, ii.calendar = function(t, e) {
            var i = t || gt(),
                n = bt(i, this).startOf("day"),
                r = this.diff(n, "days", !0),
                s = r < -6 ? "sameElse" : r < -1 ? "lastWeek" : r < 0 ? "lastDay" : r < 1 ? "sameDay" : r < 2 ? "nextDay" : r < 7 ? "nextWeek" : "sameElse";
            return this.format(e && e[s] || this.localeData().calendar(s, this, gt(i)))
        }, ii.clone = function() {
            return new f(this)
        }, ii.diff = function(t, e, i) {
            var n, r, s = bt(t, this),
                a = 6e4 * (s.utcOffset() - this.utcOffset());
            return "year" === (e = P(e)) || "month" === e || "quarter" === e ? (r = Rt(this, s), "quarter" === e ? r /= 3 : "year" === e && (r /= 12)) : (n = this - s, r = "second" === e ? n / 1e3 : "minute" === e ? n / 6e4 : "hour" === e ? n / 36e5 : "day" === e ? (n - a) / 864e5 : "week" === e ? (n - a) / 6048e5 : n), i ? r : d(r)
        }, ii.endOf = function(t) {
            return void 0 === (t = P(t)) || "millisecond" === t ? this : this.startOf(t).add(1, "isoWeek" === t ? "week" : t).subtract(1, "ms")
        }, ii.format = function(e) {
            var i = L(this, e || t.defaultFormat);
            return this.localeData().postformat(i)
        }, ii.from = function(t, e) {
            return this.isValid() ? Dt({
                to: this,
                from: t
            }).locale(this.locale()).humanize(!e) : this.localeData().invalidDate()
        }, ii.fromNow = function(t) {
            return this.from(gt(), t)
        }, ii.to = function(t, e) {
            return this.isValid() ? Dt({
                from: this,
                to: t
            }).locale(this.locale()).humanize(!e) : this.localeData().invalidDate()
        }, ii.toNow = function(t) {
            return this.to(gt(), t)
        }, ii.get = C, ii.invalidAt = function() {
            return l(this).overflow
        }, ii.isAfter = function(t, e) {
            return "millisecond" === (e = P(void 0 !== e ? e : "millisecond")) ? (t = _(t) ? t : gt(t), +this > +t) : (_(t) ? +t : +gt(t)) < +this.clone().startOf(e)
        }, ii.isBefore = function(t, e) {
            var i;
            return "millisecond" === (e = P(void 0 !== e ? e : "millisecond")) ? (t = _(t) ? t : gt(t), +this < +t) : (i = _(t) ? +t : +gt(t), +this.clone().endOf(e) < i)
        }, ii.isBetween = function(t, e, i) {
            return this.isAfter(t, i) && this.isBefore(e, i)
        }, ii.isSame = function(t, e) {
            var i;
            return "millisecond" === (e = P(e || "millisecond")) ? (t = _(t) ? t : gt(t), +this == +t) : (i = +gt(t), +this.clone().startOf(e) <= i && i <= +this.clone().endOf(e))
        }, ii.isValid = function() {
            return h(this)
        }, ii.lang = qe, ii.locale = Nt, ii.localeData = Lt, ii.max = Ue, ii.min = ze, ii.parsingFlags = function() {
            return s({}, l(this))
        }, ii.set = C, ii.startOf = function(t) {
            switch (t = P(t)) {
                case "year":
                    this.month(0);
                case "quarter":
                case "month":
                    this.date(1);
                case "week":
                case "isoWeek":
                case "day":
                    this.hours(0);
                case "hour":
                    this.minutes(0);
                case "minute":
                    this.seconds(0);
                case "second":
                    this.milliseconds(0)
            }
            return "week" === t && this.weekday(0), "isoWeek" === t && this.isoWeekday(1), "quarter" === t && this.month(3 * Math.floor(this.month() / 3)), this
        }, ii.subtract = je, ii.toArray = function() {
            var t = this;
            return [t.year(), t.month(), t.date(), t.hour(), t.minute(), t.second(), t.millisecond()]
        }, ii.toObject = function() {
            var t = this;
            return {
                years: t.year(),
                months: t.month(),
                date: t.date(),
                hours: t.hours(),
                minutes: t.minutes(),
                seconds: t.seconds(),
                milliseconds: t.milliseconds()
            }
        }, ii.toDate = function() {
            return this._offset ? new Date(+this) : this._d
        }, ii.toISOString = Yt, ii.toJSON = Yt, ii.toString = function() {
            return this.clone().locale("en").format("ddd MMM DD YYYY HH:mm:ss [GMT]ZZ")
        }, ii.unix = function() {
            return Math.floor(+this / 1e3)
        }, ii.valueOf = function() {
            return +this._d - 6e4 * (this._offset || 0)
        }, ii.year = Ie, ii.isLeapYear = function() {
            return it(this.year())
        }, ii.weekYear = function(t) {
            var e = nt(this, this.localeData()._week.dow, this.localeData()._week.doy).year;
            return null == t ? e : this.add(t - e, "y")
        }, ii.isoWeekYear = function(t) {
            var e = nt(this, 1, 4).year;
            return null == t ? e : this.add(t - e, "y")
        }, ii.quarter = ii.quarters = function(t) {
            return null == t ? Math.ceil((this.month() + 1) / 3) : this.month(3 * (t - 1) + this.month() % 3)
        }, ii.month = q, ii.daysInMonth = function() {
            return G(this.year(), this.month())
        }, ii.week = ii.weeks = function(t) {
            var e = this.localeData().week(this);
            return null == t ? e : this.add(7 * (t - e), "d")
        }, ii.isoWeek = ii.isoWeeks = function(t) {
            var e = nt(this, 1, 4).week;
            return null == t ? e : this.add(7 * (t - e), "d")
        }, ii.weeksInYear = function() {
            var t = this.localeData()._week;
            return Et(this.year(), t.dow, t.doy)
        }, ii.isoWeeksInYear = function() {
            return Et(this.year(), 1, 4)
        }, ii.date = He, ii.day = ii.days = function(t) {
            var e = this._isUTC ? this._d.getUTCDay() : this._d.getDay();
            return null != t ? (t = It(t, this.localeData()), this.add(t - e, "d")) : e
        }, ii.weekday = function(t) {
            var e = (this.day() + 7 - this.localeData()._week.dow) % 7;
            return null == t ? e : this.add(t - e, "d")
        }, ii.isoWeekday = function(t) {
            return null == t ? this.day() || 7 : this.day(this.day() % 7 ? t : t - 7)
        }, ii.dayOfYear = function(t) {
            var e = Math.round((this.clone().startOf("day") - this.clone().startOf("year")) / 864e5) + 1;
            return null == t ? e : this.add(t - e, "d")
        }, ii.hour = ii.hours = Qe, ii.minute = ii.minutes = Ke, ii.second = ii.seconds = Je, ii.millisecond = ii.milliseconds = ei, ii.utcOffset = function(e, i) {
            var n, r = this._offset || 0;
            return null != e ? ("string" == typeof e && (e = xt(e)), Math.abs(e) < 16 && (e *= 60), !this._isUTC && i && (n = St(this)), this._offset = e, this._isUTC = !0, null != n && this.add(n, "m"), r !== e && (!i || this._changeInProgress ? At(this, Dt(e - r, "m"), 1, !1) : this._changeInProgress || (this._changeInProgress = !0, t.updateOffset(this, !0), this._changeInProgress = null)), this) : this._isUTC ? r : St(this)
        }, ii.utc = function(t) {
            return this.utcOffset(0, t)
        }, ii.local = function(t) {
            return this._isUTC && (this.utcOffset(0, t), this._isUTC = !1, t && this.subtract(St(this), "m")), this
        }, ii.parseZone = function() {
            return this._tzm ? this.utcOffset(this._tzm) : "string" == typeof this._i && this.utcOffset(xt(this._i)), this
        }, ii.hasAlignedHourOffset = function(t) {
            return t = t ? gt(t).utcOffset() : 0, (this.utcOffset() - t) % 60 == 0
        }, ii.isDST = function() {
            return this.utcOffset() > this.clone().month(0).utcOffset() || this.utcOffset() > this.clone().month(5).utcOffset()
        }, ii.isDSTShifted = function() {
            if (void 0 !== this._isDSTShifted) return this._isDSTShifted;
            var t = {};
            if (c(t, this), (t = dt(t))._a) {
                var e = t._isUTC ? a(t._a) : gt(t._a);
                this._isDSTShifted = this.isValid() && m(t._a, e.toArray()) > 0
            } else this._isDSTShifted = !1;
            return this._isDSTShifted
        }, ii.isLocal = function() {
            return !this._isUTC
        }, ii.isUtcOffset = function() {
            return this._isUTC
        }, ii.isUtc = Pt, ii.isUTC = Pt, ii.zoneAbbr = function() {
            return this._isUTC ? "UTC" : ""
        }, ii.zoneName = function() {
            return this._isUTC ? "Coordinated Universal Time" : ""
        }, ii.dates = Z("dates accessor is deprecated. Use date instead.", He), ii.months = Z("months accessor is deprecated. Use month instead", q), ii.years = Z("years accessor is deprecated. Use year instead", Ie), ii.zone = Z("moment().zone is deprecated, use moment().utcOffset instead. https://github.com/moment/moment/issues/1779", function(t, e) {
            return null != t ? ("string" != typeof t && (t = -t), this.utcOffset(t, e), this) : -this.utcOffset()
        });
        var ni = ii,
            ri = g.prototype;
        ri._calendar = {
            sameDay: "[Today at] LT",
            nextDay: "[Tomorrow at] LT",
            nextWeek: "dddd [at] LT",
            lastDay: "[Yesterday at] LT",
            lastWeek: "[Last] dddd [at] LT",
            sameElse: "L"
        }, ri.calendar = function(t, e, i) {
            var n = this._calendar[t];
            return "function" == typeof n ? n.call(e, i) : n
        }, ri._longDateFormat = {
            LTS: "h:mm:ss A",
            LT: "h:mm A",
            L: "MM/DD/YYYY",
            LL: "MMMM D, YYYY",
            LLL: "MMMM D, YYYY h:mm A",
            LLLL: "dddd, MMMM D, YYYY h:mm A"
        }, ri.longDateFormat = function(t) {
            var e = this._longDateFormat[t],
                i = this._longDateFormat[t.toUpperCase()];
            return e || !i ? e : (this._longDateFormat[t] = i.replace(/MMMM|MM|DD|dddd/g, function(t) {
                return t.slice(1)
            }), this._longDateFormat[t])
        }, ri._invalidDate = "Invalid date", ri.invalidDate = function() {
            return this._invalidDate
        }, ri._ordinal = "%d", ri.ordinal = function(t) {
            return this._ordinal.replace("%d", t)
        }, ri._ordinalParse = /\d{1,2}/, ri.preparse = Xt, ri.postformat = Xt, ri._relativeTime = {
            future: "in %s",
            past: "%s ago",
            s: "a few seconds",
            m: "a minute",
            mm: "%d minutes",
            h: "an hour",
            hh: "%d hours",
            d: "a day",
            dd: "%d days",
            M: "a month",
            MM: "%d months",
            y: "a year",
            yy: "%d years"
        }, ri.relativeTime = function(t, e, i, n) {
            var r = this._relativeTime[i];
            return "function" == typeof r ? r(t, e, i, n) : r.replace(/%d/i, t)
        }, ri.pastFuture = function(t, e) {
            var i = this._relativeTime[t > 0 ? "future" : "past"];
            return "function" == typeof i ? i(e) : i.replace(/%s/i, e)
        }, ri.set = function(t) {
            var e, i;
            for (i in t) "function" == typeof(e = t[i]) ? this[i] = e : this["_" + i] = e;
            this._ordinalParseLenient = new RegExp(this._ordinalParse.source + "|" + /\d{1,2}/.source)
        }, ri.months = function(t) {
            return this._months[t.month()]
        }, ri._months = Ae, ri.monthsShort = function(t) {
            return this._monthsShort[t.month()]
        }, ri._monthsShort = Re, ri.monthsParse = function(t, e, i) {
            var n, r, s;
            for (this._monthsParse || (this._monthsParse = [], this._longMonthsParse = [], this._shortMonthsParse = []), n = 0; n < 12; n++) {
                if (r = a([2e3, n]), i && !this._longMonthsParse[n] && (this._longMonthsParse[n] = new RegExp("^" + this.months(r, "").replace(".", "") + "$", "i"), this._shortMonthsParse[n] = new RegExp("^" + this.monthsShort(r, "").replace(".", "") + "$", "i")), i || this._monthsParse[n] || (s = "^" + this.months(r, "") + "|^" + this.monthsShort(r, ""), this._monthsParse[n] = new RegExp(s.replace(".", ""), "i")), i && "MMMM" === e && this._longMonthsParse[n].test(t)) return n;
                if (i && "MMM" === e && this._shortMonthsParse[n].test(t)) return n;
                if (!i && this._monthsParse[n].test(t)) return n
            }
        }, ri.week = function(t) {
            return nt(t, this._week.dow, this._week.doy).week
        }, ri._week = {
            dow: 0,
            doy: 6
        }, ri.firstDayOfYear = function() {
            return this._week.doy
        }, ri.firstDayOfWeek = function() {
            return this._week.dow
        }, ri.weekdays = function(t) {
            return this._weekdays[t.day()]
        }, ri._weekdays = Ve, ri.weekdaysMin = function(t) {
            return this._weekdaysMin[t.day()]
        }, ri._weekdaysMin = $e, ri.weekdaysShort = function(t) {
            return this._weekdaysShort[t.day()]
        }, ri._weekdaysShort = Ze, ri.weekdaysParse = function(t) {
            var e, i, n;
            for (this._weekdaysParse = this._weekdaysParse || [], e = 0; e < 7; e++)
                if (this._weekdaysParse[e] || (i = gt([2e3, 1]).day(e), n = "^" + this.weekdays(i, "") + "|^" + this.weekdaysShort(i, "") + "|^" + this.weekdaysMin(i, ""), this._weekdaysParse[e] = new RegExp(n.replace(".", ""), "i")), this._weekdaysParse[e].test(t)) return e
        }, ri.isPM = function(t) {
            return "p" === (t + "").toLowerCase().charAt(0)
        }, ri._meridiemParse = /[ap]\.?m?\.?/i, ri.meridiem = function(t, e, i) {
            return t > 11 ? i ? "pm" : "PM" : i ? "am" : "AM"
        }, w("en", {
            ordinalParse: /\d{1,2}(th|st|nd|rd)/,
            ordinal: function(t) {
                var e = t % 10;
                return t + (1 === p(t % 100 / 10) ? "th" : 1 === e ? "st" : 2 === e ? "nd" : 3 === e ? "rd" : "th")
            }
        }), t.lang = Z("moment.lang is deprecated. Use moment.locale instead.", w), t.langData = Z("moment.langData is deprecated. Use moment.localeData instead.", b);
        var si = Math.abs,
            ai = Vt("ms"),
            oi = Vt("s"),
            li = Vt("m"),
            hi = Vt("h"),
            ui = Vt("d"),
            ci = Vt("w"),
            fi = Vt("M"),
            _i = Vt("y"),
            di = Zt("milliseconds"),
            pi = Zt("seconds"),
            mi = Zt("minutes"),
            gi = Zt("hours"),
            yi = Zt("days"),
            vi = Zt("months"),
            Ti = Zt("years"),
            wi = Math.round,
            xi = {
                s: 45,
                m: 45,
                h: 22,
                d: 26,
                M: 11
            },
            bi = Math.abs,
            Si = vt.prototype;
        return Si.abs = function() {
                var t = this._data;
                return this._milliseconds = si(this._milliseconds), this._days = si(this._days), this._months = si(this._months), t.milliseconds = si(t.milliseconds), t.seconds = si(t.seconds), t.minutes = si(t.minutes), t.hours = si(t.hours), t.months = si(t.months), t.years = si(t.years), this
            }, Si.add = function(t, e) {
                return Gt(this, t, e, 1)
            }, Si.subtract = function(t, e) {
                return Gt(this, t, e, -1)
            }, Si.as = function(t) {
                var e, i, n = this._milliseconds;
                if ("month" === (t = P(t)) || "year" === t) return e = this._days + n / 864e5, i = this._months + qt(e), "month" === t ? i : i / 12;
                switch (e = this._days + Math.round(Ht(this._months)), t) {
                    case "week":
                        return e / 7 + n / 6048e5;
                    case "day":
                        return e + n / 864e5;
                    case "hour":
                        return 24 * e + n / 36e5;
                    case "minute":
                        return 1440 * e + n / 6e4;
                    case "second":
                        return 86400 * e + n / 1e3;
                    case "millisecond":
                        return Math.floor(864e5 * e) + n;
                    default:
                        throw new Error("Unknown unit " + t)
                }
            }, Si.asMilliseconds = ai, Si.asSeconds = oi, Si.asMinutes = li, Si.asHours = hi, Si.asDays = ui, Si.asWeeks = ci, Si.asMonths = fi, Si.asYears = _i, Si.valueOf = function() {
                return this._milliseconds + 864e5 * this._days + this._months % 12 * 2592e6 + 31536e6 * p(this._months / 12)
            }, Si._bubble = function() {
                var t, e, i, n, r, s = this._milliseconds,
                    a = this._days,
                    o = this._months,
                    l = this._data;
                return s >= 0 && a >= 0 && o >= 0 || s <= 0 && a <= 0 && o <= 0 || (s += 864e5 * jt(Ht(o) + a), a = 0, o = 0), l.milliseconds = s % 1e3, t = d(s / 1e3), l.seconds = t % 60, e = d(t / 60), l.minutes = e % 60, i = d(e / 60), l.hours = i % 24, a += d(i / 24), r = d(qt(a)), o += r, a -= jt(Ht(r)), n = d(o / 12), o %= 12, l.days = a, l.months = o, l.years = n, this
            }, Si.get = function(t) {
                return t = P(t), this[t + "s"]()
            }, Si.milliseconds = di, Si.seconds = pi, Si.minutes = mi, Si.hours = gi, Si.days = yi, Si.weeks = function() {
                return d(this.days() / 7)
            }, Si.months = vi, Si.years = Ti, Si.humanize = function(t) {
                var e = this.localeData(),
                    i = Qt(this, !t, e);
                return t && (i = e.pastFuture(+this, i)), e.postformat(i)
            }, Si.toISOString = Kt, Si.toString = Kt, Si.toJSON = Kt, Si.locale = Nt, Si.localeData = Lt, Si.toIsoString = Z("toIsoString() is deprecated. Please use toISOString() instead (notice the capitals)", Kt), Si.lang = qe, R("X", 0, 0, "unix"), R("x", 0, 0, "valueOf"), I("x", ve), I("X", /[+-]?\d+(\.\d{1,3})?/), X("X", function(t, e, i) {
                i._d = new Date(1e3 * parseFloat(t, 10))
            }), X("x", function(t, e, i) {
                i._d = new Date(p(t))
            }), t.version = "2.10.6",
            function(t) {
                Jt = t
            }(gt), t.fn = ni, t.min = function() {
                return yt("isBefore", [].slice.call(arguments, 0))
            }, t.max = function() {
                return yt("isAfter", [].slice.call(arguments, 0))
            }, t.utc = a, t.unix = function(t) {
                return gt(1e3 * t)
            }, t.months = function(t, e) {
                return Wt(t, e, "months", 12, "month")
            }, t.isDate = i, t.locale = w, t.invalid = u, t.duration = Dt, t.isMoment = _, t.weekdays = function(t, e) {
                return Wt(t, e, "weekdays", 7, "day")
            }, t.parseZone = function() {
                return gt.apply(null, arguments).parseZone()
            }, t.localeData = b, t.isDuration = Tt, t.monthsShort = function(t, e) {
                return Wt(t, e, "monthsShort", 12, "month")
            }, t.weekdaysMin = function(t, e) {
                return Wt(t, e, "weekdaysMin", 7, "day")
            }, t.defineLocale = x, t.weekdaysShort = function(t, e) {
                return Wt(t, e, "weekdaysShort", 7, "day")
            }, t.normalizeUnits = P, t.relativeTimeThreshold = function(t, e) {
                return void 0 !== xi[t] && (void 0 === e ? xi[t] : (xi[t] = e, !0))
            }, t
    }), ((_gsScope = "undefined" != typeof module && module.exports && "undefined" != typeof global ? global : this || window)._gsQueue || (_gsScope._gsQueue = [])).push(function() {
        "use strict";
        var t = (_gsScope.document || {}).documentElement,
            e = _gsScope,
            i = function(i, n) {
                var r = "x" === n ? "Width" : "Height",
                    s = "scroll" + r,
                    a = "client" + r,
                    o = document.body;
                return i === e || i === t || i === o ? Math.max(t[s], o[s]) - (e["inner" + r] || t[a] || o[a]) : i[s] - i["offset" + r]
            },
            n = function(t) {
                return "string" == typeof t && (t = TweenLite.selector(t)), t.length && t !== e && t[0] && t[0].style && !t.nodeType && (t = t[0]), t === e || t.nodeType && t.style ? t : null
            },
            r = function(i, n) {
                var r = "scroll" + ("x" === n ? "Left" : "Top");
                return i === e && (null != i.pageXOffset ? r = "page" + n.toUpperCase() + "Offset" : i = null != t[r] ? t : document.body),
                    function() {
                        return i[r]
                    }
            },
            s = function(i, s) {
                var a = n(i).getBoundingClientRect(),
                    o = !s || s === e || s === document.body,
                    l = (o ? t : s).getBoundingClientRect(),
                    h = {
                        x: a.left - l.left,
                        y: a.top - l.top
                    };
                return !o && s && (h.x += r(s, "x")(), h.y += r(s, "y")()), h
            },
            a = function(t, e, n) {
                var r = typeof t;
                return isNaN(t) ? "number" === r || "string" === r && "=" === t.charAt(1) ? t : "max" === t ? i(e, n) : Math.min(i(e, n), s(t, e)[n]) : parseFloat(t)
            },
            o = _gsScope._gsDefine.plugin({
                propName: "scrollTo",
                API: 2,
                global: !0,
                version: "1.9.0",
                init: function(t, i, n) {
                    return this._wdw = t === e, this._target = t, this._tween = n, "object" != typeof i ? "string" == typeof(i = {
                        y: i
                    }).y && "max" !== i.y && "=" !== i.y.charAt(1) && (i.x = i.y) : i.nodeType && (i = {
                        y: i,
                        x: i
                    }), this.vars = i, this._autoKill = !1 !== i.autoKill, this.getX = r(t, "x"), this.getY = r(t, "y"), this.x = this.xPrev = this.getX(), this.y = this.yPrev = this.getY(), null != i.x ? (this._addTween(this, "x", this.x, a(i.x, t, "x") - (i.offsetX || 0), "scrollTo_x", !0), this._overwriteProps.push("scrollTo_x")) : this.skipX = !0, null != i.y ? (this._addTween(this, "y", this.y, a(i.y, t, "y") - (i.offsetY || 0), "scrollTo_y", !0), this._overwriteProps.push("scrollTo_y")) : this.skipY = !0, !0
                },
                set: function(t) {
                    this._super.setRatio.call(this, t);
                    var n = this._wdw || !this.skipX ? this.getX() : this.xPrev,
                        r = this._wdw || !this.skipY ? this.getY() : this.yPrev,
                        s = r - this.yPrev,
                        a = n - this.xPrev,
                        l = o.autoKillThreshold;
                    this.x < 0 && (this.x = 0), this.y < 0 && (this.y = 0), this._autoKill && (!this.skipX && (a > l || -l > a) && n < i(this._target, "x") && (this.skipX = !0), !this.skipY && (s > l || -l > s) && r < i(this._target, "y") && (this.skipY = !0), this.skipX && this.skipY && (this._tween.kill(), this.vars.onAutoKill && this.vars.onAutoKill.apply(this.vars.onAutoKillScope || this._tween, this.vars.onAutoKillParams || []))), this._wdw ? e.scrollTo(this.skipX ? n : this.x, this.skipY ? r : this.y) : (this.skipY || (this._target.scrollTop = this.y), this.skipX || (this._target.scrollLeft = this.x)), this.xPrev = this.x, this.yPrev = this.y
                }
            }),
            l = o.prototype;
        o.max = i, o.getOffset = s, o.buildGetter = r, o.autoKillThreshold = 7, l._kill = function(t) {
            return t.scrollTo_x && (this.skipX = !0), t.scrollTo_y && (this.skipY = !0), this._super._kill.call(this, t)
        }
    }), _gsScope._gsDefine && _gsScope._gsQueue.pop()(),
    function(t) {
        "use strict";
        var e = function() {
            return (_gsScope.GreenSockGlobals || _gsScope).ScrollToPlugin
        };
        "undefined" != typeof module && module.exports ? (require("../TweenLite.min.js"), module.exports = e()) : "function" == typeof define && define.amd && define(["TweenLite"], e)
    }();
//# sourceMappingURL=lib-traderoom-v3.js.map