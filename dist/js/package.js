import { Fragment as e, Transition as t, TransitionGroup as n, computed as r, createBlock as i, createCommentVNode as a, createElementBlock as o, createElementVNode as s, createTextVNode as c, createVNode as l, customRef as u, defineComponent as d, effectScope as f, getCurrentInstance as p, getCurrentScope as m, h, hasInjectionContext as g, inject as _, isReactive as v, isRef as y, markRaw as ee, nextTick as b, normalizeClass as x, normalizeStyle as S, onMounted as C, onScopeDispose as w, openBlock as T, reactive as E, readonly as te, ref as D, renderList as O, renderSlot as k, resolveComponent as A, resolveDirective as ne, shallowReadonly as re, shallowRef as ie, toDisplayString as j, toRaw as ae, toRef as M, toRefs as oe, toValue as se, unref as N, useSlots as ce, vModelText as le, watch as ue, withCtx as P, withDirectives as de, withKeys as fe, withModifiers as F } from "vue";
import { Icon as pe } from "laravel-nova-ui";
// \0rolldown/runtime.js
var me = Object.create, he = Object.defineProperty, ge = Object.getOwnPropertyDescriptor, _e = Object.getOwnPropertyNames, et = Object.getPrototypeOf, tt = Object.prototype.hasOwnProperty, nt = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), rt = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of _e(t)) !tt.call(e, i) && i !== n && (r = ge(t, i), he(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, it = (e, t, n) => (n = e == null ? {} : me(et(e)), rt(t || !e || !e.__esModule || !tt.call(e, "default") ? he(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), at = typeof window < "u", ot, st = (e) => ot = e, ct = Symbol();
function lt(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var ut;
{
	let e = ut ||= {};
	e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
}
var dt = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function ft(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function pt(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		_t(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function mt(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function ht(e) {
	try {
		e.dispatchEvent(new MouseEvent("click"));
	} catch {
		let t = new MouseEvent("click", {
			bubbles: !0,
			cancelable: !0,
			view: window,
			detail: 0,
			screenX: 80,
			screenY: 20,
			clientX: 80,
			clientY: 20,
			ctrlKey: !1,
			altKey: !1,
			shiftKey: !1,
			metaKey: !1,
			button: 0,
			relatedTarget: null
		});
		e.dispatchEvent(t);
	}
}
var I = typeof navigator == "object" ? navigator : { userAgent: "" }, gt = /Macintosh/.test(I.userAgent) && /AppleWebKit/.test(I.userAgent) && !/Safari/.test(I.userAgent), _t = at ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !gt ? function(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? ht(r) : mt(r.href) ? pt(e, t, n) : (r.target = "_blank", ht(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		ht(r);
	}, 0));
} : "msSaveOrOpenBlob" in I ? function(e, t = "download", n) {
	if (typeof e == "string") {
		if (mt(e)) pt(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				ht(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(ft(e, n), t);
} : function(e, t, n, r) {
	if ((r ||= open("", "_blank")) && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return pt(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(dt.HTMLElement)) || "safari" in dt, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || gt) && typeof FileReader < "u") {
		let t = new FileReader();
		t.onloadend = function() {
			let e = t.result;
			if (typeof e != "string") throw r = null, Error("Wrong reader.result type");
			e = o ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;"), r ? r.location.href = e : location.assign(e), r = null;
		}, t.readAsDataURL(e);
	} else {
		let t = URL.createObjectURL(e);
		r ? r.location.assign(t) : location.href = t, r = null, setTimeout(function() {
			URL.revokeObjectURL(t);
		}, 4e4);
	}
} : () => {}, { assign: en } = Object;
function tn() {
	let e = f(!0), t = e.run(() => D({})), n = [], r = [], i = ee({
		install(e) {
			st(i), i._a = e, e.provide(ct, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
		},
		use(e) {
			return this._a ? n.push(e) : r.push(e), this;
		},
		_p: n,
		_a: null,
		_e: e,
		_s: /* @__PURE__ */ new Map(),
		state: t
	});
	return i;
}
var nn = () => {};
function rn(e, t, n, r = nn) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && m() && w(i), i;
}
function an(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var on = (e) => e(), L = Symbol(), R = Symbol();
function sn(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!t.hasOwnProperty(n)) continue;
		let r = t[n], i = e[n];
		e[n] = lt(i) && lt(r) && e.hasOwnProperty(n) && !y(r) && !v(r) ? sn(i, r) : r;
	}
	return e;
}
var cn = Symbol();
function ln(e) {
	return !lt(e) || !Object.prototype.hasOwnProperty.call(e, cn);
}
var { assign: z } = Object;
function un(e) {
	return !!(y(e) && e.effect);
}
function dn(e, t, n, i) {
	let { state: a, actions: o, getters: s } = t, c = n.state.value[e];
	return fn(e, function() {
		return c || 
		/* istanbul ignore if */
		(n.state.value[e] = a ? a() : {}), z(oe(n.state.value[e]), o, Object.keys(s || {}).reduce((t, i) => (t[i] = ee(r(() => {
			st(n);
			let t = n._s.get(e);
			return s[i].call(t, t);
		})), t), {}));
	}, t, n, i, !0);
}
function fn(e, t, n = {}, r, i, a) {
	let o, s = z({ actions: {} }, n), c = { deep: !0 }, l, u, d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
	!a && !h && 
	/* istanbul ignore if */
	(r.state.value[e] = {}), D({});
	let g;
	function _(t) {
		let n;
		l = u = !1, typeof t == "function" ? (t(r.state.value[e]), n = {
			type: ut.patchFunction,
			storeId: e,
			events: m
		}) : (sn(r.state.value[e], t), n = {
			type: ut.patchObject,
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		b().then(() => {
			g === i && (l = !0);
		}), u = !0, an(d, n, r.state.value[e]);
	}
	let ee = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			z(e, t);
		});
	} : nn, x = (t, n = "") => {
		if (L in t) return t[R] = n, t;
		let i = function() {
			st(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s;
			an(p, {
				args: n,
				name: i[R],
				store: C,
				after: function(e) {
					a.add(e);
				},
				onError: function(e) {
					o.add(e);
				}
			});
			try {
				s = t.apply(this && this.$id === e ? this : C, n);
			} catch (e) {
				throw an(o, e), e;
			}
			return s instanceof Promise ? s.then((e) => (an(a, e), e)).catch((e) => (an(o, e), Promise.reject(e))) : (an(a, s), s);
		};
		return i[L] = !0, i[R] = n, i;
	}, S = {
		_p: r,
		$id: e,
		$onAction: rn.bind(null, p),
		$patch: _,
		$reset: ee,
		$subscribe(t, n = {}) {
			let i = rn(d, t, n.detached, () => a()), a = o.run(() => ue(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? u : l) && t({
					storeId: e,
					type: ut.direct,
					events: m
				}, r);
			}, z({}, c, n)));
			return i;
		},
		$dispose: function() {
			o.stop(), d.clear(), p.clear(), r._s.delete(e);
		}
	}, C = E(S);
	r._s.set(e, C);
	let w = (r._a && r._a.runWithContext || on)(() => r._e.run(() => (o = f()).run(() => t({ action: x }))));
	for (let t in w) {
		let n = w[t];
		y(n) && !un(n) || v(n) ? a || (h && ln(n) && (y(n) ? n.value = h[t] : sn(n, h[t])), r.state.value[e][t] = n) : typeof n == "function" && (w[t] = x(n, t), s.actions[t] = n);
	}
	return z(C, w), z(ae(C), w), Object.defineProperty(C, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				z(t, e);
			});
		}
	}), r._p.forEach((e) => {
		z(C, o.run(() => e({
			store: C,
			app: r._a,
			pinia: r,
			options: s
		})));
	}), h && a && n.hydrate && n.hydrate(C.$state, h), u = l = !0, C;
}
function pn(e) {
	let t = ae(e), n = {};
	for (let i in t) {
		let a = t[i];
		a.effect ? n[i] = r({
			get: () => e[i],
			set(t) {
				e[i] = t;
			}
		}) : (y(a) || v(a)) && (n[i] = M(e, i));
	}
	return n;
}
// resources/js/components/Elements/FmIcon.vue
var B = {
	__name: "FmIcon",
	props: {
		type: {
			type: String,
			required: !0
		},
		solid: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = {
			archive: "archive-box",
			"dots-vertical": "ellipsis-vertical",
			download: "arrow-down-tray",
			duplicate: "document-duplicate",
			filter: "funnel",
			"folder-add": "folder-plus",
			"folder-remove": "folder-minus",
			"music-note": "musical-note",
			photograph: "photo",
			refresh: "arrow-path",
			upload: "arrow-up-tray",
			x: "x-mark"
		}, n = e, a = r(() => t[n.type] || n.type), o = r(() => n.solid ? "solid" : "outline");
		return (e, t) => (T(), i(N(pe), {
			name: a.value,
			type: o.value
		}, null, 8, ["name", "type"]));
	}
}, mn = /* @__PURE__ */ nt(((e, t, n) => {
	var r;
	(function() {
		var n, i = "Expected a function", a = "__lodash_hash_undefined__", o = "__lodash_placeholder__", s = 1 / 0, c = 0x1fffffffffffff, l = 17976931348623157e292, u = NaN, d = 0xffffffff, f = d - 1, p = d >>> 1, m = [
			["ary", 128],
			["bind", 1],
			["bindKey", 2],
			["curry", 8],
			["curryRight", 16],
			["flip", 512],
			["partial", 32],
			["partialRight", 64],
			["rearg", 256]
		], h = "[object Arguments]", g = "[object Array]", _ = "[object AsyncFunction]", v = "[object Boolean]", y = "[object Date]", ee = "[object DOMException]", b = "[object Error]", x = "[object Function]", S = "[object GeneratorFunction]", C = "[object Map]", w = "[object Number]", T = "[object Null]", E = "[object Object]", te = "[object Promise]", D = "[object Proxy]", O = "[object RegExp]", k = "[object Set]", A = "[object String]", ne = "[object Symbol]", re = "[object Undefined]", ie = "[object WeakMap]", j = "[object WeakSet]", ae = "[object ArrayBuffer]", M = "[object DataView]", oe = "[object Float32Array]", se = "[object Float64Array]", N = "[object Int8Array]", ce = "[object Int16Array]", le = "[object Int32Array]", ue = "[object Uint8Array]", P = "[object Uint8ClampedArray]", de = "[object Uint16Array]", fe = "[object Uint32Array]", F = /\b__p \+= '';/g, pe = /\b(__p \+=) '' \+/g, me = /(__e\(.*?\)|\b__t\)) \+\n'';/g, he = /&(?:amp|lt|gt|quot|#39);/g, ge = /[&<>"']/g, _e = RegExp(he.source), et = RegExp(ge.source), tt = /<%-([\s\S]+?)%>/g, nt = /<%([\s\S]+?)%>/g, rt = /<%=([\s\S]+?)%>/g, it = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, at = /^\w*$/, ot = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, st = /[\\^$.*+?()[\]{}|]/g, ct = RegExp(st.source), lt = /^\s+/, ut = /\s/, dt = /\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/, ft = /\{\n\/\* \[wrapped with (.+)\] \*/, pt = /,? & /, mt = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g, ht = /[()=,{}\[\]\/\s]/, I = /\\(\\)?/g, gt = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g, _t = /\w*$/, en = /^[-+]0x[0-9a-f]+$/i, tn = /^0b[01]+$/i, nn = /^\[object .+?Constructor\]$/, rn = /^0o[0-7]+$/i, an = /^(?:0|[1-9]\d*)$/, on = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g, L = /($^)/, R = /['\n\r\u2028\u2029\\]/g, sn = "\\ud800-\\udfff", cn = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", ln = "\\u2700-\\u27bf", z = "a-z\\xdf-\\xf6\\xf8-\\xff", un = "A-Z\\xc0-\\xd6\\xd8-\\xde", dn = "\\ufe0e\\ufe0f", fn = "\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", pn = "['’]", B = "[" + sn + "]", mn = "[" + fn + "]", hn = "[" + cn + "]", gn = "[" + ln + "]", V = "[" + z + "]", _n = "[^" + sn + fn + "\\d+" + ln + z + un + "]", er = "\\ud83c[\\udffb-\\udfff]", tr = "(?:" + hn + "|" + er + ")", nr = "[^" + sn + "]", rr = "(?:\\ud83c[\\udde6-\\uddff]){2}", ir = "[\\ud800-\\udbff][\\udc00-\\udfff]", ar = "[" + un + "]", or = "\\u200d", sr = "(?:" + V + "|" + _n + ")", cr = "(?:" + ar + "|" + _n + ")", lr = "(?:" + pn + "(?:d|ll|m|re|s|t|ve))?", H = "(?:" + pn + "(?:D|LL|M|RE|S|T|VE))?", U = tr + "?", ur = "[" + dn + "]?", dr = "(?:" + or + "(?:" + [
			nr,
			rr,
			ir
		].join("|") + ")" + ur + U + ")*", fr = ur + U + dr, pr = "(?:" + [
			gn,
			rr,
			ir
		].join("|") + ")" + fr, mr = "(?:" + [
			nr + hn + "?",
			hn,
			rr,
			ir,
			B
		].join("|") + ")", hr = RegExp(pn, "g"), gr = RegExp(hn, "g"), _r = RegExp(er + "(?=" + er + ")|" + mr + fr, "g"), ei = RegExp([
			ar + "?" + V + "+" + lr + "(?=" + [
				mn,
				ar,
				"$"
			].join("|") + ")",
			cr + "+" + H + "(?=" + [
				mn,
				ar + sr,
				"$"
			].join("|") + ")",
			ar + "?" + sr + "+" + lr,
			ar + "+" + H,
			"\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])",
			"\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])",
			"\\d+",
			pr
		].join("|"), "g"), ti = RegExp("[" + or + sn + cn + dn + "]"), ni = /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/, ri = /* @__PURE__ */ "Array.Buffer.DataView.Date.Error.Float32Array.Float64Array.Function.Int8Array.Int16Array.Int32Array.Map.Math.Object.Promise.RegExp.Set.String.Symbol.TypeError.Uint8Array.Uint8ClampedArray.Uint16Array.Uint32Array.WeakMap._.clearTimeout.isFinite.parseInt.setTimeout".split("."), ii = -1, W = {};
		W[oe] = W[se] = W[N] = W[ce] = W[le] = W[ue] = W[P] = W[de] = W[fe] = !0, W[h] = W[g] = W[ae] = W[v] = W[M] = W[y] = W[b] = W[x] = W[C] = W[w] = W[E] = W[O] = W[k] = W[A] = W[ie] = !1;
		var G = {};
		G[h] = G[g] = G[ae] = G[M] = G[v] = G[y] = G[oe] = G[se] = G[N] = G[ce] = G[le] = G[C] = G[w] = G[E] = G[O] = G[k] = G[A] = G[ne] = G[ue] = G[P] = G[de] = G[fe] = !0, G[b] = G[x] = G[ie] = !1;
		var ai = {
			À: "A",
			Á: "A",
			Â: "A",
			Ã: "A",
			Ä: "A",
			Å: "A",
			à: "a",
			á: "a",
			â: "a",
			ã: "a",
			ä: "a",
			å: "a",
			Ç: "C",
			ç: "c",
			Ð: "D",
			ð: "d",
			È: "E",
			É: "E",
			Ê: "E",
			Ë: "E",
			è: "e",
			é: "e",
			ê: "e",
			ë: "e",
			Ì: "I",
			Í: "I",
			Î: "I",
			Ï: "I",
			ì: "i",
			í: "i",
			î: "i",
			ï: "i",
			Ñ: "N",
			ñ: "n",
			Ò: "O",
			Ó: "O",
			Ô: "O",
			Õ: "O",
			Ö: "O",
			Ø: "O",
			ò: "o",
			ó: "o",
			ô: "o",
			õ: "o",
			ö: "o",
			ø: "o",
			Ù: "U",
			Ú: "U",
			Û: "U",
			Ü: "U",
			ù: "u",
			ú: "u",
			û: "u",
			ü: "u",
			Ý: "Y",
			ý: "y",
			ÿ: "y",
			Æ: "Ae",
			æ: "ae",
			Þ: "Th",
			þ: "th",
			ß: "ss",
			Ā: "A",
			Ă: "A",
			Ą: "A",
			ā: "a",
			ă: "a",
			ą: "a",
			Ć: "C",
			Ĉ: "C",
			Ċ: "C",
			Č: "C",
			ć: "c",
			ĉ: "c",
			ċ: "c",
			č: "c",
			Ď: "D",
			Đ: "D",
			ď: "d",
			đ: "d",
			Ē: "E",
			Ĕ: "E",
			Ė: "E",
			Ę: "E",
			Ě: "E",
			ē: "e",
			ĕ: "e",
			ė: "e",
			ę: "e",
			ě: "e",
			Ĝ: "G",
			Ğ: "G",
			Ġ: "G",
			Ģ: "G",
			ĝ: "g",
			ğ: "g",
			ġ: "g",
			ģ: "g",
			Ĥ: "H",
			Ħ: "H",
			ĥ: "h",
			ħ: "h",
			Ĩ: "I",
			Ī: "I",
			Ĭ: "I",
			Į: "I",
			İ: "I",
			ĩ: "i",
			ī: "i",
			ĭ: "i",
			į: "i",
			ı: "i",
			Ĵ: "J",
			ĵ: "j",
			Ķ: "K",
			ķ: "k",
			ĸ: "k",
			Ĺ: "L",
			Ļ: "L",
			Ľ: "L",
			Ŀ: "L",
			Ł: "L",
			ĺ: "l",
			ļ: "l",
			ľ: "l",
			ŀ: "l",
			ł: "l",
			Ń: "N",
			Ņ: "N",
			Ň: "N",
			Ŋ: "N",
			ń: "n",
			ņ: "n",
			ň: "n",
			ŋ: "n",
			Ō: "O",
			Ŏ: "O",
			Ő: "O",
			ō: "o",
			ŏ: "o",
			ő: "o",
			Ŕ: "R",
			Ŗ: "R",
			Ř: "R",
			ŕ: "r",
			ŗ: "r",
			ř: "r",
			Ś: "S",
			Ŝ: "S",
			Ş: "S",
			Š: "S",
			ś: "s",
			ŝ: "s",
			ş: "s",
			š: "s",
			Ţ: "T",
			Ť: "T",
			Ŧ: "T",
			ţ: "t",
			ť: "t",
			ŧ: "t",
			Ũ: "U",
			Ū: "U",
			Ŭ: "U",
			Ů: "U",
			Ű: "U",
			Ų: "U",
			ũ: "u",
			ū: "u",
			ŭ: "u",
			ů: "u",
			ű: "u",
			ų: "u",
			Ŵ: "W",
			ŵ: "w",
			Ŷ: "Y",
			ŷ: "y",
			Ÿ: "Y",
			Ź: "Z",
			Ż: "Z",
			Ž: "Z",
			ź: "z",
			ż: "z",
			ž: "z",
			Ĳ: "IJ",
			ĳ: "ij",
			Œ: "Oe",
			œ: "oe",
			ŉ: "'n",
			ſ: "s"
		}, oi = {
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			"\"": "&quot;",
			"'": "&#39;"
		}, si = {
			"&amp;": "&",
			"&lt;": "<",
			"&gt;": ">",
			"&quot;": "\"",
			"&#39;": "'"
		}, ci = {
			"\\": "\\",
			"'": "'",
			"\n": "n",
			"\r": "r",
			"\u2028": "u2028",
			"\u2029": "u2029"
		}, li = parseFloat, ui = parseInt, di = typeof global == "object" && global && global.Object === Object && global, fi = typeof self == "object" && self && self.Object === Object && self, pi = di || fi || Function("return this")(), mi = typeof e == "object" && e && !e.nodeType && e, hi = mi && typeof t == "object" && t && !t.nodeType && t, gi = hi && hi.exports === mi, _i = gi && di.process, K = function() {
			try {
				return hi && hi.require && hi.require("util").types || _i && _i.binding && _i.binding("util");
			} catch {}
		}(), ea = K && K.isArrayBuffer, ta = K && K.isDate, na = K && K.isMap, ra = K && K.isRegExp, ia = K && K.isSet, aa = K && K.isTypedArray;
		function oa(e, t, n) {
			switch (n.length) {
				case 0: return e.call(t);
				case 1: return e.call(t, n[0]);
				case 2: return e.call(t, n[0], n[1]);
				case 3: return e.call(t, n[0], n[1], n[2]);
			}
			return e.apply(t, n);
		}
		function sa(e, t, n, r) {
			for (var i = -1, a = e == null ? 0 : e.length; ++i < a;) {
				var o = e[i];
				t(r, o, n(o), e);
			}
			return r;
		}
		function ca(e, t) {
			for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
			return e;
		}
		function la(e, t) {
			for (var n = e == null ? 0 : e.length; n-- && t(e[n], n, e) !== !1;);
			return e;
		}
		function ua(e, t) {
			for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (!t(e[n], n, e)) return !1;
			return !0;
		}
		function da(e, t) {
			for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
				var o = e[n];
				t(o, n, e) && (a[i++] = o);
			}
			return a;
		}
		function fa(e, t) {
			return !!(e != null && e.length) && io(e, t, 0) > -1;
		}
		function pa(e, t, n) {
			for (var r = -1, i = e == null ? 0 : e.length; ++r < i;) if (n(t, e[r])) return !0;
			return !1;
		}
		function ma(e, t) {
			for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
			return i;
		}
		function ha(e, t) {
			for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
			return e;
		}
		function ga(e, t, n, r) {
			var i = -1, a = e == null ? 0 : e.length;
			for (r && a && (n = e[++i]); ++i < a;) n = t(n, e[i], i, e);
			return n;
		}
		function _a(e, t, n, r) {
			var i = e == null ? 0 : e.length;
			for (r && i && (n = e[--i]); i--;) n = t(n, e[i], i, e);
			return n;
		}
		function eo(e, t) {
			for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
			return !1;
		}
		var to = co("length");
		function no(e, t, n) {
			var r;
			return n(e, function(e, n, i) {
				if (t(e, n, i)) return r = n, !1;
			}), r;
		}
		function ro(e, t, n, r) {
			for (var i = e.length, a = n + (r ? 1 : -1); r ? a-- : ++a < i;) if (t(e[a], a, e)) return a;
			return -1;
		}
		function io(e, t, n) {
			return t === t ? fs(e, t, n) : ro(e, oo, n);
		}
		function ao(e, t, n, r) {
			for (var i = n - 1, a = e.length; ++i < a;) if (r(e[i], t)) return i;
			return -1;
		}
		function oo(e) {
			return e !== e;
		}
		function so(e, t) {
			var n = e == null ? 0 : e.length;
			return n ? po(e, t) / n : u;
		}
		function co(e) {
			return function(t) {
				return t == null ? n : t[e];
			};
		}
		function lo(e) {
			return function(t) {
				return e == null ? n : e[t];
			};
		}
		function uo(e, t, n, r, i) {
			return i(e, function(e, i, a) {
				n = r ? (r = !1, e) : t(n, e, i, a);
			}), n;
		}
		function fo(e, t) {
			var n = e.length;
			for (e.sort(t); n--;) e[n] = e[n].value;
			return e;
		}
		function po(e, t) {
			for (var r, i = -1, a = e.length; ++i < a;) {
				var o = t(e[i]);
				o !== n && (r = r === n ? o : r + o);
			}
			return r;
		}
		function mo(e, t) {
			for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
			return r;
		}
		function ho(e) {
			return e && e.slice(0, gs(e) + 1).replace(lt, "");
		}
		function go(e) {
			return function(t) {
				return e(t);
			};
		}
		function _o(e, t) {
			return ma(t, function(t) {
				return e[t];
			});
		}
		function es(e, t) {
			return e.has(t);
		}
		function ts(e, t) {
			for (var n = -1, r = e.length; ++n < r && io(t, e[n], 0) > -1;);
			return n;
		}
		function ns(e, t) {
			for (var n = e.length; n-- && io(t, e[n], 0) > -1;);
			return n;
		}
		var rs = lo(ai), is = lo(oi);
		function as(e) {
			return "\\" + ci[e];
		}
		function os(e) {
			return ti.test(e);
		}
		function ss(e) {
			var t = -1, n = Array(e.size);
			return e.forEach(function(e, r) {
				n[++t] = [r, e];
			}), n;
		}
		function cs(e, t) {
			return function(n) {
				return e(t(n));
			};
		}
		function ls(e, t) {
			for (var n = -1, r = e.length, i = 0, a = []; ++n < r;) {
				var s = e[n];
				(s === t || s === o) && (e[n] = o, a[i++] = n);
			}
			return a;
		}
		function us(e) {
			var t = -1, n = Array(e.size);
			return e.forEach(function(e) {
				n[++t] = e;
			}), n;
		}
		function ds(e) {
			var t = -1, n = Array(e.size);
			return e.forEach(function(e) {
				n[++t] = [e, e];
			}), n;
		}
		function fs(e, t, n) {
			for (var r = n - 1, i = e.length; ++r < i;) if (e[r] === t) return r;
			return -1;
		}
		function ps(e, t, n) {
			for (var r = n + 1; r--;) if (e[r] === t) return r;
			return r;
		}
		function ms(e) {
			return os(e) ? function(e) {
				for (var t = _r.lastIndex = 0; _r.test(e);) ++t;
				return t;
			}(e) : to(e);
		}
		function hs(e) {
			return os(e) ? e.match(_r) || [] : e.split("");
		}
		function gs(e) {
			for (var t = e.length; t-- && ut.test(e.charAt(t)););
			return t;
		}
		var _s = lo(si), ec = (function e(t) {
			t = t == null ? pi : ec.defaults(pi.Object(), t, ec.pick(pi, ri));
			var r = t.Array, ut = t.Date, sn = t.Error, cn = t.Function, ln = t.Math, z = t.Object, un = t.RegExp, dn = t.String, fn = t.TypeError, pn = r.prototype, B = cn.prototype, mn = z.prototype, hn = t["__core-js_shared__"], gn = B.toString, V = mn.hasOwnProperty, _n = 0, er = function() {
				var e = /[^.]+$/.exec(hn && hn.keys && hn.keys.IE_PROTO || "");
				return e ? "Symbol(src)_1." + e : "";
			}(), tr = mn.toString, nr = gn.call(z), rr = pi._, ir = un("^" + gn.call(V).replace(st, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"), ar = gi ? t.Buffer : n, or = t.Symbol, sr = t.Uint8Array, cr = ar ? ar.allocUnsafe : n, lr = cs(z.getPrototypeOf, z), H = z.create, U = mn.propertyIsEnumerable, ur = pn.splice, dr = or ? or.isConcatSpreadable : n, fr = or ? or.iterator : n, pr = or ? or.toStringTag : n, mr = function() {
				try {
					var e = gg(z, "defineProperty");
					return e({}, "", {}), e;
				} catch {}
			}(), _r = t.clearTimeout !== pi.clearTimeout && t.clearTimeout, ti = ut && ut.now !== pi.Date.now && ut.now, ai = t.setTimeout !== pi.setTimeout && t.setTimeout, oi = ln.ceil, si = ln.floor, ci = z.getOwnPropertySymbols, di = ar ? ar.isBuffer : n, fi = t.isFinite, mi = pn.join, hi = cs(z.keys, z), _i = ln.max, K = ln.min, to = ut.now, lo = t.parseInt, fs = ln.random, tc = pn.reverse, nc = gg(t, "DataView"), rc = gg(t, "Map"), ic = gg(t, "Promise"), ac = gg(t, "Set"), oc = gg(t, "WeakMap"), sc = gg(z, "create"), cc = oc && new oc(), lc = {}, uc = p1(nc), dc = p1(rc), fc = p1(ic), pc = p1(ac), mc = p1(oc), hc = or ? or.prototype : n, gc = hc ? hc.valueOf : n, _c = hc ? hc.toString : n;
			function q(e) {
				if (p2(e) && !Z(e) && !(e instanceof J)) {
					if (e instanceof nl) return e;
					if (V.call(e, "__wrapped__")) return m1(e);
				}
				return new nl(e);
			}
			var el = function() {
				function e() {}
				return function(t) {
					if (!f2(t)) return {};
					if (H) return H(t);
					e.prototype = t;
					var r = new e();
					return e.prototype = n, r;
				};
			}();
			function tl() {}
			function nl(e, t) {
				this.__wrapped__ = e, this.__actions__ = [], this.__chain__ = !!t, this.__index__ = 0, this.__values__ = n;
			}
			q.templateSettings = {
				escape: tt,
				evaluate: nt,
				interpolate: rt,
				variable: "",
				imports: { _: q }
			}, q.prototype = tl.prototype, q.prototype.constructor = q, nl.prototype = el(tl.prototype), nl.prototype.constructor = nl;
			function J(e) {
				this.__wrapped__ = e, this.__actions__ = [], this.__dir__ = 1, this.__filtered__ = !1, this.__iteratees__ = [], this.__takeCount__ = d, this.__views__ = [];
			}
			J.prototype = el(tl.prototype), J.prototype.constructor = J;
			function rl(e) {
				var t = -1, n = e == null ? 0 : e.length;
				for (this.clear(); ++t < n;) {
					var r = e[t];
					this.set(r[0], r[1]);
				}
			}
			rl.prototype.clear = function() {
				this.__data__ = sc ? sc(null) : {}, this.size = 0;
			}, rl.prototype.delete = function(e) {
				var t = this.has(e) && delete this.__data__[e];
				return this.size -= +!!t, t;
			}, rl.prototype.get = function(e) {
				var t = this.__data__;
				if (sc) {
					var r = t[e];
					return r === a ? n : r;
				}
				return V.call(t, e) ? t[e] : n;
			}, rl.prototype.has = function(e) {
				var t = this.__data__;
				return sc ? t[e] !== n : V.call(t, e);
			}, rl.prototype.set = function(e, t) {
				var r = this.__data__;
				return this.size += +!this.has(e), r[e] = sc && t === n ? a : t, this;
			};
			function il(e) {
				var t = -1, n = e == null ? 0 : e.length;
				for (this.clear(); ++t < n;) {
					var r = e[t];
					this.set(r[0], r[1]);
				}
			}
			il.prototype.clear = function() {
				this.__data__ = [], this.size = 0;
			}, il.prototype.delete = function(e) {
				var t = this.__data__, n = ml(t, e);
				return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : ur.call(t, n, 1), --this.size, !0);
			}, il.prototype.get = function(e) {
				var t = this.__data__, r = ml(t, e);
				return r < 0 ? n : t[r][1];
			}, il.prototype.has = function(e) {
				return ml(this.__data__, e) > -1;
			}, il.prototype.set = function(e, t) {
				var n = this.__data__, r = ml(n, e);
				return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
			};
			function al(e) {
				var t = -1, n = e == null ? 0 : e.length;
				for (this.clear(); ++t < n;) {
					var r = e[t];
					this.set(r[0], r[1]);
				}
			}
			al.prototype.clear = function() {
				this.size = 0, this.__data__ = {
					hash: new rl(),
					map: new (rc || il)(),
					string: new rl()
				};
			}, al.prototype.delete = function(e) {
				var t = mg(this, e).delete(e);
				return this.size -= +!!t, t;
			}, al.prototype.get = function(e) {
				return mg(this, e).get(e);
			}, al.prototype.has = function(e) {
				return mg(this, e).has(e);
			}, al.prototype.set = function(e, t) {
				var n = mg(this, e), r = n.size;
				return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
			};
			function ol(e) {
				var t = -1, n = e == null ? 0 : e.length;
				for (this.__data__ = new al(); ++t < n;) this.add(e[t]);
			}
			ol.prototype.add = ol.prototype.push = function(e) {
				return this.__data__.set(e, a), this;
			}, ol.prototype.has = function(e) {
				return this.__data__.has(e);
			};
			function sl(e) {
				var t = this.__data__ = new il(e);
				this.size = t.size;
			}
			sl.prototype.clear = function() {
				this.__data__ = new il(), this.size = 0;
			}, sl.prototype.delete = function(e) {
				var t = this.__data__, n = t.delete(e);
				return this.size = t.size, n;
			}, sl.prototype.get = function(e) {
				return this.__data__.get(e);
			}, sl.prototype.has = function(e) {
				return this.__data__.has(e);
			}, sl.prototype.set = function(e, t) {
				var n = this.__data__;
				if (n instanceof il) {
					var r = n.__data__;
					if (!rc || r.length < 199) return r.push([e, t]), this.size = ++n.size, this;
					n = this.__data__ = new al(r);
				}
				return n.set(e, t), this.size = n.size, this;
			};
			function cl(e, t) {
				var n = Z(e), r = !n && n2(e), i = !n && !r && o2(e), a = !n && !r && !i && r4(e), o = n || r || i || a, s = o ? mo(e.length, dn) : [], c = s.length;
				for (var l in e) (t || V.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || l_(l, c))) && s.push(l);
				return s;
			}
			function ll(e) {
				var t = e.length;
				return t ? e[uf(0, t - 1)] : n;
			}
			function ul(e, t) {
				return u1(fm(e), tu(t, 0, e.length));
			}
			function dl(e) {
				return u1(fm(e));
			}
			function fl(e, t, r) {
				(r !== n && !_y(e[t], r) || r === n && !(t in e)) && _l(e, t, r);
			}
			function pl(e, t, r) {
				var i = e[t];
				(!(V.call(e, t) && _y(i, r)) || r === n && !(t in e)) && _l(e, t, r);
			}
			function ml(e, t) {
				for (var n = e.length; n--;) if (_y(e[n][0], t)) return n;
				return -1;
			}
			function hl(e, t, n, r) {
				return ou(e, function(e, i, a) {
					t(r, e, n(e), a);
				}), r;
			}
			function gl(e, t) {
				return e && pm(t, a3(t), e);
			}
			function _l(e, t, n) {
				t == "__proto__" && mr ? mr(e, t, {
					configurable: !0,
					enumerable: !0,
					value: n,
					writable: !0
				}) : e[t] = n;
			}
			function eu(e, t) {
				for (var i = -1, a = t.length, o = r(a), s = e == null; ++i < a;) o[i] = s ? n : e3(e, t[i]);
				return o;
			}
			function tu(e, t, r) {
				return e === e && (r !== n && (e = e <= r ? e : r), t !== n && (e = e >= t ? e : t)), e;
			}
			function nu(e, t, r, i, a, o) {
				var s, c = t & 1, l = t & 2, u = t & 4;
				if (r && (s = a ? r(e, i, a, o) : r(e)), s !== n) return s;
				if (!f2(e)) return e;
				var d = Z(e);
				if (d) {
					if (s = function(e) {
						var t = e.length, n = new e.constructor(t);
						return t && typeof e[0] == "string" && V.call(e, "index") && (n.index = e.index, n.input = e.input), n;
					}(e), !c) return fm(e, s);
				} else {
					var f = n_(e), p = f == x || f == S;
					if (o2(e)) return nm(e, c);
					if (f == E || f == h || p && !a) {
						if (s = l || p ? {} : a_(e), !c) return l ? function(e, t) {
							return pm(e, t_(e), t);
						}(e, function(e, t) {
							return e && pm(t, o3(t), e);
						}(s, e)) : function(e, t) {
							return pm(e, e_(e), t);
						}(e, gl(s, e));
					} else {
						if (!G[f]) return a ? e : {};
						s = o_(e, f, c);
					}
				}
				o ||= new sl();
				var m = o.get(e);
				if (m) return m;
				o.set(e, s), e4(e) ? e.forEach(function(n) {
					s.add(nu(n, t, r, n, e, o));
				}) : m2(e) && e.forEach(function(n, i) {
					s.set(i, nu(n, t, r, i, e, o));
				});
				var g = d ? n : (u ? l ? ug : lg : l ? o3 : a3)(e);
				return ca(g || e, function(n, i) {
					g && (i = n, n = e[i]), pl(s, i, nu(n, t, r, i, e, o));
				}), s;
			}
			function ru(e, t, r) {
				var i = r.length;
				if (e == null) return !i;
				for (e = z(e); i--;) {
					var a = r[i], o = t[a], s = e[a];
					if (s === n && !(a in e) || !o(s)) return !1;
				}
				return !0;
			}
			function iu(e, t, r) {
				if (typeof e != "function") throw new fn(i);
				return o1(function() {
					e.apply(n, r);
				}, t);
			}
			function au(e, t, n, r) {
				var i = -1, a = fa, o = !0, s = e.length, c = [], l = t.length;
				if (!s) return c;
				n && (t = ma(t, go(n))), r ? (a = pa, o = !1) : t.length >= 200 && (a = es, o = !1, t = new ol(t));
				e: for (; ++i < s;) {
					var u = e[i], d = n == null ? u : n(u);
					if (u = r || u !== 0 ? u : 0, o && d === d) {
						for (var f = l; f--;) if (t[f] === d) continue e;
						c.push(u);
					} else a(t, d, r) || c.push(u);
				}
				return c;
			}
			var ou = gm(hu), su = gm(gu, !0);
			function cu(e, t) {
				var n = !0;
				return ou(e, function(e, r, i) {
					return n = !!t(e, r, i);
				}), n;
			}
			function lu(e, t, r) {
				for (var i = -1, a = e.length; ++i < a;) {
					var o = e[i], s = t(o);
					if (s != null && (c === n ? s === s && !n4(s) : r(s, c))) var c = s, l = o;
				}
				return l;
			}
			function uu(e, t, r, i) {
				var a = e.length;
				for ((r = Q(r)) < 0 && (r = -r > a ? 0 : a + r), (i = i === n || i > a ? a : Q(i)) < 0 && (i += a), i = r > i ? 0 : c4(i); r < i;) e[r++] = t;
				return e;
			}
			function du(e, t) {
				var n = [];
				return ou(e, function(e, r, i) {
					t(e, r, i) && n.push(e);
				}), n;
			}
			function fu(e, t, n, r, i) {
				var a = -1, o = e.length;
				for (n ||= c_, i ||= []; ++a < o;) {
					var s = e[a];
					t > 0 && n(s) ? t > 1 ? fu(s, t - 1, n, r, i) : ha(i, s) : r || (i[i.length] = s);
				}
				return i;
			}
			var pu = _m(), mu = _m(!0);
			function hu(e, t) {
				return e && pu(e, t, a3);
			}
			function gu(e, t) {
				return e && mu(e, t, a3);
			}
			function _u(e, t) {
				return da(t, function(t) {
					return l2(e[t]);
				});
			}
			function ed(e, t) {
				t = gp(t, e);
				for (var r = 0, i = t.length; e != null && r < i;) e = e[f1(t[r++])];
				return r && r == i ? e : n;
			}
			function td(e, t, n) {
				var r = t(e);
				return Z(e) ? r : ha(r, n(e));
			}
			function nd(e) {
				return e == null ? e === n ? re : T : pr && pr in z(e) ? _g(e) : function(e) {
					return tr.call(e);
				}(e);
			}
			function rd(e, t) {
				return e > t;
			}
			function id(e, t) {
				return e != null && V.call(e, t);
			}
			function ad(e, t) {
				return e != null && t in z(e);
			}
			function od(e, t, i) {
				for (var a = i ? pa : fa, o = e[0].length, s = e.length, c = s, l = r(s), u = 1e400, d = []; c--;) {
					var f = e[c];
					c && t && (f = ma(f, go(t))), u = K(f.length, u), l[c] = !i && (t || o >= 120 && f.length >= 120) ? new ol(c && f) : n;
				}
				f = e[0];
				var p = -1, m = l[0];
				e: for (; ++p < o && d.length < u;) {
					var h = f[p], g = t ? t(h) : h;
					if (h = i || h !== 0 ? h : 0, !(m ? es(m, g) : a(d, g, i))) {
						for (c = s; --c;) {
							var _ = l[c];
							if (!(_ ? es(_, g) : a(e[c], g, i))) continue e;
						}
						m && m.push(g), d.push(h);
					}
				}
				return d;
			}
			function sd(e, t, r) {
				t = gp(t, e), e = n1(e, t);
				var i = e == null ? e : e[f1(s0(t))];
				return i == null ? n : oa(i, e, r);
			}
			function cd(e) {
				return p2(e) && nd(e) == h;
			}
			function ld(e, t, n, r, i) {
				return e === t ? !0 : e == null || t == null || !p2(e) && !p2(t) ? e !== e && t !== t : ud(e, t, n, r, ld, i);
			}
			function ud(e, t, n, r, i, a) {
				var o = Z(e), s = Z(t), c = o ? g : n_(e), l = s ? g : n_(t);
				c = c == h ? E : c, l = l == h ? E : l;
				var u = c == E, d = l == E, f = c == l;
				if (f && o2(e)) {
					if (!o2(t)) return !1;
					o = !0, u = !1;
				}
				if (f && !u) return a ||= new sl(), o || r4(e) ? ag(e, t, n, r, i, a) : og(e, t, c, n, r, i, a);
				if (!(n & 1)) {
					var p = u && V.call(e, "__wrapped__"), m = d && V.call(t, "__wrapped__");
					if (p || m) {
						var _ = p ? e.value() : e, v = m ? t.value() : t;
						return a ||= new sl(), i(_, v, n, r, a);
					}
				}
				return f ? (a ||= new sl(), sg(e, t, n, r, i, a)) : !1;
			}
			function dd(e, t, r, i) {
				var a = r.length, o = a, s = !i;
				if (e == null) return !o;
				for (e = z(e); a--;) {
					var c = r[a];
					if (s && c[2] ? c[1] !== e[c[0]] : !(c[0] in e)) return !1;
				}
				for (; ++a < o;) {
					c = r[a];
					var l = c[0], u = e[l], d = c[1];
					if (s && c[2]) {
						if (u === n && !(l in e)) return !1;
					} else {
						var f = new sl();
						if (i) var p = i(u, d, l, e, t, f);
						if (!(p === n ? ld(d, u, 3, i, f) : p)) return !1;
					}
				}
				return !0;
			}
			function fd(e) {
				return !f2(e) || function(e) {
					return !!er && er in e;
				}(e) ? !1 : (l2(e) ? ir : nn).test(p1(e));
			}
			function pd(e) {
				return typeof e == "function" ? e : e == null ? p6 : typeof e == "object" ? Z(e) ? tf(e[0], e[1]) : ef(e) : ib(e);
			}
			function md(e) {
				if (!m_(e)) return hi(e);
				var t = [];
				for (var n in z(e)) V.call(e, n) && n != "constructor" && t.push(n);
				return t;
			}
			function hd(e) {
				if (!f2(e)) return e1(e);
				var t = m_(e), n = [];
				for (var r in e) (r != "constructor" || !t && V.call(e, r)) && n.push(r);
				return n;
			}
			function gd(e, t) {
				return e < t;
			}
			function _d(e, t) {
				var n = -1, i = i2(e) ? r(e.length) : [];
				return ou(e, function(e, r, a) {
					i[++n] = t(e, r, a);
				}), i;
			}
			function ef(e) {
				var t = hg(e);
				return t.length == 1 && t[0][2] ? g_(t[0][0], t[0][1]) : function(n) {
					return n === e || dd(n, e, t);
				};
			}
			function tf(e, t) {
				return d_(e) && h_(t) ? g_(f1(e), t) : function(r) {
					var i = e3(r, e);
					return i === n && i === t ? t3(r, e) : ld(t, i, 3);
				};
			}
			function nf(e, t, r, i, a) {
				e !== t && pu(t, function(o, s) {
					if (a ||= new sl(), f2(o)) rf(e, t, s, r, nf, i, a);
					else {
						var c = i ? i(i1(e, s), o, s + "", e, t, a) : n;
						c === n && (c = o), fl(e, s, c);
					}
				}, o3);
			}
			function rf(e, t, r, i, a, o, s) {
				var c = i1(e, r), l = i1(t, r), u = s.get(l);
				if (u) fl(e, r, u);
				else {
					var d = o ? o(c, l, r + "", e, t, s) : n, f = d === n;
					if (f) {
						var p = Z(l), m = !p && o2(l), h = !p && !m && r4(l);
						d = l, p || m || h ? Z(c) ? d = c : a2(c) ? d = fm(c) : m ? (f = !1, d = nm(l, !0)) : h ? (f = !1, d = sm(l, !0)) : d = [] : g2(l) || n2(l) ? (d = c, n2(c) ? d = u4(c) : (!f2(c) || l2(c)) && (d = a_(l))) : f = !1;
					}
					f && (s.set(l, d), a(d, l, i, o, s), s.delete(l)), fl(e, r, d);
				}
			}
			function af(e, t) {
				var r = e.length;
				if (r) return t += t < 0 ? r : 0, l_(t, r) ? e[t] : n;
			}
			function of(e, t, n) {
				t = t.length ? ma(t, function(e) {
					return Z(e) ? function(t) {
						return ed(t, e.length === 1 ? e[0] : e);
					} : e;
				}) : [p6];
				var r = -1;
				return t = ma(t, go(X())), fo(_d(e, function(e, n, i) {
					return {
						criteria: ma(t, function(t) {
							return t(e);
						}),
						index: ++r,
						value: e
					};
				}), function(e, t) {
					return lm(e, t, n);
				});
			}
			function sf(e, t, n) {
				for (var r = -1, i = t.length, a = {}; ++r < i;) {
					var o = t[r], s = ed(e, o);
					n(s, o) && mf(a, gp(o, e), s);
				}
				return a;
			}
			function cf(e, t, n, r) {
				var i = r ? ao : io, a = -1, o = t.length, s = e;
				for (e === t && (t = fm(t)), n && (s = ma(e, go(n))); ++a < o;) for (var c = 0, l = t[a], u = n ? n(l) : l; (c = i(s, u, c, r)) > -1;) s !== e && ur.call(s, c, 1), ur.call(e, c, 1);
				return e;
			}
			function lf(e, t) {
				for (var n = e ? t.length : 0, r = n - 1; n--;) {
					var i = t[n];
					if (n == r || i !== a) {
						var a = i;
						l_(i) ? ur.call(e, i, 1) : cp(e, i);
					}
				}
				return e;
			}
			function uf(e, t) {
				return e + si(fs() * (t - e + 1));
			}
			function df(e, t) {
				var n = "";
				if (!e || t < 1 || t > c) return n;
				do
					t % 2 && (n += e), (t = si(t / 2)) && (e += e);
				while (t);
				return n;
			}
			function Y(e, t) {
				return s1(t1(e, t, p6), e + "");
			}
			function ff(e) {
				return ll(m3(e));
			}
			function pf(e, t) {
				var n = m3(e);
				return u1(n, tu(t, 0, n.length));
			}
			function mf(e, t, r, i) {
				if (!f2(e)) return e;
				t = gp(t, e);
				for (var a = -1, o = t.length, s = o - 1, c = e; c != null && ++a < o;) {
					var l = f1(t[a]), u = r;
					if (l === "__proto__" || l === "constructor" || l === "prototype") return e;
					if (a != s) {
						var d = c[l];
						(u = i ? i(d, l, c) : n) === n && (u = f2(d) ? d : l_(t[a + 1]) ? [] : {});
					}
					pl(c, l, u), c = c[l];
				}
				return e;
			}
			var hf = cc ? function(e, t) {
				return cc.set(e, t), e;
			} : p6, gf = mr ? function(e, t) {
				return mr(e, "toString", {
					configurable: !0,
					enumerable: !1,
					value: u6(t),
					writable: !0
				});
			} : p6;
			function _f(e) {
				return u1(m3(e));
			}
			function ep(e, t, n) {
				var i = -1, a = e.length;
				t < 0 && (t = -t > a ? 0 : a + t), (n = n > a ? a : n) < 0 && (n += a), a = t > n ? 0 : n - t >>> 0, t >>>= 0;
				for (var o = r(a); ++i < a;) o[i] = e[i + t];
				return o;
			}
			function tp(e, t) {
				var n;
				return ou(e, function(e, r, i) {
					return !(n = t(e, r, i));
				}), !!n;
			}
			function np(e, t, n) {
				var r = 0, i = e == null ? r : e.length;
				if (typeof t == "number" && t === t && i <= p) {
					for (; r < i;) {
						var a = r + i >>> 1, o = e[a];
						o !== null && !n4(o) && (n ? o <= t : o < t) ? r = a + 1 : i = a;
					}
					return i;
				}
				return rp(e, t, p6, n);
			}
			function rp(e, t, r, i) {
				var a = 0, o = e == null ? 0 : e.length;
				if (o === 0) return 0;
				t = r(t);
				for (var s = t !== t, c = t === null, l = n4(t), u = t === n; a < o;) {
					var d = si((a + o) / 2), p = r(e[d]), m = p !== n, h = p === null, g = p === p, _ = n4(p);
					if (s) var v = i || g;
					else v = u ? g && (i || m) : c ? g && m && (i || !h) : l ? g && m && !h && (i || !_) : h || _ ? !1 : i ? p <= t : p < t;
					v ? a = d + 1 : o = d;
				}
				return K(o, f);
			}
			function ip(e, t) {
				for (var n = -1, r = e.length, i = 0, a = []; ++n < r;) {
					var o = e[n], s = t ? t(o) : o;
					if (!n || !_y(s, c)) {
						var c = s;
						a[i++] = o === 0 ? 0 : o;
					}
				}
				return a;
			}
			function ap(e) {
				return typeof e == "number" ? e : n4(e) ? u : +e;
			}
			function op(e) {
				if (typeof e == "string") return e;
				if (Z(e)) return ma(e, op) + "";
				if (n4(e)) return _c ? _c.call(e) : "";
				var t = e + "";
				return t == "0" && 1 / e == -1e400 ? "-0" : t;
			}
			function sp(e, t, n) {
				var r = -1, i = fa, a = e.length, o = !0, s = [], c = s;
				if (n) o = !1, i = pa;
				else if (a >= 200) {
					var l = t ? null : _h(e);
					if (l) return us(l);
					o = !1, i = es, c = new ol();
				} else c = t ? [] : s;
				e: for (; ++r < a;) {
					var u = e[r], d = t ? t(u) : u;
					if (u = n || u !== 0 ? u : 0, o && d === d) {
						for (var f = c.length; f--;) if (c[f] === d) continue e;
						t && c.push(d), s.push(u);
					} else i(c, d, n) || (c !== s && c.push(d), s.push(u));
				}
				return s;
			}
			function cp(e, t) {
				t = gp(t, e);
				var n = -1, r = t.length;
				if (!r) return !0;
				for (; ++n < r;) {
					var i = f1(t[n]);
					if (i === "__proto__" && !V.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
				}
				var a = n1(e, t);
				return a == null || delete a[f1(s0(t))];
			}
			function lp(e, t, n, r) {
				return mf(e, t, n(ed(e, t)), r);
			}
			function up(e, t, n, r) {
				for (var i = e.length, a = r ? i : -1; (r ? a-- : ++a < i) && t(e[a], a, e););
				return n ? ep(e, r ? 0 : a, r ? a + 1 : i) : ep(e, r ? a + 1 : 0, r ? i : a);
			}
			function dp(e, t) {
				var n = e;
				return n instanceof J && (n = n.value()), ga(t, function(e, t) {
					return t.func.apply(t.thisArg, ha([e], t.args));
				}, n);
			}
			function fp(e, t, n) {
				var i = e.length;
				if (i < 2) return i ? sp(e[0]) : [];
				for (var a = -1, o = r(i); ++a < i;) for (var s = e[a], c = -1; ++c < i;) c != a && (o[a] = au(o[a] || s, e[c], t, n));
				return sp(fu(o, 1), t, n);
			}
			function pp(e, t, r) {
				for (var i = -1, a = e.length, o = t.length, s = {}; ++i < a;) {
					var c = i < o ? t[i] : n;
					r(s, e[i], c);
				}
				return s;
			}
			function mp(e) {
				return a2(e) ? e : [];
			}
			function hp(e) {
				return typeof e == "function" ? e : p6;
			}
			function gp(e, t) {
				return Z(e) ? e : d_(e, t) ? [e] : d1($(e));
			}
			var _p = Y;
			function em(e, t, r) {
				var i = e.length;
				return r = r === n ? i : r, !t && r >= i ? e : ep(e, t, r);
			}
			var tm = _r || function(e) {
				return pi.clearTimeout(e);
			};
			function nm(e, t) {
				if (t) return e.slice();
				var n = e.length, r = cr ? cr(n) : new e.constructor(n);
				return e.copy(r), r;
			}
			function rm(e) {
				var t = new e.constructor(e.byteLength);
				return new sr(t).set(new sr(e)), t;
			}
			function im(e, t) {
				var n = t ? rm(e.buffer) : e.buffer;
				return new e.constructor(n, e.byteOffset, e.byteLength);
			}
			function am(e) {
				var t = new e.constructor(e.source, _t.exec(e));
				return t.lastIndex = e.lastIndex, t;
			}
			function om(e) {
				return gc ? z(gc.call(e)) : {};
			}
			function sm(e, t) {
				var n = t ? rm(e.buffer) : e.buffer;
				return new e.constructor(n, e.byteOffset, e.length);
			}
			function cm(e, t) {
				if (e !== t) {
					var r = e !== n, i = e === null, a = e === e, o = n4(e), s = t !== n, c = t === null, l = t === t, u = n4(t);
					if (!c && !u && !o && e > t || o && s && l && !c && !u || i && s && l || !r && l || !a) return 1;
					if (!i && !o && !u && e < t || u && r && a && !i && !o || c && r && a || !s && a || !l) return -1;
				}
				return 0;
			}
			function lm(e, t, n) {
				for (var r = -1, i = e.criteria, a = t.criteria, o = i.length, s = n.length; ++r < o;) {
					var c = cm(i[r], a[r]);
					if (c) return r >= s ? c : c * (n[r] == "desc" ? -1 : 1);
				}
				return e.index - t.index;
			}
			function um(e, t, n, i) {
				for (var a = -1, o = e.length, s = n.length, c = -1, l = t.length, u = _i(o - s, 0), d = r(l + u), f = !i; ++c < l;) d[c] = t[c];
				for (; ++a < s;) (f || a < o) && (d[n[a]] = e[a]);
				for (; u--;) d[c++] = e[a++];
				return d;
			}
			function dm(e, t, n, i) {
				for (var a = -1, o = e.length, s = -1, c = n.length, l = -1, u = t.length, d = _i(o - c, 0), f = r(d + u), p = !i; ++a < d;) f[a] = e[a];
				for (var m = a; ++l < u;) f[m + l] = t[l];
				for (; ++s < c;) (p || a < o) && (f[m + n[s]] = e[a++]);
				return f;
			}
			function fm(e, t) {
				var n = -1, i = e.length;
				for (t ||= r(i); ++n < i;) t[n] = e[n];
				return t;
			}
			function pm(e, t, r, i) {
				var a = !r;
				r ||= {};
				for (var o = -1, s = t.length; ++o < s;) {
					var c = t[o], l = i ? i(r[c], e[c], c, r, e) : n;
					l === n && (l = e[c]), a ? _l(r, c, l) : pl(r, c, l);
				}
				return r;
			}
			function mm(e, t) {
				return function(n, r) {
					var i = Z(n) ? sa : hl, a = t ? t() : {};
					return i(n, e, X(r, 2), a);
				};
			}
			function hm(e) {
				return Y(function(t, r) {
					var i = -1, a = r.length, o = a > 1 ? r[a - 1] : n, s = a > 2 ? r[2] : n;
					for (o = e.length > 3 && typeof o == "function" ? (a--, o) : n, s && u_(r[0], r[1], s) && (o = a < 3 ? n : o, a = 1), t = z(t); ++i < a;) {
						var c = r[i];
						c && e(t, c, i, o);
					}
					return t;
				});
			}
			function gm(e, t) {
				return function(n, r) {
					if (n == null) return n;
					if (!i2(n)) return e(n, r);
					for (var i = n.length, a = t ? i : -1, o = z(n); (t ? a-- : ++a < i) && r(o[a], a, o) !== !1;);
					return n;
				};
			}
			function _m(e) {
				return function(t, n, r) {
					for (var i = -1, a = z(t), o = r(t), s = o.length; s--;) {
						var c = o[e ? s : ++i];
						if (n(a[c], c, a) === !1) break;
					}
					return t;
				};
			}
			function eh(e, t, n) {
				var r = t & 1, i = rh(e);
				function a() {
					return (this && this !== pi && this instanceof a ? i : e).apply(r ? n : this, arguments);
				}
				return a;
			}
			function th(e) {
				return function(t) {
					t = $(t);
					var r = os(t) ? hs(t) : n, i = r ? r[0] : t.charAt(0), a = r ? em(r, 1).join("") : t.slice(1);
					return i[e]() + a;
				};
			}
			function nh(e) {
				return function(t) {
					return ga(s6(_3(t).replace(hr, "")), e, "");
				};
			}
			function rh(e) {
				return function() {
					var t = arguments;
					switch (t.length) {
						case 0: return new e();
						case 1: return new e(t[0]);
						case 2: return new e(t[0], t[1]);
						case 3: return new e(t[0], t[1], t[2]);
						case 4: return new e(t[0], t[1], t[2], t[3]);
						case 5: return new e(t[0], t[1], t[2], t[3], t[4]);
						case 6: return new e(t[0], t[1], t[2], t[3], t[4], t[5]);
						case 7: return new e(t[0], t[1], t[2], t[3], t[4], t[5], t[6]);
					}
					var n = el(e.prototype), r = e.apply(n, t);
					return f2(r) ? r : n;
				};
			}
			function ih(e, t, i) {
				var a = rh(e);
				function o() {
					for (var s = arguments.length, c = r(s), l = s, u = pg(o); l--;) c[l] = arguments[l];
					var d = s < 3 && c[0] !== u && c[s - 1] !== u ? [] : ls(c, u);
					return (s -= d.length) < i ? hh(e, t, sh, o.placeholder, n, c, d, n, n, i - s) : oa(this && this !== pi && this instanceof o ? a : e, this, c);
				}
				return o;
			}
			function ah(e) {
				return function(t, r, i) {
					var a = z(t);
					if (!i2(t)) {
						var o = X(r, 3);
						t = a3(t), r = function(e) {
							return o(a[e], e, a);
						};
					}
					var s = e(t, r, i);
					return s > -1 ? a[o ? t[s] : s] : n;
				};
			}
			function oh(e) {
				return cg(function(t) {
					var r = t.length, a = r, o = nl.prototype.thru;
					for (e && t.reverse(); a--;) {
						var s = t[a];
						if (typeof s != "function") throw new fn(i);
						if (o && !c && fg(s) == "wrapper") var c = new nl([], !0);
					}
					for (a = c ? a : r; ++a < r;) {
						s = t[a];
						var l = fg(s), u = l == "wrapper" ? dg(s) : n;
						c = u && f_(u[0]) && u[1] == 424 && !u[4].length && u[9] == 1 ? c[fg(u[0])].apply(c, u[3]) : s.length == 1 && f_(s) ? c[l]() : c.thru(s);
					}
					return function() {
						var e = arguments, n = e[0];
						if (c && e.length == 1 && Z(n)) return c.plant(n).value();
						for (var i = 0, a = r ? t[i].apply(this, e) : n; ++i < r;) a = t[i].call(this, a);
						return a;
					};
				});
			}
			function sh(e, t, i, a, o, s, c, l, u, d) {
				var f = t & 128, p = t & 1, m = t & 2, h = t & 24, g = t & 512, _ = m ? n : rh(e);
				function v() {
					for (var n = arguments.length, y = r(n), ee = n; ee--;) y[ee] = arguments[ee];
					if (h) var b = pg(v), x = function(e, t) {
						for (var n = e.length, r = 0; n--;) e[n] === t && ++r;
						return r;
					}(y, b);
					if (a && (y = um(y, a, o, h)), s && (y = dm(y, s, c, h)), n -= x, h && n < d) {
						var S = ls(y, b);
						return hh(e, t, sh, v.placeholder, i, y, S, l, u, d - n);
					}
					var C = p ? i : this, w = m ? C[e] : e;
					return n = y.length, l ? y = r1(y, l) : g && n > 1 && y.reverse(), f && u < n && (y.length = u), this && this !== pi && this instanceof v && (w = _ || rh(w)), w.apply(C, y);
				}
				return v;
			}
			function ch(e, t) {
				return function(n, r) {
					return function(e, t, n, r) {
						return hu(e, function(e, i, a) {
							t(r, n(e), i, a);
						}), r;
					}(n, e, t(r), {});
				};
			}
			function lh(e, t) {
				return function(r, i) {
					var a;
					if (r === n && i === n) return t;
					if (r !== n && (a = r), i !== n) {
						if (a === n) return i;
						typeof r == "string" || typeof i == "string" ? (r = op(r), i = op(i)) : (r = ap(r), i = ap(i)), a = e(r, i);
					}
					return a;
				};
			}
			function uh(e) {
				return cg(function(t) {
					return t = ma(t, go(X())), Y(function(n) {
						var r = this;
						return e(t, function(e) {
							return oa(e, r, n);
						});
					});
				});
			}
			function dh(e, t) {
				t = t === n ? " " : op(t);
				var r = t.length;
				if (r < 2) return r ? df(t, e) : t;
				var i = df(t, oi(e / ms(t)));
				return os(t) ? em(hs(i), 0, e).join("") : i.slice(0, e);
			}
			function fh(e, t, n, i) {
				var a = t & 1, o = rh(e);
				function s() {
					for (var t = -1, c = arguments.length, l = -1, u = i.length, d = r(u + c), f = this && this !== pi && this instanceof s ? o : e; ++l < u;) d[l] = i[l];
					for (; c--;) d[l++] = arguments[++t];
					return oa(f, a ? n : this, d);
				}
				return s;
			}
			function ph(e) {
				return function(t, i, a) {
					return a && typeof a != "number" && u_(t, i, a) && (i = a = n), t = s4(t), i === n ? (i = t, t = 0) : i = s4(i), a = a === n ? t < i ? 1 : -1 : s4(a), function(e, t, n, i) {
						for (var a = -1, o = _i(oi((t - e) / (n || 1)), 0), s = r(o); o--;) s[i ? o : ++a] = e, e += n;
						return s;
					}(t, i, a, e);
				};
			}
			function mh(e) {
				return function(t, n) {
					return (typeof t != "string" || typeof n != "string") && (t = l4(t), n = l4(n)), e(t, n);
				};
			}
			function hh(e, t, r, i, a, o, s, c, l, u) {
				var d = t & 8, f = d ? s : n, p = d ? n : s, m = d ? o : n, h = d ? n : o;
				t |= d ? 32 : 64, (t &= ~(d ? 64 : 32)) & 4 || (t &= -4);
				var g = [
					e,
					t,
					a,
					m,
					f,
					h,
					p,
					c,
					l,
					u
				], _ = r.apply(n, g);
				return f_(e) && a1(_, g), _.placeholder = i, c1(_, e, t);
			}
			function gh(e) {
				var t = ln[e];
				return function(e, n) {
					if (e = l4(e), (n = n == null ? 0 : K(Q(n), 292)) && fi(e)) {
						var r = ($(e) + "e").split("e");
						return +((r = ($(t(r[0] + "e" + (+r[1] + n))) + "e").split("e"))[0] + "e" + (+r[1] - n));
					}
					return t(e);
				};
			}
			var _h = ac && 1 / us(new ac([, -0]))[1] == s ? function(e) {
				return new ac(e);
			} : eb;
			function eg(e) {
				return function(t) {
					var n = n_(t);
					return n == C ? ss(t) : n == k ? ds(t) : function(e, t) {
						return ma(t, function(t) {
							return [t, e[t]];
						});
					}(t, e(t));
				};
			}
			function tg(e, t, r, a, o, s, c, l) {
				var u = t & 2;
				if (!u && typeof e != "function") throw new fn(i);
				var d = a ? a.length : 0;
				if (d || (t &= -97, a = o = n), c = c === n ? c : _i(Q(c), 0), l = l === n ? l : Q(l), d -= o ? o.length : 0, t & 64) {
					var f = a, p = o;
					a = o = n;
				}
				var m = u ? n : dg(e), h = [
					e,
					t,
					r,
					a,
					o,
					f,
					p,
					s,
					c,
					l
				];
				if (m && __(h, m), e = h[0], t = h[1], r = h[2], a = h[3], o = h[4], !(l = h[9] = h[9] === n ? u ? 0 : e.length : _i(h[9] - d, 0)) && t & 24 && (t &= -25), !t || t == 1) var g = eh(e, t, r);
				else g = t == 8 || t == 16 ? ih(e, t, l) : (t == 32 || t == 33) && !o.length ? fh(e, t, r, a) : sh.apply(n, h);
				return c1((m ? hf : a1)(g, h), e, t);
			}
			function ng(e, t, r, i) {
				return e === n || _y(e, mn[r]) && !V.call(i, r) ? t : e;
			}
			function rg(e, t, r, i, a, o) {
				return f2(e) && f2(t) && (o.set(t, e), nf(e, t, n, rg, o), o.delete(t)), e;
			}
			function ig(e) {
				return g2(e) ? n : e;
			}
			function ag(e, t, r, i, a, o) {
				var s = r & 1, c = e.length, l = t.length;
				if (c != l && !(s && l > c)) return !1;
				var u = o.get(e), d = o.get(t);
				if (u && d) return u == t && d == e;
				var f = -1, p = !0, m = r & 2 ? new ol() : n;
				for (o.set(e, t), o.set(t, e); ++f < c;) {
					var h = e[f], g = t[f];
					if (i) var _ = s ? i(g, h, f, t, e, o) : i(h, g, f, e, t, o);
					if (_ !== n) {
						if (_) continue;
						p = !1;
						break;
					}
					if (m) {
						if (!eo(t, function(e, t) {
							if (!es(m, t) && (h === e || a(h, e, r, i, o))) return m.push(t);
						})) {
							p = !1;
							break;
						}
					} else if (!(h === g || a(h, g, r, i, o))) {
						p = !1;
						break;
					}
				}
				return o.delete(e), o.delete(t), p;
			}
			function og(e, t, n, r, i, a, o) {
				switch (n) {
					case M:
						if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
						e = e.buffer, t = t.buffer;
					case ae: return !(e.byteLength != t.byteLength || !a(new sr(e), new sr(t)));
					case v:
					case y:
					case w: return _y(+e, +t);
					case b: return e.name == t.name && e.message == t.message;
					case O:
					case A: return e == t + "";
					case C: var s = ss;
					case k:
						var c = r & 1;
						if (s ||= us, e.size != t.size && !c) return !1;
						var l = o.get(e);
						if (l) return l == t;
						r |= 2, o.set(e, t);
						var u = ag(s(e), s(t), r, i, a, o);
						return o.delete(e), u;
					case ne: if (gc) return gc.call(e) == gc.call(t);
				}
				return !1;
			}
			function sg(e, t, r, i, a, o) {
				var s = r & 1, c = lg(e), l = c.length;
				if (l != lg(t).length && !s) return !1;
				for (var u = l; u--;) {
					var d = c[u];
					if (!(s ? d in t : V.call(t, d))) return !1;
				}
				var f = o.get(e), p = o.get(t);
				if (f && p) return f == t && p == e;
				var m = !0;
				o.set(e, t), o.set(t, e);
				for (var h = s; ++u < l;) {
					d = c[u];
					var g = e[d], _ = t[d];
					if (i) var v = s ? i(_, g, d, t, e, o) : i(g, _, d, e, t, o);
					if (!(v === n ? g === _ || a(g, _, r, i, o) : v)) {
						m = !1;
						break;
					}
					h ||= d == "constructor";
				}
				if (m && !h) {
					var y = e.constructor, ee = t.constructor;
					y != ee && "constructor" in e && "constructor" in t && !(typeof y == "function" && y instanceof y && typeof ee == "function" && ee instanceof ee) && (m = !1);
				}
				return o.delete(e), o.delete(t), m;
			}
			function cg(e) {
				return s1(t1(e, n, n0), e + "");
			}
			function lg(e) {
				return td(e, a3, e_);
			}
			function ug(e) {
				return td(e, o3, t_);
			}
			var dg = cc ? function(e) {
				return cc.get(e);
			} : eb;
			function fg(e) {
				for (var t = e.name + "", n = lc[t], r = V.call(lc, t) ? n.length : 0; r--;) {
					var i = n[r], a = i.func;
					if (a == null || a == e) return i.name;
				}
				return t;
			}
			function pg(e) {
				return (V.call(q, "placeholder") ? q : e).placeholder;
			}
			function X() {
				var e = q.iteratee || m6;
				return e = e === m6 ? pd : e, arguments.length ? e(arguments[0], arguments[1]) : e;
			}
			function mg(e, t) {
				var n = e.__data__;
				return function(e) {
					var t = typeof e;
					return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
				}(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
			}
			function hg(e) {
				for (var t = a3(e), n = t.length; n--;) {
					var r = t[n], i = e[r];
					t[n] = [
						r,
						i,
						h_(i)
					];
				}
				return t;
			}
			function gg(e, t) {
				var r = function(e, t) {
					return e == null ? n : e[t];
				}(e, t);
				return fd(r) ? r : n;
			}
			function _g(e) {
				var t = V.call(e, pr), r = e[pr];
				try {
					e[pr] = n;
					var i = !0;
				} catch {}
				var a = tr.call(e);
				return i && (t ? e[pr] = r : delete e[pr]), a;
			}
			var e_ = ci ? function(e) {
				return e == null ? [] : (e = z(e), da(ci(e), function(t) {
					return U.call(e, t);
				}));
			} : sb, t_ = ci ? function(e) {
				for (var t = []; e;) ha(t, e_(e)), e = lr(e);
				return t;
			} : sb, n_ = nd;
			(nc && n_(new nc(/* @__PURE__ */ new ArrayBuffer(1))) != M || rc && n_(new rc()) != C || ic && n_(ic.resolve()) != te || ac && n_(new ac()) != k || oc && n_(new oc()) != ie) && (n_ = function(e) {
				var t = nd(e), r = t == E ? e.constructor : n, i = r ? p1(r) : "";
				if (i) switch (i) {
					case uc: return M;
					case dc: return C;
					case fc: return te;
					case pc: return k;
					case mc: return ie;
				}
				return t;
			});
			function r_(e, t, n) {
				for (var r = -1, i = n.length; ++r < i;) {
					var a = n[r], o = a.size;
					switch (a.type) {
						case "drop":
							e += o;
							break;
						case "dropRight":
							t -= o;
							break;
						case "take":
							t = K(t, e + o);
							break;
						case "takeRight": e = _i(e, t - o);
					}
				}
				return {
					start: e,
					end: t
				};
			}
			function i_(e, t, n) {
				t = gp(t, e);
				for (var r = -1, i = t.length, a = !1; ++r < i;) {
					var o = f1(t[r]);
					if (!(a = e != null && n(e, o))) break;
					e = e[o];
				}
				return a || ++r != i ? a : !!(i = e == null ? 0 : e.length) && d2(i) && l_(o, i) && (Z(e) || n2(e));
			}
			function a_(e) {
				return typeof e.constructor == "function" && !m_(e) ? el(lr(e)) : {};
			}
			function o_(e, t, n) {
				var r = e.constructor;
				switch (t) {
					case ae: return rm(e);
					case v:
					case y: return new r(+e);
					case M: return im(e, n);
					case oe:
					case se:
					case N:
					case ce:
					case le:
					case ue:
					case P:
					case de:
					case fe: return sm(e, n);
					case C: return new r();
					case w:
					case A: return new r(e);
					case O: return am(e);
					case k: return new r();
					case ne: return om(e);
				}
			}
			function s_(e, t) {
				var n = t.length;
				if (!n) return e;
				var r = n - 1;
				return t[r] = (n > 1 ? "& " : "") + t[r], t = t.join(n > 2 ? ", " : " "), e.replace(dt, "{\n/* [wrapped with " + t + "] */\n");
			}
			function c_(e) {
				return Z(e) || n2(e) || !!(dr && e && e[dr]);
			}
			function l_(e, t) {
				var n = typeof e;
				return !!(t ??= c) && (n == "number" || n != "symbol" && an.test(e)) && e > -1 && e % 1 == 0 && e < t;
			}
			function u_(e, t, n) {
				if (!f2(n)) return !1;
				var r = typeof t;
				return (r == "number" ? i2(n) && l_(t, n.length) : r == "string" && t in n) ? _y(n[t], e) : !1;
			}
			function d_(e, t) {
				if (Z(e)) return !1;
				var n = typeof e;
				return n == "number" || n == "symbol" || n == "boolean" || e == null || n4(e) ? !0 : at.test(e) || !it.test(e) || t != null && e in z(t);
			}
			function f_(e) {
				var t = fg(e), n = q[t];
				if (typeof n != "function" || !(t in J.prototype)) return !1;
				if (e === n) return !0;
				var r = dg(n);
				return !!r && e === r[0];
			}
			var p_ = hn ? l2 : cb;
			function m_(e) {
				var t = e && e.constructor;
				return e === (typeof t == "function" && t.prototype || mn);
			}
			function h_(e) {
				return e === e && !f2(e);
			}
			function g_(e, t) {
				return function(r) {
					return r != null && r[e] === t && (t !== n || e in z(r));
				};
			}
			function __(e, t) {
				var n = e[1], r = t[1], i = n | r, a = i < 131, s = r == 128 && n == 8 || r == 128 && n == 256 && e[7].length <= t[8] || r == 384 && t[7].length <= t[8] && n == 8;
				if (!(a || s)) return e;
				r & 1 && (e[2] = t[2], i |= n & 1 ? 0 : 4);
				var c = t[3];
				if (c) {
					var l = e[3];
					e[3] = l ? um(l, c, t[4]) : c, e[4] = l ? ls(e[3], o) : t[4];
				}
				return (c = t[5]) && (l = e[5], e[5] = l ? dm(l, c, t[6]) : c, e[6] = l ? ls(e[5], o) : t[6]), (c = t[7]) && (e[7] = c), r & 128 && (e[8] = e[8] == null ? t[8] : K(e[8], t[8])), e[9] ??= t[9], e[0] = t[0], e[1] = i, e;
			}
			function e1(e) {
				var t = [];
				if (e != null) for (var n in z(e)) t.push(n);
				return t;
			}
			function t1(e, t, i) {
				return t = _i(t === n ? e.length - 1 : t, 0), function() {
					for (var n = arguments, a = -1, o = _i(n.length - t, 0), s = r(o); ++a < o;) s[a] = n[t + a];
					a = -1;
					for (var c = r(t + 1); ++a < t;) c[a] = n[a];
					return c[t] = i(s), oa(e, this, c);
				};
			}
			function n1(e, t) {
				return t.length < 2 ? e : ed(e, ep(t, 0, -1));
			}
			function r1(e, t) {
				for (var r = e.length, i = K(t.length, r), a = fm(e); i--;) {
					var o = t[i];
					e[i] = l_(o, r) ? a[o] : n;
				}
				return e;
			}
			function i1(e, t) {
				if ((t !== "constructor" || typeof e[t] != "function") && t != "__proto__") return e[t];
			}
			var a1 = l1(hf), o1 = ai || function(e, t) {
				return pi.setTimeout(e, t);
			}, s1 = l1(gf);
			function c1(e, t, n) {
				var r = t + "";
				return s1(e, s_(r, function(e, t) {
					return ca(m, function(n) {
						var r = "_." + n[0];
						t & n[1] && !fa(e, r) && e.push(r);
					}), e.sort();
				}(function(e) {
					var t = e.match(ft);
					return t ? t[1].split(pt) : [];
				}(r), n)));
			}
			function l1(e) {
				var t = 0, r = 0;
				return function() {
					var i = to(), a = 16 - (i - r);
					if (r = i, a > 0) {
						if (++t >= 800) return arguments[0];
					} else t = 0;
					return e.apply(n, arguments);
				};
			}
			function u1(e, t) {
				var r = -1, i = e.length, a = i - 1;
				for (t = t === n ? i : t; ++r < t;) {
					var o = uf(r, a), s = e[o];
					e[o] = e[r], e[r] = s;
				}
				return e.length = t, e;
			}
			var d1 = function(e) {
				var t = dy(e, function(e) {
					return n.size === 500 && n.clear(), e;
				}), n = t.cache;
				return t;
			}(function(e) {
				var t = [];
				return e.charCodeAt(0) === 46 && t.push(""), e.replace(ot, function(e, n, r, i) {
					t.push(r ? i.replace(I, "$1") : n || e);
				}), t;
			});
			function f1(e) {
				if (typeof e == "string" || n4(e)) return e;
				var t = e + "";
				return t == "0" && 1 / e == -1e400 ? "-0" : t;
			}
			function p1(e) {
				if (e != null) {
					try {
						return gn.call(e);
					} catch {}
					try {
						return e + "";
					} catch {}
				}
				return "";
			}
			function m1(e) {
				if (e instanceof J) return e.clone();
				var t = new nl(e.__wrapped__, e.__chain__);
				return t.__actions__ = fm(e.__actions__), t.__index__ = e.__index__, t.__values__ = e.__values__, t;
			}
			var h1 = Y(function(e, t) {
				return a2(e) ? au(e, fu(t, 1, a2, !0)) : [];
			}), g1 = Y(function(e, t) {
				var r = s0(t);
				return a2(r) && (r = n), a2(e) ? au(e, fu(t, 1, a2, !0), X(r, 2)) : [];
			}), _1 = Y(function(e, t) {
				var r = s0(t);
				return a2(r) && (r = n), a2(e) ? au(e, fu(t, 1, a2, !0), n, r) : [];
			});
			function e0(e, t, n) {
				var r = e == null ? 0 : e.length;
				if (!r) return -1;
				var i = n == null ? 0 : Q(n);
				return i < 0 && (i = _i(r + i, 0)), ro(e, X(t, 3), i);
			}
			function t0(e, t, r) {
				var i = e == null ? 0 : e.length;
				if (!i) return -1;
				var a = i - 1;
				return r !== n && (a = Q(r), a = r < 0 ? _i(i + a, 0) : K(a, i - 1)), ro(e, X(t, 3), a, !0);
			}
			function n0(e) {
				return e != null && e.length ? fu(e, 1) : [];
			}
			function r0(e) {
				return e && e.length ? e[0] : n;
			}
			var i0 = Y(function(e) {
				var t = ma(e, mp);
				return t.length && t[0] === e[0] ? od(t) : [];
			}), a0 = Y(function(e) {
				var t = s0(e), r = ma(e, mp);
				return t === s0(r) ? t = n : r.pop(), r.length && r[0] === e[0] ? od(r, X(t, 2)) : [];
			}), o0 = Y(function(e) {
				var t = s0(e), r = ma(e, mp);
				return (t = typeof t == "function" ? t : n) && r.pop(), r.length && r[0] === e[0] ? od(r, n, t) : [];
			});
			function s0(e) {
				var t = e == null ? 0 : e.length;
				return t ? e[t - 1] : n;
			}
			var c0 = Y(l0);
			function l0(e, t) {
				return e && e.length && t && t.length ? cf(e, t) : e;
			}
			var u0 = cg(function(e, t) {
				var n = e == null ? 0 : e.length, r = eu(e, t);
				return lf(e, ma(t, function(e) {
					return l_(e, n) ? +e : e;
				}).sort(cm)), r;
			});
			function d0(e) {
				return e == null ? e : tc.call(e);
			}
			var f0 = Y(function(e) {
				return sp(fu(e, 1, a2, !0));
			}), p0 = Y(function(e) {
				var t = s0(e);
				return a2(t) && (t = n), sp(fu(e, 1, a2, !0), X(t, 2));
			}), m0 = Y(function(e) {
				var t = s0(e);
				return t = typeof t == "function" ? t : n, sp(fu(e, 1, a2, !0), n, t);
			});
			function h0(e) {
				if (!(e && e.length)) return [];
				var t = 0;
				return e = da(e, function(e) {
					if (a2(e)) return t = _i(e.length, t), !0;
				}), mo(t, function(t) {
					return ma(e, co(t));
				});
			}
			function g0(e, t) {
				if (!(e && e.length)) return [];
				var r = h0(e);
				return t == null ? r : ma(r, function(e) {
					return oa(t, n, e);
				});
			}
			var _0 = Y(function(e, t) {
				return a2(e) ? au(e, t) : [];
			}), ev = Y(function(e) {
				return fp(da(e, a2));
			}), tv = Y(function(e) {
				var t = s0(e);
				return a2(t) && (t = n), fp(da(e, a2), X(t, 2));
			}), nv = Y(function(e) {
				var t = s0(e);
				return t = typeof t == "function" ? t : n, fp(da(e, a2), n, t);
			}), rv = Y(h0), iv = Y(function(e) {
				var t = e.length, r = t > 1 ? e[t - 1] : n;
				return r = typeof r == "function" ? (e.pop(), r) : n, g0(e, r);
			});
			function av(e) {
				var t = q(e);
				return t.__chain__ = !0, t;
			}
			function ov(e, t) {
				return t(e);
			}
			var sv = cg(function(e) {
				var t = e.length, r = t ? e[0] : 0, i = this.__wrapped__, a = function(t) {
					return eu(t, e);
				};
				return t > 1 || this.__actions__.length || !(i instanceof J) || !l_(r) ? this.thru(a) : ((i = i.slice(r, +r + +!!t)).__actions__.push({
					func: ov,
					args: [a],
					thisArg: n
				}), new nl(i, this.__chain__).thru(function(e) {
					return t && !e.length && e.push(n), e;
				}));
			}), cv = mm(function(e, t, n) {
				V.call(e, n) ? ++e[n] : _l(e, n, 1);
			}), lv = ah(e0), uv = ah(t0);
			function dv(e, t) {
				return (Z(e) ? ca : ou)(e, X(t, 3));
			}
			function fv(e, t) {
				return (Z(e) ? la : su)(e, X(t, 3));
			}
			var pv = mm(function(e, t, n) {
				V.call(e, n) ? e[n].push(t) : _l(e, n, [t]);
			}), mv = Y(function(e, t, n) {
				var i = -1, a = typeof t == "function", o = i2(e) ? r(e.length) : [];
				return ou(e, function(e) {
					o[++i] = a ? oa(t, e, n) : sd(e, t, n);
				}), o;
			}), hv = mm(function(e, t, n) {
				_l(e, n, t);
			});
			function gv(e, t) {
				return (Z(e) ? ma : _d)(e, X(t, 3));
			}
			var _v = mm(function(e, t, n) {
				e[+!n].push(t);
			}, function() {
				return [[], []];
			}), ey = Y(function(e, t) {
				if (e == null) return [];
				var n = t.length;
				return n > 1 && u_(e, t[0], t[1]) ? t = [] : n > 2 && u_(t[0], t[1], t[2]) && (t = [t[0]]), of(e, fu(t, 1), []);
			}), ty = ti || function() {
				return pi.Date.now();
			};
			function ny(e, t, r) {
				return t = r ? n : t, t = e && t == null ? e.length : t, tg(e, 128, n, n, n, n, t);
			}
			function ry(e, t) {
				var r;
				if (typeof t != "function") throw new fn(i);
				return e = Q(e), function() {
					return --e > 0 && (r = t.apply(this, arguments)), e <= 1 && (t = n), r;
				};
			}
			var iy = Y(function(e, t, n) {
				var r = 1;
				if (n.length) {
					var i = ls(n, pg(iy));
					r |= 32;
				}
				return tg(e, r, t, n, i);
			}), ay = Y(function(e, t, n) {
				var r = 3;
				if (n.length) {
					var i = ls(n, pg(ay));
					r |= 32;
				}
				return tg(t, r, e, n, i);
			});
			function oy(e, t, r) {
				t = r ? n : t;
				var i = tg(e, 8, n, n, n, n, n, t);
				return i.placeholder = oy.placeholder, i;
			}
			function sy(e, t, r) {
				t = r ? n : t;
				var i = tg(e, 16, n, n, n, n, n, t);
				return i.placeholder = sy.placeholder, i;
			}
			function cy(e, t, r) {
				var a, o, s, c, l, u, d = 0, f = !1, p = !1, m = !0;
				if (typeof e != "function") throw new fn(i);
				t = l4(t) || 0, f2(r) && (f = !!r.leading, p = "maxWait" in r, s = p ? _i(l4(r.maxWait) || 0, t) : s, m = "trailing" in r ? !!r.trailing : m);
				function h(t) {
					var r = a, i = o;
					return a = o = n, d = t, c = e.apply(i, r);
				}
				function g(e) {
					var r = e - u, i = e - d;
					return u === n || r >= t || r < 0 || p && i >= s;
				}
				function _() {
					var e = ty();
					if (g(e)) return v(e);
					l = o1(_, function(e) {
						var n = e - u, r = e - d, i = t - n;
						return p ? K(i, s - r) : i;
					}(e));
				}
				function v(e) {
					return l = n, m && a ? h(e) : (a = o = n, c);
				}
				function y() {
					var e = ty(), r = g(e);
					if (a = arguments, o = this, u = e, r) {
						if (l === n) return function(e) {
							return d = e, l = o1(_, t), f ? h(e) : c;
						}(u);
						if (p) return tm(l), l = o1(_, t), h(u);
					}
					return l === n && (l = o1(_, t)), c;
				}
				return y.cancel = function() {
					l !== n && tm(l), d = 0, a = u = o = l = n;
				}, y.flush = function() {
					return l === n ? c : v(ty());
				}, y;
			}
			var ly = Y(function(e, t) {
				return iu(e, 1, t);
			}), uy = Y(function(e, t, n) {
				return iu(e, l4(t) || 0, n);
			});
			function dy(e, t) {
				if (typeof e != "function" || t != null && typeof t != "function") throw new fn(i);
				var n = function() {
					var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
					if (a.has(i)) return a.get(i);
					var o = e.apply(this, r);
					return n.cache = a.set(i, o) || a, o;
				};
				return n.cache = new (dy.Cache || al)(), n;
			}
			dy.Cache = al;
			function fy(e) {
				if (typeof e != "function") throw new fn(i);
				return function() {
					var t = arguments;
					switch (t.length) {
						case 0: return !e.call(this);
						case 1: return !e.call(this, t[0]);
						case 2: return !e.call(this, t[0], t[1]);
						case 3: return !e.call(this, t[0], t[1], t[2]);
					}
					return !e.apply(this, t);
				};
			}
			var py = _p(function(e, t) {
				t = t.length == 1 && Z(t[0]) ? ma(t[0], go(X())) : ma(fu(t, 1), go(X()));
				var n = t.length;
				return Y(function(r) {
					for (var i = -1, a = K(r.length, n); ++i < a;) r[i] = t[i].call(this, r[i]);
					return oa(e, this, r);
				});
			}), my = Y(function(e, t) {
				return tg(e, 32, n, t, ls(t, pg(my)));
			}), hy = Y(function(e, t) {
				return tg(e, 64, n, t, ls(t, pg(hy)));
			}), gy = cg(function(e, t) {
				return tg(e, 256, n, n, n, t);
			});
			function _y(e, t) {
				return e === t || e !== e && t !== t;
			}
			var e2 = mh(rd), t2 = mh(function(e, t) {
				return e >= t;
			}), n2 = cd(function() {
				return arguments;
			}()) ? cd : function(e) {
				return p2(e) && V.call(e, "callee") && !U.call(e, "callee");
			}, Z = r.isArray, r2 = ea ? go(ea) : function(e) {
				return p2(e) && nd(e) == ae;
			};
			function i2(e) {
				return e != null && d2(e.length) && !l2(e);
			}
			function a2(e) {
				return p2(e) && i2(e);
			}
			var o2 = di || cb, s2 = ta ? go(ta) : function(e) {
				return p2(e) && nd(e) == y;
			};
			function c2(e) {
				if (!p2(e)) return !1;
				var t = nd(e);
				return t == b || t == ee || typeof e.message == "string" && typeof e.name == "string" && !g2(e);
			}
			function l2(e) {
				if (!f2(e)) return !1;
				var t = nd(e);
				return t == x || t == S || t == _ || t == D;
			}
			function u2(e) {
				return typeof e == "number" && e == Q(e);
			}
			function d2(e) {
				return typeof e == "number" && e > -1 && e % 1 == 0 && e <= c;
			}
			function f2(e) {
				var t = typeof e;
				return e != null && (t == "object" || t == "function");
			}
			function p2(e) {
				return typeof e == "object" && !!e;
			}
			var m2 = na ? go(na) : function(e) {
				return p2(e) && n_(e) == C;
			};
			function h2(e) {
				return typeof e == "number" || p2(e) && nd(e) == w;
			}
			function g2(e) {
				if (!p2(e) || nd(e) != E) return !1;
				var t = lr(e);
				if (t === null) return !0;
				var n = V.call(t, "constructor") && t.constructor;
				return typeof n == "function" && n instanceof n && gn.call(n) == nr;
			}
			var _2 = ra ? go(ra) : function(e) {
				return p2(e) && nd(e) == O;
			}, e4 = ia ? go(ia) : function(e) {
				return p2(e) && n_(e) == k;
			};
			function t4(e) {
				return typeof e == "string" || !Z(e) && p2(e) && nd(e) == A;
			}
			function n4(e) {
				return typeof e == "symbol" || p2(e) && nd(e) == ne;
			}
			var r4 = aa ? go(aa) : function(e) {
				return p2(e) && d2(e.length) && !!W[nd(e)];
			}, i4 = mh(gd), a4 = mh(function(e, t) {
				return e <= t;
			});
			function o4(e) {
				if (!e) return [];
				if (i2(e)) return t4(e) ? hs(e) : fm(e);
				if (fr && e[fr]) return function(e) {
					for (var t, n = []; !(t = e.next()).done;) n.push(t.value);
					return n;
				}(e[fr]());
				var t = n_(e);
				return (t == C ? ss : t == k ? us : m3)(e);
			}
			function s4(e) {
				return e ? (e = l4(e)) === s || e === -1e400 ? (e < 0 ? -1 : 1) * l : e === e ? e : 0 : e === 0 ? e : 0;
			}
			function Q(e) {
				var t = s4(e), n = t % 1;
				return t === t ? n ? t - n : t : 0;
			}
			function c4(e) {
				return e ? tu(Q(e), 0, d) : 0;
			}
			function l4(e) {
				if (typeof e == "number") return e;
				if (n4(e)) return u;
				if (f2(e)) {
					var t = typeof e.valueOf == "function" ? e.valueOf() : e;
					e = f2(t) ? t + "" : t;
				}
				if (typeof e != "string") return e === 0 ? e : +e;
				e = ho(e);
				var n = tn.test(e);
				return n || rn.test(e) ? ui(e.slice(2), n ? 2 : 8) : en.test(e) ? u : +e;
			}
			function u4(e) {
				return pm(e, o3(e));
			}
			function $(e) {
				return e == null ? "" : op(e);
			}
			var d4 = hm(function(e, t) {
				if (m_(t) || i2(t)) pm(t, a3(t), e);
				else for (var n in t) V.call(t, n) && pl(e, n, t[n]);
			}), f4 = hm(function(e, t) {
				pm(t, o3(t), e);
			}), p4 = hm(function(e, t, n, r) {
				pm(t, o3(t), e, r);
			}), m4 = hm(function(e, t, n, r) {
				pm(t, a3(t), e, r);
			}), h4 = cg(eu), g4 = Y(function(e, t) {
				e = z(e);
				var r = -1, i = t.length, a = i > 2 ? t[2] : n;
				for (a && u_(t[0], t[1], a) && (i = 1); ++r < i;) for (var o = t[r], s = o3(o), c = -1, l = s.length; ++c < l;) {
					var u = s[c], d = e[u];
					(d === n || _y(d, mn[u]) && !V.call(e, u)) && (e[u] = o[u]);
				}
				return e;
			}), _4 = Y(function(e) {
				return e.push(n, rg), oa(c3, n, e);
			});
			function e3(e, t, r) {
				var i = e == null ? n : ed(e, t);
				return i === n ? r : i;
			}
			function t3(e, t) {
				return e != null && i_(e, t, ad);
			}
			var n3 = ch(function(e, t, n) {
				t != null && typeof t.toString != "function" && (t = tr.call(t)), e[t] = n;
			}, u6(p6)), r3 = ch(function(e, t, n) {
				t != null && typeof t.toString != "function" && (t = tr.call(t)), V.call(e, t) ? e[t].push(n) : e[t] = [n];
			}, X), i3 = Y(sd);
			function a3(e) {
				return i2(e) ? cl(e) : md(e);
			}
			function o3(e) {
				return i2(e) ? cl(e, !0) : hd(e);
			}
			var s3 = hm(function(e, t, n) {
				nf(e, t, n);
			}), c3 = hm(function(e, t, n, r) {
				nf(e, t, n, r);
			}), l3 = cg(function(e, t) {
				var n = {};
				if (e == null) return n;
				var r = !1;
				t = ma(t, function(t) {
					return t = gp(t, e), r ||= t.length > 1, t;
				}), pm(e, ug(e), n), r && (n = nu(n, 7, ig));
				for (var i = t.length; i--;) cp(n, t[i]);
				return n;
			}), u3 = cg(function(e, t) {
				return e == null ? {} : function(e, t) {
					return sf(e, t, function(t, n) {
						return t3(e, n);
					});
				}(e, t);
			});
			function d3(e, t) {
				if (e == null) return {};
				var n = ma(ug(e), function(e) {
					return [e];
				});
				return t = X(t), sf(e, n, function(e, n) {
					return t(e, n[0]);
				});
			}
			var f3 = eg(a3), p3 = eg(o3);
			function m3(e) {
				return e == null ? [] : _o(e, a3(e));
			}
			var h3 = nh(function(e, t, n) {
				return t = t.toLowerCase(), e + (n ? g3(t) : t);
			});
			function g3(e) {
				return o6($(e).toLowerCase());
			}
			function _3(e) {
				return (e = $(e)) && e.replace(on, rs).replace(gr, "");
			}
			var e6 = nh(function(e, t, n) {
				return e + (n ? "-" : "") + t.toLowerCase();
			}), t6 = nh(function(e, t, n) {
				return e + (n ? " " : "") + t.toLowerCase();
			}), n6 = th("toLowerCase"), r6 = nh(function(e, t, n) {
				return e + (n ? "_" : "") + t.toLowerCase();
			}), i6 = nh(function(e, t, n) {
				return e + (n ? " " : "") + o6(t);
			}), a6 = nh(function(e, t, n) {
				return e + (n ? " " : "") + t.toUpperCase();
			}), o6 = th("toUpperCase");
			function s6(e, t, r) {
				return e = $(e), (t = r ? n : t) === n ? function(e) {
					return ni.test(e);
				}(e) ? e.match(ei) || [] : e.match(mt) || [] : e.match(t) || [];
			}
			var c6 = Y(function(e, t) {
				try {
					return oa(e, n, t);
				} catch (e) {
					return c2(e) ? e : new sn(e);
				}
			}), l6 = cg(function(e, t) {
				return ca(t, function(t) {
					t = f1(t), _l(e, t, iy(e[t], e));
				}), e;
			});
			function u6(e) {
				return function() {
					return e;
				};
			}
			var d6 = oh(), f6 = oh(!0);
			function p6(e) {
				return e;
			}
			function m6(e) {
				return pd(typeof e == "function" ? e : nu(e, 1));
			}
			var h6 = Y(function(e, t) {
				return function(n) {
					return sd(n, e, t);
				};
			}), g6 = Y(function(e, t) {
				return function(n) {
					return sd(e, n, t);
				};
			});
			function _6(e, t, n) {
				var r = a3(t), i = _u(t, r);
				n == null && (!f2(t) || !i.length && r.length) && (n = t, t = e, e = this, i = _u(t, a3(t)));
				var a = !(f2(n) && "chain" in n) || !!n.chain, o = l2(e);
				return ca(i, function(n) {
					var r = t[n];
					e[n] = r, o && (e.prototype[n] = function() {
						var t = this.__chain__;
						if (a || t) {
							var n = e(this.__wrapped__);
							return (n.__actions__ = fm(this.__actions__)).push({
								func: r,
								args: arguments,
								thisArg: e
							}), n.__chain__ = t, n;
						}
						return r.apply(e, ha([this.value()], arguments));
					});
				}), e;
			}
			function eb() {}
			var tb = uh(ma), nb = uh(ua), rb = uh(eo);
			function ib(e) {
				return d_(e) ? co(f1(e)) : function(e) {
					return function(t) {
						return ed(t, e);
					};
				}(e);
			}
			var ab = ph(), ob = ph(!0);
			function sb() {
				return [];
			}
			function cb() {
				return !1;
			}
			var lb = lh(function(e, t) {
				return e + t;
			}, 0), ub = gh("ceil"), db = lh(function(e, t) {
				return e / t;
			}, 1), fb = gh("floor"), pb = lh(function(e, t) {
				return e * t;
			}, 1), mb = gh("round"), hb = lh(function(e, t) {
				return e - t;
			}, 0);
			return q.after = function(e, t) {
				if (typeof t != "function") throw new fn(i);
				return e = Q(e), function() {
					if (--e < 1) return t.apply(this, arguments);
				};
			}, q.ary = ny, q.assign = d4, q.assignIn = f4, q.assignInWith = p4, q.assignWith = m4, q.at = h4, q.before = ry, q.bind = iy, q.bindAll = l6, q.bindKey = ay, q.castArray = function() {
				if (!arguments.length) return [];
				var e = arguments[0];
				return Z(e) ? e : [e];
			}, q.chain = av, q.chunk = function(e, t, i) {
				t = (i ? u_(e, t, i) : t === n) ? 1 : _i(Q(t), 0);
				var a = e == null ? 0 : e.length;
				if (!a || t < 1) return [];
				for (var o = 0, s = 0, c = r(oi(a / t)); o < a;) c[s++] = ep(e, o, o += t);
				return c;
			}, q.compact = function(e) {
				for (var t = -1, n = e == null ? 0 : e.length, r = 0, i = []; ++t < n;) {
					var a = e[t];
					a && (i[r++] = a);
				}
				return i;
			}, q.concat = function() {
				var e = arguments.length;
				if (!e) return [];
				for (var t = r(e - 1), n = arguments[0], i = e; i--;) t[i - 1] = arguments[i];
				return ha(Z(n) ? fm(n) : [n], fu(t, 1));
			}, q.cond = function(e) {
				var t = e == null ? 0 : e.length, n = X();
				return e = t ? ma(e, function(e) {
					if (typeof e[1] != "function") throw new fn(i);
					return [n(e[0]), e[1]];
				}) : [], Y(function(n) {
					for (var r = -1; ++r < t;) {
						var i = e[r];
						if (oa(i[0], this, n)) return oa(i[1], this, n);
					}
				});
			}, q.conforms = function(e) {
				return function(e) {
					var t = a3(e);
					return function(n) {
						return ru(n, e, t);
					};
				}(nu(e, 1));
			}, q.constant = u6, q.countBy = cv, q.create = function(e, t) {
				var n = el(e);
				return t == null ? n : gl(n, t);
			}, q.curry = oy, q.curryRight = sy, q.debounce = cy, q.defaults = g4, q.defaultsDeep = _4, q.defer = ly, q.delay = uy, q.difference = h1, q.differenceBy = g1, q.differenceWith = _1, q.drop = function(e, t, r) {
				var i = e == null ? 0 : e.length;
				return i ? (t = r || t === n ? 1 : Q(t), ep(e, t < 0 ? 0 : t, i)) : [];
			}, q.dropRight = function(e, t, r) {
				var i = e == null ? 0 : e.length;
				return i ? (t = r || t === n ? 1 : Q(t), t = i - t, ep(e, 0, t < 0 ? 0 : t)) : [];
			}, q.dropRightWhile = function(e, t) {
				return e && e.length ? up(e, X(t, 3), !0, !0) : [];
			}, q.dropWhile = function(e, t) {
				return e && e.length ? up(e, X(t, 3), !0) : [];
			}, q.fill = function(e, t, n, r) {
				var i = e == null ? 0 : e.length;
				return i ? (n && typeof n != "number" && u_(e, t, n) && (n = 0, r = i), uu(e, t, n, r)) : [];
			}, q.filter = function(e, t) {
				return (Z(e) ? da : du)(e, X(t, 3));
			}, q.flatMap = function(e, t) {
				return fu(gv(e, t), 1);
			}, q.flatMapDeep = function(e, t) {
				return fu(gv(e, t), s);
			}, q.flatMapDepth = function(e, t, r) {
				return r = r === n ? 1 : Q(r), fu(gv(e, t), r);
			}, q.flatten = n0, q.flattenDeep = function(e) {
				return e != null && e.length ? fu(e, s) : [];
			}, q.flattenDepth = function(e, t) {
				return e != null && e.length ? (t = t === n ? 1 : Q(t), fu(e, t)) : [];
			}, q.flip = function(e) {
				return tg(e, 512);
			}, q.flow = d6, q.flowRight = f6, q.fromPairs = function(e) {
				for (var t = -1, n = e == null ? 0 : e.length, r = {}; ++t < n;) {
					var i = e[t];
					_l(r, i[0], i[1]);
				}
				return r;
			}, q.functions = function(e) {
				return e == null ? [] : _u(e, a3(e));
			}, q.functionsIn = function(e) {
				return e == null ? [] : _u(e, o3(e));
			}, q.groupBy = pv, q.initial = function(e) {
				return e != null && e.length ? ep(e, 0, -1) : [];
			}, q.intersection = i0, q.intersectionBy = a0, q.intersectionWith = o0, q.invert = n3, q.invertBy = r3, q.invokeMap = mv, q.iteratee = m6, q.keyBy = hv, q.keys = a3, q.keysIn = o3, q.map = gv, q.mapKeys = function(e, t) {
				var n = {};
				return t = X(t, 3), hu(e, function(e, r, i) {
					_l(n, t(e, r, i), e);
				}), n;
			}, q.mapValues = function(e, t) {
				var n = {};
				return t = X(t, 3), hu(e, function(e, r, i) {
					_l(n, r, t(e, r, i));
				}), n;
			}, q.matches = function(e) {
				return ef(nu(e, 1));
			}, q.matchesProperty = function(e, t) {
				return tf(e, nu(t, 1));
			}, q.memoize = dy, q.merge = s3, q.mergeWith = c3, q.method = h6, q.methodOf = g6, q.mixin = _6, q.negate = fy, q.nthArg = function(e) {
				return e = Q(e), Y(function(t) {
					return af(t, e);
				});
			}, q.omit = l3, q.omitBy = function(e, t) {
				return d3(e, fy(X(t)));
			}, q.once = function(e) {
				return ry(2, e);
			}, q.orderBy = function(e, t, r, i) {
				return e == null ? [] : (Z(t) || (t = t == null ? [] : [t]), r = i ? n : r, Z(r) || (r = r == null ? [] : [r]), of(e, t, r));
			}, q.over = tb, q.overArgs = py, q.overEvery = nb, q.overSome = rb, q.partial = my, q.partialRight = hy, q.partition = _v, q.pick = u3, q.pickBy = d3, q.property = ib, q.propertyOf = function(e) {
				return function(t) {
					return e == null ? n : ed(e, t);
				};
			}, q.pull = c0, q.pullAll = l0, q.pullAllBy = function(e, t, n) {
				return e && e.length && t && t.length ? cf(e, t, X(n, 2)) : e;
			}, q.pullAllWith = function(e, t, r) {
				return e && e.length && t && t.length ? cf(e, t, n, r) : e;
			}, q.pullAt = u0, q.range = ab, q.rangeRight = ob, q.rearg = gy, q.reject = function(e, t) {
				return (Z(e) ? da : du)(e, fy(X(t, 3)));
			}, q.remove = function(e, t) {
				var n = [];
				if (!(e && e.length)) return n;
				var r = -1, i = [], a = e.length;
				for (t = X(t, 3); ++r < a;) {
					var o = e[r];
					t(o, r, e) && (n.push(o), i.push(r));
				}
				return lf(e, i), n;
			}, q.rest = function(e, t) {
				if (typeof e != "function") throw new fn(i);
				return t = t === n ? t : Q(t), Y(e, t);
			}, q.reverse = d0, q.sampleSize = function(e, t, r) {
				return t = (r ? u_(e, t, r) : t === n) ? 1 : Q(t), (Z(e) ? ul : pf)(e, t);
			}, q.set = function(e, t, n) {
				return e == null ? e : mf(e, t, n);
			}, q.setWith = function(e, t, r, i) {
				return i = typeof i == "function" ? i : n, e == null ? e : mf(e, t, r, i);
			}, q.shuffle = function(e) {
				return (Z(e) ? dl : _f)(e);
			}, q.slice = function(e, t, r) {
				var i = e == null ? 0 : e.length;
				return i ? (r && typeof r != "number" && u_(e, t, r) ? (t = 0, r = i) : (t = t == null ? 0 : Q(t), r = r === n ? i : Q(r)), ep(e, t, r)) : [];
			}, q.sortBy = ey, q.sortedUniq = function(e) {
				return e && e.length ? ip(e) : [];
			}, q.sortedUniqBy = function(e, t) {
				return e && e.length ? ip(e, X(t, 2)) : [];
			}, q.split = function(e, t, r) {
				return r && typeof r != "number" && u_(e, t, r) && (t = r = n), (r = r === n ? d : r >>> 0) ? (e = $(e)) && (typeof t == "string" || t != null && !_2(t)) && !(t = op(t)) && os(e) ? em(hs(e), 0, r) : e.split(t, r) : [];
			}, q.spread = function(e, t) {
				if (typeof e != "function") throw new fn(i);
				return t = t == null ? 0 : _i(Q(t), 0), Y(function(n) {
					var r = n[t], i = em(n, 0, t);
					return r && ha(i, r), oa(e, this, i);
				});
			}, q.tail = function(e) {
				var t = e == null ? 0 : e.length;
				return t ? ep(e, 1, t) : [];
			}, q.take = function(e, t, r) {
				return e && e.length ? (t = r || t === n ? 1 : Q(t), ep(e, 0, t < 0 ? 0 : t)) : [];
			}, q.takeRight = function(e, t, r) {
				var i = e == null ? 0 : e.length;
				return i ? (t = r || t === n ? 1 : Q(t), t = i - t, ep(e, t < 0 ? 0 : t, i)) : [];
			}, q.takeRightWhile = function(e, t) {
				return e && e.length ? up(e, X(t, 3), !1, !0) : [];
			}, q.takeWhile = function(e, t) {
				return e && e.length ? up(e, X(t, 3)) : [];
			}, q.tap = function(e, t) {
				return t(e), e;
			}, q.throttle = function(e, t, n) {
				var r = !0, a = !0;
				if (typeof e != "function") throw new fn(i);
				return f2(n) && (r = "leading" in n ? !!n.leading : r, a = "trailing" in n ? !!n.trailing : a), cy(e, t, {
					leading: r,
					maxWait: t,
					trailing: a
				});
			}, q.thru = ov, q.toArray = o4, q.toPairs = f3, q.toPairsIn = p3, q.toPath = function(e) {
				return Z(e) ? ma(e, f1) : n4(e) ? [e] : fm(d1($(e)));
			}, q.toPlainObject = u4, q.transform = function(e, t, n) {
				var r = Z(e), i = r || o2(e) || r4(e);
				if (t = X(t, 4), n == null) {
					var a = e && e.constructor;
					n = i ? r ? new a() : [] : f2(e) && l2(a) ? el(lr(e)) : {};
				}
				return (i ? ca : hu)(e, function(e, r, i) {
					return t(n, e, r, i);
				}), n;
			}, q.unary = function(e) {
				return ny(e, 1);
			}, q.union = f0, q.unionBy = p0, q.unionWith = m0, q.uniq = function(e) {
				return e && e.length ? sp(e) : [];
			}, q.uniqBy = function(e, t) {
				return e && e.length ? sp(e, X(t, 2)) : [];
			}, q.uniqWith = function(e, t) {
				return t = typeof t == "function" ? t : n, e && e.length ? sp(e, n, t) : [];
			}, q.unset = function(e, t) {
				return e == null || cp(e, t);
			}, q.unzip = h0, q.unzipWith = g0, q.update = function(e, t, n) {
				return e == null ? e : lp(e, t, hp(n));
			}, q.updateWith = function(e, t, r, i) {
				return i = typeof i == "function" ? i : n, e == null ? e : lp(e, t, hp(r), i);
			}, q.values = m3, q.valuesIn = function(e) {
				return e == null ? [] : _o(e, o3(e));
			}, q.without = _0, q.words = s6, q.wrap = function(e, t) {
				return my(hp(t), e);
			}, q.xor = ev, q.xorBy = tv, q.xorWith = nv, q.zip = rv, q.zipObject = function(e, t) {
				return pp(e || [], t || [], pl);
			}, q.zipObjectDeep = function(e, t) {
				return pp(e || [], t || [], mf);
			}, q.zipWith = iv, q.entries = f3, q.entriesIn = p3, q.extend = f4, q.extendWith = p4, _6(q, q), q.add = lb, q.attempt = c6, q.camelCase = h3, q.capitalize = g3, q.ceil = ub, q.clamp = function(e, t, r) {
				return r === n && (r = t, t = n), r !== n && (r = l4(r), r = r === r ? r : 0), t !== n && (t = l4(t), t = t === t ? t : 0), tu(l4(e), t, r);
			}, q.clone = function(e) {
				return nu(e, 4);
			}, q.cloneDeep = function(e) {
				return nu(e, 5);
			}, q.cloneDeepWith = function(e, t) {
				return t = typeof t == "function" ? t : n, nu(e, 5, t);
			}, q.cloneWith = function(e, t) {
				return t = typeof t == "function" ? t : n, nu(e, 4, t);
			}, q.conformsTo = function(e, t) {
				return t == null || ru(e, t, a3(t));
			}, q.deburr = _3, q.defaultTo = function(e, t) {
				return e == null || e !== e ? t : e;
			}, q.divide = db, q.endsWith = function(e, t, r) {
				e = $(e), t = op(t);
				var i = e.length;
				r = r === n ? i : tu(Q(r), 0, i);
				var a = r;
				return (r -= t.length) >= 0 && e.slice(r, a) == t;
			}, q.eq = _y, q.escape = function(e) {
				return (e = $(e)) && et.test(e) ? e.replace(ge, is) : e;
			}, q.escapeRegExp = function(e) {
				return (e = $(e)) && ct.test(e) ? e.replace(st, "\\$&") : e;
			}, q.every = function(e, t, r) {
				var i = Z(e) ? ua : cu;
				return r && u_(e, t, r) && (t = n), i(e, X(t, 3));
			}, q.find = lv, q.findIndex = e0, q.findKey = function(e, t) {
				return no(e, X(t, 3), hu);
			}, q.findLast = uv, q.findLastIndex = t0, q.findLastKey = function(e, t) {
				return no(e, X(t, 3), gu);
			}, q.floor = fb, q.forEach = dv, q.forEachRight = fv, q.forIn = function(e, t) {
				return e == null ? e : pu(e, X(t, 3), o3);
			}, q.forInRight = function(e, t) {
				return e == null ? e : mu(e, X(t, 3), o3);
			}, q.forOwn = function(e, t) {
				return e && hu(e, X(t, 3));
			}, q.forOwnRight = function(e, t) {
				return e && gu(e, X(t, 3));
			}, q.get = e3, q.gt = e2, q.gte = t2, q.has = function(e, t) {
				return e != null && i_(e, t, id);
			}, q.hasIn = t3, q.head = r0, q.identity = p6, q.includes = function(e, t, n, r) {
				e = i2(e) ? e : m3(e), n = n && !r ? Q(n) : 0;
				var i = e.length;
				return n < 0 && (n = _i(i + n, 0)), t4(e) ? n <= i && e.indexOf(t, n) > -1 : !!i && io(e, t, n) > -1;
			}, q.indexOf = function(e, t, n) {
				var r = e == null ? 0 : e.length;
				if (!r) return -1;
				var i = n == null ? 0 : Q(n);
				return i < 0 && (i = _i(r + i, 0)), io(e, t, i);
			}, q.inRange = function(e, t, r) {
				return t = s4(t), r === n ? (r = t, t = 0) : r = s4(r), e = l4(e), function(e, t, n) {
					return e >= K(t, n) && e < _i(t, n);
				}(e, t, r);
			}, q.invoke = i3, q.isArguments = n2, q.isArray = Z, q.isArrayBuffer = r2, q.isArrayLike = i2, q.isArrayLikeObject = a2, q.isBoolean = function(e) {
				return e === !0 || e === !1 || p2(e) && nd(e) == v;
			}, q.isBuffer = o2, q.isDate = s2, q.isElement = function(e) {
				return p2(e) && e.nodeType === 1 && !g2(e);
			}, q.isEmpty = function(e) {
				if (e == null) return !0;
				if (i2(e) && (Z(e) || typeof e == "string" || typeof e.splice == "function" || o2(e) || r4(e) || n2(e))) return !e.length;
				var t = n_(e);
				if (t == C || t == k) return !e.size;
				if (m_(e)) return !md(e).length;
				for (var n in e) if (V.call(e, n)) return !1;
				return !0;
			}, q.isEqual = function(e, t) {
				return ld(e, t);
			}, q.isEqualWith = function(e, t, r) {
				r = typeof r == "function" ? r : n;
				var i = r ? r(e, t) : n;
				return i === n ? ld(e, t, n, r) : !!i;
			}, q.isError = c2, q.isFinite = function(e) {
				return typeof e == "number" && fi(e);
			}, q.isFunction = l2, q.isInteger = u2, q.isLength = d2, q.isMap = m2, q.isMatch = function(e, t) {
				return e === t || dd(e, t, hg(t));
			}, q.isMatchWith = function(e, t, r) {
				return r = typeof r == "function" ? r : n, dd(e, t, hg(t), r);
			}, q.isNaN = function(e) {
				return h2(e) && e != +e;
			}, q.isNative = function(e) {
				if (p_(e)) throw new sn("Unsupported core-js use. Try https://npms.io/search?q=ponyfill.");
				return fd(e);
			}, q.isNil = function(e) {
				return e == null;
			}, q.isNull = function(e) {
				return e === null;
			}, q.isNumber = h2, q.isObject = f2, q.isObjectLike = p2, q.isPlainObject = g2, q.isRegExp = _2, q.isSafeInteger = function(e) {
				return u2(e) && e >= -c && e <= c;
			}, q.isSet = e4, q.isString = t4, q.isSymbol = n4, q.isTypedArray = r4, q.isUndefined = function(e) {
				return e === n;
			}, q.isWeakMap = function(e) {
				return p2(e) && n_(e) == ie;
			}, q.isWeakSet = function(e) {
				return p2(e) && nd(e) == j;
			}, q.join = function(e, t) {
				return e == null ? "" : mi.call(e, t);
			}, q.kebabCase = e6, q.last = s0, q.lastIndexOf = function(e, t, r) {
				var i = e == null ? 0 : e.length;
				if (!i) return -1;
				var a = i;
				return r !== n && (a = Q(r), a = a < 0 ? _i(i + a, 0) : K(a, i - 1)), t === t ? ps(e, t, a) : ro(e, oo, a, !0);
			}, q.lowerCase = t6, q.lowerFirst = n6, q.lt = i4, q.lte = a4, q.max = function(e) {
				return e && e.length ? lu(e, p6, rd) : n;
			}, q.maxBy = function(e, t) {
				return e && e.length ? lu(e, X(t, 2), rd) : n;
			}, q.mean = function(e) {
				return so(e, p6);
			}, q.meanBy = function(e, t) {
				return so(e, X(t, 2));
			}, q.min = function(e) {
				return e && e.length ? lu(e, p6, gd) : n;
			}, q.minBy = function(e, t) {
				return e && e.length ? lu(e, X(t, 2), gd) : n;
			}, q.stubArray = sb, q.stubFalse = cb, q.stubObject = function() {
				return {};
			}, q.stubString = function() {
				return "";
			}, q.stubTrue = function() {
				return !0;
			}, q.multiply = pb, q.nth = function(e, t) {
				return e && e.length ? af(e, Q(t)) : n;
			}, q.noConflict = function() {
				return pi._ === this && (pi._ = rr), this;
			}, q.noop = eb, q.now = ty, q.pad = function(e, t, n) {
				e = $(e), t = Q(t);
				var r = t ? ms(e) : 0;
				if (!t || r >= t) return e;
				var i = (t - r) / 2;
				return dh(si(i), n) + e + dh(oi(i), n);
			}, q.padEnd = function(e, t, n) {
				e = $(e), t = Q(t);
				var r = t ? ms(e) : 0;
				return t && r < t ? e + dh(t - r, n) : e;
			}, q.padStart = function(e, t, n) {
				e = $(e), t = Q(t);
				var r = t ? ms(e) : 0;
				return t && r < t ? dh(t - r, n) + e : e;
			}, q.parseInt = function(e, t, n) {
				return n || t == null ? t = 0 : t &&= +t, lo($(e).replace(lt, ""), t || 0);
			}, q.random = function(e, t, r) {
				if (r && typeof r != "boolean" && u_(e, t, r) && (t = r = n), r === n && (typeof t == "boolean" ? (r = t, t = n) : typeof e == "boolean" && (r = e, e = n)), e === n && t === n ? (e = 0, t = 1) : (e = s4(e), t === n ? (t = e, e = 0) : t = s4(t)), e > t) {
					var i = e;
					e = t, t = i;
				}
				if (r || e % 1 || t % 1) {
					var a = fs();
					return K(e + a * (t - e + li("1e-" + ((a + "").length - 1))), t);
				}
				return uf(e, t);
			}, q.reduce = function(e, t, n) {
				var r = Z(e) ? ga : uo, i = arguments.length < 3;
				return r(e, X(t, 4), n, i, ou);
			}, q.reduceRight = function(e, t, n) {
				var r = Z(e) ? _a : uo, i = arguments.length < 3;
				return r(e, X(t, 4), n, i, su);
			}, q.repeat = function(e, t, r) {
				return t = (r ? u_(e, t, r) : t === n) ? 1 : Q(t), df($(e), t);
			}, q.replace = function() {
				var e = arguments, t = $(e[0]);
				return e.length < 3 ? t : t.replace(e[1], e[2]);
			}, q.result = function(e, t, r) {
				t = gp(t, e);
				var i = -1, a = t.length;
				for (a || (a = 1, e = n); ++i < a;) {
					var o = e == null ? n : e[f1(t[i])];
					o === n && (i = a, o = r), e = l2(o) ? o.call(e) : o;
				}
				return e;
			}, q.round = mb, q.runInContext = e, q.sample = function(e) {
				return (Z(e) ? ll : ff)(e);
			}, q.size = function(e) {
				if (e == null) return 0;
				if (i2(e)) return t4(e) ? ms(e) : e.length;
				var t = n_(e);
				return t == C || t == k ? e.size : md(e).length;
			}, q.snakeCase = r6, q.some = function(e, t, r) {
				var i = Z(e) ? eo : tp;
				return r && u_(e, t, r) && (t = n), i(e, X(t, 3));
			}, q.sortedIndex = function(e, t) {
				return np(e, t);
			}, q.sortedIndexBy = function(e, t, n) {
				return rp(e, t, X(n, 2));
			}, q.sortedIndexOf = function(e, t) {
				var n = e == null ? 0 : e.length;
				if (n) {
					var r = np(e, t);
					if (r < n && _y(e[r], t)) return r;
				}
				return -1;
			}, q.sortedLastIndex = function(e, t) {
				return np(e, t, !0);
			}, q.sortedLastIndexBy = function(e, t, n) {
				return rp(e, t, X(n, 2), !0);
			}, q.sortedLastIndexOf = function(e, t) {
				if (e != null && e.length) {
					var n = np(e, t, !0) - 1;
					if (_y(e[n], t)) return n;
				}
				return -1;
			}, q.startCase = i6, q.startsWith = function(e, t, n) {
				return e = $(e), n = n == null ? 0 : tu(Q(n), 0, e.length), t = op(t), e.slice(n, n + t.length) == t;
			}, q.subtract = hb, q.sum = function(e) {
				return e && e.length ? po(e, p6) : 0;
			}, q.sumBy = function(e, t) {
				return e && e.length ? po(e, X(t, 2)) : 0;
			}, q.template = function(e, t, r) {
				var i = q.templateSettings;
				r && u_(e, t, r) && (t = n), e = $(e), t = m4({}, t, i, ng);
				var a = m4({}, t.imports, i.imports, ng), o = a3(a), s = _o(a, o);
				ca(o, function(e) {
					if (ht.test(e)) throw new sn("Invalid `imports` option passed into `_.template`");
				});
				var c, l, u = 0, d = t.interpolate || L, f = "__p += '", p = un((t.escape || L).source + "|" + d.source + "|" + (d === rt ? gt : L).source + "|" + (t.evaluate || L).source + "|$", "g"), m = "//# sourceURL=" + (V.call(t, "sourceURL") ? (t.sourceURL + "").replace(/\s/g, " ") : "lodash.templateSources[" + ++ii + "]") + "\n";
				e.replace(p, function(t, n, r, i, a, o) {
					return r ||= i, f += e.slice(u, o).replace(R, as), n && (c = !0, f += "' +\n__e(" + n + ") +\n'"), a && (l = !0, f += "';\n" + a + ";\n__p += '"), r && (f += "' +\n((__t = (" + r + ")) == null ? '' : __t) +\n'"), u = o + t.length, t;
				}), f += "';\n";
				var h = V.call(t, "variable") && t.variable;
				if (!h) f = "with (obj) {\n" + f + "\n}\n";
				else if (ht.test(h)) throw new sn("Invalid `variable` option passed into `_.template`");
				f = (l ? f.replace(F, "") : f).replace(pe, "$1").replace(me, "$1;"), f = "function(" + (h || "obj") + ") {\n" + (h ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (c ? ", __e = _.escape" : "") + (l ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + f + "return __p\n}";
				var g = c6(function() {
					return cn(o, m + "return " + f).apply(n, s);
				});
				if (g.source = f, c2(g)) throw g;
				return g;
			}, q.times = function(e, t) {
				if ((e = Q(e)) < 1 || e > c) return [];
				var n = d, r = K(e, d);
				t = X(t), e -= d;
				for (var i = mo(r, t); ++n < e;) t(n);
				return i;
			}, q.toFinite = s4, q.toInteger = Q, q.toLength = c4, q.toLower = function(e) {
				return $(e).toLowerCase();
			}, q.toNumber = l4, q.toSafeInteger = function(e) {
				return e ? tu(Q(e), -c, c) : e === 0 ? e : 0;
			}, q.toString = $, q.toUpper = function(e) {
				return $(e).toUpperCase();
			}, q.trim = function(e, t, r) {
				if ((e = $(e)) && (r || t === n)) return ho(e);
				if (!e || !(t = op(t))) return e;
				var i = hs(e), a = hs(t);
				return em(i, ts(i, a), ns(i, a) + 1).join("");
			}, q.trimEnd = function(e, t, r) {
				if ((e = $(e)) && (r || t === n)) return e.slice(0, gs(e) + 1);
				if (!e || !(t = op(t))) return e;
				var i = hs(e);
				return em(i, 0, ns(i, hs(t)) + 1).join("");
			}, q.trimStart = function(e, t, r) {
				if ((e = $(e)) && (r || t === n)) return e.replace(lt, "");
				if (!e || !(t = op(t))) return e;
				var i = hs(e);
				return em(i, ts(i, hs(t))).join("");
			}, q.truncate = function(e, t) {
				var r = 30, i = "...";
				if (f2(t)) {
					var a = "separator" in t ? t.separator : a;
					r = "length" in t ? Q(t.length) : r, i = "omission" in t ? op(t.omission) : i;
				}
				e = $(e);
				var o = e.length;
				if (os(e)) {
					var s = hs(e);
					o = s.length;
				}
				if (r >= o) return e;
				var c = r - ms(i);
				if (c < 1) return i;
				var l = s ? em(s, 0, c).join("") : e.slice(0, c);
				if (a === n) return l + i;
				if (s && (c += l.length - c), _2(a)) {
					if (e.slice(c).search(a)) {
						var u, d = l;
						for (a.global || (a = un(a.source, $(_t.exec(a)) + "g")), a.lastIndex = 0; u = a.exec(d);) var f = u.index;
						l = l.slice(0, f === n ? c : f);
					}
				} else if (e.indexOf(op(a), c) != c) {
					var p = l.lastIndexOf(a);
					p > -1 && (l = l.slice(0, p));
				}
				return l + i;
			}, q.unescape = function(e) {
				return (e = $(e)) && _e.test(e) ? e.replace(he, _s) : e;
			}, q.uniqueId = function(e) {
				var t = ++_n;
				return $(e) + t;
			}, q.upperCase = a6, q.upperFirst = o6, q.each = dv, q.eachRight = fv, q.first = r0, _6(q, function() {
				var e = {};
				return hu(q, function(t, n) {
					V.call(q.prototype, n) || (e[n] = t);
				}), e;
			}(), { chain: !1 }), q.VERSION = "4.18.1", ca([
				"bind",
				"bindKey",
				"curry",
				"curryRight",
				"partial",
				"partialRight"
			], function(e) {
				q[e].placeholder = q;
			}), ca(["drop", "take"], function(e, t) {
				J.prototype[e] = function(r) {
					r = r === n ? 1 : _i(Q(r), 0);
					var i = this.__filtered__ && !t ? new J(this) : this.clone();
					return i.__filtered__ ? i.__takeCount__ = K(r, i.__takeCount__) : i.__views__.push({
						size: K(r, d),
						type: e + (i.__dir__ < 0 ? "Right" : "")
					}), i;
				}, J.prototype[e + "Right"] = function(t) {
					return this.reverse()[e](t).reverse();
				};
			}), ca([
				"filter",
				"map",
				"takeWhile"
			], function(e, t) {
				var n = t + 1, r = n == 1 || n == 3;
				J.prototype[e] = function(e) {
					var t = this.clone();
					return t.__iteratees__.push({
						iteratee: X(e, 3),
						type: n
					}), t.__filtered__ = t.__filtered__ || r, t;
				};
			}), ca(["head", "last"], function(e, t) {
				var n = "take" + (t ? "Right" : "");
				J.prototype[e] = function() {
					return this[n](1).value()[0];
				};
			}), ca(["initial", "tail"], function(e, t) {
				var n = "drop" + (t ? "" : "Right");
				J.prototype[e] = function() {
					return this.__filtered__ ? new J(this) : this[n](1);
				};
			}), J.prototype.compact = function() {
				return this.filter(p6);
			}, J.prototype.find = function(e) {
				return this.filter(e).head();
			}, J.prototype.findLast = function(e) {
				return this.reverse().find(e);
			}, J.prototype.invokeMap = Y(function(e, t) {
				return typeof e == "function" ? new J(this) : this.map(function(n) {
					return sd(n, e, t);
				});
			}), J.prototype.reject = function(e) {
				return this.filter(fy(X(e)));
			}, J.prototype.slice = function(e, t) {
				e = Q(e);
				var r = this;
				return r.__filtered__ && (e > 0 || t < 0) ? new J(r) : (e < 0 ? r = r.takeRight(-e) : e && (r = r.drop(e)), t !== n && (t = Q(t), r = t < 0 ? r.dropRight(-t) : r.take(t - e)), r);
			}, J.prototype.takeRightWhile = function(e) {
				return this.reverse().takeWhile(e).reverse();
			}, J.prototype.toArray = function() {
				return this.take(d);
			}, hu(J.prototype, function(e, t) {
				var r = /^(?:filter|find|map|reject)|While$/.test(t), i = /^(?:head|last)$/.test(t), a = q[i ? "take" + (t == "last" ? "Right" : "") : t], o = i || /^find/.test(t);
				a && (q.prototype[t] = function() {
					var t = this.__wrapped__, s = i ? [1] : arguments, c = t instanceof J, l = s[0], u = c || Z(t), d = function(e) {
						var t = a.apply(q, ha([e], s));
						return i && f ? t[0] : t;
					};
					u && r && typeof l == "function" && l.length != 1 && (c = u = !1);
					var f = this.__chain__, p = !!this.__actions__.length, m = o && !f, h = c && !p;
					if (!o && u) {
						t = h ? t : new J(this);
						var g = e.apply(t, s);
						return g.__actions__.push({
							func: ov,
							args: [d],
							thisArg: n
						}), new nl(g, f);
					}
					return m && h ? e.apply(this, s) : (g = this.thru(d), m ? i ? g.value()[0] : g.value() : g);
				});
			}), ca([
				"pop",
				"push",
				"shift",
				"sort",
				"splice",
				"unshift"
			], function(e) {
				var t = pn[e], n = /^(?:push|sort|unshift)$/.test(e) ? "tap" : "thru", r = /^(?:pop|shift)$/.test(e);
				q.prototype[e] = function() {
					var e = arguments;
					if (r && !this.__chain__) {
						var i = this.value();
						return t.apply(Z(i) ? i : [], e);
					}
					return this[n](function(n) {
						return t.apply(Z(n) ? n : [], e);
					});
				};
			}), hu(J.prototype, function(e, t) {
				var n = q[t];
				if (n) {
					var r = n.name + "";
					V.call(lc, r) || (lc[r] = []), lc[r].push({
						name: t,
						func: n
					});
				}
			}), lc[sh(n, 2).name] = [{
				name: "wrapper",
				func: n
			}], J.prototype.clone = function() {
				var e = new J(this.__wrapped__);
				return e.__actions__ = fm(this.__actions__), e.__dir__ = this.__dir__, e.__filtered__ = this.__filtered__, e.__iteratees__ = fm(this.__iteratees__), e.__takeCount__ = this.__takeCount__, e.__views__ = fm(this.__views__), e;
			}, J.prototype.reverse = function() {
				if (this.__filtered__) {
					var e = new J(this);
					e.__dir__ = -1, e.__filtered__ = !0;
				} else e = this.clone(), e.__dir__ *= -1;
				return e;
			}, J.prototype.value = function() {
				var e = this.__wrapped__.value(), t = this.__dir__, n = Z(e), r = t < 0, i = n ? e.length : 0, a = r_(0, i, this.__views__), o = a.start, s = a.end, c = s - o, l = r ? s : o - 1, u = this.__iteratees__, d = u.length, f = 0, p = K(c, this.__takeCount__);
				if (!n || !r && i == c && p == c) return dp(e, this.__actions__);
				var m = [];
				e: for (; c-- && f < p;) {
					l += t;
					for (var h = -1, g = e[l]; ++h < d;) {
						var _ = u[h], v = _.iteratee, y = _.type, ee = v(g);
						if (y == 2) g = ee;
						else if (!ee) {
							if (y == 1) continue e;
							break e;
						}
					}
					m[f++] = g;
				}
				return m;
			}, q.prototype.at = sv, q.prototype.chain = function() {
				return av(this);
			}, q.prototype.commit = function() {
				return new nl(this.value(), this.__chain__);
			}, q.prototype.next = function() {
				this.__values__ === n && (this.__values__ = o4(this.value()));
				var e = this.__index__ >= this.__values__.length;
				return {
					done: e,
					value: e ? n : this.__values__[this.__index__++]
				};
			}, q.prototype.plant = function(e) {
				for (var t, r = this; r instanceof tl;) {
					var i = m1(r);
					i.__index__ = 0, i.__values__ = n, t ? a.__wrapped__ = i : t = i;
					var a = i;
					r = r.__wrapped__;
				}
				return a.__wrapped__ = e, t;
			}, q.prototype.reverse = function() {
				var e = this.__wrapped__;
				if (e instanceof J) {
					var t = e;
					return this.__actions__.length && (t = new J(this)), (t = t.reverse()).__actions__.push({
						func: ov,
						args: [d0],
						thisArg: n
					}), new nl(t, this.__chain__);
				}
				return this.thru(d0);
			}, q.prototype.toJSON = q.prototype.valueOf = q.prototype.value = function() {
				return dp(this.__wrapped__, this.__actions__);
			}, q.prototype.first = q.prototype.head, fr && (q.prototype[fr] = function() {
				return this;
			}), q;
		})();
		typeof r == "function" && typeof r.amd == "object" && r.amd ? (pi._ = ec, r(function() {
			return ec;
		})) : hi ? ((hi.exports = ec)._ = ec, mi._ = ec) : pi._ = ec;
	}).call(n);
})), hn = /* @__PURE__ */ it(mn(), 1), gn = /* @__PURE__ */ it(mn()), V = { class: "relative flex" }, _n = ["value"], er = ["value"], tr = /* @__PURE__ */ d({
	__name: "SelectControl",
	props: {
		value: {},
		options: {}
	},
	emits: ["change"],
	setup(t, { emit: n }) {
		let r = n;
		return (n, i) => (T(), o("div", V, [s("select", {
			class: "appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-800 h-10 pl-3 pr-6 rounded-lg flex-grow",
			value: t.value,
			onChange: i[0] ||= (e) => r("change", e.target.value)
		}, [(T(!0), o(e, null, O(t.options, (e) => (T(), o("option", {
			key: e.value,
			value: e.value
		}, j(e.label), 9, er))), 128))], 40, _n), i[1] ||= s("svg", {
			class: "shrink-0 text-gray-700 pointer-events-none absolute right-[11px] top-[15px]",
			xmlns: "http://www.w3.org/2000/svg",
			width: "10",
			height: "6",
			viewBox: "0 0 10 6"
		}, [s("path", {
			class: "fill-current shrink-0 text-gray-700 pointer-events-none absolute right-[11px] top-[15px]",
			d: "M8.292893.292893c.390525-.390524 1.023689-.390524 1.414214 0 .390524.390525.390524 1.023689 0 1.414214l-4 4c-.390525.390524-1.023689.390524-1.414214 0l-4-4c-.390524-.390525-.390524-1.023689 0-1.414214.390525-.390524 1.023689-.390524 1.414214 0L5 3.585786 8.292893.292893z"
		})], -1)]));
	}
}), nr = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, rr = /*#__PURE__*/ nr({
	components: { FmIcon: B },
	props: {
		type: {
			type: String,
			required: !1
		},
		active: {
			type: Boolean,
			default: !1
		}
	}
}, [["render", function(e, t, n, r, s, c) {
	let l = A("FmIcon");
	return T(), o("button", {
		type: "button",
		class: x(["rounded-lg cursor-pointer border h-9 min-w-9 px-2 flex items-center justify-center focus:outline-none focus:bg-gray-50 hover:bg-gray-50 dark:hover:bg-gray-700 dark:bg-gray-900", {
			"border-gray-200 dark:border-gray-700": !n.active,
			"border-primary-500 text-primary-500": n.active
		}])
	}, [k(e.$slots, "default"), n.type ? (T(), i(l, {
		key: 0,
		type: n.type,
		width: "16",
		height: "16"
	}, null, 8, ["type"])) : a("", !0)], 2);
}]]), ir = [];
for (let e = 0; e < 256; ++e) ir.push((e + 256).toString(16).slice(1));
function ar(e, t = 0) {
	return (ir[e[t + 0]] + ir[e[t + 1]] + ir[e[t + 2]] + ir[e[t + 3]] + "-" + ir[e[t + 4]] + ir[e[t + 5]] + "-" + ir[e[t + 6]] + ir[e[t + 7]] + "-" + ir[e[t + 8]] + ir[e[t + 9]] + "-" + ir[e[t + 10]] + ir[e[t + 11]] + ir[e[t + 12]] + ir[e[t + 13]] + ir[e[t + 14]] + ir[e[t + 15]]).toLowerCase();
}
// node_modules/uuid/dist/rng.js
var or = /* @__PURE__ */ new Uint8Array(16);
function sr(e, t, n) {
	e ||= {};
	let r = e.random ?? e.rng?.() ?? crypto.getRandomValues(or);
	if (r.length < 16) throw Error("Random bytes length must be >= 16");
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		if ((n ||= 0) < 0 || n + 16 > t.length) throw RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return ar(r);
}
// resources/js/helpers/csrf.ts
var cr = /* @__PURE__ */ it((/* @__PURE__ */ nt(((e, t) => {
	var n;
	(function() {
		var e = function(t) {
			if (!(this instanceof e)) return new e(t);
			if (this.version = 1, this.support = typeof File < "u" && typeof Blob < "u" && typeof FileList < "u" && (!!Blob.prototype.webkitSlice || !!Blob.prototype.mozSlice || !!Blob.prototype.slice || !1), !this.support) return !1;
			var n = this;
			n.files = [], n.defaults = {
				chunkSize: 1048576,
				forceChunkSize: !1,
				simultaneousUploads: 3,
				fileParameterName: "file",
				chunkNumberParameterName: "resumableChunkNumber",
				chunkSizeParameterName: "resumableChunkSize",
				currentChunkSizeParameterName: "resumableCurrentChunkSize",
				totalSizeParameterName: "resumableTotalSize",
				typeParameterName: "resumableType",
				identifierParameterName: "resumableIdentifier",
				fileNameParameterName: "resumableFilename",
				relativePathParameterName: "resumableRelativePath",
				totalChunksParameterName: "resumableTotalChunks",
				throttleProgressCallbacks: .5,
				query: {},
				headers: {},
				preprocess: null,
				method: "multipart",
				uploadMethod: "POST",
				testMethod: "GET",
				prioritizeFirstAndLastChunk: !1,
				target: "/",
				testTarget: null,
				parameterNamespace: "",
				testChunks: !0,
				generateUniqueIdentifier: null,
				getTarget: null,
				maxChunkRetries: 100,
				chunkRetryInterval: void 0,
				permanentErrors: [
					400,
					404,
					415,
					500,
					501
				],
				maxFiles: void 0,
				withCredentials: !1,
				xhrTimeout: 0,
				clearInput: !0,
				chunkFormat: "blob",
				setChunkTypeFromFile: !1,
				maxFilesErrorCallback: function(e, t) {
					var r = n.getOpt("maxFiles");
					alert("Please upload no more than " + r + " file" + (r === 1 ? "" : "s") + " at a time.");
				},
				minFileSize: 1,
				minFileSizeErrorCallback: function(e, t) {
					alert(e.fileName || e.name + " is too small, please upload files larger than " + r.formatSize(n.getOpt("minFileSize")) + ".");
				},
				maxFileSize: void 0,
				maxFileSizeErrorCallback: function(e, t) {
					alert(e.fileName || e.name + " is too large, please upload files less than " + r.formatSize(n.getOpt("maxFileSize")) + ".");
				},
				fileType: [],
				fileTypeErrorCallback: function(e, t) {
					alert(e.fileName || e.name + " has type not allowed, please upload files of type " + n.getOpt("fileType") + ".");
				}
			}, n.opts = t || {}, n.getOpt = function(t) {
				var n = this;
				if (t instanceof Array) {
					var i = {};
					return r.each(t, function(e) {
						i[e] = n.getOpt(e);
					}), i;
				}
				if (n instanceof f) {
					if (n.opts[t] !== void 0) return n.opts[t];
					n = n.fileObj;
				}
				if (n instanceof d) {
					if (n.opts[t] !== void 0) return n.opts[t];
					n = n.resumableObj;
				}
				if (n instanceof e) return n.opts[t] === void 0 ? n.defaults[t] : n.opts[t];
			}, n.events = [], n.on = function(e, t) {
				n.events.push(e.toLowerCase(), t);
			}, n.fire = function() {
				for (var e = [], t = 0; t < arguments.length; t++) e.push(arguments[t]);
				for (var r = e[0].toLowerCase(), t = 0; t <= n.events.length; t += 2) n.events[t] == r && n.events[t + 1].apply(n, e.slice(1)), n.events[t] == "catchall" && n.events[t + 1].apply(null, e);
				r == "fileerror" && n.fire("error", e[2], e[1]), r == "fileprogress" && n.fire("progress");
			};
			var r = {
				stopEvent: function(e) {
					e.stopPropagation(), e.preventDefault();
				},
				each: function(e, t) {
					if (e.length !== void 0) {
						for (var n = 0; n < e.length; n++) if (t(e[n]) === !1) return;
					} else for (n in e) if (t(n, e[n]) === !1) return;
				},
				generateUniqueIdentifier: function(e, t) {
					var r = n.getOpt("generateUniqueIdentifier");
					if (typeof r == "function") return r(e, t);
					var i = e.webkitRelativePath || e.fileName || e.name;
					return e.size + "-" + i.replace(/[^0-9a-zA-Z_-]/gim, "");
				},
				contains: function(e, t) {
					var n = !1;
					return r.each(e, function(e) {
						return e != t || (n = !0, !1);
					}), n;
				},
				formatSize: function(e) {
					return e < 1024 ? e + " bytes" : e < 1048576 ? (e / 1024).toFixed(0) + " KB" : e < 0x40000000 ? (e / 1024 / 1024).toFixed(1) + " MB" : (e / 1024 / 1024 / 1024).toFixed(1) + " GB";
				},
				getTarget: function(e, t) {
					var r = n.getOpt("target");
					if (e === "test" && n.getOpt("testTarget") && (r = n.getOpt("testTarget") === "/" ? n.getOpt("target") : n.getOpt("testTarget")), typeof r == "function") return r(t);
					var i = r.indexOf("?") < 0 ? "?" : "&", a = t.join("&");
					return r + i + a;
				}
			}, i = function(e) {
				r.stopEvent(e), e.dataTransfer && e.dataTransfer.items ? l(e.dataTransfer.items, e) : e.dataTransfer && e.dataTransfer.files && l(e.dataTransfer.files, e);
			}, a = function(e) {
				e.preventDefault();
			};
			function o(e, t, n, r) {
				var i;
				if (e.isFile) return e.file(function(e) {
					e.relativePath = t + e.name, n.push(e), r();
				});
				if (e.isDirectory ? i = e : e instanceof File && n.push(e), typeof e.webkitGetAsEntry == "function" && (i = e.webkitGetAsEntry()), i && i.isDirectory) return c(i, t + i.name + "/", n, r);
				typeof e.getAsFile == "function" && (e = e.getAsFile()) instanceof File && (e.relativePath = t + e.name, n.push(e)), r();
			}
			function s(e, t) {
				if (!e || e.length === 0) return t();
				e[0](function() {
					s(e.slice(1), t);
				});
			}
			function c(e, t, n, r) {
				e.createReader().readEntries(function(e) {
					if (!e.length) return r();
					s(e.map(function(e) {
						return o.bind(null, e, t, n);
					}), r);
				});
			}
			function l(e, t) {
				if (e.length) {
					n.fire("beforeAdd");
					var r = [];
					s(Array.prototype.map.call(e, function(e) {
						return o.bind(null, e, "", r);
					}), function() {
						r.length && u(r, t);
					});
				}
			}
			var u = function(e, t) {
				var i = 0, a = n.getOpt([
					"maxFiles",
					"minFileSize",
					"maxFileSize",
					"maxFilesErrorCallback",
					"minFileSizeErrorCallback",
					"maxFileSizeErrorCallback",
					"fileType",
					"fileTypeErrorCallback"
				]);
				if (a.maxFiles !== void 0 && a.maxFiles < e.length + n.files.length) {
					if (a.maxFiles === 1 && n.files.length === 1 && e.length === 1) n.removeFile(n.files[0]);
					else return a.maxFilesErrorCallback(e, i++), !1;
				}
				var o = [], s = [], c = e.length, l = function() {
					if (!--c) {
						if (!o.length && !s.length) return;
						window.setTimeout(function() {
							n.fire("filesAdded", o, s);
						}, 0);
					}
				};
				r.each(e, function(e) {
					var c = e.name;
					if (a.fileType.length > 0) {
						var u = !1;
						for (var f in a.fileType) {
							var p = "." + a.fileType[f];
							if (c.toLowerCase().indexOf(p.toLowerCase(), c.length - p.length) !== -1) {
								u = !0;
								break;
							}
						}
						if (!u) return a.fileTypeErrorCallback(e, i++), !1;
					}
					if (a.minFileSize !== void 0 && e.size < a.minFileSize) return a.minFileSizeErrorCallback(e, i++), !1;
					if (a.maxFileSize !== void 0 && e.size > a.maxFileSize) return a.maxFileSizeErrorCallback(e, i++), !1;
					function m(r) {
						n.getFromUniqueIdentifier(r) ? s.push(e) : (function() {
							e.uniqueIdentifier = r;
							var i = new d(n, e, r);
							n.files.push(i), o.push(i), i.container = t === void 0 ? null : t.srcElement, window.setTimeout(function() {
								n.fire("fileAdded", i, t);
							}, 0);
						})(), l();
					}
					var h = r.generateUniqueIdentifier(e, t);
					h && typeof h.then == "function" ? h.then(function(e) {
						m(e);
					}, function() {
						l();
					}) : m(h);
				});
			};
			function d(e, t, n) {
				var i = this;
				i.opts = {}, i.getOpt = e.getOpt, i._prevProgress = 0, i.resumableObj = e, i.file = t, i.fileName = t.fileName || t.name, i.size = t.size, i.relativePath = t.relativePath || t.webkitRelativePath || i.fileName, i.uniqueIdentifier = n, i._pause = !1, i.container = "";
				var a = n !== void 0, o = function(e, t) {
					switch (e) {
						case "progress":
							i.resumableObj.fire("fileProgress", i, t);
							break;
						case "error":
							i.abort(), a = !0, i.chunks = [], i.resumableObj.fire("fileError", i, t);
							break;
						case "success":
							if (a) return;
							i.resumableObj.fire("fileProgress", i), i.isComplete() && i.resumableObj.fire("fileSuccess", i, t);
							break;
						case "retry": i.resumableObj.fire("fileRetry", i);
					}
				};
				return i.chunks = [], i.abort = function() {
					var e = 0;
					r.each(i.chunks, function(t) {
						t.status() == "uploading" && (t.abort(), e++);
					}), e > 0 && i.resumableObj.fire("fileProgress", i);
				}, i.cancel = function() {
					var e = i.chunks;
					i.chunks = [], r.each(e, function(e) {
						e.status() == "uploading" && (e.abort(), i.resumableObj.uploadNextChunk());
					}), i.resumableObj.removeFile(i), i.resumableObj.fire("fileProgress", i);
				}, i.retry = function() {
					i.bootstrap();
					var e = !1;
					i.resumableObj.on("chunkingComplete", function() {
						e || i.resumableObj.upload(), e = !0;
					});
				}, i.bootstrap = function() {
					i.abort(), a = !1, i.chunks = [], i._prevProgress = 0;
					for (var e = i.getOpt("forceChunkSize") ? Math.ceil : Math.floor, t = Math.max(e(i.file.size / i.getOpt("chunkSize")), 1), n = 0; n < t; n++) {
						let e = n;
						window.setTimeout(function() {
							i.chunks.push(new f(i.resumableObj, i, e, o)), i.resumableObj.fire("chunkingProgress", i, e / t);
						}, 0);
					}
					window.setTimeout(function() {
						i.resumableObj.fire("chunkingComplete", i);
					}, 0);
				}, i.progress = function() {
					if (a) return 1;
					var e = 0, t = !1;
					return r.each(i.chunks, function(n) {
						n.status() == "error" && (t = !0), e += n.progress(!0);
					}), e = t || e > .99999 ? 1 : e, e = Math.max(i._prevProgress, e), i._prevProgress = e, e;
				}, i.isUploading = function() {
					var e = !1;
					return r.each(i.chunks, function(t) {
						if (t.status() == "uploading") return e = !0, !1;
					}), e;
				}, i.isComplete = function() {
					var e = !1;
					return r.each(i.chunks, function(t) {
						var n = t.status();
						if (n == "pending" || n == "uploading" || t.preprocessState === 1) return e = !0, !1;
					}), !e;
				}, i.pause = function(e) {
					i._pause = e === void 0 ? !i._pause : e;
				}, i.isPaused = function() {
					return i._pause;
				}, i.resumableObj.fire("chunkingStart", i), i.bootstrap(), this;
			}
			function f(e, t, n, i) {
				var a = this;
				a.opts = {}, a.getOpt = e.getOpt, a.resumableObj = e, a.fileObj = t, a.fileObjSize = t.size, a.fileObjType = t.file.type, a.offset = n, a.callback = i, a.lastProgressCallback = /* @__PURE__ */ new Date(), a.tested = !1, a.retries = 0, a.pendingRetry = !1, a.preprocessState = 0;
				var o = a.getOpt("chunkSize");
				return a.loaded = 0, a.startByte = a.offset * o, a.endByte = Math.min(a.fileObjSize, (a.offset + 1) * o), a.fileObjSize - a.endByte < o && !a.getOpt("forceChunkSize") && (a.endByte = a.fileObjSize), a.xhr = null, a.test = function() {
					a.xhr = new XMLHttpRequest();
					var e = function(e) {
						a.tested = !0;
						var t = a.status();
						t == "success" ? (a.callback(t, a.message()), a.resumableObj.uploadNextChunk()) : a.send();
					};
					a.xhr.addEventListener("load", e, !1), a.xhr.addEventListener("error", e, !1), a.xhr.addEventListener("timeout", e, !1);
					var t = [], n = a.getOpt("parameterNamespace"), i = a.getOpt("query");
					typeof i == "function" && (i = i(a.fileObj, a)), r.each(i, function(e, r) {
						t.push([encodeURIComponent(n + e), encodeURIComponent(r)].join("="));
					}), t = t.concat([
						["chunkNumberParameterName", a.offset + 1],
						["chunkSizeParameterName", a.getOpt("chunkSize")],
						["currentChunkSizeParameterName", a.endByte - a.startByte],
						["totalSizeParameterName", a.fileObjSize],
						["typeParameterName", a.fileObjType],
						["identifierParameterName", a.fileObj.uniqueIdentifier],
						["fileNameParameterName", a.fileObj.fileName],
						["relativePathParameterName", a.fileObj.relativePath],
						["totalChunksParameterName", a.fileObj.chunks.length]
					].filter(function(e) {
						return a.getOpt(e[0]);
					}).map(function(e) {
						return [n + a.getOpt(e[0]), encodeURIComponent(e[1])].join("=");
					})), a.xhr.open(a.getOpt("testMethod"), r.getTarget("test", t)), a.xhr.timeout = a.getOpt("xhrTimeout"), a.xhr.withCredentials = a.getOpt("withCredentials");
					var o = a.getOpt("headers");
					typeof o == "function" && (o = o(a.fileObj, a)), r.each(o, function(e, t) {
						a.xhr.setRequestHeader(e, t);
					}), a.xhr.send(null);
				}, a.preprocessFinished = function() {
					a.preprocessState = 2, a.send();
				}, a.send = function() {
					var e = a.getOpt("preprocess");
					if (typeof e == "function") switch (a.preprocessState) {
						case 0:
							a.preprocessState = 1, e(a);
							return;
						case 1: return;
					}
					if (a.getOpt("testChunks") && !a.tested) a.test();
					else {
						a.xhr = new XMLHttpRequest(), a.xhr.upload.addEventListener("progress", function(e) {
							/* @__PURE__ */ new Date() - a.lastProgressCallback > a.getOpt("throttleProgressCallbacks") * 1e3 && (a.callback("progress"), a.lastProgressCallback = /* @__PURE__ */ new Date()), a.loaded = e.loaded || 0;
						}, !1), a.loaded = 0, a.pendingRetry = !1, a.callback("progress");
						var t = function(e) {
							var t = a.status();
							if (t == "success" || t == "error") a.callback(t, a.message()), a.resumableObj.uploadNextChunk();
							else {
								a.callback("retry", a.message()), a.abort(), a.retries++;
								var n = a.getOpt("chunkRetryInterval");
								n === void 0 ? a.send() : (a.pendingRetry = !0, setTimeout(a.send, n));
							}
						};
						a.xhr.addEventListener("load", t, !1), a.xhr.addEventListener("error", t, !1), a.xhr.addEventListener("timeout", t, !1);
						var n = [
							["chunkNumberParameterName", a.offset + 1],
							["chunkSizeParameterName", a.getOpt("chunkSize")],
							["currentChunkSizeParameterName", a.endByte - a.startByte],
							["totalSizeParameterName", a.fileObjSize],
							["typeParameterName", a.fileObjType],
							["identifierParameterName", a.fileObj.uniqueIdentifier],
							["fileNameParameterName", a.fileObj.fileName],
							["relativePathParameterName", a.fileObj.relativePath],
							["totalChunksParameterName", a.fileObj.chunks.length]
						].filter(function(e) {
							return a.getOpt(e[0]);
						}).reduce(function(e, t) {
							return e[a.getOpt(t[0])] = t[1], e;
						}, {}), i = a.getOpt("query");
						typeof i == "function" && (i = i(a.fileObj, a)), r.each(i, function(e, t) {
							n[e] = t;
						});
						var o = a.fileObj.file.slice ? "slice" : a.fileObj.file.mozSlice ? "mozSlice" : a.fileObj.file.webkitSlice ? "webkitSlice" : "slice", s = a.fileObj.file[o](a.startByte, a.endByte, a.getOpt("setChunkTypeFromFile") ? a.fileObj.file.type : ""), c = null, l = [], u = a.getOpt("parameterNamespace");
						if (a.getOpt("method") === "octet") c = s, r.each(n, function(e, t) {
							l.push([encodeURIComponent(u + e), encodeURIComponent(t)].join("="));
						});
						else if (c = new FormData(), r.each(n, function(e, t) {
							c.append(u + e, t), l.push([encodeURIComponent(u + e), encodeURIComponent(t)].join("="));
						}), a.getOpt("chunkFormat") == "blob") c.append(u + a.getOpt("fileParameterName"), s, a.fileObj.fileName);
						else if (a.getOpt("chunkFormat") == "base64") {
							var d = new FileReader();
							d.onload = function(e) {
								c.append(u + a.getOpt("fileParameterName"), d.result), a.xhr.send(c);
							}, d.readAsDataURL(s);
						}
						var f = r.getTarget("upload", l), p = a.getOpt("uploadMethod");
						a.xhr.open(p, f), a.getOpt("method") === "octet" && a.xhr.setRequestHeader("Content-Type", "application/octet-stream"), a.xhr.timeout = a.getOpt("xhrTimeout"), a.xhr.withCredentials = a.getOpt("withCredentials");
						var m = a.getOpt("headers");
						typeof m == "function" && (m = m(a.fileObj, a)), r.each(m, function(e, t) {
							a.xhr.setRequestHeader(e, t);
						}), a.getOpt("chunkFormat") == "blob" && a.xhr.send(c);
					}
				}, a.abort = function() {
					a.xhr && a.xhr.abort(), a.xhr = null;
				}, a.status = function() {
					return a.pendingRetry ? "uploading" : a.xhr ? a.xhr.readyState < 4 ? "uploading" : a.xhr.status == 200 || a.xhr.status == 201 ? "success" : r.contains(a.getOpt("permanentErrors"), a.xhr.status) || a.retries >= a.getOpt("maxChunkRetries") ? "error" : (a.abort(), "pending") : "pending";
				}, a.message = function() {
					return a.xhr ? a.xhr.responseText : "";
				}, a.progress = function(e) {
					e === void 0 && (e = !1);
					var t = e ? (a.endByte - a.startByte) / a.fileObjSize : 1;
					if (a.pendingRetry) return 0;
					switch (a.xhr && a.xhr.status || (t *= .95), a.status()) {
						case "success":
						case "error": return +t;
						case "pending": return 0 * t;
						default: return a.loaded / (a.endByte - a.startByte) * t;
					}
				}, this;
			}
			return n.uploadNextChunk = function() {
				var e = !1;
				if (n.getOpt("prioritizeFirstAndLastChunk") && (r.each(n.files, function(t) {
					if (t.chunks.length && t.chunks[0].status() == "pending" && t.chunks[0].preprocessState === 0) return t.chunks[0].send(), e = !0, !1;
					if (t.chunks.length > 1 && t.chunks[t.chunks.length - 1].status() == "pending" && t.chunks[t.chunks.length - 1].preprocessState === 0) return t.chunks[t.chunks.length - 1].send(), e = !0, !1;
				}), e) || (r.each(n.files, function(t) {
					if (t.isPaused() === !1 && r.each(t.chunks, function(t) {
						if (t.status() == "pending" && t.preprocessState === 0) return t.send(), e = !0, !1;
					}), e) return !1;
				}), e)) return !0;
				var t = !1;
				return r.each(n.files, function(e) {
					if (!e.isComplete()) return t = !0, !1;
				}), t || n.fire("complete"), !1;
			}, n.assignBrowse = function(e, t) {
				e.length === void 0 && (e = [e]), r.each(e, function(e) {
					var r;
					e.tagName === "INPUT" && e.type === "file" ? r = e : ((r = document.createElement("input")).setAttribute("type", "file"), r.style.display = "none", e.addEventListener("click", function() {
						r.style.opacity = 0, r.style.display = "block", r.focus(), r.click(), r.style.display = "none";
					}, !1), e.appendChild(r));
					var i = n.getOpt("maxFiles");
					i === void 0 || i != 1 ? r.setAttribute("multiple", "multiple") : r.removeAttribute("multiple"), t ? r.setAttribute("webkitdirectory", "webkitdirectory") : r.removeAttribute("webkitdirectory");
					var a = n.getOpt("fileType");
					a !== void 0 && a.length >= 1 ? r.setAttribute("accept", a.map(function(e) {
						return "." + e;
					}).join(",")) : r.removeAttribute("accept"), r.addEventListener("change", function(e) {
						u(e.target.files, e), n.getOpt("clearInput") && (e.target.value = "");
					}, !1);
				});
			}, n.assignDrop = function(e) {
				e.length === void 0 && (e = [e]), r.each(e, function(e) {
					e.addEventListener("dragover", a, !1), e.addEventListener("dragenter", a, !1), e.addEventListener("drop", i, !1);
				});
			}, n.unAssignDrop = function(e) {
				e.length === void 0 && (e = [e]), r.each(e, function(e) {
					e.removeEventListener("dragover", a), e.removeEventListener("dragenter", a), e.removeEventListener("drop", i);
				});
			}, n.isUploading = function() {
				var e = !1;
				return r.each(n.files, function(t) {
					if (t.isUploading()) return e = !0, !1;
				}), e;
			}, n.upload = function() {
				if (!n.isUploading()) {
					n.fire("uploadStart");
					for (var e = 1; e <= n.getOpt("simultaneousUploads"); e++) n.uploadNextChunk();
				}
			}, n.pause = function() {
				r.each(n.files, function(e) {
					e.abort();
				}), n.fire("pause");
			}, n.cancel = function() {
				n.fire("beforeCancel");
				for (var e = n.files.length - 1; e >= 0; e--) n.files[e].cancel();
				n.fire("cancel");
			}, n.progress = function() {
				var e = 0, t = 0;
				return r.each(n.files, function(n) {
					e += n.progress() * n.size, t += n.size;
				}), t > 0 ? e / t : 0;
			}, n.addFile = function(e, t) {
				u([e], t);
			}, n.addFiles = function(e, t) {
				u(e, t);
			}, n.removeFile = function(e) {
				for (var t = n.files.length - 1; t >= 0; t--) n.files[t] === e && n.files.splice(t, 1);
			}, n.getFromUniqueIdentifier = function(e) {
				var t = !1;
				return r.each(n.files, function(n) {
					n.uniqueIdentifier == e && (t = n);
				}), t;
			}, n.getSize = function() {
				var e = 0;
				return r.each(n.files, function(t) {
					e += t.size;
				}), e;
			}, n.handleDropEvent = function(e) {
				i(e);
			}, n.handleChangeEvent = function(e) {
				u(e.target.files, e), e.target.value = "";
			}, n.updateQuery = function(e) {
				n.opts.query = e;
			}, this;
		};
		t === void 0 ? typeof n == "function" && n.amd ? n(function() {
			return e;
		}) : window.Resumable = e : t.exports = e;
	})();
})))(), 1);
function lr() {
	return document.head.querySelector("meta[name=\"csrf-token\"]")?.content ?? "";
}
// resources/js/constants/index.ts
var H = {
	DETAIL: "detail",
	SELECTED: "selected",
	QUEUE: "queue",
	CREATE_FOLDER: "create-folder",
	CROP: "crop",
	DELETE: "delete",
	RENAME: "rename"
}, U = {
	FILES: "files",
	FILE: "file",
	FOLDER: "folder"
}, ur = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var dr = Object.prototype.toString, fr = (e) => dr.call(e) === "[object Object]", pr = () => {}, mr = /* #__PURE__ */ function() {
	var e, t;
	return ur && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}();
function hr(...e) {
	if (e.length !== 1) return M(...e);
	let t = e[0];
	return typeof t == "function" ? te(u(() => ({
		get: t,
		set: pr
	}))) : D(t);
}
function gr(e, t) {
	function n(...n) {
		return new Promise((r, i) => {
			Promise.resolve(e(() => t.apply(this, n), {
				fn: t,
				thisArg: this,
				args: n
			})).then(r).catch(i);
		});
	}
	return "cancel" in e && Object.assign(n, {
		cancel: e.cancel,
		flush: e.flush,
		isPending: e.isPending
	}), n;
}
var _r = (e) => e();
function ei(e = _r, t = {}) {
	let { initialState: n = "active" } = t, r = hr(n === "active");
	return {
		isActive: re(r),
		pause: function() {
			r.value = !1;
		},
		resume: function() {
			r.value = !0;
		},
		eventFilter: (...t) => {
			r.value && e(...t);
		}
	};
}
function ti(e) {
	return Array.isArray(e) ? e : [e];
}
function ni(e, t, n = {}) {
	let { eventFilter: r = _r, ...i } = n;
	return ue(e, gr(r, t), i);
}
function ri(e, t, n = {}) {
	let { eventFilter: r, initialState: i = "active", ...a } = n, { eventFilter: o, pause: s, resume: c, isActive: l } = ei(r, { initialState: i });
	return {
		stop: ni(e, t, {
			...a,
			eventFilter: o
		}),
		pause: s,
		resume: c,
		isActive: l
	};
}
function ii(e, t = !0, n) {
	n || p() ? C(e, n) : t ? e() : b(e);
}
// node_modules/@vueuse/core/dist/index.js
var W = ur ? window : void 0;
ur && window.document, ur && window.navigator, ur && window.location;
function G(e) {
	let t = se(e);
	return t?.$el ?? t;
}
function ai(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = r(() => {
		let t = ti(se(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return function(e, t, n) {
		return ue(e, t, {
			...n,
			immediate: !0
		});
	}(() => [
		n.value?.map((e) => G(e)) ?? [W].filter((e) => e != null),
		ti(se(n.value ? e[1] : e[0])),
		ti(N(n.value ? e[2] : e[1])),
		se(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = fr(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
var oi = !1;
function si(e, t, n = {}) {
	let { window: r = W, ignore: i = [], capture: a = !0, detectIframe: o = !1, controls: s = !1 } = n;
	if (!r) return s ? {
		stop: pr,
		cancel: pr,
		trigger: pr
	} : pr;
	if (mr && !oi) {
		oi = !0;
		let e = { passive: !0 };
		Array.from(r.document.body.children).forEach((t) => t.addEventListener("click", pr, e)), r.document.documentElement.addEventListener("click", pr, e);
	}
	let c = !0, l = (e) => se(i).some((t) => {
		if (typeof t == "string") return Array.from(r.document.querySelectorAll(t)).some((t) => t === e.target || e.composedPath().includes(t));
		{
			let n = G(t);
			return n && (e.target === n || e.composedPath().includes(n));
		}
	}), u = (n) => {
		let r = G(e);
		n.target != null && (!(r instanceof Element) && function(e) {
			let t = se(e);
			return t && t.$.subTree.shapeFlag === 16;
		}(e) && function(e, t) {
			let n = se(e), r = n.$.subTree && n.$.subTree.children;
			return r == null || !Array.isArray(r) ? !1 : r.some((e) => e.el === t.target || t.composedPath().includes(e.el));
		}(e, n) || r && r !== n.target && !n.composedPath().includes(r) && ("detail" in n && n.detail === 0 && (c = !l(n)), c ? t(n) : c = !0));
	}, d = !1, f = [
		ai(r, "click", (e) => {
			d || (d = !0, setTimeout(() => {
				d = !1;
			}, 0), u(e));
		}, {
			passive: !0,
			capture: a
		}),
		ai(r, "pointerdown", (t) => {
			let n = G(e);
			c = !l(t) && !(!n || t.composedPath().includes(n));
		}, { passive: !0 }),
		o && ai(r, "blur", (n) => {
			setTimeout(() => {
				let i = G(e), a = r.document.activeElement;
				for (; a?.shadowRoot;) a = a.shadowRoot.activeElement;
				a?.tagName === "IFRAME" && !i?.contains(r.document.activeElement) && t(n);
			}, 0);
		}, { passive: !0 })
	].filter(Boolean), p = () => f.forEach((e) => e());
	return s ? {
		stop: p,
		cancel: () => {
			c = !1;
		},
		trigger: (e) => {
			c = !0, u(e), c = !1;
		}
	} : p;
}
function ci(...e) {
	let t, n, r = {};
	e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
	let { target: i = W, eventName: a = "keydown", passive: o = !1, dedupe: s = !1 } = r, c = function(e) {
		return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
	}(t);
	return ai(i, a, (e) => {
		e.repeat && se(s) || c(e) && n(e);
	}, o);
}
var li = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, ui = "__vueuse_ssr_handlers__", di = (ui in li || (li[ui] = li[ui] || {}), li[ui]);
function fi(e, t) {
	return di[e] || t;
}
function pi(e) {
	return e == null ? "any" : e instanceof Set ? "set" : e instanceof Map ? "map" : e instanceof Date ? "date" : typeof e == "boolean" ? "boolean" : typeof e == "string" ? "string" : typeof e == "object" ? "object" : Number.isNaN(e) ? "any" : "number";
}
var mi = {
	boolean: {
		read: (e) => e === "true",
		write: (e) => String(e)
	},
	object: {
		read: (e) => JSON.parse(e),
		write: (e) => JSON.stringify(e)
	},
	number: {
		read: (e) => Number.parseFloat(e),
		write: (e) => String(e)
	},
	any: {
		read: (e) => e,
		write: (e) => String(e)
	},
	string: {
		read: (e) => e,
		write: (e) => String(e)
	},
	map: {
		read: (e) => new Map(JSON.parse(e)),
		write: (e) => JSON.stringify(Array.from(e.entries()))
	},
	set: {
		read: (e) => new Set(JSON.parse(e)),
		write: (e) => JSON.stringify(Array.from(e))
	},
	date: {
		read: (e) => new Date(e),
		write: (e) => e.toISOString()
	}
}, hi = "vueuse-storage";
function gi(e, t, n, i = {}) {
	let { flush: a = "pre", deep: o = !0, listenToStorageChanges: s = !0, writeDefaults: c = !0, mergeDefaults: l = !1, shallow: u, window: d = W, eventFilter: f, onError: p = (e) => {
		console.error(e);
	}, initOnMounted: m } = i, h = (u ? ie : D)(typeof t == "function" ? t() : t), g = r(() => se(e));
	if (!n) try {
		n = fi("getDefaultStorage", () => W?.localStorage)();
	} catch (e) {
		p(e);
	}
	if (!n) return h;
	let _ = se(t), v = pi(_), y = i.serializer ?? mi[v], { pause: ee, resume: x } = ri(h, (e) => w(e), {
		flush: a,
		deep: o,
		eventFilter: f
	});
	ue(g, () => E(), { flush: a });
	let S = !1;
	d && s && (n instanceof Storage ? ai(d, "storage", (e) => {
		(!m || S) && E(e);
	}, { passive: !0 }) : ai(d, hi, (e) => {
		(!m || S) && function(e) {
			E(e.detail);
		}(e);
	})), m ? ii(() => {
		S = !0, E();
	}) : E();
	function C(e, t) {
		if (d) {
			let r = {
				key: g.value,
				oldValue: e,
				newValue: t,
				storageArea: n
			};
			d.dispatchEvent(n instanceof Storage ? new StorageEvent("storage", r) : new CustomEvent(hi, { detail: r }));
		}
	}
	function w(e) {
		try {
			let t = n.getItem(g.value);
			if (e == null) C(t, null), n.removeItem(g.value);
			else {
				let r = y.write(e);
				t !== r && (n.setItem(g.value, r), C(t, r));
			}
		} catch (e) {
			p(e);
		}
	}
	function T(e) {
		let t = e ? e.newValue : n.getItem(g.value);
		if (t == null) return c && _ != null && n.setItem(g.value, y.write(_)), _;
		if (!e && l) {
			let e = y.read(t);
			return typeof l == "function" ? l(e, _) : v === "object" && !Array.isArray(e) ? {
				..._,
				...e
			} : e;
		}
		return typeof t == "string" ? y.read(t) : t;
	}
	function E(e) {
		if (!(e && e.storageArea !== n)) {
			if (e && e.key == null) h.value = _;
			else if (!(e && e.key !== g.value)) {
				ee();
				try {
					let t = y.write(h.value);
					(e === void 0 || e?.newValue !== t) && (h.value = T(e));
				} catch (e) {
					p(e);
				} finally {
					e ? b(x) : x();
				}
			}
		}
	}
	return h;
}
function _i(e, t, n = {}) {
	let { window: r = W } = n;
	return gi(e, t, r?.localStorage, n);
}
// resources/js/stores/browser.ts
function K(e) {
	return e;
}
var ea = "/nova-vendor/nova-file-manager", ta = function(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = g();
		return (n ||= o ? _(ct, null) : null) && st(n), (n = ot)._s.has(e) || (i ? fn(e, t, r, n) : dn(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}("nova-filemanager/browser", () => {
	let e = D(!1), t = D(!1), n = D(!1), i = D(!1), a = D(!1), o = D(!0), s = D(!0), c = D(1), l = D(10), u = D("/"), d = D(""), f = D(""), p = D(""), m = _i("pinia/nova-file-manager/browser/disk", ""), h = D([]), g = D([]), _ = D([]), v = D(0), y = D(null), ee = D((0, hn.range)(10, 50, 10)), b = D([
		{
			value: "",
			label: K("Sort by")
		},
		{
			value: "date",
			label: K("Date Asc")
		},
		{
			value: "date-desc",
			label: K("Date Desc")
		},
		{
			value: "name",
			label: K("Name Asc")
		},
		{
			value: "name-desc",
			label: K("Name Desc")
		},
		{
			value: "size",
			label: K("Size Asc")
		},
		{
			value: "size-desc",
			label: K("Size Desc")
		}
	]), x = D([]), S = D([]), C = D({}), w = D(52428800);
	function T(e) {
		let t = y.value?.resourceName;
		return t ? `${e}/${encodeURIComponent(t)}` : e;
	}
	function E() {
		if (!y.value) return {};
		let e = {
			fieldMode: "1",
			attribute: y.value.attribute
		};
		return y.value.resourceId !== null && y.value.resourceId !== void 0 && y.value.resourceId !== "" && (e.resourceId = String(y.value.resourceId)), y.value.wrapper && (e.wrapper = y.value.wrapper), e;
	}
	function te(e, t = null) {
		g.value.push({
			id: function(e, t, n) {
				return crypto.randomUUID ? crypto.randomUUID() : sr(e, t, n);
			}(),
			name: e,
			payload: t
		});
	}
	function O(e) {
		g.value = g.value.filter((t) => t.name !== e);
	}
	function k() {
		g.value = [];
	}
	function A(e) {
		(0, hn.isEmpty)(h.value) ? h.value = [e] : h.value.push(e);
	}
	function ne(e) {
		h.value = h.value?.filter((t) => t.id !== e.id);
	}
	function re(e) {
		h.value = e;
	}
	function ie() {
		re([]);
	}
	function j(e) {
		return !!h.value?.find((t) => t.id === e.id);
	}
	function ae({ file: e }) {
		_.value.push({
			id: e.name,
			ratio: 0,
			status: null,
			file: e,
			isImage: e.type.includes("image") ?? !1
		});
	}
	function M() {
		_.value = [];
	}
	function oe({ id: e, ratio: n = 100, status: r = null }) {
		_.value = _.value.map((t) => t.id === e ? {
			...t,
			status: r,
			ratio: n
		} : t), _.value.reduce((e, t) => e && t.ratio === 100, !0) && _.value.length && setTimeout(async () => {
			O(H.QUEUE), M(), t.value = !1, await N();
		}, 1e3);
	}
	async function se() {
		n.value = !0;
		let e = y.value?.resourceName ? T(`${ea}/disks`) : `${ea}/disks/available`, t = new URLSearchParams(E()).toString(), r = await fetch(t ? `${e}?${t}` : e), i = await r.clone().json();
		r.ok ? (x.value = i, m.value ||= x.value[0]) : Nova.error(`${r.status}: ${i.message || "Something went wrong"}`), n.value = !1;
	}
	async function N() {
		e.value = !0;
		let t = {
			page: c.value,
			perPage: l.value,
			path: u.value,
			search: d.value,
			sort: f.value,
			disk: m.value,
			period: p.value,
			...E()
		};
		return await fetch(`${T(ea)}?${new URLSearchParams(t).toString()}`, {
			method: "GET",
			headers: {
				"X-CSRF-TOKEN": lr(),
				"X-Requested-With": "XMLHttpRequest",
				"Content-Type": "application/json"
			}
		}).then(async (e) => {
			let t = await e.clone().json();
			e.ok ? (c.value = t.pagination.current_page, m.value = t.disk, C.value = t) : Nova.error(`${e.status}: ${t.message || "Something went wrong"}`);
		}).finally((t) => (e.value = !1, t));
	}
	async function ce(t, n = "POST", r) {
		e.value = !0, t = T(t), r = {
			...r,
			...E()
		};
		let i = n === "GET" ? `${t}?${new URLSearchParams(r).toString()}` : t;
		return await fetch(i, {
			method: n,
			headers: {
				"X-CSRF-TOKEN": lr(),
				"X-Requested-With": "XMLHttpRequest",
				"Content-Type": "application/json"
			},
			body: n === "GET" ? null : JSON.stringify(r)
		}).then(async (e) => {
			let t = await e.clone().json();
			return e.ok ? (k(), N(), t.message && Nova.success(t.message)) : Nova.error(`${e.status}: ${t.message || "Something went wrong"}`), e;
		}).finally((t) => (e.value = !1, t));
	}
	return {
		init: async function() {
			(0, hn.isEmpty)(x.value) && await se(), (0, hn.isEmpty)(C.value) && await N();
		},
		isProcessing: r(() => e.value || t.value || n.value),
		loading: e,
		uploading: t,
		fetchingDisks: n,
		selecting: i,
		multiple: a,
		showFiles: s,
		showFolders: o,
		page: c,
		perPage: l,
		path: u,
		search: d,
		sort: f,
		period: p,
		disk: m,
		selection: h,
		modals: g,
		queue: _,
		selectionConfirms: v,
		context: y,
		setContext: function(e = null) {
			JSON.stringify(e) !== JSON.stringify(y.value) && (y.value = e, C.value = {}, x.value = [], u.value = "/", c.value = 1, h.value = []);
		},
		perPageOptions: ee,
		sorts: b,
		disks: x,
		periods: S,
		data: C,
		chunkSize: w,
		confirmSelection: function() {
			v.value++;
		},
		setPage: function(e) {
			c.value = e, N();
		},
		setPerPage: function(e) {
			l.value = e, c.value = 1, N();
		},
		setPath: function(e) {
			u.value = e, c.value = 1, N();
		},
		setSearch: function(e) {
			d.value = e, c.value = 1, N();
		},
		setSort: function(e) {
			f.value = e, N();
		},
		setDisk: function(e) {
			u.value = "/", c.value = 1, d.value = "", m.value = e, N();
		},
		setPeriod: function(e) {
			p.value = e, c.value = 1, N();
		},
		openModal: te,
		closeModal: function(e) {
			g.value = g.value.filter((t) => t.id !== e);
		},
		closeModalsByName: O,
		closeModals: k,
		select: A,
		unselect: ne,
		setSelection: re,
		clearSelection: ie,
		isSelected: j,
		toggleSelection: function(e) {
			j(e) ? ne(e) : (a.value || ie(), A(e));
		},
		queueFile: ae,
		clearQueue: M,
		updateQueue: oe,
		getDisks: se,
		fetchData: N,
		upload: function(e) {
			if (t.value) return;
			g.value.find((e) => e.name === H.QUEUE) || te(H.QUEUE), t.value = !0;
			let n = new cr.default({
				chunkSize: w.value,
				simultaneousUploads: 1,
				maxChunkRetries: 10,
				testChunks: !1,
				target: T(`${ea}/files/upload`),
				query: {
					path: u.value ?? "/",
					disk: m.value,
					...E()
				},
				headers: {
					Accept: "application/json",
					"X-CSRF-TOKEN": lr()
				}
			});
			e.forEach((e) => {
				n.addFile(e), ae({ file: e });
			}), n.on("fileAdded", () => n.upload()), n.on("fileSuccess", (e) => {
				oe({
					id: e.fileName,
					status: !0
				});
			}), n.on("fileProgress", (e) => {
				oe({
					id: e.fileName,
					ratio: Math.floor(e.progress(!1) * 100)
				});
			}), n.on("error", (e, t) => {
				console.log(e, t);
			}), n.on("fileError", (e, t) => {
				oe({
					id: e.fileName,
					status: !1
				}), Nova.error(JSON.parse(t).message);
			});
		},
		renameFile: async function(e, t) {
			return await ce("/nova-vendor/nova-file-manager/files/rename", "POST", {
				disk: m.value,
				from: e,
				to: t
			}).then((t) => {
				t.ok && (h.value = h.value.filter((t) => t.path !== e));
			});
		},
		deleteFiles: async function(e = []) {
			if (e.length !== 0) return await ce("/nova-vendor/nova-file-manager/files/delete", "POST", {
				disk: m.value,
				paths: e
			}).then((t) => {
				t.ok && (h.value = h.value.filter((t) => !e.includes(t.path)));
			});
		},
		unarchive: async function(e) {
			return await ce("/nova-vendor/nova-file-manager/files/unzip", "POST", {
				disk: m.value,
				path: e
			});
		},
		duplicate: async function(e) {
			return await ce("/nova-vendor/nova-file-manager/files/duplicate", "POST", {
				disk: m.value,
				path: e
			});
		},
		createFolder: async function(e) {
			return await ce("/nova-vendor/nova-file-manager/folders/create", "POST", {
				disk: m.value,
				path: e
			});
		},
		renameFolder: async function(e, t) {
			return await ce("/nova-vendor/nova-file-manager/folders/rename", "POST", {
				disk: m.value,
				from: e,
				to: t
			});
		},
		deleteFolder: async function(e) {
			return await ce("/nova-vendor/nova-file-manager/folders/delete", "POST", {
				disk: m.value,
				path: e
			});
		}
	};
}), na = /* @__PURE__ */ d({
	__name: "Dropdown",
	setup(e) {
		let t = D(!1), n = D();
		return si(n, () => t.value ? t.value = !1 : null), (e, r) => (T(), o("div", {
			class: "relative",
			ref_key: "target",
			ref: n
		}, [s("div", { onClick: r[0] ||= F(() => t.value = !t.value, ["prevent", "stop"]) }, [k(e.$slots, "trigger")]), s("div", {
			class: x(["absolute p-1 mt-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 z-20", { hidden: !t.value }]),
			style: {
				right: 0,
				top: "100%"
			}
		}, [k(e.$slots, "default")], 2)], 512));
	}
}), ra = { class: "flex items-center flex-wrap p-3 md:px-6 md:py-4 gap-2 border-b border-gray-200 dark:border-gray-700" }, ia = {
	class: "rounded-lg cursor-pointer h-9 min-w-9 px-2 flex items-center justify-center focus:outline-none bg-primary-500 hover:bg-primary-600 shadow text-white dark:text-gray-900 dark:ring-gray-600",
	for: "fileUpload"
}, aa = { class: "p-2 space-y-2 w-60" }, oa = { class: "relative" }, sa = ["placeholder", "aria-label"], ca = { class: "text-gray-900 dark:text-gray-200 font-medium" }, la = {
	key: 0,
	class: "text-gray-900 dark:text-gray-200 font-medium"
}, ua = { class: "text-gray-900 dark:text-gray-200 font-medium" }, da = {
	__name: "BrowserToolbar",
	emits: ["changeFile"],
	setup(t, { emit: n }) {
		let r = ta(), u = D(), d = n, f = gn.default.debounce((e) => r.setSearch(e), 300);
		function p(e) {
			d("changeFile", e);
		}
		return (t, n) => {
			let d = ne("tooltip");
			return T(), o("div", ra, [
				de((T(), o("label", ia, [s("input", {
					ref_key: "fileUpload",
					ref: u,
					id: "fileUpload",
					type: "file",
					class: "sr-only",
					multiple: "",
					onChange: p
				}, null, 544), l(B, {
					type: "upload",
					width: "16",
					height: "16"
				})])), [[d, t.__("Upload a file")]]),
				de(l(rr, {
					onClick: n[0] ||= F((e) => N(r).openModal(N(H).CREATE_FOLDER), ["prevent"]),
					type: "folder-add"
				}, null, 512), [[d, t.__("Create folder")]]),
				de(l(rr, {
					onClick: n[1] ||= F((e) => N(r).fetchData(), ["prevent"]),
					type: "refresh"
				}, null, 512), [[d, t.__("Refresh")]]),
				l(tr, {
					value: N(r).disk,
					onChange: n[2] ||= (e) => N(r).setDisk(e),
					options: N(r).disks.map((e) => ({
						label: e,
						value: e
					}))
				}, null, 8, ["value", "options"]),
				n[10] ||= s("div", { class: "flex-grow" }, null, -1),
				N(r).selection.length > 0 ? (T(), o(e, { key: 0 }, [
					de((T(), o("span", {
						onClick: n[3] ||= F(() => N(r).openModal(N(H).SELECTED), ["prevent"]),
						class: "cursor-pointer hover:text-primary-500 order-10 md:order-5"
					}, [c(" Selected " + j(N(r).selection.length) + " files ", 1)])), [[d, t.__("Open selected files modal")]]),
					de(l(rr, {
						class: "text-red-500 order-11 md:order-6",
						type: "trash",
						onClick: n[4] ||= F(() => N(r).openModal(N(H).DELETE, {
							type: N(U).FILES,
							[N(U).FILES]: N(r).selection
						}), ["prevent"])
					}, null, 512), [[d, t.__("Delete selected files")]]),
					N(r).selecting ? de((T(), i(rr, {
						key: 0,
						class: "text-green-500 order-12 md:order-7",
						type: "check",
						onClick: n[5] ||= F(() => N(r).confirmSelection(), ["prevent"])
					}, null, 512)), [[d, t.__("Confirm selection")]]) : a("", !0)
				], 64)) : a("", !0),
				l(na, { class: "order-9 md:order-8" }, {
					trigger: P(() => [de(l(rr, {
						type: "filter",
						active: !!(N(r).search || N(r).sort || N(r).period)
					}, null, 8, ["active"]), [[d, t.__("Filters")]])]),
					default: P(() => [s("div", aa, [
						s("div", oa, [s("input", {
							ref: "input",
							type: "text",
							class: "appearance-none w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-800 h-10 px-3 rounded-lg",
							placeholder: t.__("Search"),
							"aria-label": t.__("Search"),
							spellcheck: "false",
							onInput: n[6] ||= (e) => N(f)(e.target.value)
						}, null, 40, sa)]),
						s("p", ca, j(t.__("Per page")), 1),
						l(tr, {
							options: N(r).perPageOptions.map((e) => ({
								label: e,
								value: e
							})),
							value: N(r).perPage,
							onChange: n[7] ||= (e) => N(r).setPerPage(e)
						}, null, 8, ["options", "value"]),
						N(r).periods?.length ? (T(), o("p", la, j(t.__("Period")), 1)) : a("", !0),
						N(r).periods?.length ? (T(), i(tr, {
							key: 1,
							options: N(r).periods,
							value: N(r).period,
							onChange: n[8] ||= (e) => N(r).setPeriod(e)
						}, null, 8, ["options", "value"])) : a("", !0),
						s("p", ua, j(t.__("Sort by")), 1),
						N(r).sorts ? (T(), i(tr, {
							key: 2,
							options: N(r).sorts,
							value: N(r).sort,
							onChange: n[9] ||= (e) => N(r).setSort(e)
						}, null, 8, ["options", "value"])) : a("", !0)
					])]),
					_: 1
				})
			]);
		};
	}
}, fa = { class: "flex items-center pt-4" }, pa = { class: "flex text-sm" }, ma = [
	"disabled",
	"dusk",
	"onClick"
], ha = { class: "hidden md:flex items-center justify-center text-xs px-4 ml-auto" }, ga = {
	__name: "BrowserPagination",
	setup(t) {
		let n = ta(), i = r(() => n.data?.pagination);
		function c(e) {
			n.setPage(e);
		}
		let l = r(() => i.total > 0 ? `${i.from}-${i.to} of ${i.total}` : "");
		return (t, n) => (T(), o("nav", fa, [s("div", pa, [
			s("button", {
				class: x(["hidden md:flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-xl h-9 min-w-9 px-2 focus:outline-none focus:bg-gray-50 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-500 mr-1", { disabled: i.value.current_page <= 1 }]),
				rel: "prev",
				dusk: "previous",
				onClick: n[0] ||= F((e) => c(i.value.current_page - 1), ["prevent"])
			}, " ‹ ", 2),
			(T(!0), o(e, null, O(i.value.links, (t) => (T(), o(e, { key: t.label }, [!isNaN(t.label) || t.label === "..." ? (T(), o("button", {
				key: 0,
				class: x(["rounded-lg mr-1 border border-gray-200 dark:border-gray-700 h-9 min-w-9 px-2 focus:outline-none focus:bg-gray-50 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-500", { "bg-gray-50 dark:bg-gray-700": t.active }]),
				disabled: t.label === "..." || t.active,
				dusk: `page:${t.label}`,
				onClick: F((e) => t.label === "..." || t.active ? null : c(t.label), ["prevent"])
			}, j(t.label), 11, ma)) : a("", !0)], 64))), 128)),
			s("button", {
				class: x([{ disabled: i.value.current_page >= i.value.last_page }, "hidden md:flex items-center justify-center rounded-lg mr-1 border border-gray-200 dark:border-gray-700 text-xl h-9 min-w-9 px-2 focus:outline-none focus:bg-gray-50 hover:bg-gray-50 dark:hover:bg-gray-700"]),
				rel: "next",
				dusk: "next",
				onClick: n[1] ||= F((e) => c(i.value.current_page + 1), ["prevent"])
			}, " › ", 2)
		]), s("span", ha, j(l.value), 1)]));
	}
}, _a = {
	dir: "folder",
	dirBack: "folder-remove",
	audio: "music-note",
	image: "photograph",
	pdf: "document",
	text: "document-text",
	video: "video-camera",
	archive: "archive"
};
// resources/js/helpers/truncate.ts
function eo(e, t, n = "...") {
	return e.slice(0, t) + (t < e.length ? n : "");
}
// resources/js/components/Elements/DropdownMenu.vue
var to = {}, no = { class: "flex items-center cursor-pointer px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800" }, ro = /*#__PURE__*/ nr(to, [["render", function(e, t) {
	return T(), o("div", no, [k(e.$slots, "default")]);
}]]), io = {
	key: 0,
	class: "absolute top-0 right-0 p-2 text-primary-500"
}, ao = ["src"], oo = { class: "w-full flex items-center mt-2" }, so = { class: "px-1 truncate text-gray-900 dark:text-gray-200 font-medium" }, co = { class: "cursor-pointer flex items-center justify-center w-7 h-7 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900" }, lo = { class: "w-full px-2 text-xs" }, uo = {
	__name: "BrowserFile",
	props: {
		file: {
			type: Object,
			required: !0
		},
		detailButton: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let t = ta(), n = e, u = r(() => t.isSelected(n.file));
		function d() {
			t.openModal(H.DETAIL, n.file);
		}
		function f() {
			t.openModal(H.CROP, n.file);
		}
		function p() {
			n.file.type === "archive" && t.unarchive(n.file.path);
		}
		function m() {
			t.duplicate(n.file.path);
		}
		function h() {
			t.openModal(H.RENAME, n.file);
		}
		function g() {
			t.openModal(H.DELETE, {
				type: U.FILE,
				[U.FILE]: n.file
			});
		}
		function _() {
			t.selecting ? (t.toggleSelection(n.file), !t.multiple && u.value && t.confirmSelection()) : d();
		}
		return (t, n) => (T(), o("div", {
			ref: "card",
			class: "w-full h-full relative flex flex-col justify-center cursor-pointer",
			onClick: F(_, ["prevent", "stop"])
		}, [
			s("div", { class: x(["relative aspect-square flex items-center p-1 md:p-2 justify-center w-full h-full overflow-hidden rounded-lg hover:opacity-75 dark:bg-gray-900 border-2", {
				"border-primary-500": u.value,
				"border-gray-200 dark:border-gray-700": !u.value
			}]) }, [
				u.value ? (T(), o("div", io, [l(B, {
					type: "check-circle",
					width: "22",
					height: "22",
					solid: !0
				})])) : a("", !0),
				e.file.type == "image" ? a("", !0) : (T(), i(B, {
					key: 1,
					class: "text-gray-500",
					type: N(_a)[e.file.type] || N(_a).text,
					width: "48",
					height: "48",
					solid: !0
				}, null, 8, ["type"])),
				e.file.type == "image" ? (T(), o("img", {
					key: 2,
					src: e.file.url,
					class: "block w-full h-full",
					style: { "object-fit": "contain" }
				}, null, 8, ao)) : a("", !0)
			], 2),
			s("div", oo, [s("p", so, j(N(eo)(e.file.name, 25)), 1), l(na, { class: "ml-auto" }, {
				trigger: P(() => [s("div", co, [l(B, {
					type: "dots-vertical",
					width: "16",
					height: "16"
				})])]),
				default: P(() => [
					e.detailButton ? (T(), i(ro, {
						key: 0,
						onClick: F(d, ["prevent", "stop"])
					}, {
						default: P(() => [l(B, {
							type: "eye",
							class: "mr-2",
							width: "16",
							height: "16"
						}), c(" " + j(t.__("Details")), 1)]),
						_: 1
					})) : a("", !0),
					e.file.type === "image" ? (T(), i(ro, {
						key: 1,
						onClick: F(f, ["prevent", "stop"])
					}, {
						default: P(() => [l(B, {
							type: "camera",
							class: "mr-2",
							width: "16",
							height: "16"
						}), c(" " + j(t.__("Crop")), 1)]),
						_: 1
					})) : a("", !0),
					e.file.type === "archive" ? (T(), i(ro, {
						key: 2,
						onClick: F(p, ["prevent", "stop"])
					}, {
						default: P(() => [l(B, {
							type: "archive",
							class: "mr-2",
							width: "16",
							height: "16"
						}), c(" " + j(t.__("Unarchive")), 1)]),
						_: 1
					})) : a("", !0),
					l(ro, { onClick: F(m, ["prevent", "stop"]) }, {
						default: P(() => [l(B, {
							type: "duplicate",
							class: "mr-2",
							width: "16",
							height: "16"
						}), c(" " + j(t.__("Duplicate")), 1)]),
						_: 1
					}),
					l(ro, { onClick: F(h, ["prevent", "stop"]) }, {
						default: P(() => [l(B, {
							type: "pencil",
							class: "mr-2",
							width: "16",
							height: "16"
						}), c(" " + j(t.__("Rename")), 1)]),
						_: 1
					}),
					l(ro, {
						class: "text-red-500",
						onClick: F(g, ["prevent", "stop"])
					}, {
						default: P(() => [l(B, {
							type: "trash",
							class: "mr-2",
							width: "16",
							height: "16"
						}), c(" " + j(t.__("Delete")), 1)]),
						_: 1
					})
				]),
				_: 1
			})]),
			s("div", lo, j(e.file.sizeReadable), 1)
		], 512));
	}
}, fo = { class: "h-8 w-8 mr-1 flex items-center justify-center group-hover:opacity-75" }, po = { class: "truncate group-hover:opacity-75" }, mo = { class: "cursor-pointer flex items-center justify-center w-7 h-7 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800" }, ho = {
	__name: "BrowserFolder",
	props: { folder: {
		type: Object,
		required: !0
	} },
	setup(e) {
		let t = ta(), n = e;
		function r() {
			t.setPath(n.folder.path);
		}
		function u() {
			t.openModal(H.RENAME, n.folder);
		}
		function d() {
			t.openModal(H.DELETE, {
				type: U.FOLDER,
				[U.FOLDER]: n.folder
			});
		}
		return (t, n) => (T(), o("div", {
			ref: "card",
			class: "relative flex p-1 items-center bg-gray-100 dark:bg-gray-900 rounded-lg cursor-pointer group",
			onClick: r
		}, [
			s("div", fo, [l(B, {
				type: N(_a).dir,
				width: "16",
				height: "16"
			}, null, 8, ["type"])]),
			s("p", po, j(N(eo)(e.folder.name, 25)), 1),
			e.folder.id === "parent" ? a("", !0) : (T(), i(na, {
				key: 0,
				class: "ml-auto"
			}, {
				trigger: P(() => [s("div", mo, [l(B, {
					type: "dots-vertical",
					width: "16",
					height: "16"
				})])]),
				default: P(() => [l(ro, { onClick: F(u, ["prevent", "stop"]) }, {
					default: P(() => [l(B, {
						type: "pencil",
						class: "mr-2",
						width: "16",
						height: "16"
					}), c(" " + j(t.__("Rename")), 1)]),
					_: 1
				}), l(ro, {
					class: "text-red-500",
					onClick: F(d, ["prevent", "stop"])
				}, {
					default: P(() => [l(B, {
						type: "trash",
						class: "mr-2",
						width: "16",
						height: "16"
					}), c(" " + j(t.__("Delete")), 1)]),
					_: 1
				})]),
				_: 1
			}))
		], 512));
	}
}, go = { class: "text-center py-8" }, _o = { class: "mt-2 text-sm font-medium text-gray-800 dark:text-gray-200" }, es = { class: "mt-1 text-sm text-gray-500" }, ts = /* @__PURE__ */ d({
	__name: "Empty",
	props: {
		title: {},
		subtitle: {}
	},
	setup(e) {
		return (t, n) => (T(), o("div", go, [
			l(B, {
				type: "folder",
				class: "h-16 w-16 mx-auto fill-current text-primary-500"
			}),
			s("h3", _o, j(e.title ?? t.__("No files were found for your request")), 1),
			s("p", es, j(e.subtitle ?? t.__("You can upload a new file or create a new folder")), 1)
		]));
	}
}), ns = {
	key: 0,
	class: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-4"
}, rs = {
	key: 0,
	class: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-4"
}, is = {
	__name: "BrowserContent",
	setup(t) {
		let n = ta(), s = r(() => n.data?.files || []), u = r(() => n.data?.folders || []);
		return (t, r) => {
			let d = A("Heading");
			return T(), o(e, null, [
				u.value.length > 0 ? (T(), o(e, { key: 0 }, [l(d, {
					level: "5",
					class: "cursor-pointer text-xs hover:opacity-75",
					onClick: r[0] ||= (e) => N(n).showFolders = !N(n).showFolders
				}, {
					default: P(() => [c(j(t.__("Folders")) + " ", 1), l(B, {
						type: N(n).showFolders ? "chevron-down" : "chevron-up",
						width: "13",
						height: "13"
					}, null, 8, ["type"])]),
					_: 1
				}), N(n).showFolders ? (T(), o("div", ns, [(T(!0), o(e, null, O(u.value, (e) => (T(), i(ho, {
					key: e.id,
					ref_for: !0,
					ref: "folder_" + e.id,
					folder: e,
					"data-key": e.id
				}, null, 8, ["folder", "data-key"]))), 128))])) : a("", !0)], 64)) : a("", !0),
				s.value.length > 0 ? (T(), o(e, { key: 1 }, [l(d, {
					level: "5",
					class: "cursor-pointer text-xs hover:opacity-75",
					onClick: r[1] ||= (e) => N(n).showFiles = !N(n).showFiles
				}, {
					default: P(() => [c(j(t.__("Files")) + " ", 1), l(B, {
						type: N(n).showFiles ? "chevron-down" : "chevron-up",
						width: "13",
						height: "13"
					}, null, 8, ["type"])]),
					_: 1
				}), N(n).showFiles ? (T(), o("div", rs, [(T(!0), o(e, null, O(s.value, (e) => (T(), i(uo, {
					key: e.id,
					ref_for: !0,
					ref: "file_" + e.id,
					file: e,
					"data-key": e.id
				}, null, 8, ["file", "data-key"]))), 128))])) : a("", !0)], 64)) : a("", !0),
				!s.value.length && !u.value.length ? (T(), i(ts, { key: 2 })) : a("", !0)
			], 64);
		};
	}
}, as = {
	key: 0,
	class: "absolute rounded-lg inset-0 bg-white/50 dark:bg-gray-800/50 flex items-center justify-center flex-grow z-50"
}, os = { class: "flex items-center p-3 md:px-6 md:py-4 gap-2 border-b border-gray-200 dark:border-gray-700 overflow-x-auto scrollbar-hide" }, ss = {
	key: 0,
	class: "flex items-center p-3 md:px-6 md:py-4 gap-2 border-t border-gray-200 dark:border-gray-700"
}, cs = {
	__name: "BaseModal",
	props: {
		full: {
			type: Boolean,
			default: !1
		},
		closeButton: {
			type: Boolean,
			default: !0
		},
		disableClose: {
			type: Boolean,
			default: !1
		},
		modal: {
			type: Object,
			required: !0
		},
		size: {
			type: String,
			default: "2xl"
		}
	},
	emits: ["close"],
	setup(e, { emit: n }) {
		let r = ta(), c = e, u = ce(), d = D(null), f = () => r.closeModal(c.modal.id);
		return (n, c) => {
			let p = A("Loader");
			return T(), o("div", {
				ref: "wrapper",
				class: x(["inset-0 flex items-center justify-center p-3", {
					"fixed z-50 bg-gray-800/10 backdrop-blur": !e.full,
					"absolute z-10": e.full
				}])
			}, [!e.disableClose && !e.full ? (T(), o("div", {
				key: 0,
				class: "absolute inset-0",
				onClick: F(f, ["prevent"])
			})) : a("", !0), s("div", {
				ref_key: "target",
				ref: d,
				class: x(["relative bg-white w-full max-h-full overflow-y-auto overflow-x-hidden scrollbar-hide dark:bg-gray-800 z-10 rounded-lg shadow-lg base-modal-inner", {
					"w-full max-w-full min-h-full": e.full,
					"max-w-2xl": !e.full
				}])
			}, [
				l(t, null, {
					default: P(() => [N(r).loading ? (T(), o("div", as, [l(p)])) : a("", !0)]),
					_: 1
				}),
				s("div", os, [e.closeButton && !e.disableClose ? (T(), i(rr, {
					key: 0,
					type: "chevron-left",
					onClick: F(f, ["prevent", "stop"])
				})) : a("", !0), k(n.$slots, "header")]),
				k(n.$slots, "default"),
				N(u).footer ? (T(), o("div", ss, [k(n.$slots, "footer")])) : a("", !0)
			], 2)], 2);
		};
	}
}, ls = ["src"], us = {
	key: 1,
	ref: "audio",
	controls: ""
}, ds = ["src", "type"], fs = {
	key: 2,
	ref: "video",
	controls: "",
	crossorigin: "",
	playsinline: "",
	style: {
		width: "100%",
		height: "300px",
		"object-fit": "contain"
	}
}, ps = ["src", "type"], ms = {
	key: 3,
	class: "w-full p-4"
}, hs = ["textContent"], gs = ["data"], _s = ["src"], ec = ["innerHTML"], tc = /* @__PURE__ */ d({
	__name: "DetailView",
	props: {
		file: {
			type: Object,
			required: !0
		},
		class: {
			type: String,
			default: "",
			required: !1
		}
	},
	setup(e) {
		return (t, n) => (T(), o("div", { class: x(["flex items-center justify-center h-80", e.class]) }, [e.file.type == "image" ? (T(), o("img", {
			key: 0,
			class: "h-full w-full",
			src: e.file.url,
			style: { "object-fit": "contain" }
		}, null, 8, ls)) : e.file.type == "audio" ? (T(), o("audio", us, [s("source", {
			src: e.file.url,
			type: e.file.mime
		}, null, 8, ds)], 512)) : e.file.type == "video" ? (T(), o("video", fs, [s("source", {
			src: e.file.url,
			type: e.file.mime
		}, null, 8, ps)], 512)) : e.file.type == "text" ? (T(), o("pre", ms, [s("code", { textContent: j(e.file.meta.source) }, null, 8, hs)])) : e.file.type == "pdf" ? (T(), o("object", {
			key: 4,
			data: e.file.url,
			type: "application/pdf",
			width: "100%",
			height: "300"
		}, [s("iframe", {
			src: e.file.url,
			width: "100%",
			height: "100%",
			style: { border: "none" }
		}, [s("object", {
			class: "no-preview",
			innerHTML: e.file.image
		}, null, 8, ec)], 8, _s)], 8, gs)) : (T(), i(B, {
			key: 5,
			type: N(_a)[e.file.type] || N(_a).text,
			width: "64",
			height: "64"
		}, null, 8, ["type"]))], 2));
	}
}), nc = { class: "hidden md:block" }, rc = { class: "px-4 font-bold text-sm mt-2" }, ic = { class: "table table-fixed text-left w-full" }, ac = { key: 0 }, oc = {
	class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900",
	style: { width: "115px" }
}, sc = {
	class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900 break-word whitespace-normal line-4",
	style: { width: "100%" }
}, cc = { key: 1 }, lc = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900" }, uc = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900" }, dc = { key: 2 }, fc = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900" }, pc = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900" }, mc = { key: 0 }, hc = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900" }, gc = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900" }, _c = { key: 1 }, q = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900" }, el = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900" }, tl = { key: 4 }, nl = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900" }, J = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900 break-word whitespace-normal line-4" }, rl = {
	class: "break-words",
	style: { "word-break": "break-all" }
}, il = { key: 5 }, al = { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900 break-word whitespace-normal line-4" }, ol = ["href"], sl = {
	__name: "BrowserDetailModal",
	props: { modal: {
		type: Object,
		required: !0
	} },
	setup(t) {
		let n = ta(), u = t, d = r(() => u.modal.payload), f = r(() => n.isSelected(d.value));
		function p() {
			n.toggleSelection(d.value), !n.multiple && n.selecting && f.value && n.confirmSelection();
		}
		function m() {
			d.value.type === "archive" && n.unarchive(d.value.path);
		}
		function h() {
			n.duplicate(d.value.path);
		}
		function g() {
			n.openModal(H.CROP, d.value);
		}
		function _() {
			n.openModal(H.DELETE, {
				type: U.FILE,
				[U.FILE]: d.value
			});
		}
		function v() {
			n.openModal(H.RENAME, d.value);
		}
		function y(e) {
			var t = document.createElement("textarea");
			t.value = e, t.style.top = "0", t.style.left = "0", t.style.position = "fixed", document.body.appendChild(t), t.focus(), t.select();
			let n = null;
			try {
				var r = document.execCommand("copy");
				n = !!r, console.log("Fallback: Copying text command was " + (r ? "successful" : "unsuccessful"));
			} catch (e) {
				n = !1, console.error("Fallback: Oops, unable to copy", e);
			}
			return document.body.removeChild(t), n;
		}
		function ee() {
			if (!navigator.clipboard) {
				if (!y(d.value.url)) return;
				Nova.success("Text copied to clipboard");
			}
			navigator.clipboard.writeText(d.value.url).then(() => Nova.success("Text copied to clipboard"), (e) => console.error("Async: Could not copy text: ", e));
		}
		return (r, u) => {
			let y = ne("tooltip");
			return T(), i(cs, { modal: t.modal }, {
				header: P(() => [
					s("div", nc, j(r.__("Details")), 1),
					u[0] ||= s("div", { class: "flex-grow" }, null, -1),
					N(n).selecting ? de((T(), i(rr, {
						key: 0,
						class: "ml-3 text-green-500",
						active: f.value,
						type: "check",
						onClick: F(p, ["prevent"])
					}, null, 8, ["active"])), [[y, r.__("Select")]]) : a("", !0),
					d.value.type === "image" ? de((T(), i(rr, {
						key: 1,
						type: "camera",
						onClick: F(g, ["prevent"])
					}, null, 512)), [[y, r.__("Crop")]]) : a("", !0),
					d.value.type === "archive" ? de((T(), i(rr, {
						key: 2,
						type: "archive",
						onClick: F(m, ["prevent"])
					}, null, 512)), [[y, r.__("Unarchive")]]) : a("", !0),
					de(l(rr, {
						type: "duplicate",
						onClick: F(h, ["prevent"])
					}, null, 512), [[y, r.__("Duplicate")]]),
					de(l(rr, {
						type: "pencil",
						onClick: F(v, ["prevent"])
					}, null, 512), [[y, r.__("Rename")]]),
					de(l(rr, {
						class: "text-red-500",
						type: "trash",
						onClick: F(_, ["prevent"])
					}, null, 512), [[y, r.__("Delete")]])
				]),
				default: P(() => [
					s("div", rc, j(d.value.name), 1),
					l(tc, {
						class: "my-4",
						file: d.value
					}, null, 8, ["file"]),
					s("table", ic, [
						d.value.mime ? (T(), o("tr", ac, [s("td", oc, j(r.__("Mime")) + ": ", 1), s("td", sc, j(d.value.mime), 1)])) : a("", !0),
						d.value.lastModifiedReadable ? (T(), o("tr", cc, [s("td", lc, j(r.__("Midified At")) + ": ", 1), s("td", uc, j(d.value.lastModifiedReadable), 1)])) : a("", !0),
						d.value.sizeReadable ? (T(), o("tr", dc, [s("td", fc, j(r.__("Size")) + ": ", 1), s("td", pc, j(d.value.sizeReadable), 1)])) : a("", !0),
						d.value.meta ? (T(), o(e, { key: 3 }, [d.value.meta.width && d.value.meta.height ? (T(), o("tr", mc, [s("td", hc, j(r.__("Dimensions")) + ": ", 1), s("td", gc, j(d.value.meta.width) + "x" + j(d.value.meta.height), 1)])) : a("", !0), d.value.meta.aspectRatio ? (T(), o("tr", _c, [s("td", q, j(r.__("Aspect Ratio")) + ": ", 1), s("td", el, j(d.value.meta.aspectRatio), 1)])) : a("", !0)], 64)) : a("", !0),
						d.value.url ? (T(), o("tr", tl, [s("td", nl, j(r.__("Url")) + ": ", 1), s("td", J, [s("div", {
							class: "inline-flex items-start leading-4 cursor-pointer hover:opacity-50",
							onClick: ee
						}, [l(B, {
							width: "16",
							height: "16",
							type: "clipboard",
							class: "mr-2 flex-shrink-0"
						}), s("span", rl, j(d.value.url), 1)])])])) : a("", !0),
						d.value.url ? (T(), o("tr", il, [u[1] ||= s("td", { class: "p-2 text-sm border-t border-gray-100 dark:border-gray-700 cursor-pointer td-fit pl-4 pr-4 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900" }, null, -1), s("td", al, [s("a", {
							class: "flex justify-start hover:opacity-50",
							href: d.value.url,
							download: ""
						}, [l(B, {
							width: "16",
							height: "16",
							type: "download",
							class: "mr-2 flex-shrink-0"
						}), c(" " + j(r.__("Download")), 1)], 8, ol)])])) : a("", !0)
					])
				]),
				_: 1
			}, 8, ["modal"]);
		};
	}
}, cl = {
	key: 0,
	class: "bg-gray-50 dark:bg-gray-700 rounded-lg px-2 flex items-center text-xs h-8 w-full"
}, ll = { key: 0 }, ul = { href: "#" }, dl = ["onClick"], fl = {
	__name: "BrowserBreadcrumbs",
	emits: ["goToPath"],
	setup(t, { emit: n }) {
		let r = ta();
		function i(e) {
			r.setPath(e);
		}
		return (t, n) => N(r).data?.breadcrumbs?.length > 0 ? (T(), o("nav", cl, [
			s("div", {
				onClick: n[0] ||= (e) => i("/"),
				class: "h-6 flex items-center cursor-pointer text-gray-400 dark:text-gray-200 hover:text-primary-500"
			}, [l(B, {
				type: "home",
				width: "16",
				height: "16"
			})]),
			N(r).data.breadcrumbs.length > 0 ? (T(), o("div", ll, [...n[1] ||= [s("span", { class: "px-2" }, "/", -1)]])) : a("", !0),
			(T(!0), o(e, null, O(N(r).data.breadcrumbs, (t) => (T(), o(e, { key: t.id }, [t.current ? (T(), o("div", {
				key: t.id,
				class: "text-gray-800 dark:text-gray-200"
			}, [s("span", ul, j(t.name), 1)])) : (T(), o(e, { key: 1 }, [(T(), o("div", { key: t.id }, [s("span", {
				href: "#",
				class: "cursor-pointer text-gray-400 dark:text-gray-200 hover:text-primary-500",
				onClick: (e) => i(t.path)
			}, j(t.name), 9, dl)])), (T(), o("div", { key: t.id + "_separator" }, [...n[2] ||= [s("span", { class: "px-2" }, "/", -1)]]))], 64))], 64))), 128))
		])) : a("", !0);
	}
}, pl = {
	key: 0,
	class: "absolute inset-0 bg-gray-500/75 dark:bg-gray-900/75 rounded-lg"
}, ml = {
	__name: "Button",
	props: {
		theme: String,
		loading: Boolean
	},
	setup(e) {
		return (t, n) => {
			let r = A("Loader");
			return T(), o("div", { class: x(["shadow relative h-10 px-4 rounded-lg bg-primary-500 text-white text-white flex items-center text-center cursor-pointer hover:opacity-75 transition", {
				"bg-red-500": e.theme === "danger",
				"bg-yellow-500": e.theme === "warning",
				"bg-blue-500": e.theme === "info",
				"bg-green-500": e.theme === "success",
				"bg-gray-200 !text-gray-900 dark:bg-gray-700 dark:!text-gray-300": e.theme === "gray",
				"pointer-events-none": e.loading
			}]) }, [
				k(t.$slots, "default"),
				e.loading ? (T(), o("div", pl)) : a("", !0),
				e.loading ? (T(), i(r, {
					key: 1,
					class: "absolute inset-0 m-auto text-white",
					width: "32"
				})) : a("", !0)
			], 2);
		};
	}
}, hl = { class: "p-6" }, gl = ["placeholder"], _l = {
	key: 0,
	class: "mt-2 text-red-500"
}, eu = { class: "flex items-center mt-6" }, tu = {
	__name: "CreateFolderModal",
	props: { modal: {
		type: Object,
		required: !0
	} },
	setup(t) {
		let n = t, r = ta(), u = D(), d = D(), f = D(!1);
		function p() {
			if (!u.value) return d.value = "The folder name is required", !1;
			f.value = !0;
			let e = (e) => {
				u.value = null, f.value = !1, d.value = !e.errors || e.errors.length <= 0 ? null : e.message;
			};
			return r.createFolder(`${r.path}/${u.value}`).then((t) => e(t.response && t.response.data ? t.response.data : t)).catch((t) => e(t.response && t.response.data ? t.response.data : t));
		}
		function m() {
			r.closeModal(n.modal.id), d.value = null, u.value = null;
		}
		return (n, r) => (T(), i(cs, { modal: t.modal }, {
			header: P(() => [s("div", null, j(n.__("Create folder")), 1)]),
			default: P(() => [s("div", hl, [
				de(s("input", {
					type: "text",
					class: "appearance-none w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-800 h-10 px-3 rounded-lg",
					placeholder: n.__("Write a folder name"),
					"onUpdate:modelValue": r[0] ||= (e) => u.value = e,
					autofocus: "",
					required: "",
					onKeyup: fe(p, ["enter"])
				}, null, 40, gl), [[le, u.value]]),
				d.value ? (T(), o("p", _l, j(d.value), 1)) : a("", !0),
				s("div", eu, [l(ml, {
					theme: "gray",
					class: "mr-3",
					onClick: F(m, ["prevent"])
				}, {
					default: P(() => [c(j(n.__("Cancel")), 1)]),
					_: 1
				}), l(ml, {
					type: "submit",
					disabled: f.value,
					loading: f.value,
					onClick: F(p, ["prevent"])
				}, {
					default: P(() => [f.value ? (T(), o(e, { key: 0 }, [c(j(n.__("Creating")), 1)], 64)) : (T(), o(e, { key: 1 }, [c(j(n.__("Create")), 1)], 64))]),
					_: 1
				}, 8, ["disabled", "loading"])])
			])]),
			_: 1
		}, 8, ["modal"]));
	}
}, nu = {
	key: 0,
	class: "p-6"
}, ru = ["placeholder", "value"], iu = {
	key: 1,
	class: "p-6"
}, au = { class: "flex w-full relative" }, ou = ["placeholder", "value"], su = { class: "flex items-center leading-normal bg-gray-50 dark:bg-gray-900 ml-3 rounded-lg px-3 whitespace-no-wrap text-grey-dark text-sm" }, cu = {
	key: 0,
	class: "my-2 text-red-500"
}, lu = {
	__name: "RenameModal",
	props: { modal: {
		type: Object,
		required: !0
	} },
	setup(t) {
		let n = ta(), u = t, d = r(() => u.modal.payload), f = r(() => d.value.type === "folder"), p = r(() => d.value.name.replace(/^.*[\\/]/, "")), m = r(() => {
			if (!f.value) {
				let e = /(?:\.([^.]+))?$/.exec(p.value);
				if (e) return e[0];
			}
			return "";
		}), h = r(() => p.value.replace(m.value, "")), g = D(), _ = D(), v = D(!1);
		function y() {
			n.closeModal(u.modal.id), g.value = null;
		}
		function ee() {
			let e = _.value.value;
			if (!e) return g.value = "The name is required", !1;
			let t = f.value ? e : e + m.value;
			if (!t) return g.value = "The name is required", !1;
			let r = (d.value.path.substring(0, d.value.path.lastIndexOf("/")) + "/" + t).replace(/^\/+/, "");
			return (f.value ? n.renameFolder(d.value.path, r) : n.renameFile(d.value.path, r)).then((e) => b(e.response && e.response.data ? e.response.data : e)).catch((e) => b(e.response && e.response.data ? e.response.data : e));
		}
		function b(e) {
			g.value = !e.errors || e.errors.length <= 0 ? null : e.message;
		}
		return (n, r) => (T(), i(cs, { modal: t.modal }, {
			header: P(() => [s("div", null, j(n.__(f.value ? "Rename folder" : "Rename file")), 1)]),
			footer: P(() => [l(ml, {
				theme: "gray",
				class: "mr-3",
				onClick: F(y, ["prevent"])
			}, {
				default: P(() => [c(j(n.__("Cancel")), 1)]),
				_: 1
			}), l(ml, {
				type: "submit",
				disabled: v.value,
				loading: v.value,
				onClick: F(ee, ["prevent"])
			}, {
				default: P(() => [v.value ? (T(), o(e, { key: 0 }, [c(j(n.__("Renaming")), 1)], 64)) : (T(), o(e, { key: 1 }, [c(j(n.__("Rename")), 1)], 64))]),
				_: 1
			}, 8, ["disabled", "loading"])]),
			default: P(() => [f.value ? (T(), o("div", nu, [s("input", {
				ref_key: "input",
				ref: _,
				type: "text",
				class: "appearance-none w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-800 h-10 px-3 rounded-lg",
				placeholder: p.value,
				value: p.value,
				autofocus: "",
				required: ""
			}, null, 8, ru)])) : (T(), o("div", iu, [s("div", au, [s("input", {
				ref_key: "input",
				ref: _,
				type: "text",
				class: "appearance-none w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-800 h-10 px-3 rounded-lg",
				placeholder: h.value,
				value: h.value,
				autofocus: "",
				required: ""
			}, null, 8, ou), s("span", su, j(m.value), 1)]), g.value ? (T(), o("p", cu, j(g.value), 1)) : a("", !0)]))]),
			_: 1
		}, 8, ["modal"]));
	}
}, uu = { class: "p-6" }, du = { class: "text-sm mt-2" }, fu = { class: "text-sm mt-2" }, pu = { class: "text-sm mt-2" }, mu = {
	__name: "DeleteModal",
	props: { modal: {
		type: Object,
		required: !0
	} },
	setup(t) {
		let n = ta(), r = t, u = D(), d = D(!1);
		function f() {
			n.closeModal(r.modal.id), u.value = null;
		}
		async function p() {
			return d.value = !0, m().then((e) => h(e.response && e.response.data ? e.response.data : e)).catch((e) => h(e.response && e.response.data ? e.response.data : e));
		}
		async function m() {
			switch (r.modal.payload.type) {
				case U.FOLDER: return n.deleteFolder(r.modal.payload[U.FOLDER].path);
				case U.FILE: return n.deleteFiles([r.modal.payload[U.FILE].path]);
				case U.FILES: return n.deleteFiles(r.modal.payload[U.FILES].map((e) => e.path));
			}
		}
		function h(e) {
			d.value = !1, u.value = !e.errors || e.errors.length <= 0 ? null : e.message;
		}
		return (n, r) => (T(), i(cs, { modal: t.modal }, {
			header: P(() => [s("div", null, j(n.__("Delete")), 1)]),
			footer: P(() => [l(ml, {
				theme: "gray",
				class: "mr-3",
				onClick: F(f, ["prevent"])
			}, {
				default: P(() => [c(j(n.__("Cancel")), 1)]),
				_: 1
			}), l(ml, {
				theme: "danger",
				disabled: d.value,
				loading: d.value,
				onClick: F(p, ["prevent"])
			}, {
				default: P(() => [d.value ? (T(), o(e, { key: 0 }, [c(j(n.__("Deleting")), 1)], 64)) : (T(), o(e, { key: 1 }, [c(j(n.__("Delete")), 1)], 64))]),
				_: 1
			}, 8, ["disabled", "loading"])]),
			default: P(() => [s("div", uu, [t.modal.payload.type === N(U).FOLDER ? (T(), o(e, { key: 0 }, [s("p", null, j(n.__("Are you sure you want to remove this folder?")), 1), s("p", du, j(n.__("Remember: The folder and all his contents will be delete from your storage")), 1)], 64)) : t.modal.payload.type === N(U).FILE ? (T(), o(e, { key: 1 }, [s("p", null, j(n.__("Are you sure you want to remove this file?")), 1), s("p", fu, j(n.__("Remember: The file will be delete from your storage")), 1)], 64)) : t.modal.payload.type === N(U).FILES ? (T(), o(e, { key: 2 }, [s("p", null, j(n.__("Are you sure you want to remove this files?")), 1), s("p", pu, j(n.__("Remember: The files will be delete from your storage")), 1)], 64)) : a("", !0)])]),
			_: 1
		}, 8, ["modal"]));
	}
}, hu = /* @__PURE__ */ it((/* @__PURE__ */ nt(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && t !== void 0 ? t.exports = i() : typeof r == "function" && r.amd ? r(i) : (n = typeof globalThis < "u" ? globalThis : n || self, n.Cropper = i());
	})(n, (function() {
		function e(e, t) {
			(t == null || t > e.length) && (t = e.length);
			for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
			return r;
		}
		function t(e, t) {
			for (var n = 0; n < t.length; n++) {
				var r = t[n];
				r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, l(r.key), r);
			}
		}
		function n(e, t, n) {
			return (t = l(t)) in e ? Object.defineProperty(e, t, {
				value: n,
				enumerable: !0,
				configurable: !0,
				writable: !0
			}) : e[t] = n, e;
		}
		function r(e, t) {
			var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
			if (n != null) {
				var r, i, a, o, s = [], c = !0, l = !1;
				try {
					if (a = (n = n.call(e)).next, t === 0) {
						if (Object(n) !== n) return;
						c = !1;
					} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
				} catch (e) {
					l = !0, i = e;
				} finally {
					try {
						if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
					} finally {
						if (l) throw i;
					}
				}
				return s;
			}
		}
		function i(e, t) {
			var n = Object.keys(e);
			if (Object.getOwnPropertySymbols) {
				var r = Object.getOwnPropertySymbols(e);
				t && (r = r.filter(function(t) {
					return Object.getOwnPropertyDescriptor(e, t).enumerable;
				})), n.push.apply(n, r);
			}
			return n;
		}
		function a(e) {
			for (var t = 1; t < arguments.length; t++) {
				var r = arguments[t] == null ? {} : arguments[t];
				t % 2 ? i(Object(r), !0).forEach(function(t) {
					n(e, t, r[t]);
				}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : i(Object(r)).forEach(function(t) {
					Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
				});
			}
			return e;
		}
		function o(e, t) {
			return function(e) {
				if (Array.isArray(e)) return e;
			}(e) || r(e, t) || d(e, t) || function() {
				throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
			}();
		}
		function s(t) {
			return function(t) {
				if (Array.isArray(t)) return e(t);
			}(t) || function(e) {
				if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
			}(t) || d(t) || function() {
				throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
			}();
		}
		function c(e, t) {
			if (typeof e != "object" || !e) return e;
			var n = e[Symbol.toPrimitive];
			if (n !== void 0) {
				var r = n.call(e, t || "default");
				if (typeof r != "object") return r;
				throw TypeError("@@toPrimitive must return a primitive value.");
			}
			return (t === "string" ? String : Number)(e);
		}
		function l(e) {
			var t = c(e, "string");
			return typeof t == "symbol" ? t : t + "";
		}
		function u(e) {
			"@babel/helpers - typeof";
			return u = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
				return typeof e;
			} : function(e) {
				return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
			}, u(e);
		}
		function d(t, n) {
			if (t) {
				if (typeof t == "string") return e(t, n);
				var r = {}.toString.call(t).slice(8, -1);
				return r === "Object" && t.constructor && (r = t.constructor.name), r === "Map" || r === "Set" ? Array.from(t) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? e(t, n) : void 0;
			}
		}
		var f = typeof window < "u" && window.document !== void 0, p = f ? window : {}, m = f && p.document.documentElement ? "ontouchstart" in p.document.documentElement : !1, h = f ? "PointerEvent" in p : !1, g = "cropper", _ = "all", v = "crop", y = "move", ee = "zoom", b = "e", x = "w", S = "s", C = "n", w = "ne", T = "nw", E = "se", te = "sw", D = `${g}-crop`, O = `${g}-disabled`, k = `${g}-hidden`, A = `${g}-hide`, ne = `${g}-invisible`, re = `${g}-modal`, ie = `${g}-move`, j = `${g}Action`, ae = `${g}Preview`, M = "crop", oe = "move", se = "none", N = "blur", ce = "crop", le = "cropend", ue = "cropmove", P = "cropstart", de = "dblclick", fe = "error", F = m ? "touchstart" : "mousedown", pe = m ? "touchmove" : "mousemove", me = m ? "touchend touchcancel" : "mouseup", he = h ? "pointerdown" : F, ge = h ? "pointermove" : pe, _e = h ? "pointerup pointercancel" : me, et = "ready", tt = "resize", nt = "wheel", rt = "zoom", it = "image/jpeg", at = /^(e|w|s|n|se|sw|ne|nw|all|crop|move|zoom)$/, ot = /^data:/, st = /^data:image\/jpeg;base64,/, ct = /\s+/, lt = /^(img|canvas)$/i, ut = 200, dt = 100, ft = {
			viewMode: 0,
			dragMode: M,
			initialAspectRatio: NaN,
			aspectRatio: NaN,
			borderRadius: 0,
			data: null,
			preview: "",
			responsive: !0,
			restore: !0,
			checkCrossOrigin: !0,
			checkOrientation: !0,
			modal: !0,
			guides: !0,
			center: !0,
			highlight: !0,
			background: !0,
			autoCrop: !0,
			autoCropArea: .8,
			movable: !0,
			rotatable: !0,
			scalable: !0,
			zoomable: !0,
			zoomOnTouch: !0,
			zoomOnWheel: !0,
			zoomAroundCenter: !1,
			wheelZoomRatio: .1,
			cropBoxMovable: !0,
			cropBoxMoveMode: "cursor",
			cropBoxResizable: !0,
			cropBoxResizeAroundCenter: !1,
			toggleDragModeOnDblclick: !0,
			minCanvasWidth: 0,
			minCanvasHeight: 0,
			minCropBoxWidth: 0,
			minCropBoxHeight: 0,
			minContainerWidth: ut,
			minContainerHeight: dt,
			ready: null,
			error: null,
			cropstart: null,
			cropmove: null,
			cropend: null,
			crop: null,
			zoom: null
		}, pt = "<div class=\"cropper-container\" touch-action=\"none\"><div class=\"cropper-wrap-box\"><div class=\"cropper-canvas\"></div></div><div class=\"cropper-drag-box\"></div><div class=\"cropper-crop-box\"><span class=\"cropper-view-box\"></span><span class=\"cropper-dashed dashed-h\"></span><span class=\"cropper-dashed dashed-v\"></span><span class=\"cropper-center\"></span><span class=\"cropper-face\"></span><span class=\"cropper-line line-e\" data-cropper-action=\"e\"></span><span class=\"cropper-line line-n\" data-cropper-action=\"n\"></span><span class=\"cropper-line line-w\" data-cropper-action=\"w\"></span><span class=\"cropper-line line-s\" data-cropper-action=\"s\"></span><span class=\"cropper-point point-e\" data-cropper-action=\"e\"></span><span class=\"cropper-point point-n\" data-cropper-action=\"n\"></span><span class=\"cropper-point point-w\" data-cropper-action=\"w\"></span><span class=\"cropper-point point-s\" data-cropper-action=\"s\"></span><span class=\"cropper-point point-ne\" data-cropper-action=\"ne\"></span><span class=\"cropper-point point-nw\" data-cropper-action=\"nw\"></span><span class=\"cropper-point point-sw\" data-cropper-action=\"sw\"></span><span class=\"cropper-point point-se\" data-cropper-action=\"se\"></span></div></div>", mt = Number.isNaN || p.isNaN, ht = Number.isFinite || p.isFinite;
		function I(e) {
			return typeof e == "number" && !mt(e);
		}
		var gt = function(e) {
			return e > 0 && e < 1e400;
		};
		function _t(e) {
			return e === void 0;
		}
		function en(e) {
			return u(e) === "object" && e !== null;
		}
		var tn = Object.prototype.hasOwnProperty;
		function nn(e) {
			if (!en(e)) return !1;
			try {
				var t = e.constructor, n = t.prototype;
				return t && n && tn.call(n, "isPrototypeOf");
			} catch {
				return !1;
			}
		}
		function rn(e) {
			return typeof e == "function";
		}
		var an = Array.prototype.slice;
		function on(e) {
			return Array.from ? Array.from(e) : an.call(e);
		}
		function L(e, t) {
			return e && rn(t) && (Array.isArray(e) || I(e.length) ? on(e).forEach(function(n, r) {
				t.call(e, n, r, e);
			}) : en(e) && Object.keys(e).forEach(function(n) {
				t.call(e, e[n], n, e);
			})), e;
		}
		var R = Object.assign || function(e) {
			var t = [...arguments].slice(1);
			return en(e) && t.length > 0 && t.forEach(function(t) {
				en(t) && Object.keys(t).forEach(function(n) {
					e[n] = t[n];
				});
			}), e;
		}, sn = /\.\d*(?:0|9){12}\d*$/;
		function cn(e) {
			var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1e11;
			return Math.abs(e) < 1 / t || sn.test(e) ? Math.round(e * t) / t : e;
		}
		var ln = /^width|height|left|top|marginLeft|marginTop$/;
		function z(e, t) {
			var n = e.style;
			L(t, function(e, t) {
				ln.test(t) && I(e) && (e = `${e}px`), n[t] = e;
			});
		}
		function un(e, t) {
			if (t) {
				if (I(e.length)) L(e, function(e) {
					un(e, t);
				});
				else if (e.classList) e.classList.add(t);
				else {
					var n = e.className.trim();
					n ? n.indexOf(t) < 0 && (e.className = `${n} ${t}`) : e.className = t;
				}
			}
		}
		function dn(e, t) {
			t && (I(e.length) ? L(e, function(e) {
				dn(e, t);
			}) : e.classList ? e.classList.remove(t) : e.className.indexOf(t) >= 0 && (e.className = e.className.split(ct).filter(function(e) {
				return e && e !== t;
			}).join(" ")));
		}
		function fn(e, t, n) {
			t && (I(e.length) ? L(e, function(e) {
				fn(e, t, n);
			}) : n ? un(e, t) : dn(e, t));
		}
		var pn = /([a-z\d])([A-Z])/g;
		function B(e) {
			return typeof e == "string" ? e.replace(pn, "$1-$2").toLowerCase() : "";
		}
		function mn(e, t) {
			return en(e[t]) ? e[t] : e.dataset ? e.dataset[t] : e.getAttribute(`data-${B(t)}`);
		}
		function hn(e, t, n) {
			en(n) ? e[t] = n : e.dataset ? e.dataset[t] = n : e.setAttribute(`data-${B(t)}`, n);
		}
		function gn(e, t) {
			if (en(e[t])) try {
				delete e[t];
			} catch {
				e[t] = void 0;
			}
			else if (e.dataset) try {
				delete e.dataset[t];
			} catch {
				e.dataset[t] = void 0;
			}
			else e.removeAttribute(`data-${B(t)}`);
		}
		var V = function() {
			var e = !1;
			if (f) {
				var t = !1, n = function() {}, r = Object.defineProperty({}, "once", {
					get: function() {
						return e = !0, t;
					},
					set: function(e) {
						t = e;
					}
				});
				p.addEventListener("test", n, r), p.removeEventListener("test", n, r);
			}
			return e;
		}();
		function _n(e, t, n) {
			var r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
			if (e && t && rn(e.removeEventListener)) {
				var i = n;
				t.trim().split(ct).forEach(function(t) {
					if (!V) {
						var a = e.__cropperListeners__ || {};
						a[t] && a[t][n] && (i = a[t][n], delete a[t][n], Object.keys(a[t]).length === 0 && delete a[t], Object.keys(a).length === 0 && delete e.__cropperListeners__);
					}
					e.removeEventListener(t, i, r);
				});
			}
		}
		function er(e, t, n) {
			var r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
			if (e && t && rn(e.addEventListener) && rn(n)) {
				var i = n;
				t.trim().split(ct).forEach(function(t) {
					if (r.once && !V) {
						var a = e.__cropperListeners__ || {};
						i = function() {
							a[t] && a[t][n] && delete a[t][n], e.removeEventListener(t, i, r);
							var o = [...arguments];
							n.apply(e, o);
						}, a[t] || (a[t] = {}), a[t][n] && e.removeEventListener(t, a[t][n], r), a[t][n] = i, e.__cropperListeners__ = a;
					}
					e.addEventListener(t, i, r);
				});
			}
		}
		function tr(e, t, n) {
			if (!e || !t || !rn(e.dispatchEvent)) return !1;
			var r;
			if (rn(Event) && rn(CustomEvent)) r = new CustomEvent(t, {
				detail: n,
				bubbles: !0,
				cancelable: !0
			});
			else if (en(document) && rn(document.createEvent)) (r = document.createEvent("CustomEvent")).initCustomEvent(t, !0, !0, n);
			else return !1;
			return e.dispatchEvent(r);
		}
		function nr(e) {
			if (!e || !rn(e.getBoundingClientRect)) return {
				left: 0,
				top: 0
			};
			var t = e.getBoundingClientRect(), n = (document || {}).documentElement, r = n === void 0 ? {} : n, i = p.pageXOffset || 0, a = p.pageYOffset || 0;
			return {
				left: t.left + (i - (r.clientLeft || 0)),
				top: t.top + (a - (r.clientTop || 0))
			};
		}
		var rr = p.location, ir = /^(\w+:)\/\/([^:/?#]*):?(\d*)/i;
		function ar(e) {
			var t = e.match(ir);
			return t !== null && (t[1] !== rr.protocol || t[2] !== rr.hostname || t[3] !== rr.port);
		}
		function or(e) {
			var t = e.indexOf("#"), n = t >= 0 ? e.slice(t) : "", r = t >= 0 ? e.slice(0, t) : e, i = `timestamp=${(/* @__PURE__ */ new Date()).getTime()}`;
			return `${r}${r.indexOf("?") === -1 ? "?" : "&"}${i}${n}`;
		}
		function sr(e) {
			var t = e.rotate, n = e.scaleX, r = e.scaleY, i = e.translateX, a = e.translateY, o = [];
			I(i) && i !== 0 && o.push(`translateX(${i}px)`), I(a) && a !== 0 && o.push(`translateY(${a}px)`), I(t) && t !== 0 && o.push(`rotate(${t}deg)`), I(n) && n !== 1 && o.push(`scaleX(${n})`), I(r) && r !== 1 && o.push(`scaleY(${r})`);
			var s = o.length ? o.join(" ") : "none";
			return {
				WebkitTransform: s,
				msTransform: s,
				transform: s
			};
		}
		function cr(e) {
			var t = a({}, e), n = 0;
			return L(e, function(e, r) {
				delete t[r], L(t, function(t) {
					var r = Math.abs(e.startX - t.startX), i = Math.abs(e.startY - t.startY), a = Math.abs(e.endX - t.endX), o = Math.abs(e.endY - t.endY), s = Math.sqrt(r * r + i * i), c = Math.sqrt(a * a + o * o);
					if (ht(s) && ht(c) && s !== 0 && c !== s) {
						var l = (c - s) / s;
						ht(l) && Math.abs(l) > Math.abs(n) && (n = l);
					}
				});
			}), n;
		}
		function lr(e, t) {
			var n = e.pageX, r = e.pageY, i = {
				endX: n,
				endY: r
			};
			return t ? i : a({
				startX: n,
				startY: r
			}, i);
		}
		function H(e) {
			var t = 0, n = 0, r = 0;
			return L(e, function(e) {
				var i = e.startX, a = e.startY;
				t += i, n += a, r += 1;
			}), t /= r, n /= r, {
				pageX: t,
				pageY: n
			};
		}
		function U(e) {
			var t = e.aspectRatio, n = e.height, r = e.width, i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "contain", a = gt(r), o = gt(n);
			if (a && o) {
				var s = n * t;
				i === "contain" && s > r || i === "cover" && s < r ? n = r / t : r = n * t;
			} else a ? n = r / t : o && (r = n * t);
			return {
				width: r,
				height: n
			};
		}
		function ur(e) {
			var t = e.width, n = e.height, r = e.degree;
			if ((r = Math.abs(r) % 180) == 90) return {
				width: n,
				height: t
			};
			var i = r % 90 * Math.PI / 180, a = Math.sin(i), o = Math.cos(i), s = t * o + n * a, c = t * a + n * o;
			return r > 90 ? {
				width: c,
				height: s
			} : {
				width: s,
				height: c
			};
		}
		function dr(e, t, n, r) {
			var i = t.aspectRatio, a = t.naturalWidth, o = t.naturalHeight, c = t.rotate, l = c === void 0 ? 0 : c, u = t.scaleX, d = u === void 0 ? 1 : u, f = t.scaleY, p = f === void 0 ? 1 : f, m = n.aspectRatio, h = n.naturalWidth, g = n.naturalHeight, _ = r.fillColor, v = _ === void 0 ? "transparent" : _, y = r.imageSmoothingEnabled, ee = y === void 0 || y, b = r.imageSmoothingQuality, x = b === void 0 ? "low" : b, S = r.maxWidth, C = S === void 0 ? 1e400 : S, w = r.maxHeight, T = w === void 0 ? 1e400 : w, E = r.minWidth, te = E === void 0 ? 0 : E, D = r.minHeight, O = D === void 0 ? 0 : D, k = document.createElement("canvas"), A = k.getContext("2d"), ne = U({
				aspectRatio: m,
				width: C,
				height: T
			}), re = U({
				aspectRatio: m,
				width: te,
				height: O
			}, "cover"), ie = Math.min(ne.width, Math.max(re.width, h)), j = Math.min(ne.height, Math.max(re.height, g)), ae = U({
				aspectRatio: i,
				width: C,
				height: T
			}), M = U({
				aspectRatio: i,
				width: te,
				height: O
			}, "cover"), oe = Math.min(ae.width, Math.max(M.width, a)), se = Math.min(ae.height, Math.max(M.height, o)), N = [
				-oe / 2,
				-se / 2,
				oe,
				se
			];
			return k.width = cn(ie), k.height = cn(j), A.fillStyle = v, A.fillRect(0, 0, ie, j), A.save(), A.translate(ie / 2, j / 2), A.rotate(l * Math.PI / 180), A.scale(d, p), A.imageSmoothingEnabled = ee, A.imageSmoothingQuality = x, A.drawImage.apply(A, [e].concat(s(N.map(function(e) {
				return Math.floor(cn(e));
			})))), A.restore(), k;
		}
		var fr = String.fromCharCode;
		function pr(e, t, n) {
			var r = "";
			n += t;
			for (var i = t; i < n; i += 1) r += fr(e.getUint8(i));
			return r;
		}
		var mr = /^data:.*,/;
		function hr(e) {
			var t = new DataView(e), n;
			try {
				var r, i, a;
				if (t.getUint8(0) === 255 && t.getUint8(1) === 216) for (var o = t.byteLength, s = 2; s + 1 < o;) {
					if (t.getUint8(s) === 255 && t.getUint8(s + 1) === 225) {
						i = s;
						break;
					}
					s += 1;
				}
				if (i) {
					var c = i + 4, l = i + 10;
					if (pr(t, c, 4) === "Exif") {
						var u = t.getUint16(l);
						if (((r = u === 18761) || u === 19789) && t.getUint16(l + 2, r) === 42) {
							var d = t.getUint32(l + 4, r);
							d >= 8 && (a = l + d);
						}
					}
				}
				if (a) {
					for (var f = t.getUint16(a, r), p, m = 0; m < f; m += 1) if (p = a + m * 12 + 2, t.getUint16(p, r) === 274) {
						p += 8, n = t.getUint16(p, r), t.setUint16(p, 1, r);
						break;
					}
				}
			} catch {
				n = 1;
			}
			return n;
		}
		function gr(e) {
			var t = 0, n = 1, r = 1;
			switch (e) {
				case 2:
					n = -1;
					break;
				case 3:
					t = -180;
					break;
				case 4:
					r = -1;
					break;
				case 5:
					t = 90, r = -1;
					break;
				case 6:
					t = 90;
					break;
				case 7:
					t = 90, n = -1;
					break;
				case 8: t = -90;
			}
			return {
				rotate: t,
				scaleX: n,
				scaleY: r
			};
		}
		var _r = {
			render: function() {
				this.initContainer(), this.initCanvas(), this.initCropBox(), this.renderCanvas(), this.cropped && this.renderCropBox();
			},
			initContainer: function() {
				var e = this.element, t = this.options, n = this.container, r = this.cropper, i = Number(t.minContainerWidth), a = Number(t.minContainerHeight);
				un(r, k), dn(e, k);
				var o = {
					width: Math.max(n.offsetWidth, i >= 0 ? i : ut),
					height: Math.max(n.offsetHeight, a >= 0 ? a : dt)
				};
				this.containerData = o, z(r, {
					width: o.width,
					height: o.height
				}), un(e, k), dn(r, k);
			},
			initCanvas: function() {
				var e = this.containerData, t = this.imageData, n = this.options.viewMode, r = Math.abs(t.rotate) % 180 == 90, i = r ? t.naturalHeight : t.naturalWidth, a = r ? t.naturalWidth : t.naturalHeight, o = i / a, s = e.width, c = e.height;
				e.height * o > e.width ? n === 3 ? s = e.height * o : c = e.width / o : n === 3 ? c = e.width / o : s = e.height * o;
				var l = {
					aspectRatio: o,
					naturalWidth: i,
					naturalHeight: a,
					width: s,
					height: c
				};
				this.canvasData = l, this.limited = n === 1 || n === 2, this.limitCanvas(!0, !0), l.width = Math.min(Math.max(l.width, l.minWidth), l.maxWidth), l.height = Math.min(Math.max(l.height, l.minHeight), l.maxHeight), l.left = (e.width - l.width) / 2, l.top = (e.height - l.height) / 2, l.oldLeft = l.left, l.oldTop = l.top, this.initialCanvasData = R({}, l);
			},
			limitCanvas: function(e, t) {
				var n = this.options, r = this.containerData, i = this.canvasData, a = this.cropBoxData, o = n.viewMode, s = i.aspectRatio, c = this.cropped && a;
				if (e) {
					var l = Number(n.minCanvasWidth) || 0, u = Number(n.minCanvasHeight) || 0;
					o > 1 ? (l = Math.max(l, r.width), u = Math.max(u, r.height), o === 3 && (u * s > l ? l = u * s : u = l / s)) : o > 0 && (l ? l = Math.max(l, c ? a.width : 0) : u ? u = Math.max(u, c ? a.height : 0) : c && (l = a.width, (u = a.height) * s > l ? l = u * s : u = l / s));
					var d = U({
						aspectRatio: s,
						width: l,
						height: u
					});
					l = d.width, u = d.height, i.minWidth = l, i.minHeight = u, i.maxWidth = 1e400, i.maxHeight = 1e400;
				}
				if (t) {
					if (o > +!c) {
						var f = r.width - i.width, p = r.height - i.height;
						i.minLeft = Math.min(0, f), i.minTop = Math.min(0, p), i.maxLeft = Math.max(0, f), i.maxTop = Math.max(0, p), c && this.limited && (i.minLeft = Math.min(a.left, a.left + (a.width - i.width)), i.minTop = Math.min(a.top, a.top + (a.height - i.height)), i.maxLeft = a.left, i.maxTop = a.top, o === 2 && (i.width >= r.width && (i.minLeft = Math.min(0, f), i.maxLeft = Math.max(0, f)), i.height >= r.height && (i.minTop = Math.min(0, p), i.maxTop = Math.max(0, p))));
					} else i.minLeft = -i.width, i.minTop = -i.height, i.maxLeft = r.width, i.maxTop = r.height;
				}
			},
			renderCanvas: function(e, t) {
				var n = this.canvasData, r = this.imageData;
				if (t) {
					var i = ur({
						width: r.naturalWidth * Math.abs(r.scaleX || 1),
						height: r.naturalHeight * Math.abs(r.scaleY || 1),
						degree: r.rotate || 0
					}), a = i.width, o = i.height, s = n.width * (a / n.naturalWidth), c = n.height * (o / n.naturalHeight);
					n.left -= (s - n.width) / 2, n.top -= (c - n.height) / 2, n.width = s, n.height = c, n.aspectRatio = a / o, n.naturalWidth = a, n.naturalHeight = o, this.limitCanvas(!0, !1);
				}
				(n.width > n.maxWidth || n.width < n.minWidth) && (n.left = n.oldLeft), (n.height > n.maxHeight || n.height < n.minHeight) && (n.top = n.oldTop), n.width = Math.min(Math.max(n.width, n.minWidth), n.maxWidth), n.height = Math.min(Math.max(n.height, n.minHeight), n.maxHeight), this.limitCanvas(!1, !0), n.left = Math.min(Math.max(n.left, n.minLeft), n.maxLeft), n.top = Math.min(Math.max(n.top, n.minTop), n.maxTop), n.oldLeft = n.left, n.oldTop = n.top, z(this.canvas, R({
					width: n.width,
					height: n.height
				}, sr({
					translateX: n.left,
					translateY: n.top
				}))), this.renderImage(e), this.cropped && this.limited && this.limitCropBox(!0, !0);
			},
			renderImage: function(e) {
				var t = this.canvasData, n = this.imageData, r = n.naturalWidth * (t.width / t.naturalWidth), i = n.naturalHeight * (t.height / t.naturalHeight);
				R(n, {
					width: r,
					height: i,
					left: (t.width - r) / 2,
					top: (t.height - i) / 2
				}), z(this.image, R({
					width: n.width,
					height: n.height
				}, sr(R({
					translateX: n.left,
					translateY: n.top
				}, n)))), e && this.output();
			},
			initCropBox: function() {
				var e = this.options, t = this.canvasData, n = e.aspectRatio || e.initialAspectRatio, r = Number(e.autoCropArea) || .8, i = {
					width: t.width,
					height: t.height
				};
				n && (t.height * n > t.width ? i.height = i.width / n : i.width = i.height * n), this.cropBoxData = i, this.limitCropBox(!0, !0), i.width = Math.min(Math.max(i.width, i.minWidth), i.maxWidth), i.height = Math.min(Math.max(i.height, i.minHeight), i.maxHeight), i.width = Math.max(i.minWidth, i.width * r), i.height = Math.max(i.minHeight, i.height * r), i.left = t.left + (t.width - i.width) / 2, i.top = t.top + (t.height - i.height) / 2, i.oldLeft = i.left, i.oldTop = i.top, this.initialCropBoxData = R({}, i);
			},
			limitCropBox: function(e, t) {
				var n = this.options, r = this.containerData, i = this.canvasData, a = this.cropBoxData, o = this.limited, s = n.aspectRatio;
				if (e) {
					var c = Number(n.minCropBoxWidth) || 0, l = Number(n.minCropBoxHeight) || 0, u = o ? Math.min(r.width, i.width, i.width + i.left, r.width - i.left) : r.width, d = o ? Math.min(r.height, i.height, i.height + i.top, r.height - i.top) : r.height;
					c = Math.min(c, r.width), l = Math.min(l, r.height), s && (c && l ? l * s > c ? l = c / s : c = l * s : c ? l = c / s : l && (c = l * s), d * s > u ? d = u / s : u = d * s), a.minWidth = Math.min(c, u), a.minHeight = Math.min(l, d), a.maxWidth = u, a.maxHeight = d;
				}
				t && (o ? (a.minLeft = Math.max(0, i.left), a.minTop = Math.max(0, i.top), a.maxLeft = Math.min(r.width, i.left + i.width) - a.width, a.maxTop = Math.min(r.height, i.top + i.height) - a.height) : (a.minLeft = 0, a.minTop = 0, a.maxLeft = r.width - a.width, a.maxTop = r.height - a.height));
			},
			renderCropBox: function() {
				var e = this.options, t = this.containerData, n = this.cropBoxData;
				(n.width > n.maxWidth || n.width < n.minWidth) && (n.left = n.oldLeft), (n.height > n.maxHeight || n.height < n.minHeight) && (n.top = n.oldTop), n.width = Math.min(Math.max(n.width, n.minWidth), n.maxWidth), n.height = Math.min(Math.max(n.height, n.minHeight), n.maxHeight), this.limitCropBox(!1, !0), n.left = Math.min(Math.max(n.left, n.minLeft), n.maxLeft), n.top = Math.min(Math.max(n.top, n.minTop), n.maxTop), n.oldLeft = n.left, n.oldTop = n.top, e.movable && e.cropBoxMovable && hn(this.face, j, n.width >= t.width && n.height >= t.height ? y : _), z(this.cropBox, R({
					width: n.width,
					height: n.height,
					borderRadius: e.borderRadius
				}, sr({
					translateX: n.left,
					translateY: n.top
				}))), this.cropped && this.limited && this.limitCanvas(!0, !0), this.disabled || this.output();
			},
			output: function() {
				this.preview(), tr(this.element, ce, this.getData());
			}
		}, ei = {
			initPreview: function() {
				var e = this.element, t = this.crossOrigin, n = this.options.preview, r = t ? this.crossOriginUrl : this.url, i = e.alt || "The image to preview", a = document.createElement("img");
				if (t && (a.crossOrigin = t), a.src = r, a.alt = i, this.viewBox.appendChild(a), this.viewBoxImage = a, n) {
					var o = n;
					typeof n == "string" ? o = e.ownerDocument.querySelectorAll(n) : n.querySelector && (o = [n]), this.previews = o, L(o, function(e) {
						var n = document.createElement("img");
						hn(e, ae, {
							width: e.offsetWidth,
							height: e.offsetHeight,
							html: e.innerHTML
						}), t && (n.crossOrigin = t), n.src = r, n.alt = i, n.style.cssText = "display:block;width:100%;height:auto;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;image-orientation:0deg!important;", e.innerHTML = "", e.appendChild(n);
					});
				}
			},
			resetPreview: function() {
				L(this.previews, function(e) {
					var t = mn(e, ae);
					z(e, {
						width: t.width,
						height: t.height
					}), e.innerHTML = t.html, gn(e, ae);
				});
			},
			preview: function() {
				var e = this.imageData, t = this.canvasData, n = this.cropBoxData, r = n.width, i = n.height, a = e.width, o = e.height, s = n.left - t.left - e.left, c = n.top - t.top - e.top;
				this.cropped && !this.disabled && (z(this.viewBoxImage, R({
					width: a,
					height: o
				}, sr(R({
					translateX: -s,
					translateY: -c
				}, e)))), L(this.previews, function(t) {
					var n = mn(t, ae), l = n.width, u = n.height, d = l, f = u, p = 1;
					r && (p = l / r, f = i * p), i && f > u && (p = u / i, d = r * p, f = u), z(t, {
						width: d,
						height: f
					}), z(t.getElementsByTagName("img")[0], R({
						width: a * p,
						height: o * p
					}, sr(R({
						translateX: -s * p,
						translateY: -c * p
					}, e))));
				}));
			}
		}, ti = {
			bind: function() {
				var e = this.element, t = this.options, n = this.cropper;
				rn(t.cropstart) && er(e, P, t.cropstart), rn(t.cropmove) && er(e, ue, t.cropmove), rn(t.cropend) && er(e, le, t.cropend), rn(t.crop) && er(e, ce, t.crop), rn(t.zoom) && er(e, rt, t.zoom), er(n, he, this.onCropStart = this.cropStart.bind(this)), t.zoomable && t.zoomOnWheel && er(n, nt, this.onWheel = this.wheel.bind(this), {
					passive: !1,
					capture: !0
				}), t.toggleDragModeOnDblclick && er(n, de, this.onDblclick = this.dblclick.bind(this)), er(e.ownerDocument, ge, this.onCropMove = this.cropMove.bind(this)), er(e.ownerDocument, _e, this.onCropEnd = this.cropEnd.bind(this)), er(e.ownerDocument.defaultView, N, this.onCropBlur = this.cropEnd.bind(this)), t.responsive && er(window, tt, this.onResize = this.resize.bind(this));
			},
			unbind: function() {
				var e = this.element, t = this.options, n = this.cropper;
				rn(t.cropstart) && _n(e, P, t.cropstart), rn(t.cropmove) && _n(e, ue, t.cropmove), rn(t.cropend) && _n(e, le, t.cropend), rn(t.crop) && _n(e, ce, t.crop), rn(t.zoom) && _n(e, rt, t.zoom), _n(n, he, this.onCropStart), t.zoomable && t.zoomOnWheel && _n(n, nt, this.onWheel, {
					passive: !1,
					capture: !0
				}), t.toggleDragModeOnDblclick && _n(n, de, this.onDblclick), _n(e.ownerDocument, ge, this.onCropMove), _n(e.ownerDocument, _e, this.onCropEnd), _n(e.ownerDocument.defaultView, N, this.onCropBlur), t.responsive && _n(window, tt, this.onResize);
			}
		}, ni = .5522848;
		function ri(e) {
			return e.length === 1 ? [
				e[0],
				e[0],
				e[0],
				e[0]
			] : e.length === 2 ? [
				e[0],
				e[1],
				e[0],
				e[1]
			] : e.length === 3 ? [
				e[0],
				e[1],
				e[2],
				e[1]
			] : e.slice(0, 4);
		}
		function ii(e, t, n) {
			return e.trim().split(/\s+/).map(function(e) {
				var r = Number.parseFloat(e);
				return e.endsWith("%") ? r * t / 100 : (r || 0) * n;
			});
		}
		function W(e, t, n, r) {
			var i = String(e || 0).trim().split("/"), a = ri(ii(i[0], t, r)), o = ri(ii(i[1] || i[0], n, r)), s = [
				{
					x: a[0],
					y: o[0]
				},
				{
					x: a[1],
					y: o[1]
				},
				{
					x: a[2],
					y: o[2]
				},
				{
					x: a[3],
					y: o[3]
				}
			], c = Math.min(1, t / (s[0].x + s[1].x || 1), t / (s[3].x + s[2].x || 1), n / (s[0].y + s[3].y || 1), n / (s[1].y + s[2].y || 1));
			return s.map(function(e) {
				var t = e.x, n = e.y;
				return {
					x: t * c,
					y: n * c
				};
			});
		}
		function G(e, t, n, r, i) {
			var a = o(W(r, t, n, i), 4), s = a[0], c = a[1], l = a[2], u = a[3], d = ni;
			e.beginPath(), e.moveTo(s.x, 0), e.lineTo(t - c.x, 0), e.bezierCurveTo(t - c.x + c.x * d, 0, t, c.y - c.y * d, t, c.y), e.lineTo(t, n - l.y), e.bezierCurveTo(t, n - l.y + l.y * d, t - l.x + l.x * d, n, t - l.x, n), e.lineTo(u.x, n), e.bezierCurveTo(u.x - u.x * d, n, 0, n - u.y + u.y * d, 0, n - u.y), e.lineTo(0, s.y), e.bezierCurveTo(0, s.y - s.y * d, s.x - s.x * d, 0, s.x, 0), e.closePath(), e.fill();
		}
		function ai(e, t, n) {
			var r = this.options, i = this.canvasData, a = this.containerData, o = i.width, s = i.height, c = i.naturalWidth, l = i.naturalHeight;
			if ((e = Number(e)) >= 0 && this.ready && !this.disabled && r.zoomable) {
				var u = c * e, d = l * e;
				if (tr(this.element, rt, {
					ratio: e,
					oldRatio: o / c,
					originalEvent: n
				}) === !1) return this;
				if (nn(t) && I(t.x) && I(t.y)) i.left -= (u - o) * ((t.x - i.left) / o), i.top -= (d - s) * ((t.y - i.top) / s);
				else if (r.zoomAroundCenter) {
					var f = a.width / 2, p = a.height / 2;
					i.left -= (u - o) * ((f - i.left) / o), i.top -= (d - s) * ((p - i.top) / s);
				} else if (n) {
					var m = this.pointers, h = nr(this.cropper), g = m && Object.keys(m).length ? H(m) : {
						pageX: n.pageX,
						pageY: n.pageY
					};
					i.left -= (u - o) * ((g.pageX - h.left - i.left) / o), i.top -= (d - s) * ((g.pageY - h.top - i.top) / s);
				} else i.left -= (u - o) / 2, i.top -= (d - s) / 2;
				i.width = u, i.height = d, this.renderCanvas(!0);
			}
			return this;
		}
		function oi(e, t) {
			var n = this.canvasData;
			return e = Number(e), e = e < 0 ? 1 / (1 - e) : 1 + e, ai.call(this, n.width * e / n.naturalWidth, null, t);
		}
		function si(e, t) {
			return oi.call(this, e, t);
		}
		var ci = {
			crop: function() {
				return this.ready && !this.cropped && !this.disabled && (this.cropped = !0, this.limitCropBox(!0, !0), this.options.modal && un(this.dragBox, re), dn(this.cropBox, k), this.setCropBoxData(this.initialCropBoxData)), this;
			},
			reset: function() {
				return this.ready && !this.disabled && (this.imageData = R({}, this.initialImageData), this.canvasData = R({}, this.initialCanvasData), this.cropBoxData = R({}, this.initialCropBoxData), this.renderCanvas(), this.cropped && this.renderCropBox()), this;
			},
			clear: function() {
				return this.cropped && !this.disabled && (R(this.cropBoxData, {
					left: 0,
					top: 0,
					width: 0,
					height: 0
				}), this.cropped = !1, this.renderCropBox(), this.limitCanvas(!0, !0), this.renderCanvas(), dn(this.dragBox, re), un(this.cropBox, k)), this;
			},
			replace: function(e) {
				var t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1];
				return !this.disabled && e && (this.isImg && (this.element.src = e), t ? (this.url = e, this.image.src = e, this.ready && (this.viewBoxImage.src = e, L(this.previews, function(t) {
					t.getElementsByTagName("img")[0].src = e;
				}))) : (this.isImg && (this.replaced = !0), this.options.data = null, this.uncreate(), this.load(e))), this;
			},
			enable: function() {
				return this.ready && this.disabled && (this.disabled = !1, dn(this.cropper, O)), this;
			},
			disable: function() {
				return this.ready && !this.disabled && (this.disabled = !0, un(this.cropper, O)), this;
			},
			destroy: function() {
				var e = this.element;
				return e[g] && (e[g] = void 0, this.isImg && this.replaced && (e.src = this.originalUrl), this.uncreate()), this;
			},
			move: function(e) {
				var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e, n = this.canvasData, r = n.left, i = n.top;
				return this.moveTo(_t(e) ? e : r + Number(e), _t(t) ? t : i + Number(t));
			},
			moveTo: function(e) {
				var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e, n = this.canvasData, r = !1;
				return e = Number(e), t = Number(t), this.ready && !this.disabled && this.options.movable && (I(e) && (n.left = e, r = !0), I(t) && (n.top = t, r = !0), r && this.renderCanvas(!0)), this;
			},
			zoom: function(e) {
				return oi.call(this, e);
			},
			zoomTo: function(e, t) {
				return ai.call(this, e, t);
			},
			rotate: function(e) {
				return this.rotateTo((this.imageData.rotate || 0) + Number(e));
			},
			rotateTo: function(e) {
				return e = Number(e), I(e) && this.ready && !this.disabled && this.options.rotatable && (this.imageData.rotate = e % 360, this.renderCanvas(!0, !0)), this;
			},
			scaleX: function(e) {
				var t = this.imageData.scaleY;
				return this.scale(e, I(t) ? t : 1);
			},
			scaleY: function(e) {
				var t = this.imageData.scaleX;
				return this.scale(I(t) ? t : 1, e);
			},
			scale: function(e) {
				var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : e, n = this.imageData, r = !1;
				return e = Number(e), t = Number(t), this.ready && !this.disabled && this.options.scalable && (I(e) && (n.scaleX = e, r = !0), I(t) && (n.scaleY = t, r = !0), r && this.renderCanvas(!0, !0)), this;
			},
			getData: function() {
				var e = arguments.length > 0 && arguments[0] !== void 0 && arguments[0], t = this.options, n = this.imageData, r = this.canvasData, i = this.cropBoxData, a;
				if (this.ready && this.cropped) {
					a = {
						x: i.left - r.left,
						y: i.top - r.top,
						width: i.width,
						height: i.height
					};
					var o = n.width / n.naturalWidth;
					if (L(a, function(e, t) {
						a[t] = cn(e / o);
					}), e) {
						var s = Math.round(a.y + a.height), c = Math.round(a.x + a.width);
						a.x = Math.round(a.x), a.y = Math.round(a.y), a.width = c - a.x, a.height = s - a.y;
					}
				} else a = {
					x: 0,
					y: 0,
					width: 0,
					height: 0
				};
				return t.rotatable && (a.rotate = n.rotate || 0), t.scalable && (a.scaleX = n.scaleX || 1, a.scaleY = n.scaleY || 1), a;
			},
			setData: function(e) {
				var t = this.options, n = this.imageData, r = this.canvasData, i = {};
				if (this.ready && !this.disabled && nn(e)) {
					var a = !1;
					t.rotatable && I(e.rotate) && e.rotate !== n.rotate && (n.rotate = e.rotate, a = !0), t.scalable && (I(e.scaleX) && e.scaleX !== n.scaleX && (n.scaleX = e.scaleX, a = !0), I(e.scaleY) && e.scaleY !== n.scaleY && (n.scaleY = e.scaleY, a = !0)), a && this.renderCanvas(!0, !0);
					var o = n.width / n.naturalWidth;
					I(e.x) && (i.left = e.x * o + r.left), I(e.y) && (i.top = e.y * o + r.top), I(e.width) && (i.width = e.width * o), I(e.height) && (i.height = e.height * o), this.setCropBoxData(i);
				}
				return this;
			},
			getContainerData: function() {
				return this.ready ? R({}, this.containerData) : {};
			},
			getImageData: function() {
				return this.sized ? R({}, this.imageData) : {};
			},
			getCanvasData: function() {
				var e = this.canvasData, t = {};
				return this.ready && L([
					"left",
					"top",
					"width",
					"height",
					"naturalWidth",
					"naturalHeight"
				], function(n) {
					t[n] = e[n];
				}), t;
			},
			setCanvasData: function(e) {
				var t = this.canvasData, n = t.aspectRatio;
				return this.ready && !this.disabled && nn(e) && (I(e.left) && (t.left = e.left), I(e.top) && (t.top = e.top), I(e.width) ? (t.width = e.width, t.height = e.width / n) : I(e.height) && (t.height = e.height, t.width = e.height * n), this.renderCanvas(!0)), this;
			},
			getCropBoxData: function() {
				var e = this.cropBoxData, t;
				return this.ready && this.cropped && (t = {
					left: e.left,
					top: e.top,
					width: e.width,
					height: e.height
				}), t || {};
			},
			setCropBoxData: function(e) {
				var t = this.cropBoxData, n = this.options.aspectRatio, r, i;
				return this.ready && this.cropped && !this.disabled && nn(e) && (I(e.left) && (t.left = e.left), I(e.top) && (t.top = e.top), I(e.width) && e.width !== t.width && (r = !0, t.width = e.width), I(e.height) && e.height !== t.height && (i = !0, t.height = e.height), n && (r ? t.height = t.width / n : i && (t.width = t.height * n)), this.renderCropBox()), this;
			},
			getCroppedCanvas: function() {
				var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
				if (!this.ready || !window.HTMLCanvasElement) return null;
				var t = this.canvasData, n = dr(this.image, this.imageData, t, e);
				if (!this.cropped) return n;
				var r = this.getData(e.rounded), i = r.x, a = r.y, o = r.width, c = r.height, l = n.width / Math.floor(t.naturalWidth);
				l !== 1 && (i *= l, a *= l, o *= l, c *= l);
				var u = o / c, d = U({
					aspectRatio: u,
					width: e.maxWidth || 1e400,
					height: e.maxHeight || 1e400
				}), f = U({
					aspectRatio: u,
					width: e.minWidth || 0,
					height: e.minHeight || 0
				}, "cover"), p = U({
					aspectRatio: u,
					width: e.width || (l === 1 ? o : n.width),
					height: e.height || (l === 1 ? c : n.height)
				}), m = p.width, h = p.height;
				m = Math.min(d.width, Math.max(f.width, m)), h = Math.min(d.height, Math.max(f.height, h));
				var g = document.createElement("canvas"), _ = g.getContext("2d");
				g.width = cn(m), g.height = cn(h), _.fillStyle = e.fillColor || "transparent", _.fillRect(0, 0, m, h);
				var v = e.imageSmoothingEnabled, y = v === void 0 || v, ee = e.imageSmoothingQuality;
				_.imageSmoothingEnabled = y, ee && (_.imageSmoothingQuality = ee), rn(e.beforeDraw) && e.beforeDraw.call(this, _, g);
				var b = n.width, x = n.height, S = i, C = a, w, T, E, te, D, O;
				S <= -o || S > b ? D = E = w = S = 0 : S <= 0 ? (E = -S, S = 0, D = w = Math.min(b, o + S)) : S <= b && (E = 0, D = w = Math.min(o, b - S)), w <= 0 || C <= -c || C > x ? O = te = T = C = 0 : C <= 0 ? (te = -C, C = 0, O = T = Math.min(x, c + C)) : C <= x && (te = 0, O = T = Math.min(c, x - C));
				var k = [
					S,
					C,
					w,
					T
				];
				if (D > 0 && O > 0) {
					var A = m / o;
					k.push(E * A, te * A, D * A, O * A);
				}
				return _.drawImage.apply(_, [n].concat(s(k.map(function(e) {
					return Math.floor(cn(e));
				})))), this.options.borderRadius && (_.globalCompositeOperation = "destination-in", _.fillStyle = "#000", G(_, m, h, this.options.borderRadius, m / this.cropBoxData.width)), g;
			},
			setAspectRatio: function(e) {
				var t = this.options;
				return !this.disabled && !_t(e) && (t.aspectRatio = Math.max(0, e) || NaN, this.ready && (this.initCropBox(), this.cropped && this.renderCropBox())), this;
			},
			setDragMode: function(e) {
				var t = this.options, n = this.dragBox, r = this.face;
				if (this.ready && !this.disabled) {
					var i = e === M, a = t.movable && e === oe;
					e = i || a ? e : se, t.dragMode = e, hn(n, j, e), fn(n, D, i), fn(n, ie, a), t.cropBoxMovable || (hn(r, j, e), fn(r, D, i), fn(r, ie, a));
				}
				return this;
			}
		}, li = {
			resize: function() {
				if (!this.disabled) {
					var e = this.options, t = this.container, n = this.containerData, r = t.offsetWidth / n.width, i = t.offsetHeight / n.height, a = Math.abs(r - 1) > Math.abs(i - 1) ? r : i;
					if (a !== 1) {
						var o, s;
						e.restore && (o = this.getCanvasData(), s = this.getCropBoxData()), this.render(), e.restore && (this.setCanvasData(L(o, function(e, t) {
							o[t] = e * a;
						})), this.setCropBoxData(L(s, function(e, t) {
							s[t] = e * a;
						})));
					}
				}
			},
			dblclick: function() {
				this.disabled || this.options.dragMode === se || this.setDragMode(function(e, t) {
					return e.classList ? e.classList.contains(t) : e.className.split(ct).indexOf(t) > -1;
				}(this.dragBox, D) ? oe : M);
			},
			wheel: function(e) {
				var t = this, n = Number(this.options.wheelZoomRatio) || .1, r = 1;
				this.disabled || (e.preventDefault(), this.wheeling || (this.wheeling = !0, setTimeout(function() {
					t.wheeling = !1;
				}, 50), e.deltaY ? r = e.deltaY > 0 ? 1 : -1 : e.wheelDelta ? r = -e.wheelDelta / 120 : e.detail && (r = e.detail > 0 ? 1 : -1), si.call(this, -r * n, e)));
			},
			cropStart: function(e) {
				var t = e.buttons, n = e.button;
				if (!(this.disabled || (e.type === "mousedown" || e.type === "pointerdown" && e.pointerType === "mouse") && (I(t) && t !== 1 || I(n) && n !== 0 || e.ctrlKey))) {
					var r = this.options, i = this.pointers, a;
					e.changedTouches ? L(e.changedTouches, function(e) {
						i[e.identifier] = lr(e);
					}) : i[e.pointerId || 0] = lr(e), a = Object.keys(i).length > 1 && r.zoomable && r.zoomOnTouch ? ee : mn(e.target, j), at.test(a) && tr(this.element, P, {
						originalEvent: e,
						action: a
					}) !== !1 && (e.preventDefault(), this.action = a, this.cropping = !1, this.cropBoxDragStartData = null, this.cropBoxDragStartAction = r.cropBoxMoveMode === "dragStart" && a !== v && a !== y && a !== ee ? a : "", a === v && (this.cropping = !0, un(this.dragBox, re)));
				}
			},
			cropMove: function(e) {
				var t = this.action;
				if (!this.disabled && t) {
					var n = this.pointers;
					e.preventDefault(), tr(this.element, ue, {
						originalEvent: e,
						action: t
					}) !== !1 && (e.changedTouches ? L(e.changedTouches, function(e) {
						R(n[e.identifier] || {}, lr(e, !0));
					}) : R(n[e.pointerId || 0] || {}, lr(e, !0)), this.change(e));
				}
			},
			cropEnd: function(e) {
				if (!this.disabled) {
					var t = this.action, n = this.pointers;
					e.type === N ? Object.keys(n).forEach(function(e) {
						delete n[e];
					}) : e.changedTouches ? L(e.changedTouches, function(e) {
						delete n[e.identifier];
					}) : delete n[e.pointerId || 0], t && (e.preventDefault(), Object.keys(n).length || (this.action = "", this.cropBoxDragStartData = null, this.cropBoxDragStartAction = ""), this.cropping && (this.cropping = !1, fn(this.dragBox, re, this.cropped && this.options.modal)), tr(this.element, le, {
						originalEvent: e,
						action: t
					}));
				}
			}
		};
		function ui(e, t, n, r, i) {
			var a = r.left + r.width / 2, o = r.top + r.height / 2, s = e === b || e === w || e === E, c = e === S || e === E || e === te, l = e === b || e === x, u = e === C || e === S, d = r.width, f = r.height;
			n ? l || !u && c ? (d += (s ? 2 : -2) * t.x, f = d / n) : (f += (c ? 2 : -2) * t.y, d = f * n) : (d += (s ? 2 : -2) * t.x, f += (c ? 2 : -2) * t.y), d < 0 && (d = -d, !n || l || !u && c) && (s = !s), f < 0 && (f = -f, !n || u || !u && !c) && (c = !c);
			var p = Math.max(0, 2 * Math.min(a - i.minLeft, i.maxWidth - a)), m = Math.max(0, 2 * Math.min(o - i.minTop, i.maxHeight - o)), h = Math.min(r.minWidth, p), g = Math.min(r.minHeight, m);
			if (n) {
				var _ = Math.max(d ? h / d : 0, f ? g / f : 0, 1), v = Math.min(d ? p / d : 0, f ? m / f : 0), y = Math.min(_, v);
				d *= y, f *= y;
			} else d = Math.min(Math.max(d, h), p), f = Math.min(Math.max(f, g), m);
			return e = s ? c ? E : w : c ? te : T, l ? e = s ? b : x : u && (e = c ? S : C), {
				action: e,
				left: a - d / 2,
				top: o - f / 2,
				width: d,
				height: f
			};
		}
		var di = { change: function(e) {
			var t = this.options, n = this.canvasData, r = this.containerData, i = this.cropBoxData, o = this.pointers, s = this.action, c = t.aspectRatio, l = i.left, u = i.top, d = i.width, f = i.height, p = l + d, m = u + f, h = 0, g = 0, D = r.width, O = r.height, A = !0, ne;
			!c && e.shiftKey && (c = d && f ? d / f : 1), this.limited && (h = i.minLeft, g = i.minTop, D = h + Math.min(r.width, n.width, n.left + n.width), O = g + Math.min(r.height, n.height, n.top + n.height));
			var re = o[Object.keys(o)[0]], ie = t.cropBoxMoveMode === "dragStart" && this.cropBoxDragStartAction && [
				_,
				b,
				C,
				S,
				x,
				w,
				T,
				E,
				te
			].includes(s);
			ie && (this.cropBoxDragStartData ||= a({}, i), Object.assign(i, this.cropBoxDragStartData), l = i.left, u = i.top, d = i.width, f = i.height, p = l + d, m = u + f, s = this.cropBoxDragStartAction);
			var j = {
				x: re.endX - re.startX,
				y: re.endY - re.startY
			};
			if (t.cropBoxResizeAroundCenter && [
				b,
				C,
				S,
				x,
				w,
				T,
				E,
				te
			].includes(s)) {
				var ae = ui(s, j, c, i, {
					minLeft: h,
					minTop: g,
					maxWidth: D,
					maxHeight: O
				});
				i.left = ae.left, i.top = ae.top, i.width = ae.width, i.height = ae.height, this.action = ae.action, this.renderCropBox(), ie || L(o, function(e) {
					e.startX = e.endX, e.startY = e.endY;
				});
			} else {
				var M = function(e) {
					switch (e) {
						case b:
							p + j.x > D && (j.x = D - p);
							break;
						case x:
							l + j.x < h && (j.x = h - l);
							break;
						case C:
							u + j.y < g && (j.y = g - u);
							break;
						case S: m + j.y > O && (j.y = O - m);
					}
				};
				switch (s) {
					case _:
						l += j.x, u += j.y;
						break;
					case b:
						if (j.x >= 0 && (p >= D || c && (u <= g || m >= O))) {
							A = !1;
							break;
						}
						M(b), (d += j.x) < 0 && (s = x, d = -d, l -= d, d < i.minWidth && (d = i.minWidth, l = i.left - d)), c && (f = d / c, u += (i.height - f) / 2);
						break;
					case C:
						if (j.y <= 0 && (u <= g || c && (l <= h || p >= D))) {
							A = !1;
							break;
						}
						M(C), f -= j.y, u += j.y, f < 0 && (s = S, f = -f, u -= f, f < i.minHeight && (f = i.minHeight, u = m)), c && (d = f * c, l += (i.width - d) / 2);
						break;
					case x:
						if (j.x <= 0 && (l <= h || c && (u <= g || m >= O))) {
							A = !1;
							break;
						}
						M(x), d -= j.x, l += j.x, d < 0 && (s = b, d = -d, l -= d, d < i.minWidth && (d = i.minWidth, l = p)), c && (f = d / c, u += (i.height - f) / 2);
						break;
					case S:
						if (j.y >= 0 && (m >= O || c && (l <= h || p >= D))) {
							A = !1;
							break;
						}
						M(S), (f += j.y) < 0 && (s = C, f = -f, u -= f, f < i.minHeight && (f = i.minHeight, u = i.top - f)), c && (d = f * c, l += (i.width - d) / 2);
						break;
					case w:
						if (c) {
							if (j.y <= 0 && (u <= g || p >= D)) {
								A = !1;
								break;
							}
							M(C), f -= j.y, u += j.y, d = f * c;
						} else M(C), M(b), j.x >= 0 ? p < D ? d += j.x : j.y <= 0 && u <= g && (A = !1) : d += j.x, j.y <= 0 ? u > g && (f -= j.y, u += j.y) : (f -= j.y, u += j.y);
						d < 0 && f < 0 ? (s = te, f = -f, d = -d, u -= f, l -= d) : d < 0 ? (s = T, d = -d, l -= d) : f < 0 && (s = E, f = -f, u -= f);
						break;
					case T:
						if (c) {
							if (j.y <= 0 && (u <= g || l <= h)) {
								A = !1;
								break;
							}
							M(C), f -= j.y, u += j.y, d = f * c, l += i.width - d;
						} else M(C), M(x), j.x <= 0 ? l > h ? (d -= j.x, l += j.x) : j.y <= 0 && u <= g && (A = !1) : (d -= j.x, l += j.x), j.y <= 0 ? u > g && (f -= j.y, u += j.y) : (f -= j.y, u += j.y);
						d < 0 && f < 0 ? (s = E, f = -f, d = -d, u -= f, l -= d) : d < 0 ? (s = w, d = -d, l -= d) : f < 0 && (s = te, f = -f, u -= f);
						break;
					case te:
						if (c) {
							if (j.x <= 0 && (l <= h || m >= O)) {
								A = !1;
								break;
							}
							M(x), d -= j.x, l += j.x, f = d / c;
						} else M(S), M(x), j.x <= 0 ? l > h ? (d -= j.x, l += j.x) : j.y >= 0 && m >= O && (A = !1) : (d -= j.x, l += j.x), j.y >= 0 ? m < O && (f += j.y) : f += j.y;
						d < 0 && f < 0 ? (s = w, f = -f, d = -d, u -= f, l -= d) : d < 0 ? (s = E, d = -d, l -= d) : f < 0 && (s = T, f = -f, u -= f);
						break;
					case E:
						if (c) {
							if (j.x >= 0 && (p >= D || m >= O)) {
								A = !1;
								break;
							}
							M(b), d += j.x, f = d / c;
						} else M(S), M(b), j.x >= 0 ? p < D ? d += j.x : j.y >= 0 && m >= O && (A = !1) : d += j.x, j.y >= 0 ? m < O && (f += j.y) : f += j.y;
						d < 0 && f < 0 ? (s = T, f = -f, d = -d, u -= f, l -= d) : d < 0 ? (s = te, d = -d, l -= d) : f < 0 && (s = w, f = -f, u -= f);
						break;
					case y:
						this.move(j.x, j.y), A = !1;
						break;
					case ee:
						si.call(this, cr(o), e), A = !1;
						break;
					case v:
						if (!j.x || !j.y) {
							A = !1;
							break;
						}
						ne = nr(this.cropper), l = re.startX - ne.left, u = re.startY - ne.top, c ? (d = Math.max(Math.abs(j.x), Math.abs(j.y) * c, i.minWidth, i.minHeight * c), f = d / c) : (d = Math.max(Math.abs(j.x), i.minWidth), f = Math.max(Math.abs(j.y), i.minHeight)), j.x > 0 ? s = j.y > 0 ? E : w : j.x < 0 && (l -= d, s = j.y > 0 ? te : T), j.y < 0 && (u -= f), this.cropped || (dn(this.cropBox, k), this.cropped = !0, this.limited && this.limitCropBox(!0, !0));
				}
				A && (i.width = d, i.height = f, i.left = l, i.top = u, this.action = s, this.renderCropBox()), L(o, function(e) {
					s !== v && !ie && (e.startX = e.endX, e.startY = e.endY);
				});
			}
		} }, fi = p.Cropper, pi = /*#__PURE__*/ function() {
			function e(t) {
				var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
				if (function(e, t) {
					if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
				}(this, e), !t || !lt.test(t.tagName)) throw Error("The first argument is required and must be an <img> or <canvas> element.");
				this.element = t, this.options = R({}, ft, nn(n) && n), this.cropped = !1, this.disabled = !1, this.pointers = {}, this.ready = !1, this.reloading = !1, this.replaced = !1, this.sized = !1, this.sizing = !1, this.init();
			}
			return function(e, n, r) {
				return n && t(e.prototype, n), r && t(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
			}(e, [
				{
					key: "init",
					value: function() {
						var e = this.element, t = e.tagName.toLowerCase(), n;
						if (!e[g]) {
							if (e[g] = this, t === "img") {
								if (this.isImg = !0, n = e.getAttribute("src") || "", this.originalUrl = n, !n) return;
								n = e.src;
							} else t === "canvas" && window.HTMLCanvasElement && (n = e.toDataURL());
							this.load(n);
						}
					}
				},
				{
					key: "load",
					value: function(e) {
						var t = this;
						if (e) {
							this.url = e, this.imageData = {};
							var n = this.element, r = this.options;
							if (!r.rotatable && !r.scalable && (r.checkOrientation = !1), !r.checkOrientation || !window.ArrayBuffer) this.clone();
							else if (ot.test(e)) st.test(e) ? this.read(function(e) {
								var t = e.replace(mr, ""), n = atob(t), r = new ArrayBuffer(n.length), i = new Uint8Array(r);
								return L(i, function(e, t) {
									i[t] = n.charCodeAt(t);
								}), r;
							}(e)) : this.clone();
							else {
								var i = new XMLHttpRequest(), a = this.clone.bind(this);
								this.reloading = !0, this.xhr = i, i.onabort = a, i.onerror = a, i.ontimeout = a, i.onprogress = function() {
									i.getResponseHeader("content-type") !== it && i.abort();
								}, i.onload = function() {
									t.read(i.response);
								}, i.onloadend = function() {
									t.reloading = !1, t.xhr = null;
								}, r.checkCrossOrigin && ar(e) && n.crossOrigin && (e = or(e)), i.open("GET", e, !0), i.responseType = "arraybuffer", i.withCredentials = n.crossOrigin === "use-credentials", i.send();
							}
						}
					}
				},
				{
					key: "read",
					value: function(e) {
						var t = this.options, n = this.imageData, r = hr(e), i = 0, a = 1, o = 1;
						if (r > 1) {
							this.url = function(e, t) {
								for (var n = [], r = 8192, i = new Uint8Array(e); i.length > 0;) n.push(fr.apply(null, on(i.subarray(0, r)))), i = i.subarray(r);
								return `data:${t};base64,${btoa(n.join(""))}`;
							}(e, it);
							var s = gr(r);
							i = s.rotate, a = s.scaleX, o = s.scaleY;
						}
						t.rotatable && (n.rotate = i), t.scalable && (n.scaleX = a, n.scaleY = o), this.clone();
					}
				},
				{
					key: "clone",
					value: function() {
						var e = this, t = this.element, n = this.options, r = this.url, i = t.crossOrigin, a = r;
						this.options.checkCrossOrigin && ar(r) && (i ||= "anonymous", a = or(r)), this.crossOrigin = i, this.crossOriginUrl = a;
						var o = document.createElement("img");
						i && (o.crossOrigin = i), o.src = a || r, o.alt = t.alt || "The image to crop", this.image = o, o.onload = this.start.bind(this), rn(n.error) && er(t, fe, n.error, { once: !0 }), o.onerror = function(n) {
							tr(t, fe, n), e.stop();
						}, un(o, A), t.parentNode.insertBefore(o, t.nextSibling);
					}
				},
				{
					key: "start",
					value: function() {
						var e = this, t = this.image;
						t.onload = null, t.onerror = null, this.sizing = !0;
						var n = p.navigator && /(?:iPad|iPhone|iPod).*?AppleWebKit/i.test(p.navigator.userAgent), r = function(t, n) {
							R(e.imageData, {
								naturalWidth: t,
								naturalHeight: n,
								aspectRatio: t / n
							}), e.initialImageData = R({}, e.imageData), e.sizing = !1, e.sized = !0, e.build();
						}, i = document.createElement("img"), a = document.body || document.documentElement;
						this.sizingImage = i, i.onload = function() {
							r(i.width, i.height), n || a.removeChild(i);
						}, i.src = t.src, n || (i.style.cssText = "left:0;max-height:none!important;max-width:none!important;min-height:0!important;min-width:0!important;opacity:0;image-orientation:0deg;position:absolute;top:0;z-index:-1;", a.appendChild(i));
					}
				},
				{
					key: "stop",
					value: function() {
						var e = this.image;
						e.onload = null, e.onerror = null, e.parentNode.removeChild(e), this.image = null;
					}
				},
				{
					key: "build",
					value: function() {
						if (this.sized && !this.ready) {
							var e = this.element, t = this.options, n = this.image, r = e.parentNode, i = document.createElement("div");
							i.innerHTML = pt;
							var a = i.querySelector(`.${g}-container`), o = a.querySelector(`.${g}-canvas`), s = a.querySelector(`.${g}-drag-box`), c = a.querySelector(`.${g}-crop-box`), l = c.querySelector(`.${g}-face`);
							this.container = r, this.cropper = a, this.canvas = o, this.dragBox = s, this.cropBox = c, this.viewBox = a.querySelector(`.${g}-view-box`), this.face = l, o.appendChild(n), un(e, k), r.insertBefore(a, e.nextSibling), dn(n, A), this.initPreview(), this.bind(), t.initialAspectRatio = Math.max(0, t.initialAspectRatio) || NaN, t.aspectRatio = Math.max(0, t.aspectRatio) || NaN, t.viewMode = Math.max(0, Math.min(3, Math.round(t.viewMode))) || 0, un(c, k), t.guides || un(c.getElementsByClassName(`${g}-dashed`), k), t.center || un(c.getElementsByClassName(`${g}-center`), k), t.background && un(a, `${g}-bg`), t.highlight || un(l, ne), t.cropBoxMovable && (un(l, ie), hn(l, j, _)), t.cropBoxResizable || (un(c.getElementsByClassName(`${g}-line`), k), un(c.getElementsByClassName(`${g}-point`), k)), this.render(), this.ready = !0, this.setDragMode(t.dragMode), t.autoCrop && this.crop(), this.setData(t.data), rn(t.ready) && er(e, et, t.ready, { once: !0 }), tr(e, et);
						}
					}
				},
				{
					key: "unbuild",
					value: function() {
						if (this.ready) {
							this.ready = !1, this.unbind(), this.resetPreview();
							var e = this.cropper.parentNode;
							e && e.removeChild(this.cropper), dn(this.element, k);
						}
					}
				},
				{
					key: "uncreate",
					value: function() {
						this.ready ? (this.unbuild(), this.ready = !1, this.cropped = !1) : this.sizing ? (this.sizingImage.onload = null, this.sizing = !1, this.sized = !1) : this.reloading ? (this.xhr.onabort = null, this.xhr.abort()) : this.image && this.stop();
					}
				}
			], [
				{
					key: "create",
					value: function(t, n) {
						return new e(t, n);
					}
				},
				{
					key: "setDefaults",
					value: function(e) {
						R(ft, nn(e) && e);
					}
				},
				{
					key: "noConflict",
					value: function() {
						return window.Cropper = fi, e;
					}
				}
			]);
		}();
		return R(pi.prototype, _r, ei, ti, li, di, ci), pi;
	}));
})))()), gu = {
	render() {
		let e = this.crossorigin || void 0;
		return h("div", { style: this.containerStyle }, [h("img", {
			ref: "img",
			src: this.src,
			alt: this.alt || "image",
			style: [{ "max-width": "100%" }, this.imgStyle],
			crossorigin: e
		})]);
	},
	props: {
		containerStyle: Object,
		src: {
			type: String,
			default: ""
		},
		alt: String,
		imgStyle: Object,
		viewMode: Number,
		dragMode: String,
		initialAspectRatio: Number,
		aspectRatio: Number,
		data: Object,
		preview: typeof window > "u" ? [String, Array] : [
			String,
			Array,
			Element,
			NodeList
		],
		responsive: {
			type: Boolean,
			default: !0
		},
		restore: {
			type: Boolean,
			default: !0
		},
		checkCrossOrigin: {
			type: Boolean,
			default: !0
		},
		checkOrientation: {
			type: Boolean,
			default: !0
		},
		crossorigin: { type: String },
		modal: {
			type: Boolean,
			default: !0
		},
		guides: {
			type: Boolean,
			default: !0
		},
		center: {
			type: Boolean,
			default: !0
		},
		highlight: {
			type: Boolean,
			default: !0
		},
		background: {
			type: Boolean,
			default: !0
		},
		autoCrop: {
			type: Boolean,
			default: !0
		},
		autoCropArea: Number,
		movable: {
			type: Boolean,
			default: !0
		},
		rotatable: {
			type: Boolean,
			default: !0
		},
		scalable: {
			type: Boolean,
			default: !0
		},
		zoomable: {
			type: Boolean,
			default: !0
		},
		zoomOnTouch: {
			type: Boolean,
			default: !0
		},
		zoomOnWheel: {
			type: Boolean,
			default: !0
		},
		wheelZoomRatio: Number,
		cropBoxMovable: {
			type: Boolean,
			default: !0
		},
		cropBoxResizable: {
			type: Boolean,
			default: !0
		},
		toggleDragModeOnDblclick: {
			type: Boolean,
			default: !0
		},
		minCanvasWidth: Number,
		minCanvasHeight: Number,
		minCropBoxWidth: Number,
		minCropBoxHeight: Number,
		minContainerWidth: Number,
		minContainerHeight: Number,
		ready: Function,
		cropstart: Function,
		cropmove: Function,
		cropend: Function,
		crop: Function,
		zoom: Function
	},
	mounted() {
		let { containerStyle: e, src: t, alt: n, imgStyle: r, ...i } = this.$options.props, a = {};
		for (let e in i) this[e] !== void 0 && (a[e] = this[e]);
		this.cropper = new hu.default(this.$refs.img, a);
	},
	methods: {
		reset() {
			return this.cropper.reset();
		},
		clear() {
			return this.cropper.clear();
		},
		initCrop() {
			return this.cropper.crop();
		},
		replace(e, t = !1) {
			return this.cropper.replace(e, t);
		},
		enable() {
			return this.cropper.enable();
		},
		disable() {
			return this.cropper.disable();
		},
		destroy() {
			return this.cropper.destroy();
		},
		move(e, t) {
			return this.cropper.move(e, t);
		},
		moveTo(e, t = e) {
			return this.cropper.moveTo(e, t);
		},
		relativeZoom(e, t) {
			return this.cropper.zoom(e, t);
		},
		zoomTo(e, t) {
			return this.cropper.zoomTo(e, t);
		},
		rotate(e) {
			return this.cropper.rotate(e);
		},
		rotateTo(e) {
			return this.cropper.rotateTo(e);
		},
		scaleX(e) {
			return this.cropper.scaleX(e);
		},
		scaleY(e) {
			return this.cropper.scaleY(e);
		},
		scale(e, t = e) {
			return this.cropper.scale(e, t);
		},
		getData(e = !1) {
			return this.cropper.getData(e);
		},
		setData(e) {
			return this.cropper.setData(e);
		},
		getContainerData() {
			return this.cropper.getContainerData();
		},
		getImageData() {
			return this.cropper.getImageData();
		},
		getCanvasData() {
			return this.cropper.getCanvasData();
		},
		setCanvasData(e) {
			return this.cropper.setCanvasData(e);
		},
		getCropBoxData() {
			return this.cropper.getCropBoxData();
		},
		setCropBoxData(e) {
			return this.cropper.setCropBoxData(e);
		},
		getCroppedCanvas(e = {}) {
			return this.cropper.getCroppedCanvas(e);
		},
		setAspectRatio(e) {
			return this.cropper.setAspectRatio(e);
		},
		setDragMode(e) {
			return this.cropper.setDragMode(e);
		}
	}
}, _u = {
	__name: "CropModal",
	props: { modal: {
		type: Object,
		required: !0
	} },
	setup(e) {
		let t = ta(), n = e, a = D(), o = D(), c = r(() => ({
			height: "100%",
			minHeight: "60vh"
		}));
		function u() {
			a.value?.getCroppedCanvas().toBlob((e) => {
				e && (o.value = new File([e], function(e, t) {
					var n = e.lastIndexOf(".");
					return n == -1 ? e + t : e.substring(0, n) + t + e.substring(n);
				}(n.modal.payload.name, "-" + Date.now()), { type: n.modal.payload.mime }), function(e) {
					t.closeModals(), t.upload([e]);
				}(o.value));
			});
		}
		return (t, n) => {
			let r = ne("tooltip");
			return T(), i(cs, { modal: e.modal }, {
				header: P(() => [
					s("div", null, j(t.__("Crop image")), 1),
					n[0] ||= s("div", { class: "flex-grow" }, null, -1),
					de(l(rr, {
						class: "text-green-500",
						type: "check",
						onClick: F(u, ["prevent"])
					}, null, 512), [[r, t.__("Confirm crop")]])
				]),
				default: P(() => [l(N(gu), {
					ref_key: "cropper",
					ref: a,
					containerStyle: c.value,
					src: e.modal.payload.url,
					alt: e.modal.payload.name
				}, null, 8, [
					"containerStyle",
					"src",
					"alt"
				])]),
				_: 1
			}, 8, ["modal"]);
		};
	}
}, ed = { class: "p-6" }, td = {
	__name: "BrowserSelectedModal",
	props: { modal: {
		type: Object,
		required: !0
	} },
	setup(t) {
		let r = ta(), c = t, { selection: u } = pn(r);
		function d() {
			r.closeModal(c.modal.id);
		}
		function f() {
			r.clearSelection(), d();
		}
		function p() {
			r.confirmSelection(), d();
		}
		return ue(() => r.selection, (e, t) => {
			(0, gn.isEmpty)(e) && d();
		}), (c, d) => {
			let m = ne("tooltip");
			return T(), i(cs, {
				full: !0,
				modal: t.modal
			}, {
				header: P(() => [
					s("div", null, j(c.__("Selected Files")), 1),
					d[0] ||= s("div", { class: "flex-grow" }, null, -1),
					de(l(rr, {
						type: "x",
						onClick: F(f, ["prevent"])
					}, null, 512), [[m, c.__("Clear selected files")]]),
					N(r).selecting ? de((T(), i(rr, {
						key: 0,
						class: "text-green-500",
						type: "check",
						onClick: F(p, ["prevent"])
					}, null, 512)), [[m, c.__("Confirm selection")]]) : a("", !0)
				]),
				default: P(() => [s("div", ed, [l(n, {
					name: "list",
					tag: "div",
					class: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4"
				}, {
					default: P(() => [(T(!0), o(e, null, O(N(u), (e) => (T(), i(uo, {
						key: e.id,
						ref_for: !0,
						ref: "file_" + e.id,
						file: e,
						"data-key": e.id
					}, null, 8, ["file", "data-key"]))), 128))]),
					_: 1
				})])]),
				_: 1
			}, 8, ["modal"]);
		};
	}
}, nd = {}, rd = { class: "absolute inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg w-full h-full border-2 border-primary-500" }, id = /*#__PURE__*/ nr(nd, [["render", function(e, t) {
	let n = A("FmIcon");
	return T(), o("div", rd, [l(n, {
		type: "upload",
		class: "pointer-events-none text-primary-500 animate-bounce mr-4",
		width: "48",
		height: "48"
	}), t[0] ||= s("span", { class: "pointer-events-none" }, " Drop your files here ", -1)]);
}]]);
// resources/js/helpers/data-transfer.ts
async function ad(e) {
	let t = (e) => e.isDirectory, n = (e) => e.isFile, r = (e, t = "") => new Promise((r, i) => {
		n(e) && e.file((e) => r(new File([e], t + e.name, { type: e.type })), (e) => i(e));
	}), i = (e, t) => new Promise((n, r) => {
		e.readEntries(async (e) => {
			let r = [];
			for (let n of e) {
				let e = await o(n, t);
				e !== void 0 && (r = r.concat(e));
			}
			n(r);
		}, (e) => r(e));
	}), a = async (e, n) => {
		if (!t(e)) return [];
		let r = e.createReader(), a = n + e.name + "/", o = [], s = [];
		do
			s = await i(r, a), o = o.concat(s);
		while (s.length > 0);
		return o;
	}, o = async (e, t = "") => {
		if (e) {
			if (e.isFile) return [await r(e, t)];
			if (e.isDirectory) return await a(e, t);
		}
	}, s = [], c = [], l = e.length;
	for (let t = 0; t < l; t++) c.push(e[t].webkitGetAsEntry());
	for (let e of c) {
		let t = await o(e);
		t !== void 0 && (s = s.concat(t));
	}
	return s;
}
// resources/js/helpers/transformers.ts
function od(e) {
	return {
		id: e.name,
		name: e.name,
		extension: e.type.split("/")[1],
		mime: e.type,
		path: e.name,
		type: e.type.split("/")[0],
		url: URL.createObjectURL(e),
		size: Number(e.size.toString()),
		lastModified: Number(new Date(e.lastModified).toString())
	};
}
// resources/js/components/Modals/QueueModal.vue?vue&type=script&setup=true&lang.ts
var sd = { class: "p-6 grid grid-cols-2 md:grid-cols-4 gap-4" }, cd = {
	class: "flex-grow flex justify-center items-center flex-col p-4",
	style: { height: "160px" }
}, ld = { class: "mt-6 bg-gray-100 dark:bg-gray-700 shadow border-2 border-gray-100 dark:border-gray-700 rounded-lg h-6 w-[6rem]" }, ud = { class: "w-full h-8 flex-shrink-0 text-center text-xs border-t border-gray-200 dark:border-gray-700 flex items-center justify-center" }, dd = { class: "px-2 truncate" }, fd = /* @__PURE__ */ d({
	__name: "QueueModal",
	props: { modal: {
		type: Object,
		required: !0
	} },
	setup(t) {
		let n = ta(), c = r(() => n.queue.map((e) => (e.entity = od(e.file), e)));
		return (n, r) => (T(), i(cs, {
			full: !0,
			disableClose: !0,
			modal: t.modal
		}, {
			header: P(() => [s("div", null, j(n.__("Queue")), 1)]),
			default: P(() => [s("div", sd, [(T(!0), o(e, null, O(c.value, (e) => (T(), o("div", {
				key: e.id,
				ref_for: !0,
				ref: "card",
				class: "w-full h-full relative flex flex-col justify-center rounded-lg overflow-hidden cursor-pointer dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700"
			}, [s("div", cd, [e.status === null ? (T(), i(B, {
				key: 0,
				class: "w-10 h-10 animate-bounce text-primary-500",
				type: "upload",
				solid: !0
			})) : e.status === !1 ? (T(), i(B, {
				key: 1,
				class: "w-10 h-10 text-red-500",
				type: "exclamation-circle",
				solid: !0
			})) : e.status === !0 ? (T(), i(B, {
				key: 2,
				class: "w-10 h-10 text-green-500",
				type: "check-circle",
				solid: !0
			})) : a("", !0), s("div", ld, [s("div", {
				class: x(["block w-full h-full rounded-lg", {
					"bg-primary-500": e.status === null,
					"bg-red-500": e.status === !1,
					"bg-green-500": e.status === !0
				}]),
				style: S({
					width: `${e.ratio}%`,
					transition: "all .3s linear"
				})
			}, null, 6)])]), s("div", ud, [s("p", dd, j(N(eo)(e.entity?.name || "", 25)), 1)])], 512))), 128))])]),
			_: 1
		}, 8, ["modal"]));
	}
}), pd = {
	key: 0,
	class: "absolute rounded-lg inset-0 bg-white/50 dark:bg-gray-800/50 flex items-center justify-center flex-grow z-50"
}, md = { class: "flex-grow px-3 my-2 md:py-4 md:px-6 space-y-4" }, hd = /* @__PURE__ */ d({
	__name: "Browser",
	props: {
		selecting: {
			type: Boolean,
			default: !1
		},
		multiple: {
			type: Boolean,
			default: !0
		},
		context: { default: null }
	},
	emits: ["confirmSelection"],
	setup(r, { emit: c }) {
		let u = ta(), { selectionConfirms: d } = pn(u), f = r, p = c;
		C(() => {
			u.setContext(f.context), u.init(), u.selecting = f.selecting, u.multiple = f.multiple;
		}), ci("Escape", (e) => {
			u.modals.length > 0 && !u.isProcessing && (e.preventDefault(), e.stopPropagation(), u.modals.pop());
		}), ue(d, () => {
			p("confirmSelection", u.selection), u.clearSelection(), u.closeModals();
		});
		let m = D(!1), h = D(), g = async (e) => {
			try {
				h.value = e.dataTransfer ? await ad(e.dataTransfer?.items) : [];
			} catch {
				m.value = !1;
			}
		}, _ = (e) => h.value = e.target.files ?? [], v = () => {
			m.value = !1, h.value?.length && (h.value instanceof FileList && u.upload(Array.from(h.value)), h.value instanceof Array && u.upload(h.value));
		};
		return ue(h, () => v()), (r, c) => {
			let d = A("Loader");
			return T(), o("div", {
				class: x(["relative h-full nova-file-manager overflow-y-auto scrollbar-hide", { "pointer-events-none": N(u).isProcessing }]),
				onDragover: c[0] ||= F((e) => m.value = !0, ["prevent", "stop"]),
				onDragleave: c[1] ||= F((e) => m.value = !1, ["prevent", "stop"]),
				onDrop: F(g, ["prevent", "stop"])
			}, [
				l(t, null, {
					default: P(() => [N(u).loading && N(u).modals.length === 0 ? (T(), o("div", pd, [l(d)])) : a("", !0)]),
					_: 1
				}),
				l(t, null, {
					default: P(() => [m.value ? (T(), i(id, { key: 0 })) : a("", !0)]),
					_: 1
				}),
				l(da, { onChangeFile: _ }),
				s("div", md, [
					N(u).data?.breadcrumbs?.length > 0 ? (T(), i(fl, { key: 0 })) : a("", !0),
					l(is),
					N(u).data?.pagination?.last_page > 1 ? (T(), i(ga, { key: 1 })) : a("", !0)
				]),
				l(n, { name: "list" }, {
					default: P(() => [(T(!0), o(e, null, O(N(u).modals, (t) => (T(), o(e, { key: t.id }, [t.name === N(H).CREATE_FOLDER ? (T(), i(tu, {
						key: 0,
						modal: t
					}, null, 8, ["modal"])) : t.name === N(H).DETAIL ? (T(), i(sl, {
						key: 1,
						modal: t
					}, null, 8, ["modal"])) : t.name === N(H).RENAME ? (T(), i(lu, {
						key: 2,
						modal: t
					}, null, 8, ["modal"])) : t.name === N(H).CROP ? (T(), i(_u, {
						key: 3,
						modal: t
					}, null, 8, ["modal"])) : t.name === N(H).DELETE ? (T(), i(mu, {
						key: 4,
						modal: t
					}, null, 8, ["modal"])) : t.name === N(H).SELECTED ? (T(), i(td, {
						key: 5,
						modal: t
					}, null, 8, ["modal"])) : t.name === N(H).QUEUE ? (T(), i(fd, {
						key: 6,
						modal: t
					}, null, 8, ["modal"])) : a("", !0)], 64))), 128))]),
					_: 1
				})
			], 34);
		};
	}
}), gd = { class: "nova-file-manager" }, _d = {
	key: 0,
	class: "fixed bg-gray-800/10 backdrop-blur inset-0 z-50 p-2 overflow h-full max-h-full flex justify-center"
}, ef = { class: "relative w-full bg-white dark:bg-gray-800 rounded-lg shadow h-full max-w-5xl max-h-full" }, tf = {
	__name: "BrowserModal",
	props: {
		state: {
			type: Boolean,
			required: !0
		},
		selecting: {
			type: Boolean,
			default: !0
		},
		multiple: {
			type: Boolean,
			default: !1
		},
		context: {
			type: Object,
			default: null
		}
	},
	emits: ["update:state", "confirmSelection"],
	setup(e, { emit: n }) {
		let r = ta(), i = n;
		ci("Escape", (e) => {
			r.modals.length || (e.preventDefault(), e.stopPropagation(), u());
		});
		function c(e) {
			u(), i("confirmSelection", e);
		}
		function u() {
			i("update:state", !1);
		}
		return (n, r) => (T(), o("div", gd, [l(t, null, {
			default: P(() => [e.state ? (T(), o("div", _d, [s("div", {
				class: "absolute inset-0",
				onClick: F(u, ["prevent"])
			}), s("div", ef, [l(hd, {
				selecting: e.selecting,
				multiple: e.multiple,
				context: e.context,
				onConfirmSelection: c
			}, null, 8, [
				"selecting",
				"multiple",
				"context"
			])])])) : a("", !0)]),
			_: 1
		})]));
	}
};
export { hd as Browser, tf as BrowserModal, tn as createPinia };
