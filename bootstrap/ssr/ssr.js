import { Fragment, computed, createBlock, createCommentVNode, createSSRApp, createTextVNode, createVNode, h, inject, mergeProps, onBeforeUnmount, onMounted, openBlock, provide, reactive, ref, renderList, resolveDirective, resolveDynamicComponent, toDisplayString, unref, useSSRContext, watch, withCtx } from "vue";
import { renderToString, ssrGetDirectiveProps, ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList, ssrRenderSlot, ssrRenderStyle, ssrRenderVNode } from "vue/server-renderer";
import { Head, Link, createInertiaApp, usePage } from "@inertiajs/vue3";
import "sweetalert2";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination } from "swiper/modules";
import createServer from "@inertiajs/vue3/server";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
// resources/js/Components/ui/AppIcon.vue
var _sfc_main$79 = {
	__name: "AppIcon",
	__ssrInlineRender: true,
	props: {
		name: {
			type: String,
			required: true
		},
		size: {
			type: [Number, String],
			default: 24
		},
		strokeWidth: {
			type: [Number, String],
			default: 1.75
		}
	},
	setup(__props) {
		/**
		* AppIcon — a single, consistent inline-SVG icon set for the whole site.
		* Line icons (Lucide-style) render with currentColor stroke; a small set
		* of brand/solid glyphs render filled. Usage: <AppIcon name="arrow-right" />
		*/
		const props = __props;
		const FILLED = /* @__PURE__ */ new Set([
			"star",
			"play",
			"zap",
			"quote",
			"whatsapp"
		]);
		const ICONS = {
			"arrow-right": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>",
			"arrow-left": "<path d=\"M19 12H5\"/><path d=\"m12 19-7-7 7-7\"/>",
			"arrow-up-right": "<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>",
			"chevron-down": "<path d=\"m6 9 6 6 6-6\"/>",
			"chevron-right": "<path d=\"m9 18 6-6-6-6\"/>",
			moon: "<path d=\"M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z\"/>",
			sun: "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42\"/>",
			heart: "<path d=\"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z\"/>",
			check: "<path d=\"M20 6 9 17l-5-5\"/>",
			"check-circle": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>",
			plus: "<path d=\"M12 5v14\"/><path d=\"M5 12h14\"/>",
			minus: "<path d=\"M5 12h14\"/>",
			menu: "<path d=\"M4 6h16\"/><path d=\"M4 12h16\"/><path d=\"M4 18h16\"/>",
			x: "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
			code: "<path d=\"m18 16 4-4-4-4\"/><path d=\"m6 8-4 4 4 4\"/><path d=\"m14.5 4-5 16\"/>",
			smartphone: "<rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"2\"/><path d=\"M12 18h.01\"/>",
			"pen-tool": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z\"/>",
			wordpress: "<circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M6.5 8.5 9 16l3-8.5 3 8.5 2.5-7.5\"/>",
			cart: "<circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"19\" cy=\"21\" r=\"1\"/><path d=\"M2 2h2l2.6 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H5.1\"/>",
			sparkles: "<path d=\"M9.94 14.06A2 2 0 0 0 8.5 12.6l-5.6-1.45a.5.5 0 0 1 0-.97L8.5 8.74A2 2 0 0 0 9.94 7.3l1.45-5.6a.5.5 0 0 1 .97 0l1.45 5.6a2 2 0 0 0 1.44 1.44l5.6 1.44a.5.5 0 0 1 0 .97l-5.6 1.45a2 2 0 0 0-1.44 1.44l-1.45 5.6a.5.5 0 0 1-.97 0Z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>",
			server: "<rect x=\"2\" y=\"3\" width=\"20\" height=\"8\" rx=\"2\"/><rect x=\"2\" y=\"13\" width=\"20\" height=\"8\" rx=\"2\"/><path d=\"M6 7h.01\"/><path d=\"M6 17h.01\"/>",
			"shield-check": "<path d=\"M20 13c0 5-3.5 7.4-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.4 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>",
			"trending-up": "<path d=\"M22 7 13.5 15.5 8.5 10.5 2 17\"/><path d=\"M16 7h6v6\"/>",
			target: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>",
			layers: "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.9a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z\"/><path d=\"m2 12 8.6 3.9a2 2 0 0 0 1.65 0L22 12\"/><path d=\"m2 17 8.6 3.9a2 2 0 0 0 1.65 0L22 17\"/>",
			message: "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>",
			users: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>",
			cpu: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\"/><path d=\"M15 2v2\"/><path d=\"M15 20v2\"/><path d=\"M2 15h2\"/><path d=\"M2 9h2\"/><path d=\"M20 15h2\"/><path d=\"M20 9h2\"/><path d=\"M9 2v2\"/><path d=\"M9 20v2\"/>",
			cloud: "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>",
			layout: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/>",
			database: "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5v14a9 3 0 0 0 18 0V5\"/><path d=\"M3 12a9 3 0 0 0 18 0\"/>",
			globe: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>",
			mail: "<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/>",
			phone: "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z\"/>",
			"map-pin": "<path d=\"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
			clock: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>",
			search: "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>",
			calendar: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4\"/><path d=\"M8 2v4\"/><path d=\"M3 10h18\"/>",
			briefcase: "<rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/>",
			"external-link": "<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>",
			award: "<circle cx=\"12\" cy=\"8\" r=\"6\"/><path d=\"M15.48 12.89 17 22l-5-3-5 3 1.52-9.11\"/>",
			"graduation-cap": "<path d=\"M22 10 12 5 2 10l10 5 10-5z\"/><path d=\"M6 12v5c3 3 9 3 12 0v-5\"/>",
			send: "<path d=\"M22 2 11 13\"/><path d=\"M22 2 15 22l-4-9-9-4Z\"/>",
			star: "<path d=\"M12 2 15.09 8.26 22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01z\"/>",
			play: "<path d=\"m6 3 14 9-14 9z\"/>",
			zap: "<path d=\"M13 2 3 14h9l-1 8 10-12h-9z\"/>",
			quote: "<path d=\"M7 7h4v4c0 2.21-1.79 4-4 4v-2a2 2 0 0 0 2-2H7z\"/><path d=\"M15 7h4v4c0 2.21-1.79 4-4 4v-2a2 2 0 0 0 2-2h-2z\"/>",
			whatsapp: "<path d=\"M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.2 4.74 1.2 5.46 0 9.91-4.45 9.91-9.9C21.95 6.44 17.5 2 12.04 2zm5.8 14.16c-.24.68-1.42 1.31-1.96 1.35-.5.05-.98.24-3.3-.69-2.8-1.1-4.58-3.96-4.72-4.15-.14-.19-1.14-1.51-1.14-2.88 0-1.37.72-2.05.97-2.33.25-.28.55-.35.73-.35h.52c.17 0 .4-.06.62.48.24.57.81 1.96.88 2.1.07.14.12.31.02.5-.1.19-.15.31-.29.48l-.44.51c-.14.14-.29.3-.12.58.17.28.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.29 1.42.28.14.45.12.62-.07.17-.19.71-.83.9-1.12.19-.28.38-.23.64-.14.26.09 1.65.78 1.93.92.28.14.47.21.54.33.07.11.07.65-.17 1.33z\"/>",
			linkedin: "<path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z\"/><rect x=\"2\" y=\"9\" width=\"4\" height=\"12\"/><circle cx=\"4\" cy=\"4\" r=\"2\"/>",
			facebook: "<path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z\"/>",
			twitter: "<path d=\"M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5 0-.28 0-.56-.08-.83A7.72 7.72 0 0 0 23 3z\"/>",
			github: "<path d=\"M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22\"/>",
			instagram: "<rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"5\"/><path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\"/><path d=\"M17.5 6.5h.01\"/>"
		};
		const markup = computed(() => ICONS[props.name] || "");
		const filled = computed(() => FILLED.has(props.name));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				width: __props.size,
				height: __props.size,
				viewBox: "0 0 24 24",
				fill: filled.value ? "currentColor" : "none",
				stroke: filled.value ? "none" : "currentColor",
				"stroke-width": __props.strokeWidth,
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true",
				focusable: "false",
				class: "icon"
			}, _attrs))}>${markup.value ?? ""}</svg>`);
		};
	}
};
var _sfc_setup$79 = _sfc_main$79.setup;
_sfc_main$79.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/AppIcon.vue");
	return _sfc_setup$79 ? _sfc_setup$79(props, ctx) : void 0;
};
// resources/js/Components/ui/SectionHeading.vue
var _sfc_main$78 = {
	__name: "SectionHeading",
	__ssrInlineRender: true,
	props: {
		eyebrow: {
			type: String,
			default: ""
		},
		title: {
			type: String,
			default: ""
		},
		lead: {
			type: String,
			default: ""
		},
		center: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: ["section-head", { "section-head--center": __props.center }] }, _attrs))}>`);
			if (__props.eyebrow) _push(`<span class="eyebrow">${ssrInterpolate(__props.eyebrow)}</span>`);
			else _push(`<!---->`);
			_push(`<h2 class="h2 balance">`);
			ssrRenderSlot(_ctx.$slots, "title", {}, () => {
				_push(`${ssrInterpolate(__props.title)}`);
			}, _push, _parent);
			_push(`</h2>`);
			if (__props.lead || _ctx.$slots.default) {
				_push(`<p class="lead">`);
				ssrRenderSlot(_ctx.$slots, "default", {}, () => {
					_push(`${ssrInterpolate(__props.lead)}`);
				}, _push, _parent);
				_push(`</p>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
};
var _sfc_setup$78 = _sfc_main$78.setup;
_sfc_main$78.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/SectionHeading.vue");
	return _sfc_setup$78 ? _sfc_setup$78(props, ctx) : void 0;
};
// resources/js/Components/ui/SampleFlag.vue
var _sfc_main$77 = {
	__name: "SampleFlag",
	__ssrInlineRender: true,
	props: {
		label: {
			type: String,
			default: "Sample — replace"
		},
		title: {
			type: String,
			default: "Placeholder content for design purposes. Replace with verified data before launch."
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<span${ssrRenderAttrs(mergeProps({
				class: "sample-flag",
				title: __props.title
			}, _attrs))}><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9v4"></path><path d="M12 17h.01"></path><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"></path></svg> ${ssrInterpolate(__props.label)}</span>`);
		};
	}
};
var _sfc_setup$77 = _sfc_main$77.setup;
_sfc_main$77.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/SampleFlag.vue");
	return _sfc_setup$77 ? _sfc_setup$77(props, ctx) : void 0;
};
// \0plugin-vue:export-helper
var _plugin_vue_export_helper_default = (sfc, props) => {
	const target = sfc.__vccOpts || sfc;
	for (const [key, val] of props) target[key] = val;
	return target;
};
// resources/js/Components/ui/StatItem.vue
var _sfc_main$76 = {
	__name: "StatItem",
	__ssrInlineRender: true,
	props: {
		value: {
			type: Number,
			required: true
		},
		suffix: {
			type: String,
			default: ""
		},
		label: {
			type: String,
			default: ""
		},
		sample: {
			type: Boolean,
			default: false
		},
		duration: {
			type: Number,
			default: 1500
		}
	},
	setup(__props) {
		const props = __props;
		const root = ref(null);
		const display = ref(0);
		let observer = null;
		let started = false;
		const reduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		function animate() {
			if (started) return;
			started = true;
			if (reduced) {
				display.value = props.value;
				return;
			}
			const start = performance.now();
			const from = 0;
			const to = props.value;
			function tick(now) {
				const t = Math.min((now - start) / props.duration, 1);
				const eased = 1 - Math.pow(1 - t, 3);
				display.value = Math.round(from + (to - from) * eased);
				if (t < 1) requestAnimationFrame(tick);
				else display.value = to;
			}
			requestAnimationFrame(tick);
		}
		onMounted(() => {
			if (typeof IntersectionObserver === "undefined") {
				animate();
				return;
			}
			observer = new IntersectionObserver((entries) => {
				entries.forEach((e) => {
					if (e.isIntersecting) {
						animate();
						observer.disconnect();
					}
				});
			}, { threshold: .4 });
			if (root.value) observer.observe(root.value);
		});
		onBeforeUnmount(() => observer && observer.disconnect());
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "root",
				ref: root,
				class: "stat"
			}, _attrs))} data-v-05b583bf><div class="stat-value" data-v-05b583bf>${ssrInterpolate(display.value)}<span class="unit" data-v-05b583bf>${ssrInterpolate(__props.suffix)}</span></div><div class="stat-label" data-v-05b583bf>${ssrInterpolate(__props.label)} `);
			if (__props.sample) _push(ssrRenderComponent(_sfc_main$77, {
				label: "sample",
				class: "stat__flag"
			}, null, _parent));
			else _push(`<!---->`);
			_push(`</div></div>`);
		};
	}
};
var _sfc_setup$76 = _sfc_main$76.setup;
_sfc_main$76.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/StatItem.vue");
	return _sfc_setup$76 ? _sfc_setup$76(props, ctx) : void 0;
};
var StatItem_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$76, [["__scopeId", "data-v-05b583bf"]]);
// resources/js/Components/ui/CtaBand.vue
var _sfc_main$75 = {
	__name: "CtaBand",
	__ssrInlineRender: true,
	props: {
		eyebrow: {
			type: String,
			default: "Let's build together"
		},
		title: {
			type: String,
			default: "Have a project in mind? Let’s make it real."
		},
		text: {
			type: String,
			default: "Tell us about your project and get a clear, honest plan — scope, timeline and a transparent estimate. No obligation."
		},
		primaryLabel: {
			type: String,
			default: "Start a Project"
		},
		primaryTo: {
			type: [String, Object],
			default: "/contact"
		},
		secondaryLabel: {
			type: String,
			default: "View Our Work"
		},
		secondaryTo: {
			type: [String, Object],
			default: "/work"
		},
		flush: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<section${ssrRenderAttrs(mergeProps({ class: ["cta-band", { "cta-band--flush": __props.flush }] }, _attrs))} data-v-8a2d342c><div class="container" data-v-8a2d342c><div${ssrRenderAttrs(mergeProps({ class: "cta-band__inner section--dark" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-8a2d342c>`);
			if (__props.eyebrow) _push(`<p class="eyebrow eyebrow--center" data-v-8a2d342c>${ssrInterpolate(__props.eyebrow)}</p>`);
			else _push(`<!---->`);
			_push(`<h2 class="cta-band__title balance" data-v-8a2d342c>${ssrInterpolate(__props.title)}</h2>`);
			if (__props.text) _push(`<p class="cta-band__text balance" data-v-8a2d342c>${ssrInterpolate(__props.text)}</p>`);
			else _push(`<!---->`);
			_push(`<div class="btn-group cta-band__actions" data-v-8a2d342c>`);
			_push(ssrRenderComponent(unref(Link), {
				href: __props.primaryTo,
				class: "btn btn--primary btn--lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`${ssrInterpolate(__props.primaryLabel)} `);
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						}, null, _parent, _scopeId));
					} else return [createTextVNode(toDisplayString(__props.primaryLabel) + " ", 1), createVNode(_sfc_main$79, {
						name: "arrow-right",
						class: "icon-arrow"
					})];
				}),
				_: 1
			}, _parent));
			if (__props.secondaryLabel) _push(ssrRenderComponent(unref(Link), {
				href: __props.secondaryTo,
				class: "btn btn--ghost btn--lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(__props.secondaryLabel)}`);
					else return [createTextVNode(toDisplayString(__props.secondaryLabel), 1)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div></div></div></section>`);
		};
	}
};
var _sfc_setup$75 = _sfc_main$75.setup;
_sfc_main$75.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/CtaBand.vue");
	return _sfc_setup$75 ? _sfc_setup$75(props, ctx) : void 0;
};
var CtaBand_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$75, [["__scopeId", "data-v-8a2d342c"]]);
// resources/js/Pages/AboutView.vue
var AboutView_exports = /* @__PURE__ */ __exportAll({ default: () => AboutView_default });
var _sfc_main$74 = {
	__name: "AboutView",
	__ssrInlineRender: true,
	props: {
		team: {
			type: Array,
			default: () => []
		},
		values: {
			type: Array,
			default: () => []
		},
		timeline: {
			type: Array,
			default: () => []
		},
		stats: {
			type: Array,
			default: () => []
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "about-page" }, _attrs))} data-v-427d81e1><section class="page-hero" data-v-427d81e1><div class="bg-grid" aria-hidden="true" data-v-427d81e1></div><div class="container" data-v-427d81e1><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-427d81e1>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-427d81e1>/</span><span aria-current="page" data-v-427d81e1>About</span></nav><div class="page-hero__inner" data-v-427d81e1><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-427d81e1> The engineering partner behind the <span class="text-accent" data-v-427d81e1>products you rely on</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-427d81e1> CodeWire Solutions is a senior software studio building custom web, mobile and AI products â€” and, through CodeWire Academy, training the next generation of engineers to build them too. </p></div></div></section><section class="section section--flush-top" data-v-427d81e1><div class="container" data-v-427d81e1><div class="story" data-v-427d81e1><div${ssrRenderAttrs(mergeProps({ class: "story__text" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-427d81e1><span class="eyebrow" data-v-427d81e1>Our story</span><h2 class="h2 balance" data-v-427d81e1>Built by engineers who care about the outcome</h2><p data-v-427d81e1> We started CodeWire Solutions in 2022 with a simple belief: great software comes from small, senior teams who take ownership â€” not layers of hand-offs. Since then weâ€™ve grown into a full-stack studio spanning web, mobile, DevOps, QA and design. </p><p data-v-427d81e1> We work as an extension of your team: understanding the problem, proposing honest trade-offs, and shipping products that hold up in the real world. And because we love this craft, we teach it too â€” CodeWire Academy passes on the exact skills our engineers use every day. </p><ul class="feature-list story__list" data-v-427d81e1><li data-v-427d81e1>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "check-circle",
				size: 18
			}, null, _parent));
			_push(` Senior-led delivery on every project</li><li data-v-427d81e1>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "check-circle",
				size: 18
			}, null, _parent));
			_push(` Transparent process, no surprises</li><li data-v-427d81e1>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "check-circle",
				size: 18
			}, null, _parent));
			_push(` Long-term partnership, not one-off builds</li></ul>`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/services",
				class: "link-arrow story__link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(` See what we do `);
						_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
					} else return [createTextVNode(" See what we do "), createVNode(_sfc_main$79, { name: "arrow-right" })];
				}),
				_: 1
			}, _parent));
			_push(`</div><aside${ssrRenderAttrs(mergeProps({ class: "story__stats card" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-427d81e1><div class="story__stats-head" data-v-427d81e1><span class="eyebrow" data-v-427d81e1>By the numbers</span><span class="badge badge--outline" data-v-427d81e1>Est. 2022</span></div><div class="story__stats-grid" data-v-427d81e1><!--[-->`);
			ssrRenderList(__props.stats, (s) => {
				_push(ssrRenderComponent(StatItem_default, {
					key: s.label,
					value: s.value,
					suffix: s.suffix,
					label: s.label,
					sample: s.sample
				}, null, _parent));
			});
			_push(`<!--]--></div></aside></div></div></section><section class="section surface-elev" data-v-427d81e1><div class="container" data-v-427d81e1>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				center: "",
				eyebrow: "What we stand for",
				title: "The principles behind every build"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` The values that shape how we work with clients, students and each other. `);
					else return [createTextVNode(" The values that shape how we work with clients, students and each other. ")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-3" data-v-427d81e1><!--[-->`);
			ssrRenderList(__props.values, (v, i) => {
				_push(`<article${ssrRenderAttrs(mergeProps({
					key: v.title,
					class: "card value"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))} data-v-427d81e1><span class="icon-tile" data-v-427d81e1>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: v.icon }, null, _parent));
				_push(`</span><h3 class="value__title" data-v-427d81e1>${ssrInterpolate(v.title)}</h3><p class="value__text" data-v-427d81e1>${ssrInterpolate(v.text)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section class="section" data-v-427d81e1><div class="container" data-v-427d81e1>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: "The journey",
				title: "How we got here"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` A short history of CodeWire â€” milestones shown are sample placeholders, clearly flagged. `);
					else return [createTextVNode(" A short history of CodeWire â€” milestones shown are sample placeholders, clearly flagged. ")];
				}),
				_: 1
			}, _parent));
			_push(`<ol class="timeline" data-v-427d81e1><!--[-->`);
			ssrRenderList(__props.timeline, (t, i) => {
				_push(`<li${ssrRenderAttrs(mergeProps({
					key: t.year,
					class: "timeline__item"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 70)))} data-v-427d81e1><div class="timeline__marker" aria-hidden="true" data-v-427d81e1><span class="timeline__dot" data-v-427d81e1></span></div><div class="timeline__body" data-v-427d81e1><span class="timeline__year" data-v-427d81e1>${ssrInterpolate(t.year)}</span><h3 class="timeline__title" data-v-427d81e1>${ssrInterpolate(t.title)}</h3><p class="timeline__text" data-v-427d81e1>${ssrInterpolate(t.text)}</p></div></li>`);
			});
			_push(`<!--]--></ol></div></section><section class="section surface-elev" data-v-427d81e1><div class="container" data-v-427d81e1>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				center: "",
				eyebrow: "The people",
				title: "Meet the team"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` A senior, multidisciplinary crew that designs, builds and ships together. `);
					else return [createTextVNode(" A senior, multidisciplinary crew that designs, builds and ships together. ")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-4 team-grid" data-v-427d81e1><!--[-->`);
			ssrRenderList(__props.team, (m, i) => {
				_push(`<article${ssrRenderAttrs(mergeProps({
					key: m.name,
					class: "member"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 50)))} data-v-427d81e1><div class="member__photo" data-v-427d81e1><img${ssrRenderAttr("src", m.image)}${ssrRenderAttr("alt", m.name)} loading="lazy" data-v-427d81e1>`);
				if (m.lead) _push(`<span class="member__lead badge" data-v-427d81e1>Founder</span>`);
				else _push(`<!---->`);
				if (m.linkedin) {
					_push(`<a${ssrRenderAttr("href", m.linkedin)} target="_blank" rel="noopener noreferrer" class="member__linkedin"${ssrRenderAttr("aria-label", `${m.name} on LinkedIn`)} data-v-427d81e1>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "linkedin",
						size: 18
					}, null, _parent));
					_push(`</a>`);
				} else _push(`<!---->`);
				_push(`</div><h3 class="member__name" data-v-427d81e1>${ssrInterpolate(m.name)}</h3><p class="member__role" data-v-427d81e1>${ssrInterpolate(m.role)}</p></article>`);
			});
			_push(`<!--]--></div></div></section>`);
			_push(ssrRenderComponent(CtaBand_default, {
				eyebrow: "Work with us",
				title: "Have a project in mind?",
				text: "Whether youâ€™re building something new or scaling what you have, weâ€™d love to hear about it."
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$74 = _sfc_main$74.setup;
_sfc_main$74.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/AboutView.vue");
	return _sfc_setup$74 ? _sfc_setup$74(props, ctx) : void 0;
};
var AboutView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$74, [["__scopeId", "data-v-427d81e1"]]);
// resources/js/Components/ui/TestimonialCard.vue
var _sfc_main$73 = {
	__name: "TestimonialCard",
	__ssrInlineRender: true,
	props: { item: {
		type: Object,
		required: true
	} },
	setup(__props) {
		const props = __props;
		const rating = computed(() => props.item.rating || 5);
		const initials = computed(() => (props.item.name || "?").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase());
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<figure${ssrRenderAttrs(mergeProps({ class: "testimonial card" }, _attrs))} data-v-e31f0284><div class="testimonial__top" data-v-e31f0284><span class="testimonial__quote" data-v-e31f0284>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "quote",
				size: 30
			}, null, _parent));
			_push(`</span><div class="testimonial__stars"${ssrRenderAttr("aria-label", `${rating.value} out of 5 stars`)} data-v-e31f0284><!--[-->`);
			ssrRenderList(rating.value, (n) => {
				_push(ssrRenderComponent(_sfc_main$79, {
					key: n,
					name: "star",
					size: 16
				}, null, _parent));
			});
			_push(`<!--]--></div></div><blockquote class="testimonial__text" data-v-e31f0284>&quot;${ssrInterpolate(__props.item.quote)}&quot;</blockquote><figcaption class="testimonial__foot" data-v-e31f0284><div class="testimonial__avatar" aria-hidden="true" data-v-e31f0284>${ssrInterpolate(initials.value)}</div><div class="testimonial__who" data-v-e31f0284><span class="testimonial__name" data-v-e31f0284>${ssrInterpolate(__props.item.name)}</span><span class="testimonial__role" data-v-e31f0284>${ssrInterpolate(__props.item.title)}`);
			if (__props.item.company) _push(`<!--[-->, ${ssrInterpolate(__props.item.company)}<!--]-->`);
			else _push(`<!---->`);
			_push(`</span>`);
			if (__props.item.location) {
				_push(`<span class="testimonial__location" data-v-e31f0284>`);
				if (__props.item.flag) _push(`<span class="testimonial__flag" data-v-e31f0284>${ssrInterpolate(__props.item.flag)}</span>`);
				else _push(`<!---->`);
				_push(` ${ssrInterpolate(__props.item.location)}</span>`);
			} else _push(`<!---->`);
			_push(`</div></figcaption></figure>`);
		};
	}
};
var _sfc_setup$73 = _sfc_main$73.setup;
_sfc_main$73.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/TestimonialCard.vue");
	return _sfc_setup$73 ? _sfc_setup$73(props, ctx) : void 0;
};
var TestimonialCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$73, [["__scopeId", "data-v-e31f0284"]]);
// resources/js/Pages/AcademyView.vue
var AcademyView_exports = /* @__PURE__ */ __exportAll({ default: () => AcademyView_default });
var _sfc_main$72 = {
	__name: "AcademyView",
	__ssrInlineRender: true,
	props: {
		courses: {
			type: Array,
			default: () => []
		},
		studentTestimonials: {
			type: Array,
			default: () => []
		},
		academyStats: {
			type: Array,
			default: () => []
		}
	},
	setup(__props) {
		const features = [
			{
				icon: "users",
				title: "Taught by engineers",
				text: "Your instructors build production software every day â€” not just slides."
			},
			{
				icon: "layers",
				title: "Project-based",
				text: "You learn by shipping real projects, reviewed the way we review our own code."
			},
			{
				icon: "award",
				title: "Certificate",
				text: "Finish with a CodeWire Academy certificate and a portfolio to prove it."
			},
			{
				icon: "trending-up",
				title: "Career support",
				text: "Guidance on portfolios, interviews and landing your first role or clients."
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "academy-page" }, _attrs))} data-v-da0f0b3e><section class="academy-hero" data-v-da0f0b3e><div class="bg-grid" aria-hidden="true" data-v-da0f0b3e></div><div class="bg-glow academy-hero__glow" aria-hidden="true" data-v-da0f0b3e></div><div class="container" data-v-da0f0b3e><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-da0f0b3e>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-da0f0b3e>/</span><span aria-current="page" data-v-da0f0b3e>Academy</span></nav><div class="academy-hero__inner" data-v-da0f0b3e><span${ssrRenderAttrs(mergeProps({ class: "badge badge--dot" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-da0f0b3e>CodeWire Academy</span><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-da0f0b3e> Learn to build real software â€” from people who <span class="text-accent" data-v-da0f0b3e>ship it</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-da0f0b3e> Career-focused, hands-on technology courses taught by CodeWireâ€™s own working engineers. Real projects, real code review, real skills you can put to work. </p><div${ssrRenderAttrs(mergeProps({ class: "btn-group" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 180)))} data-v-da0f0b3e>`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/contact#enroll",
				class: "btn btn--primary btn--lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(` Enroll Now `);
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						}, null, _parent, _scopeId));
					} else return [createTextVNode(" Enroll Now "), createVNode(_sfc_main$79, {
						name: "arrow-right",
						class: "icon-arrow"
					})];
				}),
				_: 1
			}, _parent));
			_push(`<a href="#courses" class="btn btn--ghost btn--lg" data-v-da0f0b3e>Browse Courses</a></div></div><div${ssrRenderAttrs(mergeProps({ class: "grid grid-4 academy-hero__stats" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 220)))} data-v-da0f0b3e><!--[-->`);
			ssrRenderList(__props.academyStats, (s) => {
				_push(ssrRenderComponent(StatItem_default, {
					key: s.label,
					value: s.value,
					suffix: s.suffix,
					label: s.label,
					sample: s.sample
				}, null, _parent));
			});
			_push(`<!--]--></div></div></section><section class="section" data-v-da0f0b3e><div class="container" data-v-da0f0b3e>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				center: "",
				eyebrow: "Why learn with us",
				title: "Training built like a real dev team"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` No fluff, no endless theory â€” you learn the way our engineers actually work. `);
					else return [createTextVNode(" No fluff, no endless theory â€” you learn the way our engineers actually work. ")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-4" data-v-da0f0b3e><!--[-->`);
			ssrRenderList(features, (f, i) => {
				_push(`<article${ssrRenderAttrs(mergeProps({
					key: f.title,
					class: "card academy-feature"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))} data-v-da0f0b3e><span class="icon-tile" data-v-da0f0b3e>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: f.icon }, null, _parent));
				_push(`</span><h3 class="academy-feature__title" data-v-da0f0b3e>${ssrInterpolate(f.title)}</h3><p class="academy-feature__text" data-v-da0f0b3e>${ssrInterpolate(f.text)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section id="courses" class="section surface-elev" data-v-da0f0b3e><div class="container" data-v-da0f0b3e>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: "Our courses",
				title: "Four career-focused tracks"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Each course is project-based, mentor-led and ends with work you can show employers or clients. `);
					else return [createTextVNode(" Each course is project-based, mentor-led and ends with work you can show employers or clients. ")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="course-blocks" data-v-da0f0b3e><!--[-->`);
			ssrRenderList(__props.courses, (c, i) => {
				_push(`<article${ssrRenderAttrs(mergeProps({
					id: c.slug,
					key: c.slug,
					class: "course-detail card"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))} data-v-da0f0b3e><div class="course-detail__head" data-v-da0f0b3e><span class="icon-tile" data-v-da0f0b3e>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: c.icon }, null, _parent));
				_push(`</span><div data-v-da0f0b3e><h3 class="course-detail__title" data-v-da0f0b3e>${ssrInterpolate(c.title)}</h3><p class="course-detail__tagline" data-v-da0f0b3e>${ssrInterpolate(c.tagline)}</p></div>`);
				if (c.certificate) {
					_push(`<span class="badge badge--outline course-detail__cert" data-v-da0f0b3e>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "award",
						size: 14
					}, null, _parent));
					_push(` Certificate </span>`);
				} else _push(`<!---->`);
				_push(`</div><ul class="course-detail__meta" data-v-da0f0b3e><li data-v-da0f0b3e><span data-v-da0f0b3e>Level</span><strong data-v-da0f0b3e>${ssrInterpolate(c.level)}</strong></li><li data-v-da0f0b3e><span data-v-da0f0b3e>Duration</span><strong data-v-da0f0b3e>${ssrInterpolate(c.duration)}</strong></li><li data-v-da0f0b3e><span data-v-da0f0b3e>Format</span><strong data-v-da0f0b3e>${ssrInterpolate(c.mode)}</strong></li><li data-v-da0f0b3e><span data-v-da0f0b3e>Projects</span><strong data-v-da0f0b3e>${ssrInterpolate(c.projects)} hands-on</strong></li></ul><div class="course-detail__cols" data-v-da0f0b3e><div data-v-da0f0b3e><h4 class="course-detail__label" data-v-da0f0b3e>What youâ€™ll learn</h4><div class="cluster" data-v-da0f0b3e><!--[-->`);
				ssrRenderList(c.skills, (sk) => {
					_push(`<span class="tag" data-v-da0f0b3e>${ssrInterpolate(sk)}</span>`);
				});
				_push(`<!--]--></div></div><div data-v-da0f0b3e><h4 class="course-detail__label" data-v-da0f0b3e>By the end, you can</h4><ul class="course-outcomes" data-v-da0f0b3e><!--[-->`);
				ssrRenderList(c.outcomes, (o) => {
					_push(`<li data-v-da0f0b3e>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "check-circle",
						size: 16
					}, null, _parent));
					_push(` ${ssrInterpolate(o)}</li>`);
				});
				_push(`<!--]--></ul></div></div><div class="course-detail__foot" data-v-da0f0b3e><div class="course-detail__instructor" data-v-da0f0b3e><span class="course-detail__instructor-label" data-v-da0f0b3e>Instructor</span><span class="course-detail__instructor-name" data-v-da0f0b3e>${ssrInterpolate(c.instructor)}</span><span class="course-detail__instructor-role" data-v-da0f0b3e>${ssrInterpolate(c.instructorRole)}</span></div><div class="course-detail__actions" data-v-da0f0b3e>`);
				_push(ssrRenderComponent(unref(Link), {
					href: `/academy/${c.slug}`,
					class: "btn btn--ghost"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` View Full Course `);
						else return [createTextVNode(" View Full Course ")];
					}),
					_: 2
				}, _parent));
				_push(ssrRenderComponent(unref(Link), {
					href: "/contact#enroll",
					class: "btn btn--primary"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(` Enroll Now `);
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "arrow-right",
								class: "icon-arrow"
							}, null, _parent, _scopeId));
						} else return [createTextVNode(" Enroll Now "), createVNode(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						})];
					}),
					_: 2
				}, _parent));
				_push(`</div></div></article>`);
			});
			_push(`<!--]--></div></div></section><section class="section" data-v-da0f0b3e><div class="container" data-v-da0f0b3e>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				center: "",
				eyebrow: "Student voices",
				title: "What our learners say"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Sample testimonials for layout â€” weâ€™ll publish verified student reviews before launch. `);
					else return [createTextVNode(" Sample testimonials for layout â€” weâ€™ll publish verified student reviews before launch. ")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-3" data-v-da0f0b3e><!--[-->`);
			ssrRenderList(__props.studentTestimonials, (t, i) => {
				_push(ssrRenderComponent(TestimonialCard_default, mergeProps({
					key: i,
					item: t
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 70)), null, _parent));
			});
			_push(`<!--]--></div></div></section>`);
			_push(ssrRenderComponent(CtaBand_default, {
				eyebrow: "Seats are limited",
				title: "Ready to start your tech career?",
				text: "Tell us which track interests you and weâ€™ll share the next cohort dates, syllabus and enrollment details.",
				"primary-label": "Enroll Now",
				"primary-to": "/contact#enroll",
				"secondary-label": "Ask a Question",
				"secondary-to": "/contact"
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$72 = _sfc_main$72.setup;
_sfc_main$72.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/AcademyView.vue");
	return _sfc_setup$72 ? _sfc_setup$72(props, ctx) : void 0;
};
var AcademyView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$72, [["__scopeId", "data-v-da0f0b3e"]]);
// resources/js/Components/PageWorkflowGraphic.vue
var _sfc_main$71 = {
	__name: "PageWorkflowGraphic",
	__ssrInlineRender: true,
	props: {
		title: {
			type: String,
			required: true
		},
		steps: {
			type: Array,
			required: true
		},
		footer: {
			type: String,
			default: "Clear decisions. Measurable progress."
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: "workflow-graphic",
				role: "img",
				"aria-label": __props.title
			}, _attrs))}><div class="workflow-graphic__top"><span class="workflow-graphic__orb" aria-hidden="true"></span><span class="workflow-graphic__caption">THE DELIVERY MAP</span><span class="workflow-graphic__menu" aria-hidden="true">•••</span></div><h2 class="workflow-graphic__title">${ssrInterpolate(__props.title)}</h2><div class="workflow-graphic__steps"><!--[-->`);
			ssrRenderList(__props.steps, (step, index) => {
				_push(`<div class="workflow-graphic__step"><span class="workflow-graphic__number">0${ssrInterpolate(index + 1)}</span><strong>${ssrInterpolate(step)}</strong><span class="workflow-graphic__check" aria-hidden="true">✓</span></div>`);
			});
			_push(`<!--]--></div><div class="workflow-graphic__footer"><span class="workflow-graphic__pulse" aria-hidden="true"></span> ${ssrInterpolate(__props.footer)}</div></div>`);
		};
	}
};
var _sfc_setup$71 = _sfc_main$71.setup;
_sfc_main$71.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/PageWorkflowGraphic.vue");
	return _sfc_setup$71 ? _sfc_setup$71(props, ctx) : void 0;
};
// resources/js/Components/StaticBlogArticle.vue
var _sfc_main$70 = {
	__name: "StaticBlogArticle",
	__ssrInlineRender: true,
	props: { article: {
		type: Object,
		required: true
	} },
	setup(__props) {
		const props = __props;
		const canonicalUrl = computed(() => `https://infinicodesystem.site/blog/${props.article.slug}`);
		const schema = computed(() => ({
			"@context": "https://schema.org",
			"@graph": [{
				"@type": "Article",
				headline: props.article.title,
				description: props.article.metaDescription,
				datePublished: props.article.publishedAt,
				dateModified: props.article.publishedAt,
				mainEntityOfPage: canonicalUrl.value,
				author: {
					"@type": "Organization",
					name: "Infinicode System"
				},
				publisher: {
					"@type": "Organization",
					name: "Infinicode System"
				}
			}, {
				"@type": "FAQPage",
				mainEntity: props.article.faqs.map((faq) => ({
					"@type": "Question",
					name: faq.question,
					acceptedAnswer: {
						"@type": "Answer",
						text: faq.answer
					}
				}))
			}]
		}));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(unref(Head), { title: __props.article.metaTitle }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<meta head-key="description" name="description"${ssrRenderAttr("content", __props.article.metaDescription)}${_scopeId}><link head-key="canonical" rel="canonical"${ssrRenderAttr("href", canonicalUrl.value)}${_scopeId}><meta head-key="og:title" property="og:title"${ssrRenderAttr("content", __props.article.title)}${_scopeId}><meta head-key="og:description" property="og:description"${ssrRenderAttr("content", __props.article.metaDescription)}${_scopeId}><meta head-key="og:type" property="og:type" content="article"${_scopeId}><meta head-key="og:url" property="og:url"${ssrRenderAttr("content", canonicalUrl.value)}${_scopeId}><meta head-key="twitter:card" name="twitter:card" content="summary_large_image"${_scopeId}>`);
						ssrRenderVNode(_push, createVNode(resolveDynamicComponent("script"), {
							"head-key": "article-schema",
							type: "application/ld+json"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(JSON.stringify(schema.value))}`);
								else return [createTextVNode(toDisplayString(JSON.stringify(schema.value)), 1)];
							}),
							_: 1
						}), _parent, _scopeId);
					} else return [
						createVNode("meta", {
							"head-key": "description",
							name: "description",
							content: __props.article.metaDescription
						}, null, 8, ["content"]),
						createVNode("link", {
							"head-key": "canonical",
							rel: "canonical",
							href: canonicalUrl.value
						}, null, 8, ["href"]),
						createVNode("meta", {
							"head-key": "og:title",
							property: "og:title",
							content: __props.article.title
						}, null, 8, ["content"]),
						createVNode("meta", {
							"head-key": "og:description",
							property: "og:description",
							content: __props.article.metaDescription
						}, null, 8, ["content"]),
						createVNode("meta", {
							"head-key": "og:type",
							property: "og:type",
							content: "article"
						}),
						createVNode("meta", {
							"head-key": "og:url",
							property: "og:url",
							content: canonicalUrl.value
						}, null, 8, ["content"]),
						createVNode("meta", {
							"head-key": "twitter:card",
							name: "twitter:card",
							content: "summary_large_image"
						}),
						(openBlock(), createBlock(resolveDynamicComponent("script"), {
							"head-key": "article-schema",
							type: "application/ld+json"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(JSON.stringify(schema.value)), 1)]),
							_: 1
						}))
					];
				}),
				_: 1
			}, _parent));
			_push(`<main class="landing-page"><header class="landing-hero"><div class="landing-shell landing-hero__grid"><div><nav class="landing-breadcrumbs" aria-label="Breadcrumb">`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span aria-hidden="true">/</span>`);
			_push(ssrRenderComponent(unref(Link), { href: "/blog" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Insights`);
					else return [createTextVNode("Insights")];
				}),
				_: 1
			}, _parent));
			_push(`<span aria-hidden="true">/</span><span aria-current="page">${ssrInterpolate(__props.article.category)}</span></nav><div class="landing-kicker">${ssrInterpolate(__props.article.category)}</div><h1>${ssrInterpolate(__props.article.title)}</h1><p class="landing-hero__copy">${ssrInterpolate(__props.article.excerpt)}</p><div class="landing-hero__meta"><span>${ssrInterpolate(__props.article.publishedLabel)}</span><span>${ssrInterpolate(__props.article.readTime)} minute read</span><span>By Infinicode System</span></div><div class="landing-hero__actions"><a class="landing-button" href="#article-content">Explore the guide <span aria-hidden="true">↓</span></a>`);
			_push(ssrRenderComponent(unref(Link), {
				class: "landing-button landing-button--outline",
				href: "/consultation"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Discuss your project`);
					else return [createTextVNode("Discuss your project")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(_sfc_main$71, {
				title: __props.article.visualTitle,
				steps: __props.article.visualSteps
			}, null, _parent));
			_push(`</div></header><section class="landing-section landing-section--white"><div class="landing-shell landing-lead-grid"><div class="landing-lead"><div class="landing-kicker">The short answer</div><h2>${ssrInterpolate(__props.article.leadTitle)}</h2><p>${ssrInterpolate(__props.article.intro)}</p></div><div class="landing-takeaways" aria-label="Key takeaways"><!--[-->`);
			ssrRenderList(__props.article.takeaways, (item, index) => {
				_push(`<article class="landing-takeaway"><span class="landing-takeaway__mark" aria-hidden="true">${ssrInterpolate(index + 1)}</span><div><strong>${ssrInterpolate(item.title)}</strong><p>${ssrInterpolate(item.text)}</p></div></article>`);
			});
			_push(`<!--]--></div></div></section><section id="article-content" class="landing-section"><div class="landing-shell landing-article-layout"><article class="landing-article-main"><!--[-->`);
			ssrRenderList(__props.article.sections, (section, index) => {
				_push(`<section class="landing-article-block"><div class="landing-kicker">Part ${ssrInterpolate(String(index + 1).padStart(2, "0"))}</div><h2>${ssrInterpolate(section.heading)}</h2><p>${ssrInterpolate(section.body)}</p>`);
				if (section.detail) _push(`<p>${ssrInterpolate(section.detail)}</p>`);
				else _push(`<!---->`);
				if (section.points?.length) {
					_push(`<ul class="landing-points"><!--[-->`);
					ssrRenderList(section.points, (point) => {
						_push(`<li>${ssrInterpolate(point)}</li>`);
					});
					_push(`<!--]--></ul>`);
				} else _push(`<!---->`);
				_push(`</section>`);
			});
			_push(`<!--]--></article><aside class="landing-article-aside" aria-label="Article details"><div class="landing-aside-card"><strong>In this guide</strong><span>${ssrInterpolate(__props.article.sections.length)} practical sections</span><span>${ssrInterpolate(__props.article.readTime)} minute read</span></div><div class="landing-aside-card"><strong>Related service</strong>`);
			_push(ssrRenderComponent(unref(Link), { href: __props.article.service.href }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(__props.article.service.label)}`);
					else return [createTextVNode(toDisplayString(__props.article.service.label), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="landing-aside-card"><strong>Need a project partner?</strong><span>Get a clear first step for your team, scope, and delivery risks.</span>`);
			_push(ssrRenderComponent(unref(Link), { href: "/consultation" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Book a consultation →`);
					else return [createTextVNode("Book a consultation →")];
				}),
				_: 1
			}, _parent));
			_push(`</div></aside></div></section><section class="landing-section landing-section--white"><div class="landing-shell"><div class="landing-section__heading"><div class="landing-kicker">Make it actionable</div><h2>${ssrInterpolate(__props.article.actionTitle)}</h2><p>${ssrInterpolate(__props.article.actionIntro)}</p></div><div class="landing-checklist"><!--[-->`);
			ssrRenderList(__props.article.actions, (item, index) => {
				_push(`<article class="landing-card"><span class="landing-card__index">0${ssrInterpolate(index + 1)}</span><h3>${ssrInterpolate(item.title)}</h3><p>${ssrInterpolate(item.text)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section class="landing-section"><div class="landing-shell"><div class="landing-section__heading"><div class="landing-kicker">Common questions</div><h2>Questions teams ask before they start</h2></div><div class="landing-faqs"><!--[-->`);
			ssrRenderList(__props.article.faqs, (faq) => {
				_push(`<article class="landing-faq"><h3>${ssrInterpolate(faq.question)}</h3><p>${ssrInterpolate(faq.answer)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section class="landing-section landing-section--white"><div class="landing-shell"><div class="landing-cta"><div class="landing-kicker">A practical next step</div><h2>${ssrInterpolate(__props.article.ctaTitle)}</h2><p>${ssrInterpolate(__props.article.ctaText)}</p>`);
			_push(ssrRenderComponent(unref(Link), {
				class: "landing-button",
				href: "/consultation"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Plan a conversation <span aria-hidden="true"${_scopeId}>→</span>`);
					else return [createTextVNode("Plan a conversation "), createVNode("span", { "aria-hidden": "true" }, "→")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="landing-region-note" aria-label="Markets served"><span>United States</span><span>United Kingdom</span><span>United Arab Emirates</span><span>Qatar</span></div></div></div></section><section class="landing-section"><div class="landing-shell"><div class="landing-section__heading"><div class="landing-kicker">Keep exploring</div><h2>Related guides</h2></div><div class="landing-related-grid"><!--[-->`);
			ssrRenderList(__props.article.related, (item) => {
				_push(ssrRenderComponent(unref(Link), {
					key: item.href,
					href: item.href,
					class: "landing-related-card"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<span${_scopeId}>${ssrInterpolate(item.category)}</span><strong${_scopeId}>${ssrInterpolate(item.title)}</strong>`);
						else return [createVNode("span", null, toDisplayString(item.category), 1), createVNode("strong", null, toDisplayString(item.title), 1)];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]-->`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/blog",
				class: "landing-related-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span${_scopeId}>All topics</span><strong${_scopeId}>Browse every engineering insight →</strong>`);
					else return [createVNode("span", null, "All topics"), createVNode("strong", null, "Browse every engineering insight →")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></section></main><!--]-->`);
		};
	}
};
var _sfc_setup$70 = _sfc_main$70.setup;
_sfc_main$70.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/StaticBlogArticle.vue");
	return _sfc_setup$70 ? _sfc_setup$70(props, ctx) : void 0;
};
// resources/js/Pages/Blog/AddAiToExistingLaravelApplication.vue
var AddAiToExistingLaravelApplication_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$69 });
var _sfc_main$69 = {
	__name: "AddAiToExistingLaravelApplication",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "add-ai-to-existing-laravel-application",
			category: "AI automation",
			keyword: "Laravel AI integration",
			title: "How to Add AI to an Existing Laravel Application",
			metaTitle: "Add AI to an Existing Laravel Application | Infinicode System",
			metaDescription: "Plan AI use cases, data boundaries, API design, privacy, review, monitoring, and fallback behavior in Laravel.",
			excerpt: "Plan AI use cases, data boundaries, API design, privacy, fallback behavior, monitoring, and user review in Laravel.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "Add AI as a bounded product capability, not a hidden dependency.",
			intro: "A Laravel application can call external AI services or host its own model workflow, but the product still needs safe data handling, predictable failure behavior, and clear user expectations. Start with one task and integrate it behind a well-defined service boundary.",
			visualTitle: "Integrate AI responsibly",
			visualSteps: [
				"Select a bounded use case",
				"Protect data and requests",
				"Evaluate and monitor outputs"
			],
			takeaways: [
				{
					title: "Keep the boundary explicit",
					text: "Separate prompts, provider calls, retries, and response validation from controllers."
				},
				{
					title: "Protect sensitive inputs",
					text: "Minimize data sent to providers and define retention and access rules."
				},
				{
					title: "Plan for service failure",
					text: "Use timeouts, queues where appropriate, and a useful non-AI fallback."
				}
			],
			sections: [
				{
					heading: "Choose a useful, bounded feature",
					body: "Select a workflow where AI reduces a measurable pain point, such as categorizing requests, summarizing records, or drafting internal content. Define what the model may and may not do.",
					detail: "Avoid putting an open-ended chat box into a product before deciding which data it can access and what a user expects from the result.",
					points: [
						"Define user value and quality measures",
						"Set limits on actions and supported topics",
						"Identify human review requirements"
					]
				},
				{
					heading: "Design the Laravel integration boundary",
					body: "Use a dedicated service or job boundary for provider communication, input shaping, response parsing, and error handling. Validate structured responses before storing or displaying them.",
					detail: "Do not make model output an authorization decision; enforce permissions and business rules in application code.",
					points: [
						"Keep credentials in secure configuration",
						"Set timeouts, rate limits, and bounded retries",
						"Record provider and prompt versions for evaluation"
					]
				},
				{
					heading: "Handle privacy, queues, and user experience",
					body: "Decide what information can leave your environment, how long requests are retained, and which operations run asynchronously. Explain when content is generated and how a user can correct it.",
					detail: "For long-running tasks, a queued workflow can provide status and recoverability, but it needs failure reporting and idempotent handling.",
					points: [
						"Minimize personal or confidential context",
						"Use queues for work that exceeds request latency",
						"Offer clear fallback and cancellation behavior"
					]
				},
				{
					heading: "Test, evaluate, and monitor quality",
					body: "Create representative inputs and expected outcomes before launch. Track latency, cost, errors, user corrections, and quality drift without logging unnecessary sensitive content.",
					points: [
						"Test malformed and adversarial inputs",
						"Monitor provider availability and usage limits",
						"Review feedback and re-evaluate after changes"
					]
				}
			],
			actionTitle: "Ship an AI feature in a controlled slice",
			actionIntro: "Keep the first implementation small enough to measure and safe enough to turn off.",
			actions: [
				{
					title: "Prototype",
					text: "Test a representative dataset and record quality limitations."
				},
				{
					title: "Integrate",
					text: "Add validation, access controls, timeouts, and a fallback path."
				},
				{
					title: "Release",
					text: "Pilot with users and review real feedback before expanding."
				}
			],
			faqs: [{
				question: "Should AI calls run in a Laravel queue?",
				answer: "Use a queue when response time, provider latency, or retry needs make a synchronous request unsuitable. Keep short interactive features responsive and provide clear progress when work is asynchronous."
			}, {
				question: "Can AI output be saved directly to the database?",
				answer: "Only after validation and according to the product’s review rules. Treat generated output as untrusted input and enforce application permissions and business constraints."
			}],
			service: {
				href: "/services/ai-automation",
				label: "AI automation and integration"
			},
			related: [{
				href: "/blog/plan-secure-laravel-api-integration",
				category: "Laravel development",
				title: "Plan secure API integrations"
			}, {
				href: "/blog/workflow-automation-vs-ai-assistant",
				category: "AI automation",
				title: "Choose automation or an AI assistant"
			}],
			ctaTitle: "Integrate AI without compromising your product boundaries.",
			ctaText: "We can help select a use case, design a Laravel integration, and define the controls needed for a responsible pilot."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$69 = _sfc_main$69.setup;
_sfc_main$69.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/AddAiToExistingLaravelApplication.vue");
	return _sfc_setup$69 ? _sfc_setup$69(props, ctx) : void 0;
};
// resources/js/Pages/Blog/AiAutomationUseCasesBusinessOperations.vue
var AiAutomationUseCasesBusinessOperations_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$68 });
var _sfc_main$68 = {
	__name: "AiAutomationUseCasesBusinessOperations",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "ai-automation-use-cases-business-operations",
			category: "AI automation",
			keyword: "AI automation development company",
			title: "AI Automation Use Cases for Business Operations",
			metaTitle: "AI Automation Use Cases for Business Operations | Infinicode System",
			metaDescription: "Explore practical AI workflow use cases for support, document handling, routing, reporting, approvals, and human review.",
			excerpt: "Explore practical AI automation use cases for support, documents, routing, reporting, approvals, and human review.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "Choose AI where it reduces real work and keeps decisions accountable.",
			intro: "AI is most useful when it improves a defined workflow with measurable friction. Begin with a narrow task, reliable source data, and a human review point for decisions that affect customers, money, or compliance.",
			visualTitle: "Put AI in the right workflow",
			visualSteps: [
				"Choose a repetitive task",
				"Add grounded assistance",
				"Review and measure outcomes"
			],
			takeaways: [
				{
					title: "Start with a bounded task",
					text: "Classification, extraction, search, and drafting are easier to evaluate than broad autonomy."
				},
				{
					title: "Keep people accountable",
					text: "Escalate uncertain or high-impact outputs for human review."
				},
				{
					title: "Measure quality over time",
					text: "Track errors, review effort, latency, and cost against the current process."
				}
			],
			sections: [
				{
					heading: "Triage requests and route work",
					body: "AI can classify incoming support or internal requests, extract key details, and suggest a destination queue. The system should show why it made the suggestion and let staff correct it.",
					detail: "Keep final assignment with a person when incorrect routing could delay urgent or sensitive work.",
					points: [
						"Define categories and confidence thresholds",
						"Route uncertain items to a review queue",
						"Track correction rate and time to resolution"
					]
				},
				{
					heading: "Extract information from documents",
					body: "Invoices, forms, and service documents can be classified and converted into structured fields for review. Pair extraction with validation against business rules and a clear exception path.",
					detail: "Measure accuracy by field and document type instead of reporting one broad success percentage.",
					points: [
						"Keep the source document linked to extracted values",
						"Validate totals, formats, and required fields",
						"Record approvals and corrections"
					]
				},
				{
					heading: "Help teams find and draft information",
					body: "A grounded assistant can find relevant internal procedures, summarize a case, or draft a response using approved sources. Citations and source freshness help users check the result.",
					detail: "Treat generated text as a draft and keep private or restricted sources behind the same permissions as the original system.",
					points: [
						"Use approved, permission-aware sources",
						"Show evidence and retrieval dates",
						"Make editing and escalation straightforward"
					]
				},
				{
					heading: "Automate with safeguards",
					body: "Connect model outputs to existing workflows through explicit rules, rate limits, audit records, and manual approval for consequential actions.",
					points: [
						"Keep a human override path",
						"Monitor unexpected outputs and drift",
						"Review privacy, retention, and vendor terms"
					]
				}
			],
			actionTitle: "Score use cases before building",
			actionIntro: "A strong candidate has measurable effort, usable data, and a safe way to review mistakes.",
			actions: [
				{
					title: "Value",
					text: "Estimate repeated effort or delay the workflow currently creates."
				},
				{
					title: "Risk",
					text: "Define what a wrong output could affect and who reviews it."
				},
				{
					title: "Evidence",
					text: "Create a test set and compare quality with the current process."
				}
			],
			faqs: [{
				question: "Which business process should use AI first?",
				answer: "Choose a repetitive task with enough examples to evaluate and a low-risk human review path, such as document triage or internal knowledge search."
			}, {
				question: "Can AI make decisions without human approval?",
				answer: "Some low-impact routing can be automated after testing. Decisions affecting money, rights, safety, or customer commitments should have explicit controls and escalation."
			}],
			service: {
				href: "/services/ai-automation",
				label: "AI automation and integration"
			},
			related: [{
				href: "/blog/workflow-automation-vs-ai-assistant",
				category: "AI automation",
				title: "Workflow automation or an AI assistant?"
			}, {
				href: "/blog/ai-document-processing-workflow",
				category: "AI automation",
				title: "Design an AI document workflow"
			}],
			ctaTitle: "Find an AI use case that can be measured and governed.",
			ctaText: "We can help map the workflow, evaluate the data, define human review, and test a focused automation before scaling it."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$68 = _sfc_main$68.setup;
_sfc_main$68.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/AiAutomationUseCasesBusinessOperations.vue");
	return _sfc_setup$68 ? _sfc_setup$68(props, ctx) : void 0;
};
// resources/js/Pages/Blog/AiDocumentProcessingWorkflow.vue
var AiDocumentProcessingWorkflow_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$67 });
var _sfc_main$67 = {
	__name: "AiDocumentProcessingWorkflow",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "ai-document-processing-workflow",
			category: "AI automation",
			keyword: "AI document processing services",
			title: "AI Document Processing: From Upload to Verified Result",
			metaTitle: "AI Document Processing Workflow | Infinicode System",
			metaDescription: "Design document ingestion, extraction, validation, exception handling, audit history, and human review.",
			excerpt: "Design document ingestion, extraction, validation, exceptions, audit history, and human review.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Automate preparation while keeping verification visible.",
			intro: "Document automation works best as a controlled pipeline: receive a file, classify it, extract fields, validate them against business rules, and send uncertain cases to a person. The goal is reliable throughput—not an unreviewable model response.",
			visualTitle: "From document to verified data",
			visualSteps: [
				"Classify and extract",
				"Validate against rules",
				"Review exceptions"
			],
			takeaways: [
				{
					title: "Capture provenance",
					text: "Keep the original file and connect each extracted value to its source."
				},
				{
					title: "Validate business rules",
					text: "Check totals, formats, and required fields before updating a system."
				},
				{
					title: "Route uncertainty",
					text: "Make exceptions easy for a reviewer to resolve and correct."
				}
			],
			sections: [
				{
					heading: "Define the document families",
					body: "Inventory file types, layouts, languages, quality variation, and expected volume. Decide which categories are in scope and how the system identifies an unsupported or corrupted file.",
					detail: "A narrow set of common documents is easier to evaluate and improve than a promise to process every format.",
					points: [
						"Collect representative and edge-case samples",
						"Set file-size and format limits",
						"Identify sensitive data and retention rules"
					]
				},
				{
					heading: "Extract with context and traceability",
					body: "Return structured fields with source references, confidence information, and the original document available to reviewers. Keep field-level provenance so users can verify a value quickly.",
					detail: "Do not treat a model’s confidence score as proof; calibrate it using labeled examples from your own document set.",
					points: [
						"Define a schema for each document type",
						"Track page and location for extracted values",
						"Version prompts, models, and processing rules"
					]
				},
				{
					heading: "Validate before acting",
					body: "Use deterministic checks for arithmetic, dates, identifiers, required fields, and cross-record rules. Only send valid, approved results to downstream systems.",
					detail: "High-impact actions such as payments or contractual updates should have explicit authorization and review boundaries.",
					points: [
						"Reject impossible or inconsistent values",
						"Require human approval below quality thresholds",
						"Make corrections auditable"
					]
				},
				{
					heading: "Handle exceptions and improve quality",
					body: "Provide a work queue for low-confidence, unreadable, or conflicting documents. Capture reviewer corrections to understand recurring failures and improve the pipeline.",
					points: [
						"Set service targets for review queues",
						"Monitor accuracy by field and document class",
						"Keep a manual fallback for outages"
					]
				}
			],
			actionTitle: "Pilot on representative documents",
			actionIntro: "Measure extraction quality and review effort before connecting automation to a critical system.",
			actions: [
				{
					title: "Sample",
					text: "Include clean scans, poor images, and uncommon layouts."
				},
				{
					title: "Verify",
					text: "Compare fields with human-labeled ground truth."
				},
				{
					title: "Contain",
					text: "Route uncertain outcomes to a reviewer before any write action."
				}
			],
			faqs: [{
				question: "Can AI document processing remove human review?",
				answer: "Some low-risk, well-validated fields may be automated after evidence supports it. Keep review for uncertain or consequential outcomes and monitor quality as documents change."
			}, {
				question: "What should happen when a document cannot be read?",
				answer: "Preserve the original, explain the issue, and route it to a manual queue with a clear retry or correction path."
			}],
			service: {
				href: "/services/ai-automation",
				label: "AI automation and integration"
			},
			related: [{
				href: "/blog/ai-automation-use-cases-business-operations",
				category: "AI automation",
				title: "Explore practical AI automation use cases"
			}, {
				href: "/blog/rag-implementation-internal-knowledge-base",
				category: "AI automation",
				title: "Plan an internal knowledge base with RAG"
			}],
			ctaTitle: "Turn repetitive document work into a verifiable process.",
			ctaText: "We can help define document types, validation rules, review queues, and a measured pilot for your operation."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$67 = _sfc_main$67.setup;
_sfc_main$67.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/AiDocumentProcessingWorkflow.vue");
	return _sfc_setup$67 ? _sfc_setup$67(props, ctx) : void 0;
};
// resources/js/Pages/Blog/ApiDevelopmentIntegrationPlanning.vue
var ApiDevelopmentIntegrationPlanning_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$66 });
var _sfc_main$66 = {
	__name: "ApiDevelopmentIntegrationPlanning",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "api-development-integration-planning",
			category: "SaaS and APIs",
			keyword: "API development company",
			title: "API Development and Integration Planning for Business Systems",
			metaTitle: "API Development and Integration Planning | Infinicode System",
			metaDescription: "Plan API contracts, authentication, versioning, retries, webhooks, monitoring, documentation, and ownership.",
			excerpt: "Plan contracts, authentication, versioning, retries, webhooks, monitoring, documentation, and ownership.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Reliable integrations are designed around contracts and operations.",
			intro: "An API connects teams and systems with different owners, release cycles, and failure modes. Planning the contract, security, compatibility, and support path early prevents a working demo from becoming a fragile production dependency.",
			visualTitle: "Plan an integration lifecycle",
			visualSteps: [
				"Agree on the contract",
				"Version and protect access",
				"Monitor and support change"
			],
			takeaways: [
				{
					title: "Define ownership",
					text: "Every API and data field needs a source owner and change process."
				},
				{
					title: "Design recovery",
					text: "Retries, idempotency, and reconciliation are part of the interface."
				},
				{
					title: "Document for operators",
					text: "Examples and support paths help teams diagnose integration issues."
				}
			],
			sections: [
				{
					heading: "Set scope and system boundaries",
					body: "List the systems, business events, and records the integration must connect. Decide which application owns each action and where the source of truth lives.",
					detail: "Avoid syncing every available field; exchange only the information needed for a clear user or operational outcome.",
					points: [
						"Define participants and data owners",
						"Map triggers and expected volume",
						"Set latency and availability expectations"
					]
				},
				{
					heading: "Create a versioned, testable contract",
					body: "Specify authentication, schemas, identifiers, validation, errors, pagination, and version compatibility. Include sample payloads and contract tests that both teams can run.",
					detail: "Plan deprecation and client migration before a breaking change is needed.",
					points: [
						"Document normal and error responses",
						"Use stable identifiers and timestamps",
						"Publish changes and compatibility expectations"
					]
				},
				{
					heading: "Handle asynchronous events safely",
					body: "Webhooks and background sync require signature validation, delivery identifiers, idempotent processing, and bounded retries. Consumers should be able to recover events that arrive late or more than once.",
					detail: "Provide replay and reconciliation tools for important business operations.",
					points: [
						"Verify webhook authenticity",
						"Record event IDs and processing state",
						"Monitor delivery lag and dead-letter queues"
					]
				},
				{
					heading: "Build operations into the integration",
					body: "Track latency, failures, volume, and schema changes. Give teams correlation IDs and useful logs, and agree who owns incidents on both sides.",
					points: [
						"Set alerts around user-impacting failures",
						"Document credential rotation and escalation",
						"Review the integration as products change"
					]
				}
			],
			actionTitle: "Write an integration brief before implementation",
			actionIntro: "A brief aligns business owners, API consumers, and the teams responsible for keeping the connection healthy.",
			actions: [
				{
					title: "Purpose",
					text: "Describe the user outcome and events that cross the boundary."
				},
				{
					title: "Contract",
					text: "Define identity, fields, errors, versioning, and delivery guarantees."
				},
				{
					title: "Operations",
					text: "Name monitoring, replay, support, and escalation owners."
				}
			],
			faqs: [{
				question: "Should APIs be synchronous or event-driven?",
				answer: "Choose based on the workflow’s response needs, volume, and tolerance for delay. Use asynchronous events for work that benefits from decoupling, with explicit delivery and recovery behavior."
			}, {
				question: "What should API documentation include?",
				answer: "Include authentication, schemas, examples, errors, rate limits, version policy, test environments, and the contact or process for operational issues."
			}],
			service: {
				href: "/services/api-development",
				label: "API development and integration"
			},
			related: [{
				href: "/blog/plan-secure-laravel-api-integration",
				category: "APIs",
				title: "Plan a secure Laravel API integration"
			}, {
				href: "/blog/scalable-multi-tenant-saas-architecture",
				category: "SaaS",
				title: "Plan a tenant-safe SaaS architecture"
			}],
			ctaTitle: "Connect systems with a contract teams can maintain.",
			ctaText: "We can map your integration boundaries and help design an API plan that includes security, compatibility, and operations."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$66 = _sfc_main$66.setup;
_sfc_main$66.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/ApiDevelopmentIntegrationPlanning.vue");
	return _sfc_setup$66 ? _sfc_setup$66(props, ctx) : void 0;
};
// resources/js/Pages/Blog/ChooseLaravelDevelopmentCompany.vue
var ChooseLaravelDevelopmentCompany_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$65 });
var _sfc_main$65 = {
	__name: "ChooseLaravelDevelopmentCompany",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "choose-laravel-development-company",
			category: "Laravel development",
			keyword: "Laravel development company",
			title: "How to Choose a Laravel Development Company for a Business Platform",
			metaTitle: "How to Choose a Laravel Development Company | Infinicode System",
			metaDescription: "Compare Laravel development partners by workflow discovery, architecture, delivery evidence, security, and long-term ownership.",
			excerpt: "A practical framework for comparing Laravel partners before a business platform project begins.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Choose a partner who can explain the work, not just the framework.",
			intro: "A strong Laravel partner starts with the people, rules, and handoffs behind your business process. The framework matters, but the quality of discovery, engineering decisions, and release plan determines whether the platform is useful after launch.",
			visualTitle: "Evaluate the whole delivery system",
			visualSteps: [
				"Map real workflows",
				"Prove the architecture",
				"Plan ownership after launch"
			],
			takeaways: [
				{
					title: "Start with fit",
					text: "Ask how the team will learn your users, edge cases, integrations, and business constraints."
				},
				{
					title: "Look for evidence",
					text: "Review working software, test strategy, deployment practice, and decisions explained in plain language."
				},
				{
					title: "Plan beyond launch",
					text: "Confirm who owns monitoring, maintenance, documentation, and future improvements."
				}
			],
			sections: [
				{
					heading: "Begin with the business workflow",
					body: "Describe a real task from its trigger to its outcome: who starts it, what information is needed, where approval happens, and what can go wrong. This gives a vendor something concrete to design and estimate.",
					detail: "A good discovery conversation will expose unanswered questions rather than hide them inside a fixed-price promise.",
					points: [
						"Name the users and their permissions",
						"List integrations and data owners",
						"Define the result that would make the release worthwhile"
					]
				},
				{
					heading: "Assess engineering quality with practical questions",
					body: "Ask how the team handles authentication, validation, authorization, queues, background work, automated tests, and production monitoring. Strong answers connect the technical choice to a risk or user need.",
					detail: "Request a walkthrough of a delivered feature: its acceptance criteria, tests, deployment path, and the trade-offs the team made.",
					points: [
						"Review code and test examples when available",
						"Ask how risky changes are released safely",
						"Confirm security and dependency updates have an owner"
					]
				},
				{
					heading: "Make delivery visible before signing",
					body: "A credible plan breaks work into reviewable outcomes. You should know what you can see at each milestone, how feedback changes scope, and which assumptions affect the estimate.",
					detail: "Prefer a short, evidence-based first release over a large specification that cannot be tested with users until the end.",
					points: [
						"Agree on demos and acceptance criteria",
						"Separate essentials from later enhancements",
						"Document decisions, risks, and dependencies"
					]
				},
				{
					heading: "Compare ownership, not only price",
					body: "The lowest initial estimate can become expensive if the platform is difficult to operate or only one person understands it. Ask what handover material, access, runbooks, and support are included.",
					detail: "The team should be able to describe how your people can maintain the product, change priorities, and transition support if needed.",
					points: [
						"Keep your organization in control of repositories and accounts",
						"Include deployment and operational documentation",
						"Agree on support response and change-management expectations"
					]
				}
			],
			actionTitle: "Use this short partner scorecard",
			actionIntro: "Score each vendor against the same evidence so confident sales language does not replace a clear comparison.",
			actions: [
				{
					title: "Discovery",
					text: "Can they map your current process and identify the unknowns?"
				},
				{
					title: "Delivery",
					text: "Will you review working software at regular, agreed milestones?"
				},
				{
					title: "Ownership",
					text: "Are access, documentation, security, and support clearly assigned?"
				}
			],
			faqs: [{
				question: "Should we ask for a fixed price before discovery?",
				answer: "Ask for a range with explicit assumptions, then refine scope after discovery. A precise commitment without workflow detail often hides exclusions and change costs."
			}, {
				question: "How can we verify a Laravel team’s experience?",
				answer: "Ask for a relevant project walkthrough and how the team handled testing, integrations, deployment, and post-launch operations. Focus on the reasoning and evidence, not logos alone."
			}],
			service: {
				href: "/services/laravel-development",
				label: "Laravel development services"
			},
			related: [{
				href: "/blog/laravel-codebase-handover-checklist",
				category: "Laravel development",
				title: "Taking over an existing Laravel codebase"
			}, {
				href: "/blog/laravel-saas-development-features",
				category: "SaaS",
				title: "Features that shape a Laravel SaaS build"
			}],
			ctaTitle: "Turn your shortlist into a confident first release.",
			ctaText: "Bring your workflow, constraints, and questions. We can help you map the risks and shape a delivery plan before you commit to a build."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$65 = _sfc_main$65.setup;
_sfc_main$65.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/ChooseLaravelDevelopmentCompany.vue");
	return _sfc_setup$65 ? _sfc_setup$65(props, ctx) : void 0;
};
// resources/js/Pages/Blog/CrmWorkflowMappingBeforeDevelopment.vue
var CrmWorkflowMappingBeforeDevelopment_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$64 });
var _sfc_main$64 = {
	__name: "CrmWorkflowMappingBeforeDevelopment",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "crm-workflow-mapping-before-development",
			category: "CRM and ERP",
			keyword: "CRM workflow mapping",
			title: "How to Map Business Workflows Before Building CRM Software",
			metaTitle: "Map CRM Workflows Before Development | Infinicode System",
			metaDescription: "Document CRM users, states, approvals, exceptions, data ownership, and reporting before software development begins.",
			excerpt: "Learn how to document actors, states, approvals, exceptions, data ownership, and reporting before CRM development.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "A workflow map turns “we need a CRM” into buildable decisions.",
			intro: "A useful CRM model starts with how work moves today and where it should improve. Mapping the workflow surfaces roles, handoffs, exceptions, and data ownership before those rules become expensive to change in code.",
			visualTitle: "Turn process into a product map",
			visualSteps: [
				"Name actors and triggers",
				"Map states and exceptions",
				"Validate with real users"
			],
			takeaways: [
				{
					title: "Map the real process",
					text: "Observe workarounds and exceptions, not only the documented happy path."
				},
				{
					title: "Make ownership explicit",
					text: "Define who can see, edit, approve, and report on each record."
				},
				{
					title: "Validate early",
					text: "Review the map with frontline users and decision-makers together."
				}
			],
			sections: [
				{
					heading: "Start with actors, triggers, and outcomes",
					body: "For each workflow, identify who starts it, what event triggers it, what information is required, and how the team knows the work is complete.",
					detail: "Keep separate maps for distinct journeys when sales, service, and operations follow different rules.",
					points: [
						"List roles and responsibilities",
						"Show entry criteria and completion conditions",
						"Record the business outcome of each journey"
					]
				},
				{
					heading: "Represent states, approvals, and exceptions",
					body: "Define the record states and the actions that move a record between them. Include rejected approvals, missing information, reassignment, duplicate records, and reopened work.",
					detail: "A state diagram is often more useful than a long sequence of screens because it makes invalid transitions visible.",
					points: [
						"Name the permitted state transitions",
						"Identify who approves and what they review",
						"Document exceptions and escalation paths"
					]
				},
				{
					heading: "Set data and permission boundaries",
					body: "Identify the authoritative source for each field and how updates reach other systems. Define access by role and record scope, including sensitive data and audit needs.",
					detail: "Permissions should reflect work responsibility; avoid making every user an administrator just to bypass unclear ownership.",
					points: [
						"Mark required, optional, and derived fields",
						"Define record-level visibility rules",
						"Map retention, export, and audit requirements"
					]
				},
				{
					heading: "Turn the map into acceptance criteria",
					body: "Use examples from real cases to verify that the planned CRM supports the right path. Convert each critical transition into a testable acceptance rule.",
					points: [
						"Include normal and exceptional examples",
						"Agree on reports and operational alerts",
						"Prioritize the smallest useful pilot"
					]
				}
			],
			actionTitle: "Facilitate a practical workflow workshop",
			actionIntro: "Bring the people who do the work, own the policy, and depend on the resulting data.",
			actions: [
				{
					title: "Observe",
					text: "Walk through one real case from start to finish."
				},
				{
					title: "Draw",
					text: "Map roles, states, handoffs, exceptions, and systems."
				},
				{
					title: "Verify",
					text: "Review scenarios and agree on measurable acceptance criteria."
				}
			],
			faqs: [{
				question: "Should workflows be documented before choosing CRM software?",
				answer: "Yes. A lightweight map helps you evaluate configuration and integration fit with real examples instead of adapting your process to a feature checklist."
			}, {
				question: "Who should participate in workflow mapping?",
				answer: "Include frontline users, process owners, reporting stakeholders, and technical system owners. Each group sees different risks and exceptions."
			}],
			service: {
				href: "/services/crm-erp-development",
				label: "Custom CRM and ERP development"
			},
			related: [{
				href: "/blog/when-to-build-a-custom-crm",
				category: "CRM and ERP",
				title: "When should a business build a custom CRM?"
			}, {
				href: "/blog/custom-crm-data-migration-checklist",
				category: "CRM and ERP",
				title: "Plan a safer CRM data migration"
			}],
			ctaTitle: "Build from a workflow everyone can recognize.",
			ctaText: "We can facilitate discovery with your users and turn the workflow map into a clear, testable CRM plan."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$64 = _sfc_main$64.setup;
_sfc_main$64.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/CrmWorkflowMappingBeforeDevelopment.vue");
	return _sfc_setup$64 ? _sfc_setup$64(props, ctx) : void 0;
};
// resources/js/Pages/Blog/CustomCrmDataMigrationChecklist.vue
var CustomCrmDataMigrationChecklist_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$63 });
var _sfc_main$63 = {
	__name: "CustomCrmDataMigrationChecklist",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "custom-crm-data-migration-checklist",
			category: "CRM and ERP",
			keyword: "CRM data migration services",
			title: "How to Migrate Data into a Custom CRM Safely",
			metaTitle: "Custom CRM Data Migration Checklist | Infinicode System",
			metaDescription: "Plan CRM data inventory, mapping, cleanup, test migrations, reconciliation, cutover, and rollback.",
			excerpt: "Plan inventory, mapping, cleansing, test migration, reconciliation, cutover, and rollback for a safer CRM migration.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "A safe migration is repeatable, reconciled, and reversible.",
			intro: "Moving records into a new CRM is a data-quality and business-continuity project. Plan the source inventory, field mapping, validation, user acceptance, and rollback before the final cutover date.",
			visualTitle: "Move CRM data with control",
			visualSteps: [
				"Inventory and map",
				"Test and reconcile",
				"Cut over with rollback"
			],
			takeaways: [
				{
					title: "Profile before cleaning",
					text: "Understand duplicates, missing values, formats, and source ownership."
				},
				{
					title: "Practice the migration",
					text: "Run repeatable test loads and reconcile key totals before launch."
				},
				{
					title: "Protect continuity",
					text: "Freeze changes deliberately and keep a tested recovery route."
				}
			],
			sections: [
				{
					heading: "Inventory sources and data owners",
					body: "List systems, spreadsheets, attachments, and integrations that contain CRM-relevant information. Identify who can explain each field and which source is authoritative.",
					detail: "Include records that are archived or rarely used; they may still be subject to retention or customer-service requirements.",
					points: [
						"Count records and identify relationships",
						"Record owners and update frequency",
						"Find attachments, notes, and activity history"
					]
				},
				{
					heading: "Map fields and clean with business rules",
					body: "Define how each source field maps to the new model, including transformations, defaults, and values that need review. Remove duplicates only with agreed match rules.",
					detail: "Preserve a source identifier so migrated records can be traced and corrected if a mapping issue is found.",
					points: [
						"Define required and optional fields",
						"Set duplicate and merge criteria",
						"Flag uncertain values for owner review"
					]
				},
				{
					heading: "Run test migrations and reconcile",
					body: "Use repeatable scripts or controlled import steps to migrate representative data in a test environment. Validate totals, relationships, permissions, and key user workflows.",
					detail: "Reconciliation should compare more than row counts: check important values, ownership, history, and reports.",
					points: [
						"Test large and unusual records",
						"Compare source and destination samples",
						"Get business-owner acceptance before cutover"
					]
				},
				{
					heading: "Plan cutover and recovery",
					body: "Choose a change freeze or synchronization strategy, assign owners, and define the go/no-go checks. Keep the old system read-only or available for an agreed period where appropriate.",
					points: [
						"Schedule user communication and training",
						"Document rollback triggers and steps",
						"Monitor exceptions after the first production load"
					]
				}
			],
			actionTitle: "Make migration readiness visible",
			actionIntro: "Do not schedule cutover until owners can verify the data and the team can recover safely.",
			actions: [
				{
					title: "Coverage",
					text: "Every source and relationship has an owner and mapping."
				},
				{
					title: "Evidence",
					text: "Test loads reconcile with source totals and user scenarios."
				},
				{
					title: "Recovery",
					text: "Rollback, support, and data correction procedures are understood."
				}
			],
			faqs: [{
				question: "Should we migrate every historical CRM record?",
				answer: "Not automatically. Use legal, service, reporting, and operational needs to set a retention window; archive records that do not need to be active in the new system."
			}, {
				question: "How many test migrations are needed?",
				answer: "Enough to make the process repeatable and prove reconciliation. Include representative records, corrected mappings, and a full-volume rehearsal when scale or cutover risk requires it."
			}],
			service: {
				href: "/services/crm-erp-development",
				label: "Custom CRM and ERP development"
			},
			related: [{
				href: "/blog/crm-workflow-mapping-before-development",
				category: "CRM and ERP",
				title: "Map the workflow before CRM development"
			}, {
				href: "/blog/when-to-build-a-custom-crm",
				category: "CRM and ERP",
				title: "When to build a custom CRM"
			}],
			ctaTitle: "Move business data with a plan you can verify.",
			ctaText: "We can help profile the sources, define mapping rules, and rehearse a controlled CRM migration."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$63 = _sfc_main$63.setup;
_sfc_main$63.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/CustomCrmDataMigrationChecklist.vue");
	return _sfc_setup$63 ? _sfc_setup$63(props, ctx) : void 0;
};
// resources/js/Pages/Blog/CustomCrmVsOffTheShelfCrm.vue
var CustomCrmVsOffTheShelfCrm_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$62 });
var _sfc_main$62 = {
	__name: "CustomCrmVsOffTheShelfCrm",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "custom-crm-vs-off-the-shelf-crm",
			category: "CRM and ERP",
			keyword: "custom CRM vs off-the-shelf CRM",
			title: "Custom CRM vs Off-the-Shelf CRM for Growing Teams",
			metaTitle: "Custom CRM vs Off-the-Shelf CRM | Infinicode System",
			metaDescription: "Compare packaged and custom CRM options by workflow fit, integrations, ownership, reporting, rollout, and change needs.",
			excerpt: "Compare workflow fit, integrations, ownership, reporting, rollout, and change control before choosing a CRM approach.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "The right CRM is the one your team can use and evolve.",
			intro: "Packaged CRMs offer mature common features and a faster starting point. Custom software can fit unusual business rules and connected operations, but adds delivery and ownership responsibilities. Compare the total workflow, not only license price.",
			visualTitle: "Compare your CRM options",
			visualSteps: [
				"Measure workflow fit",
				"Check integration limits",
				"Model total ownership"
			],
			takeaways: [
				{
					title: "Packaged can be enough",
					text: "Configuration and established integrations may cover most needs."
				},
				{
					title: "Custom has a real cost",
					text: "Development, support, migration, and future changes all belong in the model."
				},
				{
					title: "Hybrid is an option",
					text: "Extend an existing CRM only where the differentiating workflow needs it."
				}
			],
			sections: [
				{
					heading: "Map your current work before comparing tools",
					body: "Trace how a lead, customer, case, or renewal moves between people and systems. Include exceptions and reports, because those often reveal the true mismatch.",
					detail: "Separate must-have controls from habits that can be improved through process change.",
					points: [
						"Count duplicate entry and manual reconciliation",
						"Identify delays and missed handoffs",
						"Name the reports leaders need to act"
					]
				},
				{
					heading: "Understand what packaged products already solve",
					body: "Review the platform’s configuration, permissions, automation, APIs, reporting, and export options. Ask how much customization is possible without creating an upgrade burden.",
					detail: "Evaluate the actual product edition and integration costs, not just a feature list from a sales page.",
					points: [
						"Test representative workflows in a trial",
						"Check data portability and API limits",
						"Estimate license, setup, and administration cost"
					]
				},
				{
					heading: "Evaluate the business case for custom software",
					body: "Custom CRM development is strongest when workflow fit supports a strategic advantage or materially reduces operational friction that standard tools cannot address.",
					detail: "Include implementation, migration, hosting, support, security, and product ownership in the cost of ownership.",
					points: [
						"Prioritize only high-value gaps",
						"Plan for testing and ongoing changes",
						"Protect ownership of code and data"
					]
				},
				{
					heading: "Consider a phased or hybrid path",
					body: "A focused extension or integration may solve the critical gap while keeping familiar CRM features. Pilot one team or journey, then use adoption and operational data to guide the next investment.",
					points: [
						"Keep a clear system of record",
						"Avoid duplicate sources of truth",
						"Set a review date and measurable exit criteria"
					]
				}
			],
			actionTitle: "Use a balanced comparison",
			actionIntro: "Score each option against the workflows and ownership responsibilities your business actually has.",
			actions: [
				{
					title: "Fit",
					text: "Can the tool represent your roles, states, approvals, and reporting?"
				},
				{
					title: "Change",
					text: "How quickly and safely can the business adapt the process?"
				},
				{
					title: "Ownership",
					text: "What will support, integrations, and data migration cost over time?"
				}
			],
			faqs: [{
				question: "Is custom CRM always more expensive?",
				answer: "It usually requires more initial engineering, but total cost depends on licenses, process friction, integration, and ownership. Compare several years of real operating cost rather than one-time build cost."
			}, {
				question: "Can we start with an off-the-shelf CRM and customize later?",
				answer: "Yes. Keep data export and integration options in mind, and avoid customizations that make a future transition unnecessarily difficult."
			}],
			service: {
				href: "/services/crm-erp-development",
				label: "Custom CRM and ERP development"
			},
			related: [{
				href: "/blog/when-to-build-a-custom-crm",
				category: "CRM and ERP",
				title: "When should a business build a custom CRM?"
			}, {
				href: "/blog/crm-workflow-mapping-before-development",
				category: "CRM and ERP",
				title: "Map CRM workflows before development"
			}],
			ctaTitle: "Compare the workflow before committing to a platform.",
			ctaText: "We can help identify the gap, test integration options, and compare a packaged, hybrid, or custom CRM path."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$62 = _sfc_main$62.setup;
_sfc_main$62.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/CustomCrmVsOffTheShelfCrm.vue");
	return _sfc_setup$62 ? _sfc_setup$62(props, ctx) : void 0;
};
// resources/js/Pages/Blog/CustomPosVsPackagedPos.vue
var CustomPosVsPackagedPos_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$61 });
var _sfc_main$61 = {
	__name: "CustomPosVsPackagedPos",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "custom-pos-vs-packaged-pos",
			category: "POS and inventory",
			keyword: "custom POS software development",
			title: "Custom POS Software vs Packaged POS Platforms",
			metaTitle: "Custom POS Software vs Packaged POS Platforms | Infinicode System",
			metaDescription: "Compare packaged and custom POS systems by sales workflow, inventory, integrations, reporting, rollout, and ownership.",
			excerpt: "Compare product fit, integrations, inventory, reporting, rollout, and support before choosing a POS approach.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Choose a POS around the real transaction and stock workflow.",
			intro: "A packaged POS can cover common checkout needs quickly. Custom software may fit complex pricing, multi-location operations, or integrations that packaged products cannot support well. The decision should include frontline usability and continuity during busy periods.",
			visualTitle: "Find the right POS fit",
			visualSteps: [
				"Map checkout and returns",
				"Connect stock and payments",
				"Pilot the busiest workflow"
			],
			takeaways: [
				{
					title: "Test the edge cases",
					text: "Returns, discounts, offline sales, and split payments reveal hidden gaps."
				},
				{
					title: "Follow the inventory",
					text: "A sale affects stock, purchasing, locations, and reporting."
				},
				{
					title: "Plan for busy hours",
					text: "Reliability and support matter when checkout is business-critical."
				}
			],
			sections: [
				{
					heading: "Map sales from scan to settlement",
					body: "Document product lookup, pricing, discounts, tax, payment, receipts, returns, and end-of-day reconciliation. Include the exceptional cases staff handle under time pressure.",
					detail: "Observe a real shift if possible. Small interaction delays repeated across transactions can make a technically capable POS frustrating to use.",
					points: [
						"List tender types and payment devices",
						"Define price and promotion rules",
						"Include refunds, exchanges, and voids"
					]
				},
				{
					heading: "Check how sales affect operations",
					body: "The POS may need to update stock, accounting, ecommerce, loyalty, or delivery systems. Confirm which system owns each record and how updates recover after a connection fails.",
					detail: "A disconnected integration can create overselling or reconciliation work even when checkout appears successful.",
					points: [
						"Map inventory and location behavior",
						"Confirm payment and accounting integrations",
						"Set rules for offline sales and synchronization"
					]
				},
				{
					heading: "Compare packaged configuration with custom build",
					body: "Evaluate the actual package plan, supported devices, integrations, reports, and data export. Custom development may be justified when the workflow creates a meaningful advantage that configuration cannot reproduce.",
					detail: "Include hardware, licenses, transaction fees, implementation, support, and future changes in the total comparison.",
					points: [
						"Trial the highest-volume checkout path",
						"Check hardware and regional availability",
						"Estimate ownership over several years"
					]
				},
				{
					heading: "Pilot safely before broad rollout",
					body: "Test with real staff, products, locations, and representative transactions. Define a fallback procedure so sales can continue if a device or integration fails.",
					points: [
						"Train staff and collect feedback",
						"Reconcile pilot transactions against source records",
						"Roll out in stages with clear support ownership"
					]
				}
			],
			actionTitle: "Run a POS evaluation with real transactions",
			actionIntro: "A product demo should use the workflow your team actually depends on.",
			actions: [
				{
					title: "Simulate",
					text: "Run a sale, discount, partial payment, return, and end-of-day close."
				},
				{
					title: "Integrate",
					text: "Verify stock, accounting, ecommerce, and payment behavior."
				},
				{
					title: "Recover",
					text: "Test outages and confirm a safe way to continue trading."
				}
			],
			faqs: [{
				question: "When is a packaged POS the better choice?",
				answer: "When its checkout, hardware, inventory, reporting, and support fit the business without expensive workarounds, a packaged platform is often faster and simpler to own."
			}, {
				question: "Can a custom POS integrate with existing payment terminals?",
				answer: "Potentially, but compatibility depends on the provider, region, device, and certification requirements. Verify these constraints before choosing an architecture."
			}],
			service: {
				href: "/services/pos-inventory",
				label: "POS and inventory software"
			},
			related: [{
				href: "/blog/pos-and-inventory-integrations-guide",
				category: "POS and inventory",
				title: "POS and inventory integrations to plan"
			}, {
				href: "/blog/pos-software-discovery-checklist",
				category: "POS and inventory",
				title: "POS software discovery checklist"
			}],
			ctaTitle: "Make checkout fit the operation behind it.",
			ctaText: "We can map your transaction flow, integration needs, and rollout risks before you choose a POS path."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$61 = _sfc_main$61.setup;
_sfc_main$61.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/CustomPosVsPackagedPos.vue");
	return _sfc_setup$61 ? _sfc_setup$61(props, ctx) : void 0;
};
// resources/js/Pages/Blog/CustomSoftwareDiscoveryWorkshopGuide.vue
var CustomSoftwareDiscoveryWorkshopGuide_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$60 });
var _sfc_main$60 = {
	__name: "CustomSoftwareDiscoveryWorkshopGuide",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "custom-software-discovery-workshop-guide",
			category: "Custom software",
			keyword: "software discovery workshop",
			title: "Custom Software Discovery: What Happens Before Development Begins?",
			metaTitle: "Custom Software Discovery Workshop Guide | Infinicode System",
			metaDescription: "Learn how software discovery maps users, workflows, risks, scope, prototypes, priorities, and estimates before development.",
			excerpt: "Learn how discovery maps users, workflows, risks, scope, prototypes, priorities, and estimates.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "Discovery reduces uncertainty before it turns into rework.",
			intro: "A discovery workshop aligns the people who know the business problem with the people who will shape a solution. It produces decisions, testable assumptions, and an achievable first release—not a promise that every detail is already known.",
			visualTitle: "From uncertainty to a clear brief",
			visualSteps: [
				"Understand current work",
				"Test the riskiest assumptions",
				"Prioritize a first release"
			],
			takeaways: [
				{
					title: "Invite the right people",
					text: "Include users, decision-makers, and owners of connected systems."
				},
				{
					title: "Make assumptions visible",
					text: "Separate facts, open questions, and hypotheses to test."
				},
				{
					title: "Leave with decisions",
					text: "Agree on scope, risks, success measures, and next actions."
				}
			],
			sections: [
				{
					heading: "Prepare the workshop around a business outcome",
					body: "Gather existing process documents, examples, reports, and pain points before the session. Agree on the decision the workshop must help the team make.",
					detail: "Keep participants focused on real tasks and cases instead of abstract feature requests.",
					points: [
						"Name the users and current constraints",
						"Bring sample forms, records, and reports",
						"Set a clear workshop objective"
					]
				},
				{
					heading: "Map users, workflows, and exceptions",
					body: "Walk through how work happens today, including handoffs, re-entry, approvals, and failure cases. Capture where the process creates measurable delay or risk.",
					detail: "A simple journey map or whiteboard flow is enough to reveal major system boundaries and missing information.",
					points: [
						"Document triggers, roles, and outcomes",
						"Identify systems and data owners",
						"Record exceptions and workarounds"
					]
				},
				{
					heading: "Test assumptions with prototypes or examples",
					body: "Use a low-fidelity sketch, sample report, or clickable prototype to test whether a proposed workflow makes sense. Choose the fastest way to learn about high-risk decisions.",
					detail: "Prototype risky integrations, access rules, and user interactions before they become expensive implementation commitments.",
					points: [
						"Rank assumptions by impact and uncertainty",
						"Define what evidence would change the plan",
						"Collect feedback from representative users"
					]
				},
				{
					heading: "Shape scope, delivery, and estimates",
					body: "Turn the validated workflow into a first-release backlog with acceptance criteria, dependencies, and milestones. Make the estimate range and key assumptions explicit.",
					points: [
						"Separate launch essentials from later ideas",
						"Name risks and external dependencies",
						"Agree on demos, review, and success measures"
					]
				}
			],
			actionTitle: "Close discovery with useful artifacts",
			actionIntro: "The output should be concise enough to keep current and specific enough to guide implementation.",
			actions: [
				{
					title: "Workflow",
					text: "A shared view of users, steps, exceptions, and system boundaries."
				},
				{
					title: "Decisions",
					text: "Scope, assumptions, acceptance criteria, and owners for open questions."
				},
				{
					title: "Roadmap",
					text: "A prioritized first release with milestones and measurable outcomes."
				}
			],
			faqs: [{
				question: "Does discovery require a large project?",
				answer: "No. Scale the work to uncertainty and risk. A focused workshop can clarify a small workflow, while a complex regulated product may need deeper research and prototypes."
			}, {
				question: "Is a discovery estimate a fixed development quote?",
				answer: "It is usually a range based on current assumptions. Confidence improves as workflows, integrations, data, and acceptance criteria become clearer."
			}],
			service: {
				href: "/services/custom-software",
				label: "Custom software development"
			},
			related: [{
				href: "/blog/reduce-custom-software-project-risk",
				category: "Custom software",
				title: "Reduce risk in a custom software project"
			}, {
				href: "/blog/custom-software-launch-roadmap",
				category: "Custom software",
				title: "Plan the route from prototype to production"
			}],
			ctaTitle: "Make the next decision with better evidence.",
			ctaText: "We can facilitate discovery around your users, workflow, integrations, and risks, then turn the findings into a focused delivery plan."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$60 = _sfc_main$60.setup;
_sfc_main$60.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/CustomSoftwareDiscoveryWorkshopGuide.vue");
	return _sfc_setup$60 ? _sfc_setup$60(props, ctx) : void 0;
};
// resources/js/Pages/Blog/CustomSoftwareLaunchRoadmap.vue
var CustomSoftwareLaunchRoadmap_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$59 });
var _sfc_main$59 = {
	__name: "CustomSoftwareLaunchRoadmap",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "custom-software-launch-roadmap",
			category: "Custom software",
			keyword: "custom software development company",
			title: "From Prototype to Production: A Custom Software Launch Roadmap",
			metaTitle: "Custom Software Launch Roadmap | Infinicode System",
			metaDescription: "Follow a practical roadmap from prototype through architecture, build, QA, pilot, rollout, monitoring, and support.",
			excerpt: "Follow a practical roadmap from prototype to architecture, build, QA, pilot, rollout, monitoring, and support.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "Production readiness is a sequence of evidence, not a final switch.",
			intro: "Moving from prototype to production means proving the workflow, designing for real data and users, preparing operations, and rolling out safely. A staged roadmap lets teams learn before every customer depends on the system.",
			visualTitle: "Move from prototype to production",
			visualSteps: [
				"Validate product assumptions",
				"Harden the release candidate",
				"Pilot and expand"
			],
			takeaways: [
				{
					title: "Prototype to learn",
					text: "Test the riskiest interactions and integration assumptions first."
				},
				{
					title: "Prepare to operate",
					text: "Production needs monitoring, backups, support, and security ownership."
				},
				{
					title: "Roll out deliberately",
					text: "A pilot creates time to correct issues before broad adoption."
				}
			],
			sections: [
				{
					heading: "Validate the prototype with representative users",
					body: "Use the prototype to test the workflow, terminology, and decisions the product must support. Record what users misunderstand and which assumptions need technical validation.",
					detail: "Do not mistake visual polish for product evidence; measure whether people can complete the intended task.",
					points: [
						"Test core journeys and edge cases",
						"Confirm user roles and approval rules",
						"Prioritize changes by user and business impact"
					]
				},
				{
					heading: "Build a production-ready foundation",
					body: "Turn the validated experience into a secure, testable application with reliable data handling, integrations, access control, and deployment automation.",
					detail: "Review architecture, performance, accessibility, and recovery needs against realistic operating conditions.",
					points: [
						"Automate tests and repeatable releases",
						"Protect secrets and sensitive records",
						"Establish backups, monitoring, and alert ownership"
					]
				},
				{
					heading: "Run quality assurance and a controlled pilot",
					body: "Test with production-like data and representative devices. Pilot with a small group of users who can provide timely feedback and report issues.",
					detail: "Define go/no-go criteria before the pilot so teams can make a calm decision when results are mixed.",
					points: [
						"Verify task completion and error paths",
						"Train users and support contacts",
						"Track defects, adoption, and operational load"
					]
				},
				{
					heading: "Expand rollout and improve from evidence",
					body: "Increase usage in stages, monitor system health, and review user feedback. Keep a clear route to disable or roll back a release if it creates unacceptable impact.",
					points: [
						"Communicate changes and support options",
						"Review quality and usage signals",
						"Maintain a prioritized improvement backlog"
					]
				}
			],
			actionTitle: "Use stage gates that protect the next step",
			actionIntro: "Each phase should produce evidence that makes the following investment safer.",
			actions: [
				{
					title: "Prototype gate",
					text: "Users can complete the important workflow in a tested concept."
				},
				{
					title: "Release gate",
					text: "Security, quality, monitoring, and recovery checks are accepted."
				},
				{
					title: "Scale gate",
					text: "Pilot outcomes and support capacity justify a broader rollout."
				}
			],
			faqs: [{
				question: "When is a prototype ready to become a production product?",
				answer: "When the key workflow and assumptions are validated, technical risks are understood, and the team can define production security, quality, and operational requirements."
			}, {
				question: "Should all features be included before the first launch?",
				answer: "No. Launch the smallest release that solves a meaningful user problem safely, then expand based on evidence and operational readiness."
			}],
			service: {
				href: "/services/custom-software",
				label: "Custom software development"
			},
			related: [{
				href: "/blog/custom-software-discovery-workshop-guide",
				category: "Custom software",
				title: "Plan discovery before development begins"
			}, {
				href: "/blog/reduce-custom-software-project-risk",
				category: "Delivery",
				title: "Reduce custom software project risk"
			}],
			ctaTitle: "Plan a launch that your users and operations team can support.",
			ctaText: "We can help move your concept through validation, engineering, pilot, and a measured production rollout."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$59 = _sfc_main$59.setup;
_sfc_main$59.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/CustomSoftwareLaunchRoadmap.vue");
	return _sfc_setup$59 ? _sfc_setup$59(props, ctx) : void 0;
};
// resources/js/Pages/Blog/ErpSoftwareDevelopmentWhereToStart.vue
var ErpSoftwareDevelopmentWhereToStart_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$58 });
var _sfc_main$58 = {
	__name: "ErpSoftwareDevelopmentWhereToStart",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "erp-software-development-where-to-start",
			category: "CRM and ERP",
			keyword: "ERP software development",
			title: "ERP Software Development: Which Processes Should Be Automated First?",
			metaTitle: "Where to Start with ERP Software Development | Infinicode System",
			metaDescription: "Prioritize finance, inventory, purchasing, operations, approvals, and reporting before planning custom ERP software.",
			excerpt: "Prioritize finance, inventory, purchasing, operations, approvals, and reporting before ERP development begins.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "Automate the process with the clearest operational value first.",
			intro: "An ERP initiative can quickly become an attempt to replace every disconnected tool at once. Start with the process causing the greatest cost, delay, or lack of control, then build a shared data foundation that supports later phases.",
			visualTitle: "Sequence ERP work sensibly",
			visualSteps: [
				"Find the costly bottleneck",
				"Connect the master data",
				"Release in useful phases"
			],
			takeaways: [
				{
					title: "Prioritize by impact",
					text: "Use delay, error, compliance, and visibility problems as evidence."
				},
				{
					title: "Data definitions matter",
					text: "Agree on products, suppliers, locations, and transaction ownership."
				},
				{
					title: "Roll out in phases",
					text: "Pilot one connected workflow before broadening the system."
				}
			],
			sections: [
				{
					heading: "Identify where work is breaking down",
					body: "Interview teams across finance, operations, procurement, and inventory. Look for repeated reconciliation, approval delays, stock inaccuracies, and decisions made from stale reports.",
					detail: "Compare the cost and frequency of each issue with the effort and risk of changing it.",
					points: [
						"Measure rework and process cycle time",
						"Identify compliance or audit exposure",
						"Find handoffs that depend on spreadsheets"
					]
				},
				{
					heading: "Choose a connected first workflow",
					body: "Pick a process that has clear boundaries and visible value, such as purchase request to receipt, order to fulfillment, or invoice to reconciliation.",
					detail: "A first phase should be useful on its own and create reusable data or integration foundations for the next workflow.",
					points: [
						"Name the users and source systems",
						"Define records and approval rules",
						"Set a measurable pilot outcome"
					]
				},
				{
					heading: "Establish shared data and permissions",
					body: "ERP processes depend on consistent definitions for products, suppliers, customers, locations, and financial periods. Decide who creates and maintains those records.",
					detail: "Model roles and audit history early, especially when users work across locations or business units.",
					points: [
						"Define unique identifiers and data owners",
						"Plan import validation and reconciliation",
						"Set access and approval boundaries"
					]
				},
				{
					heading: "Plan rollout, training, and continuity",
					body: "A system transition changes daily work. Pilot with representative users, prepare training, define support ownership, and plan what happens if a cutover must pause.",
					points: [
						"Choose a controlled migration window",
						"Keep a verified rollback or recovery option",
						"Track adoption and exceptions after release"
					]
				}
			],
			actionTitle: "Use a four-question ERP prioritization test",
			actionIntro: "Choose the first workflow using evidence that matters to the people operating it.",
			actions: [
				{
					title: "Impact",
					text: "Which process creates the most avoidable delay, error, or risk?"
				},
				{
					title: "Readiness",
					text: "Are owners, data, and decisions available to shape a pilot?"
				},
				{
					title: "Reuse",
					text: "Will the first phase create foundations for later workflows?"
				}
			],
			faqs: [{
				question: "Should an ERP replace all existing systems at once?",
				answer: "Usually not. A phased rollout limits disruption, gives teams time to validate data, and lets the organization learn from a contained workflow."
			}, {
				question: "How do we choose between custom ERP and packaged software?",
				answer: "Compare process fit, integration constraints, ownership, compliance, and total operating cost. Custom development is most compelling when critical workflows cannot be supported safely by practical configuration."
			}],
			service: {
				href: "/services/crm-erp-development",
				label: "Custom CRM and ERP development"
			},
			related: [{
				href: "/blog/role-based-business-dashboard-development",
				category: "CRM and ERP",
				title: "Design role-based business dashboards"
			}, {
				href: "/blog/multi-location-inventory-system-planning",
				category: "Inventory",
				title: "Plan a multi-location inventory system"
			}],
			ctaTitle: "Start with the workflow that will make the difference.",
			ctaText: "We can help prioritize ERP workflows, map shared data, and plan a pilot that protects business continuity."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$58 = _sfc_main$58.setup;
_sfc_main$58.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/ErpSoftwareDevelopmentWhereToStart.vue");
	return _sfc_setup$58 ? _sfc_setup$58(props, ctx) : void 0;
};
// resources/js/Pages/Blog/LaravelCodebaseHandoverChecklist.vue
var LaravelCodebaseHandoverChecklist_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$57 });
var _sfc_main$57 = {
	__name: "LaravelCodebaseHandoverChecklist",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "laravel-codebase-handover-checklist",
			category: "Laravel development",
			keyword: "Laravel maintenance services",
			title: "Taking Over an Existing Laravel Codebase: A Practical Checklist",
			metaTitle: "Laravel Codebase Handover Checklist | Infinicode System",
			metaDescription: "Audit access, deployments, dependencies, tests, security, and operations before taking responsibility for Laravel software.",
			excerpt: "A safe handover checklist covering access, deployment, dependencies, tests, security, performance, and roadmap.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "Stabilize access and operations before making broad changes.",
			intro: "Taking over software starts with understanding what is running, who can reach it, and how a change becomes production. A calm, evidence-led handover reduces the chance of breaking a system while learning its history.",
			visualTitle: "A safer codebase takeover",
			visualSteps: [
				"Secure access",
				"Map release flow",
				"Prioritize known risks"
			],
			takeaways: [
				{
					title: "Inventory first",
					text: "Find repositories, environments, credentials, data stores, and external services."
				},
				{
					title: "Prove the release path",
					text: "Understand backups, deployments, migrations, monitoring, and rollback."
				},
				{
					title: "Change in small steps",
					text: "Record baseline behavior and prioritize fixes by evidence and impact."
				}
			],
			sections: [
				{
					heading: "Collect ownership and access",
					body: "Create an inventory of source repositories, cloud accounts, domains, databases, queues, storage, email, and third-party integrations. Confirm who owns each account and how access can be recovered.",
					detail: "Rotate exposed or shared credentials through a planned process; do not revoke access until replacement paths are tested.",
					points: [
						"Verify least-privilege team access",
						"Locate environment configuration securely",
						"Document vendors, renewal dates, and support contacts"
					]
				},
				{
					heading: "Understand how production changes",
					body: "Trace a code change from review to deployment. Identify CI checks, build steps, database migrations, scheduled jobs, queues, cache behavior, and the rollback procedure.",
					detail: "Run a controlled deployment to a non-production environment if one exists, then compare the running version with the source branch.",
					points: [
						"Confirm backups and restore evidence",
						"Check deployment and migration logs",
						"Know how to disable a risky feature"
					]
				},
				{
					heading: "Establish a safe technical baseline",
					body: "Run the existing test suite before changing behavior. Review dependency health, supported PHP and Laravel versions, authentication, authorization, error reporting, and server resource trends.",
					detail: "Document baseline errors and known limitations so future improvements can be measured rather than guessed.",
					points: [
						"Record failing tests without hiding them",
						"Review secrets and access boundaries",
						"Check monitoring, queue failures, and backup age"
					]
				},
				{
					heading: "Create a prioritized handover plan",
					body: "Group findings into urgent operational risks, security work, reliability improvements, and product changes. Pair each item with an owner, evidence, and a safe completion check.",
					points: [
						"Fix critical access or backup gaps first",
						"Keep refactoring separate from behavior changes",
						"Schedule a knowledge-transfer review with stakeholders"
					]
				}
			],
			actionTitle: "Keep the takeover orderly",
			actionIntro: "A short, shared handover record is more useful than a large unprioritized audit.",
			actions: [
				{
					title: "Map",
					text: "Draw the production architecture and list every owner and integration."
				},
				{
					title: "Verify",
					text: "Test a restore, deployment, and alert path where safe."
				},
				{
					title: "Prioritize",
					text: "Agree on the first changes and how each one will be validated."
				}
			],
			faqs: [{
				question: "Should we upgrade Laravel immediately after takeover?",
				answer: "First establish a working baseline, deployment path, backups, and tests. Then plan upgrades against compatibility and security needs instead of combining them with unrelated changes."
			}, {
				question: "What if the old team cannot provide documentation?",
				answer: "Reconstruct the system from repositories, infrastructure, logs, and stakeholder interviews. Record unknowns explicitly and validate assumptions in a safe environment."
			}],
			service: {
				href: "/services/laravel-development",
				label: "Laravel development services"
			},
			related: [{
				href: "/blog/choose-laravel-development-company",
				category: "Laravel development",
				title: "Choose a Laravel development partner"
			}, {
				href: "/blog/plan-secure-laravel-api-integration",
				category: "APIs",
				title: "Plan a secure Laravel API integration"
			}],
			ctaTitle: "Know what you are inheriting before changing it.",
			ctaText: "We can help map an existing Laravel application, verify its operational path, and turn the findings into a safe improvement roadmap."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$57 = _sfc_main$57.setup;
_sfc_main$57.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/LaravelCodebaseHandoverChecklist.vue");
	return _sfc_setup$57 ? _sfc_setup$57(props, ctx) : void 0;
};
// resources/js/Pages/Blog/LaravelSaasDevelopmentFeatures.vue
var LaravelSaasDevelopmentFeatures_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$56 });
var _sfc_main$56 = {
	__name: "LaravelSaasDevelopmentFeatures",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "laravel-saas-development-features",
			category: "Laravel development",
			keyword: "Laravel SaaS development",
			title: "Laravel SaaS Development: Features That Affect Cost and Timeline",
			metaTitle: "Laravel SaaS Development: Features, Cost and Timeline | Infinicode System",
			metaDescription: "See how tenancy, billing, roles, onboarding, integrations, and operational needs shape a Laravel SaaS product plan.",
			excerpt: "Understand how tenancy, billing, roles, onboarding, integrations, and testing affect a Laravel SaaS build.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "SaaS scope grows through product decisions, not a feature checklist.",
			intro: "The largest cost and schedule drivers are often hidden in the rules around accounts, access, billing, and support. Decide how customers move through the product before estimating the screens and endpoints.",
			visualTitle: "Shape a SaaS release in layers",
			visualSteps: [
				"Define tenant boundaries",
				"Choose core product rules",
				"Operate and improve safely"
			],
			takeaways: [
				{
					title: "Tenancy changes the foundation",
					text: "Isolation, custom domains, data export, and administration need early decisions."
				},
				{
					title: "Billing is a workflow",
					text: "Trials, upgrades, failed payments, invoices, and cancellation all need clear behavior."
				},
				{
					title: "Adoption needs product work",
					text: "Onboarding, roles, support tools, and usage insight are part of the first useful release."
				}
			],
			sections: [
				{
					heading: "Decide what a tenant means",
					body: "A tenant may be a company, a department, or a customer account with several workspaces. That choice affects data boundaries, role inheritance, invitations, reporting, and support access.",
					detail: "Write down how users can belong to multiple organizations and what happens when an owner leaves or a subscription ends.",
					points: [
						"Specify tenant creation and ownership",
						"Define isolation for records, files, and jobs",
						"Plan support access and audit history"
					]
				},
				{
					heading: "Model plans, billing, and entitlements",
					body: "Pricing tiers are not only payment-provider settings. They determine which capabilities are available, what happens at limits, and how upgrades or downgrades affect existing data.",
					detail: "Keep plan rules explicit so product changes do not become scattered conditionals across the application.",
					points: [
						"Map trial, renewal, grace, and cancellation states",
						"Separate payment status from product access",
						"Decide how plan changes affect stored data"
					]
				},
				{
					heading: "Prioritize roles and onboarding",
					body: "A SaaS product needs a useful path from sign-up to the first successful outcome. Invitations, role setup, sample data, and guided configuration should match the customer’s actual starting point.",
					detail: "Build only the onboarding steps that remove a genuine blocker; avoid a long setup wizard that repeats information the team already has.",
					points: [
						"Define owner, admin, member, and support capabilities",
						"Identify the first “aha” moment",
						"Measure setup completion and activation"
					]
				},
				{
					heading: "Budget for operating the product",
					body: "Production readiness includes backups, observability, support workflows, data export, deployment automation, and a response plan for tenant-level incidents.",
					detail: "Agree on service expectations and what operational signals matter before the first customers depend on the platform.",
					points: [
						"Set error and queue monitoring",
						"Plan tenant-aware support diagnostics",
						"Document restore, release, and incident procedures"
					]
				}
			],
			actionTitle: "Separate launch essentials from scale features",
			actionIntro: "Use a first-release plan that proves a customer can sign up, complete a core task, and understand the product’s value.",
			actions: [
				{
					title: "Core outcome",
					text: "Name one customer problem the first release must solve end to end."
				},
				{
					title: "Commercial rules",
					text: "Write down plan limits, billing states, trial behavior, and cancellation."
				},
				{
					title: "Operations",
					text: "Identify the signals and support tools needed to serve the first tenants."
				}
			],
			faqs: [{
				question: "Should SaaS tenancy be designed before the first release?",
				answer: "Yes. Even if advanced organization features come later, the data ownership and isolation model should be explicit before real customer data is stored."
			}, {
				question: "Can billing be added after launch?",
				answer: "It can, but plan and entitlement assumptions affect product architecture. Define the commercial model early; implement only the payment features needed for the initial launch."
			}],
			service: {
				href: "/services/saas-development",
				label: "SaaS product development"
			},
			related: [{
				href: "/blog/scalable-multi-tenant-saas-architecture",
				category: "Architecture",
				title: "Multi-tenant SaaS architecture decisions"
			}, {
				href: "/blog/reduce-custom-software-project-risk",
				category: "Delivery",
				title: "Reduce risk in a custom software project"
			}],
			ctaTitle: "Make the product decisions before they become expensive.",
			ctaText: "We help teams turn a SaaS idea into a scoped release plan with clear tenancy, billing, onboarding, and operational decisions."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$56 = _sfc_main$56.setup;
_sfc_main$56.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/LaravelSaasDevelopmentFeatures.vue");
	return _sfc_setup$56 ? _sfc_setup$56(props, ctx) : void 0;
};
// resources/js/Pages/Blog/MultiLocationInventorySystemPlanning.vue
var MultiLocationInventorySystemPlanning_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$55 });
var _sfc_main$55 = {
	__name: "MultiLocationInventorySystemPlanning",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "multi-location-inventory-system-planning",
			category: "POS and inventory",
			keyword: "inventory management software development",
			title: "How to Plan a Multi-Location Inventory System",
			metaTitle: "Plan a Multi-Location Inventory System | Infinicode System",
			metaDescription: "Plan location-level stock, transfers, purchasing, reconciliation, permissions, and reporting for connected inventory operations.",
			excerpt: "Plan locations, stock movement, purchasing, reconciliation, permissions, and reporting for connected inventory operations.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "Inventory accuracy depends on shared rules for every location.",
			intro: "A multi-location system must represent not only how much stock exists, but where it is, whether it is available, and what movements are in progress. Start with the physical process and then define the records and controls that support it.",
			visualTitle: "Connect stock across locations",
			visualSteps: [
				"Model locations and states",
				"Track every movement",
				"Reconcile with evidence"
			],
			takeaways: [
				{
					title: "Stock has a location and state",
					text: "On hand, reserved, damaged, and in transit should not be confused."
				},
				{
					title: "Transfers need lifecycle rules",
					text: "Dispatch and receipt are separate events that can diverge."
				},
				{
					title: "Permissions protect accuracy",
					text: "Record who changed quantities, and why."
				}
			],
			sections: [
				{
					heading: "Define products, locations, and stock states",
					body: "Agree on product identifiers, units, variants, locations, and the states stock can occupy. A consistent model prevents teams from treating a reserved item as available or counting in-transit stock twice.",
					detail: "Include warehouses, stores, temporary locations, returns areas, and damaged-stock handling where relevant.",
					points: [
						"Standardize SKU and unit rules",
						"Define available, reserved, and in-transit quantities",
						"Assign ownership for location and catalog data"
					]
				},
				{
					heading: "Model receiving, transfers, and adjustments",
					body: "Document how stock arrives, moves between locations, gets sold, and is corrected after a count. Each movement should have a source, destination, status, timestamp, and responsible user.",
					detail: "A transfer should not increase destination stock until receipt is confirmed, while still remaining visible as in transit.",
					points: [
						"Track dispatch and receipt separately",
						"Require reasons for manual adjustments",
						"Support partial deliveries and discrepancies"
					]
				},
				{
					heading: "Connect purchasing and replenishment",
					body: "Reorder decisions depend on lead time, demand, minimum quantities, and safety stock. Make the rules visible so buyers understand why a system recommends an order.",
					detail: "Start with decision support and review before automating purchase orders if supplier or demand data is unreliable.",
					points: [
						"Set reorder thresholds by location",
						"Capture supplier lead times and pack sizes",
						"Review exceptions and stockout risk"
					]
				},
				{
					heading: "Plan reporting, access, and reconciliation",
					body: "Managers need a view across locations while local teams need focused operational queues. Establish when stock counts happen and how differences are investigated.",
					points: [
						"Restrict adjustments by role",
						"Compare system stock with physical counts",
						"Audit transfers, corrections, and approvals"
					]
				}
			],
			actionTitle: "Map the physical movement before designing screens",
			actionIntro: "Follow an item through receiving, storage, transfer, sale, return, and adjustment.",
			actions: [
				{
					title: "Observe",
					text: "Document how staff handle stock and where information is recorded."
				},
				{
					title: "Model",
					text: "Agree on locations, quantities, units, and movement states."
				},
				{
					title: "Verify",
					text: "Test counts, transfers, and reports against real examples."
				}
			],
			faqs: [{
				question: "Should inventory update in real time across locations?",
				answer: "Use the freshness the operation needs and the network can reliably support. Define how conflicts are surfaced when devices work offline or update at the same time."
			}, {
				question: "How should stock transfers be represented?",
				answer: "Treat dispatch and receipt as distinct events with an in-transit state, quantities, timestamps, and a process for recording discrepancies."
			}],
			service: {
				href: "/services/pos-inventory",
				label: "POS and inventory software"
			},
			related: [{
				href: "/blog/replace-inventory-spreadsheets",
				category: "POS and inventory",
				title: "Replace spreadsheet-based stock management"
			}, {
				href: "/blog/pos-and-inventory-integrations-guide",
				category: "POS and inventory",
				title: "Plan POS and inventory integrations"
			}],
			ctaTitle: "Get a dependable view of stock wherever it moves.",
			ctaText: "We can map your location model, movement rules, and reconciliation process into a practical system plan."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$55 = _sfc_main$55.setup;
_sfc_main$55.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/MultiLocationInventorySystemPlanning.vue");
	return _sfc_setup$55 ? _sfc_setup$55(props, ctx) : void 0;
};
// resources/js/Pages/Blog/PlanSecureLaravelApiIntegration.vue
var PlanSecureLaravelApiIntegration_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$54 });
var _sfc_main$54 = {
	__name: "PlanSecureLaravelApiIntegration",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "plan-secure-laravel-api-integration",
			category: "Laravel development",
			keyword: "Laravel API development",
			title: "How to Plan a Secure Laravel API Integration",
			metaTitle: "Plan a Secure Laravel API Integration | Infinicode System",
			metaDescription: "Plan API authentication, validation, retries, rate limits, logging, and ownership before connecting business systems.",
			excerpt: "A practical API checklist for authentication, validation, retries, logging, monitoring, and documentation.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Treat an integration as a business workflow with failure paths.",
			intro: "A successful API request is only one part of a reliable integration. Define who owns each system, how data moves, what happens when an endpoint is unavailable, and how the team detects a broken connection.",
			visualTitle: "Design the API boundary",
			visualSteps: [
				"Agree on the contract",
				"Protect every request",
				"Observe and recover"
			],
			takeaways: [
				{
					title: "Contracts first",
					text: "Agree on schemas, ownership, versioning, and error meaning before implementation."
				},
				{
					title: "Secure by design",
					text: "Use scoped credentials, validation, rate controls, and safe secret storage."
				},
				{
					title: "Plan for failure",
					text: "Make retries idempotent and surface actionable alerts when recovery stops."
				}
			],
			sections: [
				{
					heading: "Write down the data contract",
					body: "Document request and response shapes, required fields, identifiers, time formats, and how each system interprets status. Define who is authoritative when values disagree.",
					detail: "Keep examples with the contract so teams can test expected behavior before connecting production data.",
					points: [
						"Version breaking changes deliberately",
						"Define null, empty, and missing values",
						"Set ownership for schema changes"
					]
				},
				{
					heading: "Choose authentication and permissions",
					body: "Match credentials to the integration’s purpose. Prefer short-lived or rotatable secrets, minimal scopes, and a clear process for revocation.",
					detail: "Validate authorization at the object and action level; authentication alone does not establish that a caller can access every record.",
					points: [
						"Store secrets outside source control",
						"Limit scopes and network exposure where practical",
						"Audit sensitive reads and writes"
					]
				},
				{
					heading: "Make retries safe and observable",
					body: "Network timeouts can occur after a remote system has already processed a request. Use idempotency keys or stable external identifiers to prevent duplicate work.",
					detail: "Apply bounded retries with backoff, then move exhausted jobs into a visible recovery queue rather than silently dropping them.",
					points: [
						"Set explicit timeouts and retry limits",
						"Log correlation IDs without exposing secrets",
						"Alert on lag, repeated failures, and dead letters"
					]
				},
				{
					heading: "Test the complete integration path",
					body: "Test expected responses, malformed payloads, rate limits, expired credentials, and remote downtime. Verify that monitoring helps an operator understand what failed and what to do next.",
					points: [
						"Use contract tests and representative fixtures",
						"Include a safe replay or reconciliation path",
						"Document support and escalation ownership"
					]
				}
			],
			actionTitle: "A pre-build integration checklist",
			actionIntro: "Resolve these questions with both system owners before the first production sync.",
			actions: [
				{
					title: "Data",
					text: "Which system owns each field, and how are conflicts reconciled?"
				},
				{
					title: "Failure",
					text: "What can be retried, replayed, or safely rolled back?"
				},
				{
					title: "Operations",
					text: "Who sees an alert and owns the recovery procedure?"
				}
			],
			faqs: [{
				question: "Should every API error be retried?",
				answer: "No. Retry temporary network and service errors with limits; validation and permission errors usually need correction rather than repetition."
			}, {
				question: "How do we avoid duplicate records after a timeout?",
				answer: "Use idempotency keys or stable external identifiers and reconcile the remote result before creating a second operation."
			}],
			service: {
				href: "/services/api-development",
				label: "API development and integration"
			},
			related: [{
				href: "/blog/api-development-integration-planning",
				category: "APIs",
				title: "Plan business API integrations"
			}, {
				href: "/blog/laravel-codebase-handover-checklist",
				category: "Laravel development",
				title: "Take over a Laravel codebase safely"
			}],
			ctaTitle: "Connect systems without losing visibility or control.",
			ctaText: "We help teams define API contracts, security boundaries, failure handling, and an integration plan that can be operated after launch."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$54 = _sfc_main$54.setup;
_sfc_main$54.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/PlanSecureLaravelApiIntegration.vue");
	return _sfc_setup$54 ? _sfc_setup$54(props, ctx) : void 0;
};
// resources/js/Pages/Blog/PosAndInventoryIntegrationsGuide.vue
var PosAndInventoryIntegrationsGuide_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$53 });
var _sfc_main$53 = {
	__name: "PosAndInventoryIntegrationsGuide",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "pos-and-inventory-integrations-guide",
			category: "POS and inventory",
			keyword: "POS integration services",
			title: "POS and Inventory Integrations Every Growing Operation Needs",
			metaTitle: "POS and Inventory Integrations Guide | Infinicode System",
			metaDescription: "Plan payments, accounting, ecommerce, logistics, CRM, and analytics integrations for connected POS and inventory systems.",
			excerpt: "Review payments, accounting, ecommerce, logistics, CRM, and analytics integrations for POS and inventory systems.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Every integration needs a clear owner and recovery path.",
			intro: "Connecting POS and inventory systems can reduce re-entry, but each connection introduces data ownership and failure questions. Prioritize integrations by operational value and define how each one behaves when a partner system is delayed or unavailable.",
			visualTitle: "Connect systems with control",
			visualSteps: [
				"Choose the source of truth",
				"Synchronize safely",
				"Reconcile exceptions"
			],
			takeaways: [
				{
					title: "One source per record",
					text: "Decide which system owns product, price, payment, and stock data."
				},
				{
					title: "Sync is not always instant",
					text: "Define acceptable delay and how users see pending changes."
				},
				{
					title: "Monitor exceptions",
					text: "A failed sync needs an owner, alert, and recovery procedure."
				}
			],
			sections: [
				{
					heading: "Prioritize integrations by operational impact",
					body: "List the systems involved in checkout, stock, accounting, ecommerce, delivery, loyalty, and reporting. Rank each connection by the work it removes and the business risk if it fails.",
					detail: "Avoid integrating every tool in the first release. Start with the connections needed to complete the priority workflow.",
					points: [
						"Identify manual re-entry and reconciliation",
						"Estimate transaction volume and timing needs",
						"Name a business and technical owner"
					]
				},
				{
					heading: "Define data ownership and direction",
					body: "For each field, state which system is authoritative and whether updates flow one way or both ways. Decide how conflicts are detected and which change wins.",
					detail: "Two-way sync without ownership rules can overwrite correct data or create loops.",
					points: [
						"Map identifiers between systems",
						"Set conflict and deletion rules",
						"Document field-level data ownership"
					]
				},
				{
					heading: "Design for timeouts, duplicates, and outages",
					body: "Use stable transaction identifiers, idempotent writes, and bounded retry behavior. Give staff a way to see what is pending and whether an operation completed.",
					detail: "Payment, stock, and order states must stay consistent even if a remote service returns slowly or a network drops.",
					points: [
						"Set timeouts and retry policies",
						"Queue recoverable work visibly",
						"Provide a reconciliation report"
					]
				},
				{
					heading: "Monitor the integration as a product",
					body: "Track latency, failure rates, and unmatched records. Alert the people who can fix the issue and provide enough context to investigate without exposing sensitive data.",
					points: [
						"Use correlation IDs across systems",
						"Review exceptions and backlog regularly",
						"Document partner escalation contacts"
					]
				}
			],
			actionTitle: "Create an integration register",
			actionIntro: "A one-page register makes dependencies visible to product, operations, and engineering.",
			actions: [
				{
					title: "Data",
					text: "List records exchanged and their source of truth."
				},
				{
					title: "Failure",
					text: "Describe timeout, retry, duplicate, and outage behavior."
				},
				{
					title: "Ownership",
					text: "Assign an alert recipient, recovery owner, and review cadence."
				}
			],
			faqs: [{
				question: "Should POS and ecommerce stock synchronize immediately?",
				answer: "Set a freshness target based on sales volume and overselling risk. The system should clearly handle delayed updates and concurrent reservations."
			}, {
				question: "What is the most common integration planning mistake?",
				answer: "Assuming the happy-path API call is the whole workflow. Reconciliation, ownership, retries, and support are essential parts of a reliable connection."
			}],
			service: {
				href: "/services/api-development",
				label: "API development and integration"
			},
			related: [{
				href: "/blog/custom-pos-vs-packaged-pos",
				category: "POS and inventory",
				title: "Compare custom and packaged POS platforms"
			}, {
				href: "/blog/multi-location-inventory-system-planning",
				category: "POS and inventory",
				title: "Plan inventory across multiple locations"
			}],
			ctaTitle: "Make every connection understandable when it fails.",
			ctaText: "We can help prioritize integrations, define data ownership, and design recovery that your operations team can use."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$53 = _sfc_main$53.setup;
_sfc_main$53.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/PosAndInventoryIntegrationsGuide.vue");
	return _sfc_setup$53 ? _sfc_setup$53(props, ctx) : void 0;
};
// resources/js/Pages/Blog/PosSoftwareDiscoveryChecklist.vue
var PosSoftwareDiscoveryChecklist_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$52 });
var _sfc_main$52 = {
	__name: "PosSoftwareDiscoveryChecklist",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "pos-software-discovery-checklist",
			category: "POS and inventory",
			keyword: "POS software requirements checklist",
			title: "A Practical POS Software Discovery Checklist",
			metaTitle: "POS Software Discovery Checklist | Infinicode System",
			metaDescription: "Define POS users, products, pricing, returns, locations, reports, offline needs, payments, and integrations before a build.",
			excerpt: "Use this checklist to define users, products, pricing, returns, locations, reports, offline needs, and integrations.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 6,
			leadTitle: "A POS requirements workshop should follow a real transaction.",
			intro: "The best requirements come from observing the team’s day-to-day sales and inventory work. Use this checklist to capture essential behaviors, business rules, devices, and recovery paths before comparing platforms or planning custom software.",
			visualTitle: "Discover the POS workflow",
			visualSteps: [
				"Capture the sale",
				"Connect stock and payment",
				"Close and reconcile"
			],
			takeaways: [
				{
					title: "Include the whole shift",
					text: "Opening, checkout, returns, close, and exception handling all matter."
				},
				{
					title: "Confirm hardware early",
					text: "Scanners, printers, terminals, and network conditions constrain choices."
				},
				{
					title: "Write testable rules",
					text: "Pricing, permissions, refunds, and offline behavior need examples."
				}
			],
			sections: [
				{
					heading: "Users, locations, and equipment",
					body: "List user roles, store or warehouse structure, and supported devices. Note whether staff share terminals and how a device is assigned to a location.",
					points: [
						"Cashier, manager, buyer, and admin roles",
						"Barcode scanners, printers, drawers, and terminals",
						"Supported networks and backup connectivity"
					]
				},
				{
					heading: "Products, pricing, and transactions",
					body: "Define product variants, bundles, promotions, taxes, discounts, tender types, receipts, returns, and exchanges. Use examples from common and unusual transactions.",
					detail: "Record approval thresholds and required reasons for voids, refunds, or price overrides.",
					points: [
						"Product identifiers and units",
						"Discount, tax, and price override rules",
						"Partial payments, returns, and exchanges"
					]
				},
				{
					heading: "Inventory, integrations, and reporting",
					body: "Determine how sales change stock and which systems receive transactions. Prioritize operational reports that staff and managers use to take action.",
					detail: "Set data ownership and acceptable update delay for each integration.",
					points: [
						"Stock by location and transfer behavior",
						"Payments, accounting, ecommerce, and loyalty",
						"Sales, exceptions, and reconciliation reports"
					]
				},
				{
					heading: "Reliability, security, and support",
					body: "Explain what staff should do during internet, payment, or printer outages. Define access control, audit history, backups, monitoring, and escalation contacts.",
					points: [
						"Offline queue and sync rules",
						"Sensitive actions and audit records",
						"Training, support, and recovery procedures"
					]
				}
			],
			actionTitle: "Turn discovery notes into acceptance scenarios",
			actionIntro: "Describe what a person should be able to do and how the team will verify the result.",
			actions: [
				{
					title: "Normal path",
					text: "Complete a typical sale from lookup through receipt."
				},
				{
					title: "Exception path",
					text: "Handle refund, network loss, price override, and partial receipt."
				},
				{
					title: "Business result",
					text: "Reconcile transaction totals and stock changes."
				}
			],
			faqs: [{
				question: "How long should POS discovery take?",
				answer: "It depends on the number of locations, integrations, devices, and transaction rules. Keep discovery focused on the first release and validate requirements with real users."
			}, {
				question: "Should offline checkout be mandatory?",
				answer: "Decide based on network reliability and business continuity needs. If needed, define which transactions can be queued and how payment and stock conflicts are resolved."
			}],
			service: {
				href: "/services/pos-inventory",
				label: "POS and inventory software"
			},
			related: [{
				href: "/blog/custom-pos-vs-packaged-pos",
				category: "POS and inventory",
				title: "Compare custom and packaged POS"
			}, {
				href: "/blog/pos-and-inventory-integrations-guide",
				category: "Integrations",
				title: "Plan your POS integrations"
			}],
			ctaTitle: "Make requirements clear before buying or building.",
			ctaText: "We can run a POS discovery workshop that captures operational rules, integration needs, devices, and release priorities."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$52 = _sfc_main$52.setup;
_sfc_main$52.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/PosSoftwareDiscoveryChecklist.vue");
	return _sfc_setup$52 ? _sfc_setup$52(props, ctx) : void 0;
};
// resources/js/Pages/Blog/PrepareBeforeHiringReactNativeTeam.vue
var PrepareBeforeHiringReactNativeTeam_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$51 });
var _sfc_main$51 = {
	__name: "PrepareBeforeHiringReactNativeTeam",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "prepare-before-hiring-react-native-team",
			category: "Mobile app development",
			keyword: "React Native app development company",
			title: "What to Prepare Before Hiring a React Native Development Team",
			metaTitle: "Prepare Before Hiring a React Native Team | Infinicode System",
			metaDescription: "Prepare product goals, user flows, APIs, platform needs, analytics, testing, and launch decisions before mobile development.",
			excerpt: "Prepare product scope, user flows, APIs, platform requirements, analytics, testing, and launch details before mobile development begins.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "A clear product brief helps a mobile team build the right first release.",
			intro: "You do not need a complete specification before hiring a development team. You do need enough evidence about the user, core task, devices, data, and business constraints to make discovery productive.",
			visualTitle: "Get mobile discovery ready",
			visualSteps: [
				"Clarify the user goal",
				"Map screens and APIs",
				"Prepare a launch pilot"
			],
			takeaways: [
				{
					title: "Describe a real user task",
					text: "Show what the user needs to accomplish, not only a list of screens."
				},
				{
					title: "Surface technical dependencies",
					text: "Identify APIs, identity, device capabilities, and offline expectations."
				},
				{
					title: "Agree on launch evidence",
					text: "Choose pilot users, success measures, and app-store responsibilities."
				}
			],
			sections: [
				{
					heading: "Define who the app serves and why",
					body: "Write down the primary audience, their context, and the task the app should make easier. Include what they do before and after the app, plus the business outcome the product should improve.",
					detail: "A mobile experience may need to work in a warehouse, on a commute, or during a customer visit—each setting changes interaction and connectivity needs.",
					points: [
						"Describe the top user journeys",
						"Capture accessibility and language needs",
						"Name a measurable first-release outcome"
					]
				},
				{
					heading: "Bring the user flows, not just mockups",
					body: "Sketch the path through sign-in, the main task, errors, empty states, and completion. Mark which actions require confirmation or special permissions.",
					detail: "Rough flow diagrams are enough to reveal missing decisions; final interface design can happen with the team.",
					points: [
						"Identify roles and account states",
						"Show loading, offline, and retry states",
						"List notifications, deep links, and device features"
					]
				},
				{
					heading: "Understand APIs and data dependencies",
					body: "List the systems the app must use, who owns each API, and how authentication and test data will be provided. Include latency and connectivity assumptions.",
					detail: "If API work is needed, identify it early so mobile delivery is not blocked by an unavailable backend contract.",
					points: [
						"Confirm endpoint documentation and sandbox access",
						"Map user identity and session behavior",
						"Clarify ownership of mobile and server changes"
					]
				},
				{
					heading: "Prepare launch and measurement",
					body: "Decide who owns developer accounts, privacy disclosures, analytics, crash reporting, store assets, and release approvals. Plan a pilot before a public launch.",
					points: [
						"Choose representative devices and OS versions",
						"Define crash, completion, and adoption measures",
						"Prepare support and feedback channels"
					]
				}
			],
			actionTitle: "Prepare a concise hiring brief",
			actionIntro: "Bring these four items to the first technical conversation and let discovery fill the gaps.",
			actions: [
				{
					title: "Outcome",
					text: "One user problem and the signal that would prove the app helped."
				},
				{
					title: "Flows",
					text: "A sketch of the main path, decisions, and failure states."
				},
				{
					title: "Dependencies",
					text: "Known APIs, identity providers, and device capabilities."
				}
			],
			faqs: [{
				question: "Do we need final designs before hiring?",
				answer: "No. Early wireframes and user journeys are enough to discuss scope. A design process can then test assumptions and refine interaction details."
			}, {
				question: "Should the API already be built?",
				answer: "Not necessarily, but API ownership, data contracts, and test access should be discussed early so mobile and backend work can be planned together."
			}],
			service: {
				href: "/services/react-native-development",
				label: "React Native app development"
			},
			related: [{
				href: "/blog/react-native-api-integration-guide",
				category: "Mobile apps",
				title: "Connect a React Native app to business APIs"
			}, {
				href: "/blog/react-native-app-qa-checklist",
				category: "Mobile apps",
				title: "QA checklist before a React Native launch"
			}],
			ctaTitle: "Start with the user journey, then shape the build.",
			ctaText: "Share your product brief and we can help surface mobile dependencies, test assumptions, and prepare a first-release plan."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$51 = _sfc_main$51.setup;
_sfc_main$51.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/PrepareBeforeHiringReactNativeTeam.vue");
	return _sfc_setup$51 ? _sfc_setup$51(props, ctx) : void 0;
};
// resources/js/Pages/Blog/RagImplementationInternalKnowledgeBase.vue
var RagImplementationInternalKnowledgeBase_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$50 });
var _sfc_main$50 = {
	__name: "RagImplementationInternalKnowledgeBase",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "rag-implementation-internal-knowledge-base",
			category: "AI automation",
			keyword: "RAG implementation services",
			title: "RAG Implementation for an Internal Knowledge Base",
			metaTitle: "RAG Implementation for Internal Knowledge | Infinicode System",
			metaDescription: "Plan source quality, retrieval, access control, evaluation, citations, updates, and human review for a RAG knowledge system.",
			excerpt: "Plan source quality, retrieval, permissions, evaluation, citations, updates, and human review for a RAG knowledge system.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "Trustworthy retrieval begins with trustworthy sources and permissions.",
			intro: "Retrieval-augmented generation can help employees find answers across internal documents, but it does not fix outdated or contradictory knowledge. Source ownership, access control, retrieval quality, and evaluation determine whether answers are useful and safe.",
			visualTitle: "Build a grounded knowledge flow",
			visualSteps: [
				"Prepare trusted sources",
				"Retrieve relevant passages",
				"Answer with evidence"
			],
			takeaways: [
				{
					title: "Curate before indexing",
					text: "Remove duplicates and identify owners, versions, and review dates."
				},
				{
					title: "Preserve permissions",
					text: "A user must not retrieve content they cannot access in the source system."
				},
				{
					title: "Evaluate continuously",
					text: "Use representative questions and measure citation and retrieval quality."
				}
			],
			sections: [
				{
					heading: "Prepare and govern source material",
					body: "Inventory document systems, owners, sensitivity, update cadence, and retention. Normalize content carefully and keep a trace from each indexed passage back to its source.",
					detail: "Stale procedures and conflicting versions should be resolved or clearly marked before they become confident-looking answers.",
					points: [
						"Define allowed content and source owners",
						"Track version and last-reviewed date",
						"Plan deletion and re-index behavior"
					]
				},
				{
					heading: "Design permission-aware retrieval",
					body: "Indexing must preserve access boundaries from source systems. Apply user identity and authorization before retrieved content reaches the model.",
					detail: "Test cross-team and role changes, including revoked access, to confirm cached results do not leak restricted information.",
					points: [
						"Map groups and document permissions",
						"Filter retrieval using current authorization",
						"Audit retrieval and access decisions"
					]
				},
				{
					heading: "Improve retrieval and answer quality",
					body: "Chunking, metadata, query rewriting, ranking, and filters influence which evidence is selected. Tune these decisions against real questions rather than relying on a generic demo.",
					detail: "Answers should cite source documents and express uncertainty when the retrieved evidence is missing or contradictory.",
					points: [
						"Build a representative query set",
						"Score retrieval relevance and citation coverage",
						"Test unsupported and conflicting questions"
					]
				},
				{
					heading: "Operate the system as knowledge changes",
					body: "Monitor source sync, retrieval failures, latency, usage, and user feedback. Give content owners a way to correct outdated information and review answer quality.",
					points: [
						"Measure grounded-answer rate and feedback",
						"Set refresh and deletion schedules",
						"Provide escalation to a knowledgeable person"
					]
				}
			],
			actionTitle: "Create an evaluation set before launch",
			actionIntro: "Test the questions employees actually ask, including restricted, ambiguous, and unanswerable examples.",
			actions: [
				{
					title: "Coverage",
					text: "Include common tasks and multiple document types."
				},
				{
					title: "Access",
					text: "Check that different roles receive only permitted evidence."
				},
				{
					title: "Grounding",
					text: "Verify citations and unsupported-answer behavior."
				}
			],
			faqs: [{
				question: "Does RAG guarantee that an AI answer is correct?",
				answer: "No. Retrieval can provide relevant evidence, but the model may still misinterpret it. Evaluate answers, cite sources, and provide review or escalation for important decisions."
			}, {
				question: "How often should a knowledge base be refreshed?",
				answer: "Refresh based on how quickly the source changes and the risk of stale information. High-impact procedures may need event-driven updates and explicit owner review."
			}],
			service: {
				href: "/services/ai-automation",
				label: "AI automation and integration"
			},
			related: [{
				href: "/blog/ai-document-processing-workflow",
				category: "AI automation",
				title: "Design an AI document-processing workflow"
			}, {
				href: "/blog/workflow-automation-vs-ai-assistant",
				category: "AI automation",
				title: "Choose workflow automation or AI"
			}],
			ctaTitle: "Give teams answers they can trace back to trusted sources.",
			ctaText: "We can help assess your source content, permission model, retrieval quality, and evaluation plan before deploying an internal assistant."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$50 = _sfc_main$50.setup;
_sfc_main$50.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/RagImplementationInternalKnowledgeBase.vue");
	return _sfc_setup$50 ? _sfc_setup$50(props, ctx) : void 0;
};
// resources/js/Pages/Blog/ReactNativeApiIntegrationGuide.vue
var ReactNativeApiIntegrationGuide_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$49 });
var _sfc_main$49 = {
	__name: "ReactNativeApiIntegrationGuide",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "react-native-api-integration-guide",
			category: "Mobile app development",
			keyword: "React Native API integration",
			title: "How to Connect a React Native App to Business APIs",
			metaTitle: "React Native API Integration Guide | Infinicode System",
			metaDescription: "Plan authentication, API contracts, offline states, retries, errors, analytics, and monitoring for reliable mobile apps.",
			excerpt: "Plan authentication, data contracts, offline states, errors, analytics, and monitoring for a reliable mobile application.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "A mobile integration must handle uncertain networks gracefully.",
			intro: "Mobile users move between networks, suspend apps, and retry actions. Reliable API integration gives clear feedback, protects user data, and keeps the server and device in agreement when requests fail or arrive more than once.",
			visualTitle: "Connect app and service safely",
			visualSteps: [
				"Define the data contract",
				"Handle interruptions",
				"Monitor real usage"
			],
			takeaways: [
				{
					title: "Keep credentials safe",
					text: "Use secure session handling and avoid embedding privileged secrets in the app."
				},
				{
					title: "Design for weak networks",
					text: "Use timeouts, retry limits, and clear states for pending or failed actions."
				},
				{
					title: "Measure the experience",
					text: "Track API errors and task completion without collecting unnecessary personal data."
				}
			],
			sections: [
				{
					heading: "Agree on a stable API contract",
					body: "Define endpoint behavior, payloads, identifiers, pagination, error shapes, and versioning. The mobile app needs predictable contracts so it can evolve without breaking older installed versions.",
					detail: "Keep sample responses and sandbox data available for development and automated tests.",
					points: [
						"Document required and optional fields",
						"Plan backward-compatible API changes",
						"Provide realistic test accounts and fixtures"
					]
				},
				{
					heading: "Protect identity and user data",
					body: "Use a suitable authorization flow and store session material using platform-secure storage. The app should request only the access it needs and clearly handle sign-out and session expiry.",
					detail: "Never rely on a hidden client-side key as a secret; mobile binaries can be inspected.",
					points: [
						"Use short-lived access with safe refresh",
						"Validate permissions on the server",
						"Avoid logging tokens or sensitive payloads"
					]
				},
				{
					heading: "Make slow or interrupted requests understandable",
					body: "Set request timeouts and show a useful pending state. For writes, use idempotency or stable client identifiers so a retry does not create duplicate orders or records.",
					detail: "Offline queues require explicit product rules for conflicts, cancellation, and user confirmation.",
					points: [
						"Distinguish retryable from actionable errors",
						"Preserve user input during a failure",
						"Define what can safely work offline"
					]
				},
				{
					heading: "Add observability without excess data",
					body: "Correlate app and server events using request IDs. Monitor latency, error rates, and completion across app versions, while minimizing personal information in telemetry.",
					points: [
						"Track API health and crash-free sessions",
						"Alert on meaningful regressions",
						"Document incident and support ownership"
					]
				}
			],
			actionTitle: "Align mobile and backend teams early",
			actionIntro: "A shared integration contract prevents avoidable rework after screen development is underway.",
			actions: [
				{
					title: "Contract",
					text: "Agree on fields, errors, versioning, and stable identifiers."
				},
				{
					title: "Failure states",
					text: "Define retry, offline, timeout, and session-expiry behavior."
				},
				{
					title: "Monitoring",
					text: "Decide what signals will identify a broken user journey."
				}
			],
			faqs: [{
				question: "Should the app cache API data?",
				answer: "Cache only when it improves a clear user experience. Define freshness, secure storage, conflict handling, and what happens when cached information is outdated."
			}, {
				question: "How should a mobile app handle API errors?",
				answer: "Show an understandable next step, preserve user work where possible, and retry only transient operations that are safe to repeat."
			}],
			service: {
				href: "/services/api-development",
				label: "API development and integration"
			},
			related: [{
				href: "/blog/plan-secure-laravel-api-integration",
				category: "APIs",
				title: "Plan a secure Laravel API integration"
			}, {
				href: "/blog/react-native-app-qa-checklist",
				category: "Mobile apps",
				title: "QA checklist before launch"
			}],
			ctaTitle: "Make your app resilient when the network is not.",
			ctaText: "We can map your mobile-to-server contracts, failure states, and monitoring before implementation begins."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$49 = _sfc_main$49.setup;
_sfc_main$49.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/ReactNativeApiIntegrationGuide.vue");
	return _sfc_setup$49 ? _sfc_setup$49(props, ctx) : void 0;
};
// resources/js/Pages/Blog/ReactNativeAppDevelopmentCostDrivers.vue
var ReactNativeAppDevelopmentCostDrivers_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$48 });
var _sfc_main$48 = {
	__name: "ReactNativeAppDevelopmentCostDrivers",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "react-native-app-development-cost-drivers",
			category: "Mobile app development",
			keyword: "React Native app development cost",
			title: "React Native App Development Cost Drivers",
			metaTitle: "React Native App Development Cost Drivers | Infinicode System",
			metaDescription: "Understand how product scope, design, integrations, device support, testing, and launch affect React Native app estimates.",
			excerpt: "Learn which product, design, integration, testing, launch, and maintenance decisions influence a React Native project.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Estimate by uncertainty and integration effort—not screen count.",
			intro: "Two apps with a similar number of screens can require very different effort. Cost depends on what each screen must do, how data behaves, which devices are supported, and the quality bar for launch.",
			visualTitle: "Understand the cost shape",
			visualSteps: [
				"Scope the user journeys",
				"Resolve technical unknowns",
				"Test and support release"
			],
			takeaways: [
				{
					title: "Complexity lives in states",
					text: "Permissions, offline use, errors, and role-based paths add real work."
				},
				{
					title: "Integrations need owners",
					text: "APIs, identity, payments, and notifications influence both schedule and risk."
				},
				{
					title: "Quality is part of scope",
					text: "Device coverage, accessibility, and store readiness belong in estimates."
				}
			],
			sections: [
				{
					heading: "Product scope and behavior",
					body: "The biggest driver is the number and complexity of user journeys. A straightforward form differs from a workflow with approvals, drafts, attachments, offline capture, and several user roles.",
					detail: "Estimate tasks and states, not just page names. Include empty, loading, validation, and recovery experiences.",
					points: [
						"Identify must-have journeys for launch",
						"Map permissions and conditional behavior",
						"Separate the pilot from later enhancements"
					]
				},
				{
					heading: "Design, devices, and platform needs",
					body: "Custom interactions, accessibility, localization, and support for older devices all affect implementation and testing. A shared React Native codebase still needs platform-specific decisions.",
					detail: "Agree on a realistic device and operating-system matrix based on your users rather than trying to test every possible combination.",
					points: [
						"Set supported OS versions and device classes",
						"List camera, location, biometrics, or Bluetooth needs",
						"Include accessibility and language requirements"
					]
				},
				{
					heading: "Backend, integrations, and data",
					body: "The mobile estimate changes when APIs are incomplete, authentication is complex, or data must synchronize with external systems. Dependencies can create waiting time even if the mobile code is small.",
					detail: "Assign owners for each API and provide a stable sandbox before implementation begins.",
					points: [
						"Confirm API contracts and test accounts",
						"Plan retries, offline behavior, and conflict resolution",
						"Include analytics and crash reporting integration"
					]
				},
				{
					heading: "Testing, release, and continued support",
					body: "Quality assurance covers more than a successful happy path. Test notifications, deep links, interrupted sessions, network changes, and store review requirements.",
					detail: "A realistic estimate also includes release automation, privacy details, monitoring, and fixes discovered in a pilot.",
					points: [
						"Plan manual and automated regression coverage",
						"Prepare store accounts and review assets",
						"Budget for post-launch feedback and maintenance"
					]
				}
			],
			actionTitle: "Make estimates comparable",
			actionIntro: "Ask every team to state the same assumptions, dependencies, and exclusions.",
			actions: [
				{
					title: "Scope",
					text: "List included journeys, states, roles, devices, and integrations."
				},
				{
					title: "Confidence",
					text: "Mark unknowns and propose a short discovery or prototype to resolve them."
				},
				{
					title: "Ownership",
					text: "Separate build, store release, support, and future change costs."
				}
			],
			faqs: [{
				question: "Does React Native always cost less than native development?",
				answer: "Not always. Shared product logic can reduce duplicated work, but platform-specific features, performance needs, and team experience affect the total."
			}, {
				question: "What is the best way to reduce an initial estimate?",
				answer: "Reduce the number of launch journeys and resolve integration uncertainty early. Cutting testing or accessibility usually shifts cost into support and rework."
			}],
			service: {
				href: "/services/react-native-development",
				label: "React Native app development"
			},
			related: [{
				href: "/blog/react-native-vs-native-mobile-development",
				category: "Mobile apps",
				title: "React Native vs native development"
			}, {
				href: "/blog/prepare-before-hiring-react-native-team",
				category: "Mobile apps",
				title: "Prepare before hiring a React Native team"
			}],
			ctaTitle: "Get a useful estimate by making assumptions visible.",
			ctaText: "We can break down the journeys, dependencies, device coverage, and launch work behind your mobile product."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$48 = _sfc_main$48.setup;
_sfc_main$48.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/ReactNativeAppDevelopmentCostDrivers.vue");
	return _sfc_setup$48 ? _sfc_setup$48(props, ctx) : void 0;
};
// resources/js/Pages/Blog/ReactNativeAppQaChecklist.vue
var ReactNativeAppQaChecklist_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$47 });
var _sfc_main$47 = {
	__name: "ReactNativeAppQaChecklist",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "react-native-app-qa-checklist",
			category: "Mobile app development",
			keyword: "React Native app testing",
			title: "A QA Checklist for React Native Apps Before Launch",
			metaTitle: "React Native App QA Checklist Before Launch | Infinicode System",
			metaDescription: "Check devices, accessibility, deep links, notifications, APIs, crash reporting, privacy, and store readiness before release.",
			excerpt: "Check devices, accessibility, deep links, notifications, APIs, crash reporting, security, and store readiness.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Test real user conditions, not only a clean simulator session.",
			intro: "A mobile release can behave differently across device sizes, OS versions, network states, and permission settings. A launch checklist should cover both core task completion and the failures users may encounter in the field.",
			visualTitle: "Validate the release path",
			visualSteps: [
				"Cover real devices",
				"Exercise failure states",
				"Verify store readiness"
			],
			takeaways: [
				{
					title: "Prioritize by risk",
					text: "Test critical journeys and high-impact device behavior first."
				},
				{
					title: "Test interruptions",
					text: "Network loss, backgrounding, permissions, and expired sessions are common."
				},
				{
					title: "Include release operations",
					text: "Crash monitoring, privacy disclosures, and rollback belong in QA."
				}
			],
			sections: [
				{
					heading: "Cover users, devices, and accessibility",
					body: "Select devices that represent your audience, including supported OS versions and smaller screens. Verify text scaling, screen readers, focus order, contrast, and touch target size.",
					detail: "A device matrix should be realistic and documented so the team knows what is covered and what is not.",
					points: [
						"Test supported iOS and Android versions",
						"Check rotation and small-screen layouts",
						"Verify accessibility labels and keyboard focus"
					]
				},
				{
					heading: "Exercise the whole user journey",
					body: "Test sign-in, permissions, primary tasks, edits, empty states, and completion. Repeat key journeys after app upgrades and account changes.",
					detail: "Include deep links and notifications that open the app into a specific state, including signed-out and expired-session cases.",
					points: [
						"Check validation and duplicate submissions",
						"Test links, push notifications, and navigation",
						"Verify role changes and account recovery"
					]
				},
				{
					heading: "Simulate poor network and interruptions",
					body: "Move between Wi-Fi and mobile data, use high latency, disconnect during a save, and resume the app after it has been backgrounded.",
					detail: "The app should explain whether an action completed, can be retried, or needs attention without losing important user input.",
					points: [
						"Test offline and reconnect behavior",
						"Check retry safety and progress feedback",
						"Confirm unsaved work is handled clearly"
					]
				},
				{
					heading: "Prepare monitoring and store submission",
					body: "Verify crash reporting, analytics consent, privacy labels, support details, store screenshots, and release approvals. Run a small pilot before making the app broadly available.",
					points: [
						"Confirm crash alerts reach an owner",
						"Review privacy and permission explanations",
						"Keep a tested previous version or rollback plan"
					]
				}
			],
			actionTitle: "Run a release rehearsal",
			actionIntro: "Walk through one high-value task from install to completion on real devices before submission.",
			actions: [
				{
					title: "Install",
					text: "Test a clean install, upgrade, and returning user session."
				},
				{
					title: "Interrupt",
					text: "Change network, permissions, and app state during critical actions."
				},
				{
					title: "Observe",
					text: "Confirm errors and crashes are visible to the team with useful context."
				}
			],
			faqs: [{
				question: "Do we need to test every phone model?",
				answer: "No. Select representative devices based on supported OS versions, screen sizes, and user behavior. Expand the matrix when telemetry or customer reports show new risk."
			}, {
				question: "Can automated tests replace device testing?",
				answer: "Automation is valuable for repeatable flows, but real-device checks still catch OS, hardware, permission, and store-release issues."
			}],
			service: {
				href: "/services/react-native-development",
				label: "React Native app development"
			},
			related: [{
				href: "/blog/react-native-api-integration-guide",
				category: "Mobile apps",
				title: "Plan mobile API integration"
			}, {
				href: "/blog/prepare-before-hiring-react-native-team",
				category: "Mobile apps",
				title: "Prepare for a mobile development project"
			}],
			ctaTitle: "Release with evidence your users can trust.",
			ctaText: "We help teams build practical device coverage, QA plans, and release checks around the product’s most important journeys."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$47 = _sfc_main$47.setup;
_sfc_main$47.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/ReactNativeAppQaChecklist.vue");
	return _sfc_setup$47 ? _sfc_setup$47(props, ctx) : void 0;
};
// resources/js/Pages/Blog/ReactNativeVsNativeMobileDevelopment.vue
var ReactNativeVsNativeMobileDevelopment_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$46 });
var _sfc_main$46 = {
	__name: "ReactNativeVsNativeMobileDevelopment",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "react-native-vs-native-mobile-development",
			category: "Mobile app development",
			keyword: "React Native vs native mobile development",
			title: "React Native vs Native iOS and Android for a Business Product",
			metaTitle: "React Native vs Native Mobile Development | Infinicode System",
			metaDescription: "Compare React Native with native iOS and Android using product needs, platform capabilities, performance, team, and maintenance.",
			excerpt: "Compare React Native with native development using product, performance, device, team, and maintenance factors.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "Choose the approach that fits your product constraints.",
			intro: "React Native and native development can both produce excellent mobile products. The right choice depends on the platform capabilities your users need, performance targets, delivery model, and the skills available to maintain the app.",
			visualTitle: "Compare on product evidence",
			visualSteps: [
				"Map device requirements",
				"Prototype risky features",
				"Choose long-term ownership"
			],
			takeaways: [
				{
					title: "Cross-platform is a strategy",
					text: "It can share substantial UI and product logic while still allowing native modules."
				},
				{
					title: "Native is not automatically better",
					text: "Use it where platform depth or demanding performance is genuinely required."
				},
				{
					title: "Prototype unknowns",
					text: "Test the hardest integration before committing to a full architecture."
				}
			],
			sections: [
				{
					heading: "Start with the capabilities your users need",
					body: "List the device features and user experiences that are essential: camera, background location, Bluetooth, biometrics, media processing, or complex gestures. Check library maturity and platform support for each.",
					detail: "A focused prototype can confirm whether a cross-platform approach meets the product’s needs before the team builds every screen.",
					points: [
						"Identify platform-specific behavior",
						"Validate SDK and library support",
						"Set performance expectations that can be measured"
					]
				},
				{
					heading: "Compare delivery and team ownership",
					body: "React Native can reduce duplicated interface work across platforms, while native apps give teams direct access to Apple and Android tooling. Team capability and release process matter as much as language preference.",
					detail: "Consider how often each platform needs distinct interaction, compliance, or release timing.",
					points: [
						"Review the team’s production experience",
						"Assess code sharing against platform variation",
						"Plan who handles OS and dependency upgrades"
					]
				},
				{
					heading: "Model quality across both platforms",
					body: "Whichever stack you choose, test navigation, screen sizes, accessibility, interrupted network, notifications, and store behavior on representative devices.",
					detail: "Cross-platform does not eliminate platform testing; it changes where shared and platform-specific risk appears.",
					points: [
						"Define supported OS and device ranges",
						"Add platform-specific regression coverage",
						"Measure crash-free and task-completion outcomes"
					]
				},
				{
					heading: "Make the decision reversible where possible",
					body: "Separate core product rules from UI technology and keep API contracts stable. This reduces the impact of future platform changes or a partial native implementation.",
					points: [
						"Keep domain logic testable",
						"Document platform dependencies",
						"Review the decision as product needs evolve"
					]
				}
			],
			actionTitle: "Use a decision matrix, then test the hardest assumption",
			actionIntro: "Avoid choosing based only on a generic speed or cost claim.",
			actions: [
				{
					title: "Product",
					text: "Rank required device capabilities and interaction complexity."
				},
				{
					title: "Delivery",
					text: "Compare team skills, platform cadence, and release constraints."
				},
				{
					title: "Proof",
					text: "Prototype the most uncertain technical feature on real devices."
				}
			],
			faqs: [{
				question: "Can React Native access native APIs?",
				answer: "Yes, through platform APIs and native modules. The effort depends on the feature, library quality, and ongoing compatibility requirements."
			}, {
				question: "When is native development the clearer choice?",
				answer: "When the product depends on demanding platform-specific capabilities, highly specialized performance, or deep OS integration that is difficult to support reliably through shared abstractions."
			}],
			service: {
				href: "/services/react-native-development",
				label: "React Native app development"
			},
			related: [{
				href: "/blog/react-native-app-development-cost-drivers",
				category: "Mobile apps",
				title: "What drives mobile app development cost?"
			}, {
				href: "/blog/react-native-app-qa-checklist",
				category: "Mobile apps",
				title: "Test a React Native app before launch"
			}],
			ctaTitle: "Make the technology choice after the product risks are visible.",
			ctaText: "We can help validate the platform requirements and prototype the features that will make or break your mobile architecture."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$46 = _sfc_main$46.setup;
_sfc_main$46.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/ReactNativeVsNativeMobileDevelopment.vue");
	return _sfc_setup$46 ? _sfc_setup$46(props, ctx) : void 0;
};
// resources/js/Pages/Blog/ReduceCustomSoftwareProjectRisk.vue
var ReduceCustomSoftwareProjectRisk_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$45 });
var _sfc_main$45 = {
	__name: "ReduceCustomSoftwareProjectRisk",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "reduce-custom-software-project-risk",
			category: "Custom software",
			keyword: "custom software development process",
			title: "How to Reduce Risk in a Custom Software Project",
			metaTitle: "Reduce Risk in a Custom Software Project | Infinicode System",
			metaDescription: "Reduce software delivery risk with discovery, milestones, demos, acceptance criteria, testing, change control, and launch planning.",
			excerpt: "Reduce custom software risk with discovery, milestones, demos, acceptance criteria, testing, change control, and launch planning.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Make uncertainty visible while changes are still inexpensive.",
			intro: "Software projects carry product, technical, operational, and adoption risks. Teams reduce risk by testing assumptions early, delivering reviewable increments, and agreeing on how evidence changes priorities.",
			visualTitle: "Reduce risk in small steps",
			visualSteps: [
				"Surface assumptions",
				"Review working increments",
				"Pilot and learn"
			],
			takeaways: [
				{
					title: "Discover the hard parts",
					text: "Prioritize uncertain workflows, integrations, and data before broad implementation."
				},
				{
					title: "Review working software",
					text: "Frequent demos reveal misunderstandings earlier than document sign-off."
				},
				{
					title: "Plan adoption and operations",
					text: "Training, monitoring, support, and rollout are part of delivery."
				}
			],
			sections: [
				{
					heading: "Identify risks by type and evidence",
					body: "List unknowns across user needs, integrations, data quality, security, performance, staffing, and rollout. Rank them by likelihood and impact, then identify the fastest useful test.",
					detail: "Do not label every concern “high priority”; distinguish confirmed blockers from assumptions that need validation.",
					points: [
						"Assign an owner to each risk",
						"Record evidence and review date",
						"Choose prototype, test, or stakeholder check"
					]
				},
				{
					heading: "Break work into reviewable outcomes",
					body: "Plan milestones around user-visible capabilities and technical foundations. Each increment should have acceptance criteria and an opportunity for stakeholders to see and use working software.",
					detail: "A demo is a feedback mechanism, not a substitute for automated tests or production-like validation.",
					points: [
						"Define a narrow first release",
						"Track dependencies and decisions",
						"Keep scope changes visible"
					]
				},
				{
					heading: "Protect quality and delivery continuity",
					body: "Include automated checks, code review, security controls, backups, observability, and a deployment strategy. Make operational readiness part of the definition of done.",
					detail: "Test restore and rollback paths before they are needed in an incident.",
					points: [
						"Set test and accessibility expectations",
						"Review access and sensitive data handling",
						"Monitor errors and background work"
					]
				},
				{
					heading: "Pilot before scaling rollout",
					body: "Start with representative users and real workflows. Gather feedback, measure task outcomes, and resolve support issues before a broad launch.",
					points: [
						"Prepare training and communication",
						"Set go/no-go criteria",
						"Define an owner for post-launch improvement"
					]
				}
			],
			actionTitle: "Run a risk review at every milestone",
			actionIntro: "Keep the conversation grounded in what changed, what remains uncertain, and what decision comes next.",
			actions: [
				{
					title: "What did we learn?",
					text: "Update assumptions using user feedback and technical evidence."
				},
				{
					title: "What can fail next?",
					text: "Review dependencies, data, access, and operational readiness."
				},
				{
					title: "What is the smallest safe step?",
					text: "Choose a test or release that reduces uncertainty without overcommitting."
				}
			],
			faqs: [{
				question: "Can a fixed scope eliminate software project risk?",
				answer: "No. Scope can clarify commitments, but assumptions, integrations, and user needs still change. Make change control and evidence-based review part of the plan."
			}, {
				question: "How often should stakeholders see progress?",
				answer: "Often enough to make useful decisions before work is complete. Regular demos and concise status on risks and dependencies help avoid late surprises."
			}],
			service: {
				href: "/services/custom-software",
				label: "Custom software development"
			},
			related: [{
				href: "/blog/custom-software-discovery-workshop-guide",
				category: "Custom software",
				title: "What happens during software discovery?"
			}, {
				href: "/blog/custom-software-launch-roadmap",
				category: "Custom software",
				title: "Plan the route to production"
			}],
			ctaTitle: "Keep your project decisions tied to evidence.",
			ctaText: "We can help identify delivery risks, build a reviewable roadmap, and plan a pilot that protects your investment."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$45 = _sfc_main$45.setup;
_sfc_main$45.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/ReduceCustomSoftwareProjectRisk.vue");
	return _sfc_setup$45 ? _sfc_setup$45(props, ctx) : void 0;
};
// resources/js/Pages/Blog/ReplaceInventorySpreadsheets.vue
var ReplaceInventorySpreadsheets_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$44 });
var _sfc_main$44 = {
	__name: "ReplaceInventorySpreadsheets",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "replace-inventory-spreadsheets",
			category: "POS and inventory",
			keyword: "replace inventory spreadsheets",
			title: "How to Replace Spreadsheet-Based Stock Management",
			metaTitle: "Replace Inventory Spreadsheets with a Reliable System | Infinicode System",
			metaDescription: "Plan a safer transition from spreadsheet stock tracking to structured inventory workflows, access, alerts, and reporting.",
			excerpt: "Plan a safer move from spreadsheet stock tracking to structured inventory workflows, permissions, alerts, and reporting.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Replace the risky workflow first; do not digitize every spreadsheet at once.",
			intro: "Spreadsheets are flexible, but shared copies, manual edits, and inconsistent product identifiers make stock difficult to trust. A careful transition begins by documenting the decisions people rely on and setting a clean data foundation.",
			visualTitle: "Move from sheets to shared truth",
			visualSteps: [
				"Find the active records",
				"Standardize product data",
				"Pilot a controlled workflow"
			],
			takeaways: [
				{
					title: "Understand the real source",
					text: "Find the sheets people actually use, not only the official template."
				},
				{
					title: "Clean identifiers early",
					text: "SKU, unit, location, and supplier consistency matter."
				},
				{
					title: "Pilot before cutover",
					text: "Run parallel checks for a defined period and reconcile differences."
				}
			],
			sections: [
				{
					heading: "Discover the spreadsheet ecosystem",
					body: "Inventory files, owners, tabs, formulas, imports, and reports. Ask which records are current and where teams keep private copies or manual notes.",
					detail: "Observe receiving, picking, counting, sales, and purchasing to see when data is entered and where it becomes stale.",
					points: [
						"Identify duplicate and abandoned files",
						"Find formulas and macros that affect decisions",
						"Map who reads and edits each record"
					]
				},
				{
					heading: "Set a consistent product and location model",
					body: "Agree on identifiers, units, variants, suppliers, and location names. Profile missing and duplicate records, then define how uncertain data is reviewed.",
					detail: "Do not silently guess when two rows may refer to different products; keep a review queue for ambiguous records.",
					points: [
						"Create a data dictionary",
						"Set duplicate-resolution rules",
						"Assign owners for catalog updates"
					]
				},
				{
					heading: "Choose a first operational workflow",
					body: "Pick a contained workflow such as receiving or stock counts. Build role-based entry, validation, and history around that task before expanding into forecasting or procurement automation.",
					detail: "A narrow release makes it possible to measure adoption and accuracy without interrupting every operation.",
					points: [
						"Start with one location or team",
						"Define alerts and exception handling",
						"Keep exports available during transition"
					]
				},
				{
					heading: "Cut over with reconciliation",
					body: "Run a test import, compare quantities and relationships, and confirm the new system supports real tasks. Set a cutover window and a fallback plan if critical discrepancies appear.",
					points: [
						"Reconcile samples and total quantities",
						"Train users and provide support contacts",
						"Review usage and correction patterns after launch"
					]
				}
			],
			actionTitle: "Make the move manageable",
			actionIntro: "A staged transition protects daily operations while the team builds confidence in the new source of truth.",
			actions: [
				{
					title: "Observe",
					text: "Watch how stock is received, moved, counted, and corrected."
				},
				{
					title: "Standardize",
					text: "Agree on product identifiers, units, and location rules."
				},
				{
					title: "Pilot",
					text: "Run one workflow and reconcile it before expanding."
				}
			],
			faqs: [{
				question: "Should spreadsheet access stop on launch day?",
				answer: "Plan a controlled cutover. Keep read-only access or an agreed fallback during the transition, but avoid competing editable sources that create conflicting records."
			}, {
				question: "Do all spreadsheet columns need to move into the new system?",
				answer: "No. Keep fields that support an actual workflow or reporting need. Archive obsolete notes and define a retention approach for historical data."
			}],
			service: {
				href: "/services/pos-inventory",
				label: "POS and inventory software"
			},
			related: [{
				href: "/blog/multi-location-inventory-system-planning",
				category: "Inventory",
				title: "Plan a multi-location inventory system"
			}, {
				href: "/blog/pos-software-discovery-checklist",
				category: "POS and inventory",
				title: "Define requirements for a POS system"
			}],
			ctaTitle: "Make stock data useful across the whole operation.",
			ctaText: "We can help inventory the current process, clean the data model, and pilot a reliable replacement workflow."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$44 = _sfc_main$44.setup;
_sfc_main$44.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/ReplaceInventorySpreadsheets.vue");
	return _sfc_setup$44 ? _sfc_setup$44(props, ctx) : void 0;
};
// resources/js/Pages/Blog/RoleBasedBusinessDashboardDevelopment.vue
var RoleBasedBusinessDashboardDevelopment_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$43 });
var _sfc_main$43 = {
	__name: "RoleBasedBusinessDashboardDevelopment",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "role-based-business-dashboard-development",
			category: "CRM and ERP",
			keyword: "custom business dashboard development",
			title: "Building Role-Based Dashboards for Business Teams",
			metaTitle: "Role-Based Business Dashboard Development | Infinicode System",
			metaDescription: "Design business dashboards with useful roles, trusted metrics, permissions, alerts, exports, and audit history.",
			excerpt: "Design useful dashboards with clear roles, metrics, permissions, alerts, exports, and audit history.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "A dashboard should help a person decide what to do next.",
			intro: "A collection of charts is not automatically useful. Good business dashboards show role-relevant measures, explain how they are calculated, and make it easy to investigate a problem without exposing data a user should not see.",
			visualTitle: "Make metrics actionable",
			visualSteps: [
				"Identify the decision",
				"Define trusted metrics",
				"Guide the next action"
			],
			takeaways: [
				{
					title: "Start with a decision",
					text: "Build each view around a question the user needs to answer."
				},
				{
					title: "Define metric meaning",
					text: "Show time period, source, filters, and update timing."
				},
				{
					title: "Respect access boundaries",
					text: "Apply permissions to both summaries and drill-down records."
				}
			],
			sections: [
				{
					heading: "Design around roles and decisions",
					body: "Interview the people who will use the dashboard and identify the decisions they make daily, weekly, or monthly. An executive overview, operations queue, and individual work view often need different levels of detail.",
					detail: "Avoid building one universal screen that overwhelms users with metrics unrelated to their responsibility.",
					points: [
						"Name the user roles and primary decisions",
						"Prioritize exceptions and required actions",
						"Confirm mobile and export needs"
					]
				},
				{
					heading: "Make every metric trustworthy",
					body: "Document how a measure is calculated, which records it includes, and when its source was last updated. Users need consistent definitions before they can compare results across teams.",
					detail: "If a metric depends on incomplete data or an assumption, label that limitation instead of presenting false precision.",
					points: [
						"Agree on formulas and time windows",
						"Display data freshness and filters",
						"Reconcile totals with source reports"
					]
				},
				{
					heading: "Protect data through the whole drill-down",
					body: "Dashboard permissions should be consistent from a summary tile through charts, exports, and underlying records. Do not rely on hiding a visual element as an access control.",
					detail: "Audit sensitive exports and make role changes effective across cached or saved views.",
					points: [
						"Apply server-side authorization",
						"Test with realistic role accounts",
						"Record sensitive access and exports"
					]
				},
				{
					heading: "Keep the interface focused and useful",
					body: "Use a clear hierarchy, readable contrast, and a small set of meaningful visual encodings. Alerts should explain why attention is needed and what action is available.",
					points: [
						"Provide an accessible table alternative",
						"Explain empty and error states",
						"Measure whether users complete intended tasks"
					]
				}
			],
			actionTitle: "Create a dashboard specification people can verify",
			actionIntro: "A short metric and role map is often enough to begin a useful prototype.",
			actions: [
				{
					title: "Decision",
					text: "Write the question each view should answer."
				},
				{
					title: "Definition",
					text: "Record each metric’s source, formula, and refresh timing."
				},
				{
					title: "Permission",
					text: "Specify visibility for summaries, records, and exports."
				}
			],
			faqs: [{
				question: "How many metrics should a dashboard contain?",
				answer: "Only enough to support the decisions of its audience. Start with the few measures that trigger action, then add detail when user feedback proves it is needed."
			}, {
				question: "Should dashboards update in real time?",
				answer: "Use the freshness users need for the decision. Some operational queues need near-real-time updates; planning and finance views may work well with scheduled refreshes."
			}],
			service: {
				href: "/services/custom-software",
				label: "Custom software development"
			},
			related: [{
				href: "/blog/erp-software-development-where-to-start",
				category: "CRM and ERP",
				title: "Choose the first ERP workflow"
			}, {
				href: "/blog/when-to-build-a-custom-crm",
				category: "CRM and ERP",
				title: "Decide when a custom CRM makes sense"
			}],
			ctaTitle: "Turn scattered reporting into clear decisions.",
			ctaText: "We can help define metric ownership, role access, and a dashboard prototype around your team’s real decisions."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$43 = _sfc_main$43.setup;
_sfc_main$43.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/RoleBasedBusinessDashboardDevelopment.vue");
	return _sfc_setup$43 ? _sfc_setup$43(props, ctx) : void 0;
};
// resources/js/Pages/Blog/ScalableMultiTenantSaasArchitecture.vue
var ScalableMultiTenantSaasArchitecture_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$42 });
var _sfc_main$42 = {
	__name: "ScalableMultiTenantSaasArchitecture",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "scalable-multi-tenant-saas-architecture",
			category: "SaaS and APIs",
			keyword: "SaaS product development",
			title: "What Makes a Scalable Multi-Tenant SaaS Architecture?",
			metaTitle: "Scalable Multi-Tenant SaaS Architecture | Infinicode System",
			metaDescription: "Review tenant isolation, roles, billing, observability, performance, deployment, and support decisions for SaaS architecture.",
			excerpt: "Review tenant isolation, roles, billing, observability, performance, deployment, and support decisions.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 8,
			leadTitle: "Scalability begins with safe boundaries and observable behavior.",
			intro: "A multi-tenant SaaS platform serves multiple customer organizations through shared application infrastructure. The architecture must protect each tenant’s data, support customer-specific behavior, and let the team operate the system as usage grows.",
			visualTitle: "Build a tenant-safe foundation",
			visualSteps: [
				"Define isolation boundaries",
				"Measure tenant workloads",
				"Operate with visibility"
			],
			takeaways: [
				{
					title: "Isolation is foundational",
					text: "Enforce tenant scope at every read, write, job, and file boundary."
				},
				{
					title: "Measure before scaling",
					text: "Observe workload and bottlenecks instead of overbuilding infrastructure."
				},
				{
					title: "Support needs context",
					text: "Give operators safe, auditable tools to diagnose tenant issues."
				}
			],
			sections: [
				{
					heading: "Choose an isolation model intentionally",
					body: "Shared tables, separate schemas, and separate databases have different operational and security trade-offs. Choose according to tenant size, regulatory constraints, recovery needs, and expected support model.",
					detail: "Whatever the model, enforce tenant identity in application services, background jobs, exports, and storage—not only in the user interface.",
					points: [
						"Define tenant creation and lifecycle",
						"Test cross-tenant access boundaries",
						"Plan data export, deletion, and restore"
					]
				},
				{
					heading: "Model roles, plans, and customer configuration",
					body: "Organizations need predictable membership, roles, and entitlements. Keep plan rules and tenant settings explicit so feature access does not become an inconsistent set of conditional checks.",
					detail: "Separate organization-level settings from user preferences and make changes auditable.",
					points: [
						"Define owner, admin, member, and support roles",
						"Specify billing and entitlement transitions",
						"Test invitation and membership changes"
					]
				},
				{
					heading: "Design for workload and noisy neighbors",
					body: "A busy tenant can affect shared queues, database connections, and response time. Track usage and isolate expensive operations where needed.",
					detail: "Begin with measurements and operational limits before adding complexity such as per-tenant infrastructure.",
					points: [
						"Monitor latency and queue depth by tenant",
						"Set sensible quotas and rate limits",
						"Use indexing and caching based on evidence"
					]
				},
				{
					heading: "Make operations and recovery tenant-aware",
					body: "Logging, metrics, support diagnostics, and backups should help operators identify which tenant is affected without exposing unrelated customer data.",
					points: [
						"Use tenant identifiers carefully in telemetry",
						"Test restore and incident procedures",
						"Provide tenant-scoped audit and support views"
					]
				}
			],
			actionTitle: "Review architecture through a tenant lens",
			actionIntro: "Check the boundaries that tend to be missed when an application first moves from one customer to many.",
			actions: [
				{
					title: "Data",
					text: "Can every query, file, export, and job prove its tenant scope?"
				},
				{
					title: "Capacity",
					text: "Can a single tenant overwhelm shared work or storage?"
				},
				{
					title: "Operations",
					text: "Can support investigate an issue without crossing customer boundaries?"
				}
			],
			faqs: [{
				question: "Do all SaaS products need a separate database per tenant?",
				answer: "No. The right model depends on isolation requirements, tenant scale, compliance, cost, and operational capability. A shared model can be safe when boundaries are enforced and tested."
			}, {
				question: "When should a SaaS platform add dedicated tenant infrastructure?",
				answer: "Consider it when measured workload, contractual isolation, or recovery requirements justify the additional cost and operating complexity."
			}],
			service: {
				href: "/services/saas-development",
				label: "SaaS product development"
			},
			related: [{
				href: "/blog/laravel-saas-development-features",
				category: "SaaS",
				title: "Features that affect a Laravel SaaS build"
			}, {
				href: "/blog/api-development-integration-planning",
				category: "APIs",
				title: "Plan business API integrations"
			}],
			ctaTitle: "Scale a SaaS product without losing tenant trust.",
			ctaText: "We can review your isolation model, operational signals, and product requirements before you commit to an architecture."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$42 = _sfc_main$42.setup;
_sfc_main$42.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/ScalableMultiTenantSaasArchitecture.vue");
	return _sfc_setup$42 ? _sfc_setup$42(props, ctx) : void 0;
};
// resources/js/Pages/Blog/WhenToBuildACustomCrm.vue
var WhenToBuildACustomCrm_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$41 });
var _sfc_main$41 = {
	__name: "WhenToBuildACustomCrm",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "when-to-build-a-custom-crm",
			category: "CRM and ERP",
			keyword: "custom CRM development",
			title: "When Should a Business Build a Custom CRM?",
			metaTitle: "When Should a Business Build a Custom CRM? | Infinicode System",
			metaDescription: "Use this decision framework to compare a custom CRM with packaged tools, spreadsheets, and process change.",
			excerpt: "A decision framework for teams that have outgrown spreadsheets or cannot fit their workflows into a packaged CRM.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Build custom when the workflow is a real advantage—not just a preference.",
			intro: "A custom CRM can fit unusual handoffs, data rules, and integrations, but it also means owning software over time. First determine whether the gap is caused by the tool, the process, or the way the team uses it.",
			visualTitle: "Choose the right CRM path",
			visualSteps: [
				"Find the workflow gap",
				"Compare viable options",
				"Prove value with one team"
			],
			takeaways: [
				{
					title: "Measure the friction",
					text: "Track duplicate entry, missed handoffs, reporting delays, and workarounds."
				},
				{
					title: "Check the packaged options",
					text: "Configuration or integration may solve the problem at less cost."
				},
				{
					title: "Build in phases",
					text: "Start with a high-value workflow and keep migration manageable."
				}
			],
			sections: [
				{
					heading: "Look for persistent workflow mismatch",
					body: "A custom CRM becomes worth exploring when core work repeatedly falls outside the packaged system: specialized approvals, cross-team ownership, complex records, or rules that change how a customer is served.",
					detail: "Interview the people doing the work and observe the process. A request for “more fields” may really be a request for better ownership, automation, or reporting.",
					points: [
						"List workarounds and their frequency",
						"Estimate re-entry and follow-up effort",
						"Identify failures that affect revenue or service quality"
					]
				},
				{
					heading: "Compare customization, integration, and custom build",
					body: "Before building from scratch, compare the cost and limits of configuring an existing CRM, connecting it to adjacent tools, and developing a focused custom workflow.",
					detail: "A hybrid approach is often practical: retain a standard system for common sales functions and build only the differentiated operational layer.",
					points: [
						"Compare recurring license and configuration costs",
						"Check available APIs and data export",
						"Include ownership and maintenance in total cost"
					]
				},
				{
					heading: "Define the first useful CRM release",
					body: "Choose one customer journey or team workflow. Model records, states, permissions, alerts, and reports around that path, then validate the design with the people who will use it.",
					detail: "Keep the first release narrow enough to pilot while preserving a clear route to future workflows and integrations.",
					points: [
						"Set a measurable adoption or cycle-time goal",
						"Define data migration and acceptance checks",
						"Plan a pilot with real users and feedback"
					]
				},
				{
					heading: "Plan for long-term ownership",
					body: "Custom CRM software must evolve with customer policies, integrations, and team structure. Budget for support, onboarding, access reviews, and regular product decisions.",
					detail: "The business should own its data, repositories, credentials, and deployment process—not depend on a single developer to make a safe change.",
					points: [
						"Name an internal product owner",
						"Document integrations and operational runbooks",
						"Review permissions and data retention periodically"
					]
				}
			],
			actionTitle: "Run a simple build-versus-buy review",
			actionIntro: "Use evidence from actual work instead of starting with a technology preference.",
			actions: [
				{
					title: "Quantify the problem",
					text: "Estimate time lost, errors, delayed decisions, and customer impact."
				},
				{
					title: "Test alternatives",
					text: "Prototype configuration or integration before committing to a full custom build."
				},
				{
					title: "Model ownership",
					text: "Compare implementation, support, migration, and change costs over time."
				}
			],
			faqs: [{
				question: "What is the clearest sign we need a custom CRM?",
				answer: "A repeated, costly workflow gap that materially affects service or operations and cannot be resolved through configuration or a practical integration."
			}, {
				question: "Can we replace spreadsheets without building a full CRM?",
				answer: "Yes. A focused internal application or CRM workflow can centralize records and ownership without recreating every feature of a large platform."
			}],
			service: {
				href: "/services/crm-erp-development",
				label: "Custom CRM and ERP development"
			},
			related: [{
				href: "/blog/custom-crm-vs-off-the-shelf-crm",
				category: "CRM and ERP",
				title: "Custom CRM vs off-the-shelf CRM"
			}, {
				href: "/blog/crm-workflow-mapping-before-development",
				category: "CRM and ERP",
				title: "Map CRM workflows before development"
			}],
			ctaTitle: "Find out whether custom software is the right move.",
			ctaText: "Bring one workflow that is slowing your team down. We can map the gap, compare options, and shape a practical first release."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$41 = _sfc_main$41.setup;
_sfc_main$41.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/WhenToBuildACustomCrm.vue");
	return _sfc_setup$41 ? _sfc_setup$41(props, ctx) : void 0;
};
// resources/js/Pages/Blog/WorkflowAutomationVsAiAssistant.vue
var WorkflowAutomationVsAiAssistant_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$40 });
var _sfc_main$40 = {
	__name: "WorkflowAutomationVsAiAssistant",
	__ssrInlineRender: true,
	setup(__props) {
		const article = {
			slug: "workflow-automation-vs-ai-assistant",
			category: "AI automation",
			keyword: "business process automation",
			title: "When to Use Workflow Automation Instead of a Custom AI Assistant",
			metaTitle: "Workflow Automation vs AI Assistant | Infinicode System",
			metaDescription: "Choose deterministic automation or AI assistance by task variability, risk, data quality, governance, and review needs.",
			excerpt: "Compare deterministic workflow automation with AI assistants using risk, variability, cost, governance, and escalation.",
			publishedAt: "2026-11-25",
			publishedLabel: "November 25, 2026",
			readTime: 7,
			leadTitle: "Use predictable rules for predictable tasks; use AI for useful ambiguity.",
			intro: "A custom AI assistant is not automatically an upgrade to workflow automation. Deterministic rules are easier to test when inputs and outcomes are known; AI can help interpret unstructured information but needs evaluation, safeguards, and review.",
			visualTitle: "Match method to task",
			visualSteps: [
				"Measure task variability",
				"Choose rules or AI",
				"Escalate uncertain cases"
			],
			takeaways: [
				{
					title: "Rules excel at consistency",
					text: "Approvals, thresholds, and known state changes are often best expressed explicitly."
				},
				{
					title: "AI helps interpret",
					text: "Use it for messy language, document content, and flexible retrieval."
				},
				{
					title: "A hybrid is common",
					text: "Let AI propose; use business rules and people to verify consequential actions."
				}
			],
			sections: [
				{
					heading: "Use deterministic automation for stable rules",
					body: "If a task follows a known sequence with clear conditions—such as routing by region, notifying an owner, or applying a validated threshold—regular workflow automation is usually easier to explain and test.",
					detail: "Keep rules visible to process owners so they can review changes and identify why an action happened.",
					points: [
						"Inputs and outcomes are structured",
						"Exceptions can be enumerated",
						"Consistency is more valuable than interpretation"
					]
				},
				{
					heading: "Use AI where interpretation creates value",
					body: "AI can classify varied requests, summarize long records, extract fields, or retrieve relevant knowledge from natural-language questions. These tasks benefit from flexible interpretation but can produce uncertain outputs.",
					detail: "Ground answers in approved data and display evidence so a user can confirm the result.",
					points: [
						"Inputs are unstructured or language-heavy",
						"A useful answer can be evaluated",
						"Uncertain cases can be escalated"
					]
				},
				{
					heading: "Compare risk, variability, and cost",
					body: "Consider how often inputs vary, what a wrong result costs, how much human review remains, and whether the system can explain its action. Model usage costs and latency alongside engineering.",
					detail: "Do not automate a weak process simply because AI is available; simplify and standardize first when possible.",
					points: [
						"Define error impact and confidence limits",
						"Estimate ongoing review effort",
						"Set privacy and retention boundaries"
					]
				},
				{
					heading: "Combine the approaches deliberately",
					body: "A robust design may use AI to propose an interpretation, deterministic rules to validate it, and a person to approve high-impact actions. Each boundary should be observable and testable.",
					points: [
						"Log the source and decision path",
						"Provide a manual override",
						"Re-evaluate quality as inputs change"
					]
				}
			],
			actionTitle: "Use a decision table before building",
			actionIntro: "Classify tasks by how structured they are and how much risk a wrong result creates.",
			actions: [
				{
					title: "Structured + low risk",
					text: "Begin with explicit rules and automated tests."
				},
				{
					title: "Unstructured + reviewable",
					text: "Prototype AI assistance with evidence and human correction."
				},
				{
					title: "High impact",
					text: "Keep approval and accountability with a qualified person."
				}
			],
			faqs: [{
				question: "Can AI replace a workflow engine?",
				answer: "AI can interpret inputs, but explicit workflow rules still provide reliable states, permissions, approvals, and auditability."
			}, {
				question: "How do we know if an AI assistant is worth the cost?",
				answer: "Measure total task time, review effort, error rate, latency, and model usage against the existing process using representative examples."
			}],
			service: {
				href: "/services/ai-automation",
				label: "AI automation and integration"
			},
			related: [{
				href: "/blog/ai-automation-use-cases-business-operations",
				category: "AI automation",
				title: "Practical AI automation use cases"
			}, {
				href: "/blog/add-ai-to-existing-laravel-application",
				category: "AI automation",
				title: "Add AI to an existing Laravel application"
			}],
			ctaTitle: "Choose a method that fits your workflow and risk.",
			ctaText: "We can help decide where simple rules are enough, where AI adds value, and where a person should remain in control."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$70, mergeProps({ article }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$40 = _sfc_main$40.setup;
_sfc_main$40.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Blog/WorkflowAutomationVsAiAssistant.vue");
	return _sfc_setup$40 ? _sfc_setup$40(props, ctx) : void 0;
};
// resources/js/Components/ui/PostCard.vue
var _sfc_main$39 = {
	__name: "PostCard",
	__ssrInlineRender: true,
	props: { post: {
		type: Object,
		required: true
	} },
	setup(__props) {
		function formatDate(iso) {
			if (!iso) return "";
			return new Date(iso).toLocaleDateString("en-US", {
				year: "numeric",
				month: "long",
				day: "numeric"
			});
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Link), mergeProps({
				href: `/blog/${__props.post.slug}`,
				class: "post-card"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="post-card__media" data-v-26ea87fb${_scopeId}><img${ssrRenderAttr("src", __props.post.image)}${ssrRenderAttr("alt", __props.post.title)} loading="lazy" data-v-26ea87fb${_scopeId}><!--[-->`);
						ssrRenderList(__props.post.categories?.length ? __props.post.categories : [__props.post.category], (category) => {
							_push(`<span class="post-card__cat badge" data-v-26ea87fb${_scopeId}>${ssrInterpolate(category)}</span>`);
						});
						_push(`<!--]-->`);
						if (__props.post.sample) _push(ssrRenderComponent(_sfc_main$77, { class: "post-card__flag" }, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`</div><div class="post-card__body" data-v-26ea87fb${_scopeId}><div class="post-card__meta" data-v-26ea87fb${_scopeId}><span data-v-26ea87fb${_scopeId}>${ssrInterpolate(formatDate(__props.post.date))}</span><span aria-hidden="true" data-v-26ea87fb${_scopeId}>·</span><span data-v-26ea87fb${_scopeId}>${ssrInterpolate(__props.post.readTime)} min read</span></div><h3 class="post-card__title" data-v-26ea87fb${_scopeId}>${ssrInterpolate(__props.post.title)}</h3><p class="post-card__excerpt" data-v-26ea87fb${_scopeId}>${ssrInterpolate(__props.post.excerpt)}</p><div class="post-card__foot" data-v-26ea87fb${_scopeId}><span class="post-card__author" data-v-26ea87fb${_scopeId}>${ssrInterpolate(__props.post.author)}</span><span class="link-arrow post-card__more" data-v-26ea87fb${_scopeId}>Read `);
						_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
						_push(`</span></div></div>`);
					} else return [createVNode("div", { class: "post-card__media" }, [
						createVNode("img", {
							src: __props.post.image,
							alt: __props.post.title,
							loading: "lazy"
						}, null, 8, ["src", "alt"]),
						(openBlock(true), createBlock(Fragment, null, renderList(__props.post.categories?.length ? __props.post.categories : [__props.post.category], (category) => {
							return openBlock(), createBlock("span", {
								key: category,
								class: "post-card__cat badge"
							}, toDisplayString(category), 1);
						}), 128)),
						__props.post.sample ? (openBlock(), createBlock(_sfc_main$77, {
							key: 0,
							class: "post-card__flag"
						})) : createCommentVNode("", true)
					]), createVNode("div", { class: "post-card__body" }, [
						createVNode("div", { class: "post-card__meta" }, [
							createVNode("span", null, toDisplayString(formatDate(__props.post.date)), 1),
							createVNode("span", { "aria-hidden": "true" }, "·"),
							createVNode("span", null, toDisplayString(__props.post.readTime) + " min read", 1)
						]),
						createVNode("h3", { class: "post-card__title" }, toDisplayString(__props.post.title), 1),
						createVNode("p", { class: "post-card__excerpt" }, toDisplayString(__props.post.excerpt), 1),
						createVNode("div", { class: "post-card__foot" }, [createVNode("span", { class: "post-card__author" }, toDisplayString(__props.post.author), 1), createVNode("span", { class: "link-arrow post-card__more" }, [createTextVNode("Read "), createVNode(_sfc_main$79, { name: "arrow-right" })])])
					])];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$39 = _sfc_main$39.setup;
_sfc_main$39.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/PostCard.vue");
	return _sfc_setup$39 ? _sfc_setup$39(props, ctx) : void 0;
};
var PostCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$39, [["__scopeId", "data-v-26ea87fb"]]);
// resources/js/Components/ui/NotFoundInline.vue
var _sfc_main$38 = {
	__name: "NotFoundInline",
	__ssrInlineRender: true,
	props: {
		title: {
			type: String,
			default: "We couldn’t find that page"
		},
		text: {
			type: String,
			default: "It may have moved or never existed. Use the link below to get back on track."
		},
		backTo: {
			type: [String, Object],
			default: "/"
		},
		backLabel: {
			type: String,
			default: "Go back"
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "detail-missing" }, _attrs))} data-v-c6eae53a><div class="container container--narrow" data-v-c6eae53a><div${ssrRenderAttrs(mergeProps({ class: "detail-missing__inner" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-c6eae53a><span class="icon-tile" data-v-c6eae53a>`);
			_push(ssrRenderComponent(_sfc_main$79, { name: "search" }, null, _parent));
			_push(`</span><h1 class="h2 balance" data-v-c6eae53a>${ssrInterpolate(__props.title)}</h1><p class="detail-missing__text" data-v-c6eae53a>${ssrInterpolate(__props.text)}</p><div class="btn-group detail-missing__actions" data-v-c6eae53a>`);
			_push(ssrRenderComponent(unref(Link), {
				href: __props.backTo,
				class: "btn btn--primary"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-left",
							size: 18
						}, null, _parent, _scopeId));
						_push(` ${ssrInterpolate(__props.backLabel)}`);
					} else return [createVNode(_sfc_main$79, {
						name: "arrow-left",
						size: 18
					}), createTextVNode(" " + toDisplayString(__props.backLabel), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				href: "/contact",
				class: "btn btn--ghost"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Contact Us`);
					else return [createTextVNode("Contact Us")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div></section>`);
		};
	}
};
var _sfc_setup$38 = _sfc_main$38.setup;
_sfc_main$38.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/NotFoundInline.vue");
	return _sfc_setup$38 ? _sfc_setup$38(props, ctx) : void 0;
};
var NotFoundInline_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$38, [["__scopeId", "data-v-c6eae53a"]]);
// resources/js/Pages/BlogPostView.vue
var BlogPostView_exports = /* @__PURE__ */ __exportAll({ default: () => BlogPostView_default });
var _sfc_main$37 = {
	__name: "BlogPostView",
	__ssrInlineRender: true,
	props: {
		post: {
			type: Object,
			default: null
		},
		relatedPosts: {
			type: Array,
			default: () => []
		},
		slug: {
			type: String,
			default: ""
		}
	},
	setup(__props) {
		const props = __props;
		function formatDate(iso) {
			if (!iso) return "";
			return new Date(iso).toLocaleDateString("en-US", {
				year: "numeric",
				month: "long",
				day: "numeric"
			});
		}
		const post = computed(() => props.post);
		const related = computed(() => props.relatedPosts);
		const authorInitials = computed(() => (post.value?.author || "?").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase());
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			if (!post.value) _push(ssrRenderComponent(NotFoundInline_default, mergeProps({
				title: "That article doesnâ€™t exist",
				text: "We couldnâ€™t find the article you were looking for. Head back to the blog to keep reading.",
				"back-to": "/blog",
				"back-label": "The Blog"
			}, _attrs), null, _parent));
			else {
				_push(`<article${ssrRenderAttrs(mergeProps({ class: "post" }, _attrs))} data-v-bc6c26dc>`);
				_push(ssrRenderComponent(unref(Head), { title: post.value.metaTitle || post.value.title }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<meta head-key="description" name="description"${ssrRenderAttr("content", post.value.metaDescription || post.value.excerpt)} data-v-bc6c26dc${_scopeId}>`);
						else return [createVNode("meta", {
							"head-key": "description",
							name: "description",
							content: post.value.metaDescription || post.value.excerpt
						}, null, 8, ["content"])];
					}),
					_: 1
				}, _parent));
				_push(`<header class="post-head" data-v-bc6c26dc><div class="bg-grid" aria-hidden="true" data-v-bc6c26dc></div><div class="container container--narrow" data-v-bc6c26dc><nav${ssrRenderAttrs(mergeProps({
					class: "breadcrumbs",
					"aria-label": "Breadcrumb"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-bc6c26dc>`);
				_push(ssrRenderComponent(unref(Link), { href: "/" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Home`);
						else return [createTextVNode("Home")];
					}),
					_: 1
				}, _parent));
				_push(`<span class="sep" data-v-bc6c26dc>/</span>`);
				_push(ssrRenderComponent(unref(Link), { href: "/blog" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Blog`);
						else return [createTextVNode("Blog")];
					}),
					_: 1
				}, _parent));
				_push(`<span class="sep" data-v-bc6c26dc>/</span><span aria-current="page" data-v-bc6c26dc>${ssrInterpolate(post.value.title)}</span></nav><div${ssrRenderAttrs(mergeProps({ class: "post-head__meta" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-bc6c26dc>`);
				_push(ssrRenderComponent(unref(Link), {
					href: `/blog?category=${encodeURIComponent(post.value.category)}`,
					class: "badge"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate((post.value.categories?.length ? post.value.categories : [post.value.category]).join(", "))}`);
						else return [createTextVNode(toDisplayString((post.value.categories?.length ? post.value.categories : [post.value.category]).join(", ")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</div><h1${ssrRenderAttrs(mergeProps({ class: "display post-head__title" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-bc6c26dc>${ssrInterpolate(post.value.title)}</h1><p${ssrRenderAttrs(mergeProps({ class: "lead post-head__excerpt" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-bc6c26dc>${ssrInterpolate(post.value.excerpt)}</p><div${ssrRenderAttrs(mergeProps({ class: "post-head__byline" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 180)))} data-v-bc6c26dc><span class="post-head__avatar" aria-hidden="true" data-v-bc6c26dc>${ssrInterpolate(authorInitials.value)}</span><div class="post-head__byline-text" data-v-bc6c26dc><span class="post-head__author" data-v-bc6c26dc>${ssrInterpolate(post.value.author)}</span><span class="post-head__sub" data-v-bc6c26dc>${ssrInterpolate(post.value.authorRole)} Â· ${ssrInterpolate(formatDate(post.value.date))} Â· ${ssrInterpolate(post.value.readTime)} min read </span></div></div></div></header><div class="container container--narrow" data-v-bc6c26dc><div${ssrRenderAttrs(mergeProps({ class: "post-media" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-bc6c26dc><img${ssrRenderAttr("src", post.value.image)}${ssrRenderAttr("alt", post.value.title)} data-v-bc6c26dc></div></div><div class="container container--narrow" data-v-bc6c26dc><div class="post-body" data-v-bc6c26dc>`);
				if (post.value.bodyHtml) _push(`<div class="post-body__rich" data-v-bc6c26dc>${post.value.bodyHtml ?? ""}</div>`);
				else {
					_push(`<!--[-->`);
					ssrRenderList(post.value.body, (block, i) => {
						_push(`<!--[-->`);
						if (block.type === "p") _push(`<p${ssrRenderAttrs(mergeProps({ class: "post-body__p" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-bc6c26dc>${ssrInterpolate(block.text)}</p>`);
						else if (block.type === "h2") _push(`<h2${ssrRenderAttrs(mergeProps({ class: "post-body__h2" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-bc6c26dc>${ssrInterpolate(block.text)}</h2>`);
						else if (block.type === "ul") {
							_push(`<ul${ssrRenderAttrs(mergeProps({ class: "post-body__ul" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-bc6c26dc><!--[-->`);
							ssrRenderList(block.items, (item, j) => {
								_push(`<li data-v-bc6c26dc>`);
								_push(ssrRenderComponent(_sfc_main$79, {
									name: "check",
									size: 18
								}, null, _parent));
								_push(` ${ssrInterpolate(item)}</li>`);
							});
							_push(`<!--]--></ul>`);
						} else if (block.type === "quote") {
							_push(`<blockquote${ssrRenderAttrs(mergeProps({ class: "post-body__quote" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-bc6c26dc>`);
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "quote",
								size: 28
							}, null, _parent));
							_push(`<p data-v-bc6c26dc>${ssrInterpolate(block.text)}</p></blockquote>`);
						} else _push(`<!---->`);
						_push(`<!--]-->`);
					});
					_push(`<!--]-->`);
				}
				_push(`</div><div class="post-foot" data-v-bc6c26dc><div${ssrRenderAttrs(mergeProps({ class: "post-author card" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-bc6c26dc><span class="post-author__avatar" aria-hidden="true" data-v-bc6c26dc>${ssrInterpolate(authorInitials.value)}</span><div data-v-bc6c26dc><span class="post-author__label" data-v-bc6c26dc>Written by</span><h3 class="post-author__name" data-v-bc6c26dc>${ssrInterpolate(post.value.author)}</h3><p class="post-author__role" data-v-bc6c26dc>${ssrInterpolate(post.value.authorRole)} Â· CodeWire Solutions</p></div></div>`);
				_push(ssrRenderComponent(unref(Link), {
					href: "/blog",
					class: "link-arrow post-foot__back"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "arrow-left",
								size: 18
							}, null, _parent, _scopeId));
							_push(` All articles `);
						} else return [createVNode(_sfc_main$79, {
							name: "arrow-left",
							size: 18
						}), createTextVNode(" All articles ")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div>`);
				if (related.value.length) {
					_push(`<section class="section surface-elev" data-v-bc6c26dc><div class="container" data-v-bc6c26dc>`);
					_push(ssrRenderComponent(_sfc_main$78, {
						eyebrow: "Keep reading",
						title: "Related articles"
					}, null, _parent));
					_push(`<div class="grid grid-3" data-v-bc6c26dc><!--[-->`);
					ssrRenderList(related.value, (p, i) => {
						_push(ssrRenderComponent(PostCard_default, mergeProps({
							key: p.slug,
							post: p
						}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)), null, _parent));
					});
					_push(`<!--]--></div></div></section>`);
				} else _push(`<!---->`);
				_push(ssrRenderComponent(CtaBand_default, {
					eyebrow: "Have a project in mind?",
					title: "Letâ€™s turn the idea into something real",
					text: "Reading about it is a good start. Talking it through is better â€” book a free consultation and weâ€™ll help you scope it.",
					"primary-label": "Get a Free Consultation",
					"primary-to": "/consultation",
					"secondary-label": "Explore Services",
					"secondary-to": "/services"
				}, null, _parent));
				_push(`</article>`);
			}
		};
	}
};
var _sfc_setup$37 = _sfc_main$37.setup;
_sfc_main$37.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/BlogPostView.vue");
	return _sfc_setup$37 ? _sfc_setup$37(props, ctx) : void 0;
};
var BlogPostView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$37, [["__scopeId", "data-v-bc6c26dc"]]);
// resources/js/Pages/BlogView.vue
var BlogView_exports = /* @__PURE__ */ __exportAll({ default: () => BlogView_default });
var _sfc_main$36 = {
	__name: "BlogView",
	__ssrInlineRender: true,
	props: {
		posts: {
			type: Array,
			default: () => []
		},
		blogCategories: {
			type: Array,
			default: () => []
		},
		featuredPost: {
			type: Object,
			default: null
		}
	},
	setup(__props) {
		function formatDate(iso) {
			if (!iso) return "";
			return new Date(iso).toLocaleDateString("en-US", {
				year: "numeric",
				month: "long",
				day: "numeric"
			});
		}
		const query = ref("");
		const activeCat = ref("All");
		const newsletterEmail = ref("");
		const subscribed = ref(false);
		const showFeatured = computed(() => Boolean(__props.featuredPost) && !query.value && activeCat.value === "All");
		const matched = computed(() => {
			const q = query.value.toLowerCase();
			return __props.posts.filter((p) => {
				const postCategories = p.categories?.length ? p.categories : [p.category];
				const catOk = activeCat.value === "All" || postCategories.includes(activeCat.value);
				const qOk = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || postCategories.some((category) => category.toLowerCase().includes(q));
				return catOk && qOk;
			});
		});
		const visiblePosts = computed(() => showFeatured.value ? matched.value.filter((p) => p.slug !== __props.featuredPost.slug) : matched.value);
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "blog-page" }, _attrs))} data-v-71546cbc><section class="page-hero page-hero--compact" data-v-71546cbc><div class="bg-grid" aria-hidden="true" data-v-71546cbc></div><div class="container" data-v-71546cbc><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-71546cbc>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-71546cbc>/</span><span aria-current="page" data-v-71546cbc>Blog</span></nav><div class="page-hero__inner" data-v-71546cbc><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-71546cbc>Insights &amp; <span class="text-accent" data-v-71546cbc>ideas</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-71546cbc> Practical thinking on building, shipping and scaling software — plus lessons from the CodeWire Academy classroom. Written by our own engineers. </p></div></div></section><section class="section section--flush-top" data-v-71546cbc><div class="container" data-v-71546cbc>`);
			if (showFeatured.value) _push(ssrRenderComponent(unref(Link), mergeProps({
				to: `/blog/${__props.featuredPost.slug}`,
				class: "feature-post"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="feature-post__media" data-v-71546cbc${_scopeId}><img${ssrRenderAttr("src", __props.featuredPost.image)}${ssrRenderAttr("alt", __props.featuredPost.title)} loading="lazy" data-v-71546cbc${_scopeId}></div><div class="feature-post__body" data-v-71546cbc${_scopeId}><div class="feature-post__badges" data-v-71546cbc${_scopeId}><span class="badge" data-v-71546cbc${_scopeId}>Featured</span><span class="tag" data-v-71546cbc${_scopeId}>${ssrInterpolate(__props.featuredPost.category)}</span></div><h2 class="h2 feature-post__title balance" data-v-71546cbc${_scopeId}>${ssrInterpolate(__props.featuredPost.title)}</h2><p class="feature-post__excerpt" data-v-71546cbc${_scopeId}>${ssrInterpolate(__props.featuredPost.excerpt)}</p><div class="feature-post__meta" data-v-71546cbc${_scopeId}><span data-v-71546cbc${_scopeId}>${ssrInterpolate(__props.featuredPost.author)}</span><span aria-hidden="true" data-v-71546cbc${_scopeId}>Â·</span><span data-v-71546cbc${_scopeId}>${ssrInterpolate(formatDate(__props.featuredPost.date))}</span><span aria-hidden="true" data-v-71546cbc${_scopeId}>Â·</span><span data-v-71546cbc${_scopeId}>${ssrInterpolate(__props.featuredPost.readTime)} min read</span></div><span class="link-arrow feature-post__cta" data-v-71546cbc${_scopeId}>Read article `);
						_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
						_push(`</span></div>`);
					} else return [createVNode("div", { class: "feature-post__media" }, [createVNode("img", {
						src: __props.featuredPost.image,
						alt: __props.featuredPost.title,
						loading: "lazy"
					}, null, 8, ["src", "alt"])]), createVNode("div", { class: "feature-post__body" }, [
						createVNode("div", { class: "feature-post__badges" }, [createVNode("span", { class: "badge" }, "Featured"), createVNode("span", { class: "tag" }, toDisplayString(__props.featuredPost.category), 1)]),
						createVNode("h2", { class: "h2 feature-post__title balance" }, toDisplayString(__props.featuredPost.title), 1),
						createVNode("p", { class: "feature-post__excerpt" }, toDisplayString(__props.featuredPost.excerpt), 1),
						createVNode("div", { class: "feature-post__meta" }, [
							createVNode("span", null, toDisplayString(__props.featuredPost.author), 1),
							createVNode("span", { "aria-hidden": "true" }, "Â·"),
							createVNode("span", null, toDisplayString(formatDate(__props.featuredPost.date)), 1),
							createVNode("span", { "aria-hidden": "true" }, "Â·"),
							createVNode("span", null, toDisplayString(__props.featuredPost.readTime) + " min read", 1)
						]),
						createVNode("span", { class: "link-arrow feature-post__cta" }, [createTextVNode("Read article "), createVNode(_sfc_main$79, { name: "arrow-right" })])
					])];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "blog-controls" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-71546cbc><div class="blog-search" data-v-71546cbc>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "search",
				size: 18
			}, null, _parent));
			_push(`<input${ssrRenderAttr("value", query.value)} type="search" class="input blog-search__input" placeholder="Search articlesâ€¦" aria-label="Search articles" data-v-71546cbc></div><div class="blog-cats" role="tablist" aria-label="Filter by category" data-v-71546cbc><!--[-->`);
			ssrRenderList(__props.blogCategories, (cat) => {
				_push(`<button class="${ssrRenderClass([{ "filter-chip--active": activeCat.value === cat }, "filter-chip"])}" role="tab"${ssrRenderAttr("aria-selected", activeCat.value === cat)} data-v-71546cbc>${ssrInterpolate(cat)}</button>`);
			});
			_push(`<!--]--></div></div>`);
			if (visiblePosts.value.length) {
				_push(`<div class="grid grid-3 blog-grid" data-v-71546cbc><!--[-->`);
				ssrRenderList(visiblePosts.value, (post, i) => {
					_push(ssrRenderComponent(PostCard_default, mergeProps({
						key: post.slug,
						post
					}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)), null, _parent));
				});
				_push(`<!--]--></div>`);
			} else {
				_push(`<div class="blog-empty" data-v-71546cbc><span class="icon-tile" data-v-71546cbc>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: "search" }, null, _parent));
				_push(`</span><h3 data-v-71546cbc>No articles found</h3><p data-v-71546cbc>Try a different keyword or category.</p><button class="btn btn--ghost btn--sm" data-v-71546cbc>Clear filters</button></div>`);
			}
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "blog-news" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-71546cbc><div class="blog-news__glow bg-glow" aria-hidden="true" data-v-71546cbc></div><div class="blog-news__content" data-v-71546cbc><p class="eyebrow" data-v-71546cbc>Newsletter</p><h2 class="h3 balance" data-v-71546cbc>Get new articles in your inbox</h2><p class="muted" data-v-71546cbc>Occasional, practical and no spam. Unsubscribe anytime.</p></div><form class="blog-news__form" data-v-71546cbc><div class="blog-news__input" data-v-71546cbc><label class="sr-only" for="blog-email" data-v-71546cbc>Email address</label><input id="blog-email"${ssrRenderAttr("value", newsletterEmail.value)} type="email" class="input" placeholder="you@company.com" required data-v-71546cbc><button type="submit" class="btn btn--primary" data-v-71546cbc>Subscribe</button></div>`);
			if (subscribed.value) {
				_push(`<p class="blog-news__ok" data-v-71546cbc>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "check-circle",
					size: 16
				}, null, _parent));
				_push(` Thanks â€” youâ€™re on the list.</p>`);
			} else _push(`<!---->`);
			_push(`</form></div></div></section></div>`);
		};
	}
};
var _sfc_setup$36 = _sfc_main$36.setup;
_sfc_main$36.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/BlogView.vue");
	return _sfc_setup$36 ? _sfc_setup$36(props, ctx) : void 0;
};
var BlogView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$36, [["__scopeId", "data-v-71546cbc"]]);
// resources/js/Pages/CareersView.vue
var CareersView_exports = /* @__PURE__ */ __exportAll({ default: () => CareersView_default });
var _sfc_main$35 = {
	__name: "CareersView",
	__ssrInlineRender: true,
	setup(__props) {
		const page = usePage();
		const contact = page.props.site.contact;
		page.props.site.company;
		const perks = [
			{
				icon: "code",
				title: "Real, modern work",
				text: "Ship production software on a current stack — no legacy drudgery or throwaway projects."
			},
			{
				icon: "globe",
				title: "Remote-friendly",
				text: "Work where you do your best thinking, with flexible hours built around real life."
			},
			{
				icon: "trending-up",
				title: "Room to grow",
				text: "Mentorship from senior engineers and genuine ownership of what you build."
			},
			{
				icon: "users",
				title: "Small, senior team",
				text: "Your voice matters here. Fewer layers, faster decisions, more impact."
			},
			{
				icon: "sparkles",
				title: "Always learning",
				text: "We make time to explore new tools and level up together, not just deliver."
			},
			{
				icon: "shield-check",
				title: "Honest culture",
				text: "Clear expectations, respectful feedback and no surprises — with each other or clients."
			}
		];
		const roles = [
			"Frontend Developer",
			"Backend Developer",
			"Full-Stack Developer",
			"Mobile Developer",
			"UI/UX Designer",
			"QA Engineer",
			"DevOps Engineer",
			"Academy Instructor",
			"Internship",
			"Other"
		];
		const cvMailto = `mailto:${contact.email}?subject=${encodeURIComponent("CV / Application — CodeWire Solutions")}`;
		const form = reactive({
			name: "",
			email: "",
			role: "",
			link: "",
			message: "",
			website: ""
		});
		const errors = reactive({});
		const submitting = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "careers-page" }, _attrs))} data-v-be7f2de4><section class="page-hero" data-v-be7f2de4><div class="bg-grid" aria-hidden="true" data-v-be7f2de4></div><div class="container" data-v-be7f2de4><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-be7f2de4>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-be7f2de4>/</span><span aria-current="page" data-v-be7f2de4>Careers</span></nav><div class="page-hero__inner" data-v-be7f2de4><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-be7f2de4>Build your career at <span class="text-accent" data-v-be7f2de4>CodeWire</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-be7f2de4> We’re a small, senior team that ships real products and invests in people. If you care about craft, ownership and doing honest work — we’d love to meet you. </p></div></div></section><section class="section" data-v-be7f2de4><div class="container" data-v-be7f2de4>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: "Life at CodeWire",
				title: "Work that respects your time and growth"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` No bureaucracy, no busywork — just meaningful projects, modern tools and room to grow. `);
					else return [createTextVNode(" No bureaucracy, no busywork — just meaningful projects, modern tools and room to grow. ")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-3" data-v-be7f2de4><!--[-->`);
			ssrRenderList(perks, (p, i) => {
				_push(`<article${ssrRenderAttrs(mergeProps({
					key: p.title,
					class: "card perk"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))} data-v-be7f2de4><span class="icon-tile" data-v-be7f2de4>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: p.icon }, null, _parent));
				_push(`</span><h3 class="perk__title" data-v-be7f2de4>${ssrInterpolate(p.title)}</h3><p class="perk__text" data-v-be7f2de4>${ssrInterpolate(p.text)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section class="section surface-elev" data-v-be7f2de4><div class="container container--narrow" data-v-be7f2de4><div${ssrRenderAttrs(mergeProps({ class: "roles-empty" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-be7f2de4><span class="badge badge--outline" data-v-be7f2de4>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "briefcase",
				size: 14
			}, null, _parent));
			_push(` Open positions</span><h2 class="h2 balance roles-empty__title" data-v-be7f2de4>No open positions right now — but talent always gets a look</h2><p class="roles-empty__text" data-v-be7f2de4> We hire when the right person appears, not just when a role is posted. Send us your CV and a note about what you do best, and we’ll reach out when there’s a fit. </p><div class="btn-group roles-empty__actions" data-v-be7f2de4><a href="#apply" class="btn btn--primary" data-v-be7f2de4>Send Us Your CV `);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "arrow-right",
				class: "icon-arrow"
			}, null, _parent));
			_push(`</a><a${ssrRenderAttr("href", cvMailto)} class="btn btn--ghost" data-v-be7f2de4>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "mail",
				size: 18
			}, null, _parent));
			_push(` Email Your CV</a></div></div></div></section><section id="apply" class="section application" data-v-be7f2de4><div class="container container--narrow" data-v-be7f2de4>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				center: "",
				eyebrow: "Open application",
				title: "Introduce yourself"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Tell us a little about you. Add a link to your CV, portfolio or GitHub — or email the file directly and we’ll match it to your application. `);
					else return [createTextVNode(" Tell us a little about you. Add a link to your CV, portfolio or GitHub — or email the file directly and we’ll match it to your application. ")];
				}),
				_: 1
			}, _parent));
			_push(`<form${ssrRenderAttrs(mergeProps({
				class: "application__form card",
				novalidate: ""
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-be7f2de4><div class="application__row" data-v-be7f2de4><div class="field" data-v-be7f2de4><label for="c-name" data-v-be7f2de4>Full name <span class="req" data-v-be7f2de4>*</span></label><input id="c-name"${ssrRenderAttr("value", form.name)} type="text" class="${ssrRenderClass([{ "is-error": errors.name }, "input"])}" autocomplete="name" data-v-be7f2de4>`);
			if (errors.name) _push(`<span class="field-error" data-v-be7f2de4>${ssrInterpolate(errors.name)}</span>`);
			else _push(`<!---->`);
			_push(`</div><div class="field" data-v-be7f2de4><label for="c-email" data-v-be7f2de4>Email <span class="req" data-v-be7f2de4>*</span></label><input id="c-email"${ssrRenderAttr("value", form.email)} type="email" class="${ssrRenderClass([{ "is-error": errors.email }, "input"])}" autocomplete="email" data-v-be7f2de4>`);
			if (errors.email) _push(`<span class="field-error" data-v-be7f2de4>${ssrInterpolate(errors.email)}</span>`);
			else _push(`<!---->`);
			_push(`</div></div><div class="application__row" data-v-be7f2de4><div class="field" data-v-be7f2de4><label for="c-role" data-v-be7f2de4>Role you’re interested in <span class="req" data-v-be7f2de4>*</span></label><select id="c-role" class="${ssrRenderClass([{ "is-error": errors.role }, "select"])}" data-v-be7f2de4><option value="" disabled data-v-be7f2de4${ssrIncludeBooleanAttr(Array.isArray(form.role) ? ssrLooseContain(form.role, "") : ssrLooseEqual(form.role, "")) ? " selected" : ""}>Select a role…</option><!--[-->`);
			ssrRenderList(roles, (r) => {
				_push(`<option${ssrRenderAttr("value", r)} data-v-be7f2de4${ssrIncludeBooleanAttr(Array.isArray(form.role) ? ssrLooseContain(form.role, r) : ssrLooseEqual(form.role, r)) ? " selected" : ""}>${ssrInterpolate(r)}</option>`);
			});
			_push(`<!--]--></select>`);
			if (errors.role) _push(`<span class="field-error" data-v-be7f2de4>${ssrInterpolate(errors.role)}</span>`);
			else _push(`<!---->`);
			_push(`</div><div class="field" data-v-be7f2de4><label for="c-link" data-v-be7f2de4>Portfolio / CV / GitHub link <span class="opt" data-v-be7f2de4>(optional)</span></label><input id="c-link"${ssrRenderAttr("value", form.link)} type="url" class="input" placeholder="https://…" data-v-be7f2de4></div></div><div class="field" data-v-be7f2de4><label for="c-msg" data-v-be7f2de4>Tell us about yourself <span class="req" data-v-be7f2de4>*</span></label><textarea id="c-msg" class="${ssrRenderClass([{ "is-error": errors.message }, "textarea"])}" placeholder="What you do, what you’re great at, and what you’re looking for…" data-v-be7f2de4>${ssrInterpolate(form.message)}</textarea>`);
			if (errors.message) _push(`<span class="field-error" data-v-be7f2de4>${ssrInterpolate(errors.message)}</span>`);
			else _push(`<!---->`);
			_push(`</div><input${ssrRenderAttr("value", form.website)} class="application__hp" tabindex="-1" autocomplete="off" aria-hidden="true" data-v-be7f2de4><button type="submit" class="btn btn--primary btn--lg btn--block"${ssrIncludeBooleanAttr(submitting.value) ? " disabled" : ""} data-v-be7f2de4>`);
			if (submitting.value) _push(`<!--[--><span class="spinner" data-v-be7f2de4></span> Sending…<!--]-->`);
			else {
				_push(`<!--[-->Submit Application `);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "send",
					size: 18
				}, null, _parent));
				_push(`<!--]-->`);
			}
			_push(`</button><p class="application__note" data-v-be7f2de4>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "mail",
				size: 14
			}, null, _parent));
			_push(` To attach a CV file, email it to <a${ssrRenderAttr("href", cvMailto)} data-v-be7f2de4>${ssrInterpolate(unref(contact).email)}</a> after submitting. </p></form></div></section></div>`);
		};
	}
};
var _sfc_setup$35 = _sfc_main$35.setup;
_sfc_main$35.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/CareersView.vue");
	return _sfc_setup$35 ? _sfc_setup$35(props, ctx) : void 0;
};
var CareersView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$35, [["__scopeId", "data-v-be7f2de4"]]);
// resources/js/consent.js
/**
* Minimal, reusable cookie-consent store.
*
* The choice is kept in a first-party cookie so that Laravel can read it too
* (see App\Support\MarketingConsent). Nothing here stores personal data - just
* the visitor's own preference.
*/
var CONSENT_COOKIE = "cw_consent";
function readCookie(name) {
	const match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
	return match ? decodeURIComponent(match[1]) : null;
}
/**
* The stored choice, or null when the visitor has not decided yet.
* @returns {Consent|null}
*/
function getConsent() {
	const raw = readCookie(CONSENT_COOKIE);
	if (!raw) return null;
	try {
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return null;
		return {
			necessary: true,
			marketing: parsed.marketing === true,
			ts: parsed.ts || 0
		};
	} catch {
		return null;
	}
}
/** Has the visitor made a choice at all? */
function hasDecided() {
	return getConsent() !== null;
}
/**
* Is marketing tracking allowed right now?
* When the app is configured not to require consent, this is always true.
*/
function marketingAllowed() {
	if (window.__META_REQUIRE_CONSENT__ === false) return true;
	return getConsent()?.marketing === true;
}
// resources/js/meta-pixel.js
/** Is a pixel id configured for this site? */
function configured() {
	return typeof window.__META_PIXEL_ID__ === "string" && window.__META_PIXEL_ID__ !== "";
}
/** May we track right now? */
function trackingEnabled() {
	return configured() && marketingAllowed();
}
/** Load + init the pixel on first use. */
function ensureLoaded() {
	if (!trackingEnabled()) return false;
	if (typeof window.__loadMetaPixel__ === "function") window.__loadMetaPixel__();
	return typeof window.fbq === "function";
}
/**
* Low-level tracker. `eventId` is the Pixel/CAPI deduplication key.
* @param {string} eventName
* @param {object} [params]
* @param {string} [eventId]
*/
function track(eventName, params = {}, eventId = void 0) {
	if (!ensureLoaded()) return false;
	const options = eventId ? { eventID: eventId } : {};
	window.fbq("track", eventName, params, options);
	return true;
}
/** Service / portfolio detail pages. */
function trackViewContent({ contentName, contentType, contentIds } = {}) {
	track("ViewContent", Object.fromEntries(Object.entries({
		content_name: contentName,
		content_type: contentType,
		content_ids: contentIds
	}).filter(([, v]) => v !== void 0 && v !== null && v !== "")));
}
// resources/js/Pages/ConsultationView.vue
var ConsultationView_exports = /* @__PURE__ */ __exportAll({ default: () => ConsultationView_default });
var _sfc_main$34 = {
	__name: "ConsultationView",
	__ssrInlineRender: true,
	props: { services: {
		type: Array,
		default: () => []
	} },
	setup(__props) {
		const services = __props.services;
		const page = usePage();
		const contact = page.props.site.contact;
		page.props.site.company;
		const steps = [
			{
				title: "Tell us about it",
				text: "Share your goals, timeline and any constraints using the form."
			},
			{
				title: "We reply within a business day",
				text: "With initial thoughts and a proposed time to talk."
			},
			{
				title: "A free call",
				text: "No cost and no obligation — just an honest conversation about your project."
			},
			{
				title: "A clear next step",
				text: "We follow up with scope, approach and a transparent estimate."
			}
		];
		const timeSlots = [
			"Morning (9:00 AM – 12:00 PM)",
			"Afternoon (12:00 PM – 3:00 PM)",
			"Late afternoon (3:00 PM – 6:00 PM)"
		];
		const methods = [
			"Email",
			"Phone call",
			"WhatsApp",
			"Video call"
		];
		const form = reactive({
			name: "",
			email: "",
			phone: "",
			company: "",
			topic: "",
			date: "",
			time: "",
			method: "Email",
			message: "",
			website: ""
		});
		const errors = reactive({});
		const submitting = ref(false);
		const sent = ref(false);
		const today = computed(() => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
		onMounted(() => {
			const t = new URLSearchParams(window.location.search).get("topic");
			if (typeof t === "string" && t) form.topic = t;
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "consult-page" }, _attrs))} data-v-032b838d><section class="page-hero page-hero--compact" data-v-032b838d><div class="bg-grid" aria-hidden="true" data-v-032b838d></div><div class="bg-glow consult-glow" aria-hidden="true" data-v-032b838d></div><div class="container" data-v-032b838d><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-032b838d>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-032b838d>/</span><span aria-current="page" data-v-032b838d>Book a Consultation</span></nav><div class="page-hero__inner" data-v-032b838d><span${ssrRenderAttrs(mergeProps({ class: "badge badge--dot" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-032b838d>Free · No obligation</span><h1${ssrRenderAttrs(mergeProps({ class: "display consult-title" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-032b838d> Book a free <span class="text-accent" data-v-032b838d>consultation</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-032b838d> Tell us what you’re trying to build or learn. We’ll get back to you within one business day to arrange a call — no cost, no pressure, just a clear next step. </p></div></div></section><section class="section section--flush-top" data-v-032b838d><div class="container" data-v-032b838d><div class="consult-grid" data-v-032b838d><aside${ssrRenderAttrs(mergeProps({ class: "consult-side" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-032b838d><h2 class="consult-side__title" data-v-032b838d>What to expect</h2><ol class="consult-steps" data-v-032b838d><!--[-->`);
			ssrRenderList(steps, (step, i) => {
				_push(`<li class="consult-step" data-v-032b838d><span class="consult-step__no" data-v-032b838d>${ssrInterpolate(i + 1)}</span><div data-v-032b838d><h3 class="consult-step__title" data-v-032b838d>${ssrInterpolate(step.title)}</h3><p class="consult-step__text" data-v-032b838d>${ssrInterpolate(step.text)}</p></div></li>`);
			});
			_push(`<!--]--></ol><div class="consult-hours card" data-v-032b838d><h3 class="consult-hours__title" data-v-032b838d>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "clock",
				size: 18
			}, null, _parent));
			_push(` When we’re available</h3><ul class="consult-hours__list" data-v-032b838d><!--[-->`);
			ssrRenderList(unref(contact).hours, (h) => {
				_push(`<li data-v-032b838d><span data-v-032b838d>${ssrInterpolate(h.days)}</span><span class="${ssrRenderClass({ "is-closed": h.time === "Closed" })}" data-v-032b838d>${ssrInterpolate(h.time)}</span></li>`);
			});
			_push(`<!--]--></ul><p class="consult-hours__note" data-v-032b838d> Times are Pakistan Standard Time (PKT). We’ll confirm the exact slot by email. </p></div><div class="consult-alt" data-v-032b838d><span data-v-032b838d>Prefer to talk now?</span><a${ssrRenderAttr("href", `https://wa.me/${unref(contact).whatsapp}`)} target="_blank" rel="noopener noreferrer" class="consult-alt__link" data-v-032b838d>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "whatsapp",
				size: 16
			}, null, _parent));
			_push(` WhatsApp </a><a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} class="consult-alt__link" data-v-032b838d>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "mail",
				size: 16
			}, null, _parent));
			_push(` Email </a></div></aside><div${ssrRenderAttrs(mergeProps({
				id: "book",
				class: "consult-form card"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))} data-v-032b838d><div class="consult-form__anchor" aria-hidden="true" data-v-032b838d></div><h2 class="h3 consult-form__title" data-v-032b838d>Request your consultation</h2><p class="consult-form__sub" data-v-032b838d>Fields marked <span class="req" data-v-032b838d>*</span> are required.</p><form novalidate data-v-032b838d><div class="consult-form__row" data-v-032b838d><div class="field" data-v-032b838d><label for="name" data-v-032b838d>Full name <span class="req" data-v-032b838d>*</span></label><input id="name"${ssrRenderAttr("value", form.name)} type="text" class="${ssrRenderClass([{ "is-error": errors.name }, "input"])}" autocomplete="name" data-v-032b838d>`);
			if (errors.name) _push(`<span class="field-error" data-v-032b838d>${ssrInterpolate(errors.name)}</span>`);
			else _push(`<!---->`);
			_push(`</div><div class="field" data-v-032b838d><label for="email" data-v-032b838d>Email <span class="req" data-v-032b838d>*</span></label><input id="email"${ssrRenderAttr("value", form.email)} type="email" class="${ssrRenderClass([{ "is-error": errors.email }, "input"])}" autocomplete="email" data-v-032b838d>`);
			if (errors.email) _push(`<span class="field-error" data-v-032b838d>${ssrInterpolate(errors.email)}</span>`);
			else _push(`<!---->`);
			_push(`</div></div><div class="consult-form__row" data-v-032b838d><div class="field" data-v-032b838d><label for="phone" data-v-032b838d>Phone / WhatsApp <span class="opt" data-v-032b838d>(optional)</span></label><input id="phone"${ssrRenderAttr("value", form.phone)} type="tel" class="input" autocomplete="tel" data-v-032b838d></div><div class="field" data-v-032b838d><label for="company" data-v-032b838d>Company <span class="opt" data-v-032b838d>(optional)</span></label><input id="company"${ssrRenderAttr("value", form.company)} type="text" class="input" autocomplete="organization" data-v-032b838d></div></div><div class="field" data-v-032b838d><label for="topic" data-v-032b838d>What would you like to discuss? <span class="req" data-v-032b838d>*</span></label><select id="topic" class="${ssrRenderClass([{ "is-error": errors.topic }, "select"])}" data-v-032b838d><option value="" disabled data-v-032b838d${ssrIncludeBooleanAttr(Array.isArray(form.topic) ? ssrLooseContain(form.topic, "") : ssrLooseEqual(form.topic, "")) ? " selected" : ""}>Select a topic…</option><optgroup label="Services" data-v-032b838d><!--[-->`);
			ssrRenderList(unref(services), (s) => {
				_push(`<option${ssrRenderAttr("value", s.title)} data-v-032b838d${ssrIncludeBooleanAttr(Array.isArray(form.topic) ? ssrLooseContain(form.topic, s.title) : ssrLooseEqual(form.topic, s.title)) ? " selected" : ""}>${ssrInterpolate(s.title)}</option>`);
			});
			_push(`<!--]--></optgroup><optgroup label="Academy" data-v-032b838d><option value="CodeWire Academy — Enrollment" data-v-032b838d${ssrIncludeBooleanAttr(Array.isArray(form.topic) ? ssrLooseContain(form.topic, "CodeWire Academy — Enrollment") : ssrLooseEqual(form.topic, "CodeWire Academy — Enrollment")) ? " selected" : ""}>CodeWire Academy — Enrollment</option></optgroup><option value="General enquiry" data-v-032b838d${ssrIncludeBooleanAttr(Array.isArray(form.topic) ? ssrLooseContain(form.topic, "General enquiry") : ssrLooseEqual(form.topic, "General enquiry")) ? " selected" : ""}>General enquiry</option></select>`);
			if (errors.topic) _push(`<span class="field-error" data-v-032b838d>${ssrInterpolate(errors.topic)}</span>`);
			else _push(`<!---->`);
			_push(`</div><div class="consult-form__row" data-v-032b838d><div class="field" data-v-032b838d><label for="date" data-v-032b838d>Preferred date <span class="opt" data-v-032b838d>(optional)</span></label><input id="date"${ssrRenderAttr("value", form.date)} type="date" class="input"${ssrRenderAttr("min", today.value)} data-v-032b838d></div><div class="field" data-v-032b838d><label for="time" data-v-032b838d>Preferred time <span class="opt" data-v-032b838d>(optional)</span></label><select id="time" class="select" data-v-032b838d><option value="" data-v-032b838d${ssrIncludeBooleanAttr(Array.isArray(form.time) ? ssrLooseContain(form.time, "") : ssrLooseEqual(form.time, "")) ? " selected" : ""}>No preference</option><!--[-->`);
			ssrRenderList(timeSlots, (t) => {
				_push(`<option${ssrRenderAttr("value", t)} data-v-032b838d${ssrIncludeBooleanAttr(Array.isArray(form.time) ? ssrLooseContain(form.time, t) : ssrLooseEqual(form.time, t)) ? " selected" : ""}>${ssrInterpolate(t)}</option>`);
			});
			_push(`<!--]--></select></div></div><div class="field" data-v-032b838d><label for="method" data-v-032b838d>Preferred contact method</label><select id="method" class="select" data-v-032b838d><!--[-->`);
			ssrRenderList(methods, (m) => {
				_push(`<option${ssrRenderAttr("value", m)} data-v-032b838d${ssrIncludeBooleanAttr(Array.isArray(form.method) ? ssrLooseContain(form.method, m) : ssrLooseEqual(form.method, m)) ? " selected" : ""}>${ssrInterpolate(m)}</option>`);
			});
			_push(`<!--]--></select></div><div class="field" data-v-032b838d><label for="message" data-v-032b838d>Tell us a bit more <span class="req" data-v-032b838d>*</span></label><textarea id="message" class="${ssrRenderClass([{ "is-error": errors.message }, "textarea"])}" placeholder="Your goals, timeline, budget range or anything else that helps us prepare…" data-v-032b838d>${ssrInterpolate(form.message)}</textarea>`);
			if (errors.message) _push(`<span class="field-error" data-v-032b838d>${ssrInterpolate(errors.message)}</span>`);
			else _push(`<!---->`);
			_push(`</div><input${ssrRenderAttr("value", form.website)} class="consult-form__hp" tabindex="-1" autocomplete="off" aria-hidden="true" data-v-032b838d><button type="submit" class="btn btn--primary btn--lg btn--block"${ssrIncludeBooleanAttr(submitting.value) ? " disabled" : ""} data-v-032b838d>`);
			if (submitting.value) _push(`<!--[--><span class="spinner" data-v-032b838d></span> Sending…<!--]-->`);
			else {
				_push(`<!--[-->Request My Consultation `);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "calendar",
					size: 18
				}, null, _parent));
				_push(`<!--]-->`);
			}
			_push(`</button><p class="consult-form__reassure" data-v-032b838d>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "shield-check",
				size: 15
			}, null, _parent));
			_push(` We’ll only use your details to arrange this consultation. </p>`);
			if (sent.value) {
				_push(`<p class="consult-form__success" data-v-032b838d>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "check-circle",
					size: 18
				}, null, _parent));
				_push(` Thanks — your request is in. We’ll email you within one business day to confirm a time. </p>`);
			} else _push(`<!---->`);
			_push(`</form></div></div></div></section></div>`);
		};
	}
};
var _sfc_setup$34 = _sfc_main$34.setup;
_sfc_main$34.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/ConsultationView.vue");
	return _sfc_setup$34 ? _sfc_setup$34(props, ctx) : void 0;
};
var ConsultationView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$34, [["__scopeId", "data-v-032b838d"]]);
// resources/js/Pages/ContactView.vue
var ContactView_exports = /* @__PURE__ */ __exportAll({ default: () => ContactView_default });
var mapSrc = "https://www.google.com/maps?q=Vehari,Punjab,Pakistan&z=12&output=embed";
var _sfc_main$33 = {
	__name: "ContactView",
	__ssrInlineRender: true,
	props: { services: {
		type: Array,
		default: () => []
	} },
	setup(__props) {
		const services = __props.services;
		const page = usePage();
		const contact = page.props.site.contact;
		page.props.site.company;
		const form = reactive({
			name: "",
			email: "",
			phone: "",
			company: "",
			service: "",
			message: "",
			website: ""
		});
		const errors = reactive({});
		const submitting = ref(false);
		const sent = ref(false);
		onMounted(() => {
			if (window.location.hash === "#enroll") form.service = "CodeWire Academy — Enrollment";
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "contact-page" }, _attrs))} data-v-4487ea59><section class="page-hero page-hero--compact" data-v-4487ea59><div class="bg-grid" aria-hidden="true" data-v-4487ea59></div><div class="container" data-v-4487ea59><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-4487ea59>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-4487ea59>/</span><span aria-current="page" data-v-4487ea59>Contact</span></nav><div class="page-hero__inner" data-v-4487ea59><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-4487ea59>Let’s build something <span class="text-accent" data-v-4487ea59>great</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-4487ea59> Tell us about your project or the course you’re interested in. We’ll get back to you within one business day — no pushy sales, just a clear next step. </p></div></div></section><section class="section section--flush-top" data-v-4487ea59><div class="container" data-v-4487ea59><div class="contact-grid" data-v-4487ea59><div${ssrRenderAttrs(mergeProps({
				id: "start",
				class: "contact-form card"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-4487ea59><div id="enroll" class="contact-form__anchor" aria-hidden="true" data-v-4487ea59></div><h2 class="h3 contact-form__title" data-v-4487ea59>Send us a message</h2><p class="contact-form__sub" data-v-4487ea59>Fields marked <span class="req" data-v-4487ea59>*</span> are required.</p><form novalidate data-v-4487ea59><div class="contact-form__row" data-v-4487ea59><div class="field" data-v-4487ea59><label for="name" data-v-4487ea59>Full name <span class="req" data-v-4487ea59>*</span></label><input id="name"${ssrRenderAttr("value", form.name)} type="text" class="${ssrRenderClass([{ "is-error": errors.name }, "input"])}" autocomplete="name" data-v-4487ea59>`);
			if (errors.name) _push(`<span class="field-error" data-v-4487ea59>${ssrInterpolate(errors.name)}</span>`);
			else _push(`<!---->`);
			_push(`</div><div class="field" data-v-4487ea59><label for="email" data-v-4487ea59>Email <span class="req" data-v-4487ea59>*</span></label><input id="email"${ssrRenderAttr("value", form.email)} type="email" class="${ssrRenderClass([{ "is-error": errors.email }, "input"])}" autocomplete="email" data-v-4487ea59>`);
			if (errors.email) _push(`<span class="field-error" data-v-4487ea59>${ssrInterpolate(errors.email)}</span>`);
			else _push(`<!---->`);
			_push(`</div></div><div class="contact-form__row" data-v-4487ea59><div class="field" data-v-4487ea59><label for="phone" data-v-4487ea59>Phone <span class="opt" data-v-4487ea59>(optional)</span></label><input id="phone"${ssrRenderAttr("value", form.phone)} type="tel" class="input" autocomplete="tel" data-v-4487ea59></div><div class="field" data-v-4487ea59><label for="company" data-v-4487ea59>Company <span class="opt" data-v-4487ea59>(optional)</span></label><input id="company"${ssrRenderAttr("value", form.company)} type="text" class="input" autocomplete="organization" data-v-4487ea59></div></div><div class="field" data-v-4487ea59><label for="service" data-v-4487ea59>What can we help with? <span class="req" data-v-4487ea59>*</span></label><select id="service" class="${ssrRenderClass([{ "is-error": errors.service }, "select"])}" data-v-4487ea59><option value="" disabled data-v-4487ea59${ssrIncludeBooleanAttr(Array.isArray(form.service) ? ssrLooseContain(form.service, "") : ssrLooseEqual(form.service, "")) ? " selected" : ""}>Select an option…</option><optgroup label="Services" data-v-4487ea59><!--[-->`);
			ssrRenderList(unref(services), (s) => {
				_push(`<option${ssrRenderAttr("value", s.title)} data-v-4487ea59${ssrIncludeBooleanAttr(Array.isArray(form.service) ? ssrLooseContain(form.service, s.title) : ssrLooseEqual(form.service, s.title)) ? " selected" : ""}>${ssrInterpolate(s.title)}</option>`);
			});
			_push(`<!--]--></optgroup><optgroup label="Academy" data-v-4487ea59><option value="CodeWire Academy — Enrollment" data-v-4487ea59${ssrIncludeBooleanAttr(Array.isArray(form.service) ? ssrLooseContain(form.service, "CodeWire Academy — Enrollment") : ssrLooseEqual(form.service, "CodeWire Academy — Enrollment")) ? " selected" : ""}>CodeWire Academy — Enrollment</option></optgroup><option value="General enquiry" data-v-4487ea59${ssrIncludeBooleanAttr(Array.isArray(form.service) ? ssrLooseContain(form.service, "General enquiry") : ssrLooseEqual(form.service, "General enquiry")) ? " selected" : ""}>General enquiry</option></select>`);
			if (errors.service) _push(`<span class="field-error" data-v-4487ea59>${ssrInterpolate(errors.service)}</span>`);
			else _push(`<!---->`);
			_push(`</div><div class="field" data-v-4487ea59><label for="message" data-v-4487ea59>Message <span class="req" data-v-4487ea59>*</span></label><textarea id="message" class="${ssrRenderClass([{ "is-error": errors.message }, "textarea"])}" placeholder="A few lines about your project, goals or timeline…" data-v-4487ea59>${ssrInterpolate(form.message)}</textarea>`);
			if (errors.message) _push(`<span class="field-error" data-v-4487ea59>${ssrInterpolate(errors.message)}</span>`);
			else _push(`<!---->`);
			_push(`</div><input${ssrRenderAttr("value", form.website)} class="contact-form__hp" tabindex="-1" autocomplete="off" aria-hidden="true" data-v-4487ea59><button type="submit" class="btn btn--primary btn--lg btn--block"${ssrIncludeBooleanAttr(submitting.value) ? " disabled" : ""} data-v-4487ea59>`);
			if (submitting.value) _push(`<!--[--><span class="spinner" data-v-4487ea59></span> Sending…<!--]-->`);
			else {
				_push(`<!--[-->Send Message `);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "send",
					size: 18
				}, null, _parent));
				_push(`<!--]-->`);
			}
			_push(`</button>`);
			if (sent.value) {
				_push(`<p class="contact-form__success" data-v-4487ea59>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "check-circle",
					size: 18
				}, null, _parent));
				_push(` Thanks — your message is on its way. We’ll reply within one business day. </p>`);
			} else _push(`<!---->`);
			_push(`</form></div><aside${ssrRenderAttrs(mergeProps({ class: "contact-info" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))} data-v-4487ea59><div class="contact-info__block card" data-v-4487ea59><h2 class="h3" data-v-4487ea59>Contact details</h2><ul class="contact-info__list" data-v-4487ea59><li data-v-4487ea59><span class="icon-tile icon-tile--sm" data-v-4487ea59>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "mail",
				size: 18
			}, null, _parent));
			_push(`</span><div data-v-4487ea59><span class="contact-info__label" data-v-4487ea59>Email</span><a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} data-v-4487ea59>${ssrInterpolate(unref(contact).email)}</a></div></li><li data-v-4487ea59><span class="icon-tile icon-tile--sm" data-v-4487ea59>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "phone",
				size: 18
			}, null, _parent));
			_push(`</span><div data-v-4487ea59><span class="contact-info__label" data-v-4487ea59>Phone</span><a${ssrRenderAttr("href", `tel:${unref(contact).phoneHref}`)} data-v-4487ea59>${ssrInterpolate(unref(contact).phone)}</a></div></li><li data-v-4487ea59><span class="icon-tile icon-tile--sm" data-v-4487ea59>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "map-pin",
				size: 18
			}, null, _parent));
			_push(`</span><div data-v-4487ea59><span class="contact-info__label" data-v-4487ea59>Office</span><span class="contact-info__text" data-v-4487ea59>${ssrInterpolate(unref(contact).address.city)}</span></div></li></ul><a${ssrRenderAttr("href", `https://wa.me/${unref(contact).whatsapp}`)} target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--block contact-info__wa" data-v-4487ea59>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "whatsapp",
				size: 18
			}, null, _parent));
			_push(` Chat on WhatsApp </a></div><div class="contact-info__block card" data-v-4487ea59><h3 class="contact-info__hours-title" data-v-4487ea59>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "clock",
				size: 18
			}, null, _parent));
			_push(` Business hours</h3><ul class="contact-info__hours" data-v-4487ea59><!--[-->`);
			ssrRenderList(unref(contact).hours, (h) => {
				_push(`<li data-v-4487ea59><span data-v-4487ea59>${ssrInterpolate(h.days)}</span><span class="${ssrRenderClass({ "contact-info__closed": h.time === "Closed" })}" data-v-4487ea59>${ssrInterpolate(h.time)}</span></li>`);
			});
			_push(`<!--]--></ul></div><div class="contact-info__map card" data-v-4487ea59><iframe${ssrRenderAttr("src", mapSrc)} title="CodeWire Solutions location — Vehari, Pakistan" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen data-v-4487ea59></iframe></div></aside></div></div></section></div>`);
		};
	}
};
var _sfc_setup$33 = _sfc_main$33.setup;
_sfc_main$33.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/ContactView.vue");
	return _sfc_setup$33 ? _sfc_setup$33(props, ctx) : void 0;
};
var ContactView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$33, [["__scopeId", "data-v-4487ea59"]]);
// resources/js/Components/ui/CourseCard.vue
var _sfc_main$32 = {
	__name: "CourseCard",
	__ssrInlineRender: true,
	props: { course: {
		type: Object,
		required: true
	} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "course-card card card--hover" }, _attrs))} data-v-beccd681><div class="course-card__top" data-v-beccd681><span class="icon-tile" data-v-beccd681>`);
			_push(ssrRenderComponent(_sfc_main$79, { name: __props.course.icon }, null, _parent));
			_push(`</span>`);
			if (__props.course.certificate) {
				_push(`<span class="badge badge--outline" data-v-beccd681>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "award",
					size: 14
				}, null, _parent));
				_push(` Certificate </span>`);
			} else _push(`<!---->`);
			_push(`</div><h3 class="course-card__title" data-v-beccd681>${ssrInterpolate(__props.course.title)}</h3><p class="course-card__tagline" data-v-beccd681>${ssrInterpolate(__props.course.tagline)}</p><ul class="course-card__meta" data-v-beccd681><li data-v-beccd681>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "chevron-right",
				size: 14
			}, null, _parent));
			_push(` ${ssrInterpolate(__props.course.level)}</li><li data-v-beccd681>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "clock",
				size: 14
			}, null, _parent));
			_push(` ${ssrInterpolate(__props.course.duration)}</li><li data-v-beccd681>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "globe",
				size: 14
			}, null, _parent));
			_push(` ${ssrInterpolate(__props.course.mode)}</li><li data-v-beccd681>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "layers",
				size: 14
			}, null, _parent));
			_push(` ${ssrInterpolate(__props.course.projects)} hands-on projects</li></ul><div class="course-card__instructor" data-v-beccd681><span class="course-card__instructor-label" data-v-beccd681>Instructor</span><span class="course-card__instructor-name" data-v-beccd681>${ssrInterpolate(__props.course.instructor)}</span></div><div class="btn-group course-card__actions" data-v-beccd681>`);
			_push(ssrRenderComponent(unref(Link), {
				href: `/academy/${__props.course.slug}`,
				class: "btn btn--ghost btn--sm"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` View Course `);
					else return [createTextVNode(" View Course ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				href: "/contact#enroll",
				class: "btn btn--primary btn--sm"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Enroll Now `);
					else return [createTextVNode(" Enroll Now ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
};
var _sfc_setup$32 = _sfc_main$32.setup;
_sfc_main$32.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/CourseCard.vue");
	return _sfc_setup$32 ? _sfc_setup$32(props, ctx) : void 0;
};
var CourseCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$32, [["__scopeId", "data-v-beccd681"]]);
// resources/js/Pages/CourseDetailView.vue
var CourseDetailView_exports = /* @__PURE__ */ __exportAll({ default: () => CourseDetailView_default });
var _sfc_main$31 = {
	__name: "CourseDetailView",
	__ssrInlineRender: true,
	props: {
		course: {
			type: Object,
			default: null
		},
		courses: {
			type: Array,
			default: () => []
		},
		slug: {
			type: String,
			default: ""
		}
	},
	setup(__props) {
		const props = __props;
		const courses = props.courses;
		const course = computed(() => props.course);
		const related = computed(() => course.value ? courses.filter((c) => c.slug !== course.value.slug).slice(0, 3) : []);
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			if (!course.value) _push(ssrRenderComponent(NotFoundInline_default, mergeProps({
				title: "That course doesnâ€™t exist",
				text: "We couldnâ€™t find the course you were looking for. Browse the full CodeWire Academy catalog instead.",
				"back-to": "/academy",
				"back-label": "All Courses"
			}, _attrs), null, _parent));
			else {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "course-detail-page" }, _attrs))} data-v-29cefe96><section class="course-hero" data-v-29cefe96><div class="bg-grid" aria-hidden="true" data-v-29cefe96></div><div class="bg-glow course-hero__glow" aria-hidden="true" data-v-29cefe96></div><div class="container" data-v-29cefe96><nav${ssrRenderAttrs(mergeProps({
					class: "breadcrumbs",
					"aria-label": "Breadcrumb"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-29cefe96>`);
				_push(ssrRenderComponent(unref(Link), { href: "/" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Home`);
						else return [createTextVNode("Home")];
					}),
					_: 1
				}, _parent));
				_push(`<span class="sep" data-v-29cefe96>/</span>`);
				_push(ssrRenderComponent(unref(Link), { href: "/academy" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Academy`);
						else return [createTextVNode("Academy")];
					}),
					_: 1
				}, _parent));
				_push(`<span class="sep" data-v-29cefe96>/</span><span aria-current="page" data-v-29cefe96>${ssrInterpolate(course.value.title)}</span></nav><div class="course-hero__inner" data-v-29cefe96><div${ssrRenderAttrs(mergeProps({ class: "course-hero__head" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-29cefe96><span class="icon-tile" data-v-29cefe96>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: course.value.icon }, null, _parent));
				_push(`</span><span class="badge badge--dot" data-v-29cefe96>CodeWire Academy</span></div><h1${ssrRenderAttrs(mergeProps({ class: "display course-hero__title" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-29cefe96>${ssrInterpolate(course.value.title)}</h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-29cefe96>${ssrInterpolate(course.value.tagline)}</p><ul${ssrRenderAttrs(mergeProps({ class: "course-hero__meta" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 180)))} data-v-29cefe96><li data-v-29cefe96>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "chevron-right",
					size: 15
				}, null, _parent));
				_push(` ${ssrInterpolate(course.value.level)}</li><li data-v-29cefe96>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "clock",
					size: 15
				}, null, _parent));
				_push(` ${ssrInterpolate(course.value.duration)}</li><li data-v-29cefe96>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "globe",
					size: 15
				}, null, _parent));
				_push(` ${ssrInterpolate(course.value.mode)}</li><li data-v-29cefe96>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "layers",
					size: 15
				}, null, _parent));
				_push(` ${ssrInterpolate(course.value.projects)} hands-on projects</li>`);
				if (course.value.certificate) {
					_push(`<li data-v-29cefe96>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "award",
						size: 15
					}, null, _parent));
					_push(` Certificate</li>`);
				} else _push(`<!---->`);
				_push(`</ul><div${ssrRenderAttrs(mergeProps({ class: "btn-group" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 220)))} data-v-29cefe96>`);
				_push(ssrRenderComponent(unref(Link), {
					href: "/contact#enroll",
					class: "btn btn--primary btn--lg"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(` Enroll Now `);
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "arrow-right",
								class: "icon-arrow"
							}, null, _parent, _scopeId));
						} else return [createTextVNode(" Enroll Now "), createVNode(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(unref(Link), {
					href: "/contact",
					class: "btn btn--ghost btn--lg"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Ask a Question`);
						else return [createTextVNode("Ask a Question")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div></div></section><section class="section section--flush-top" data-v-29cefe96><div class="container" data-v-29cefe96><div class="course-body" data-v-29cefe96><div class="course-body__main" data-v-29cefe96><div${ssrRenderAttrs(mergeProps({ class: "course-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-29cefe96><h2 class="h3" data-v-29cefe96>What youâ€™ll learn</h2><div class="cluster course-skills" data-v-29cefe96><!--[-->`);
				ssrRenderList(course.value.skills, (sk) => {
					_push(`<span class="tag" data-v-29cefe96>${ssrInterpolate(sk)}</span>`);
				});
				_push(`<!--]--></div></div><div${ssrRenderAttrs(mergeProps({ class: "course-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-29cefe96><h2 class="h3" data-v-29cefe96>By the end, youâ€™ll be able to</h2><ul class="course-outcomes" data-v-29cefe96><!--[-->`);
				ssrRenderList(course.value.outcomes, (o) => {
					_push(`<li data-v-29cefe96>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "check-circle",
						size: 18
					}, null, _parent));
					_push(` ${ssrInterpolate(o)}</li>`);
				});
				_push(`<!--]--></ul></div><div${ssrRenderAttrs(mergeProps({ class: "course-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-29cefe96><div class="course-block__head" data-v-29cefe96><h2 class="h3" data-v-29cefe96>Indicative curriculum</h2></div><p class="course-block__note" data-v-29cefe96> A representative module breakdown. The finalized syllabus and cohort schedule are shared before enrollment. </p><ol class="curriculum" data-v-29cefe96><!--[-->`);
				ssrRenderList(course.value.skills, (sk, i) => {
					_push(`<li class="curriculum__item" data-v-29cefe96><span class="curriculum__no" data-v-29cefe96>${ssrInterpolate(String(i + 1).padStart(2, "0"))}</span><div data-v-29cefe96><h3 class="curriculum__title" data-v-29cefe96>${ssrInterpolate(sk)}</h3><p class="curriculum__text" data-v-29cefe96>Hands-on lessons and a guided exercise applying ${ssrInterpolate(sk.toLowerCase())} to a real project.</p></div></li>`);
				});
				_push(`<!--]--></ol></div><div${ssrRenderAttrs(mergeProps({ class: "course-block course-instructor card" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-29cefe96><span class="course-instructor__label" data-v-29cefe96>Your instructor</span><h3 class="course-instructor__name" data-v-29cefe96>${ssrInterpolate(course.value.instructor)}</h3><p class="course-instructor__role" data-v-29cefe96>${ssrInterpolate(course.value.instructorRole)} Â· CodeWire Solutions</p><p class="course-instructor__bio" data-v-29cefe96> Taught by a working CodeWire engineer who builds ${ssrInterpolate(course.value.instructorRole.toLowerCase())} projects day to day â€” so every lesson ties back to how things are done on a real team. </p></div></div><aside${ssrRenderAttrs(mergeProps({ class: "course-side" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))} data-v-29cefe96><div class="course-side__card card" data-v-29cefe96><h3 class="course-side__title" data-v-29cefe96>Course at a glance</h3><ul class="course-side__facts" data-v-29cefe96><li data-v-29cefe96><span data-v-29cefe96>Level</span><strong data-v-29cefe96>${ssrInterpolate(course.value.level)}</strong></li><li data-v-29cefe96><span data-v-29cefe96>Duration</span><strong data-v-29cefe96>${ssrInterpolate(course.value.duration)}</strong></li><li data-v-29cefe96><span data-v-29cefe96>Format</span><strong data-v-29cefe96>${ssrInterpolate(course.value.mode)}</strong></li><li data-v-29cefe96><span data-v-29cefe96>Projects</span><strong data-v-29cefe96>${ssrInterpolate(course.value.projects)} hands-on</strong></li><li data-v-29cefe96><span data-v-29cefe96>Certificate</span><strong data-v-29cefe96>${ssrInterpolate(course.value.certificate ? "Yes" : "â€”")}</strong></li><li data-v-29cefe96><span data-v-29cefe96>Instructor</span><strong data-v-29cefe96>${ssrInterpolate(course.value.instructor)}</strong></li></ul>`);
				_push(ssrRenderComponent(unref(Link), {
					href: "/contact#enroll",
					class: "btn btn--primary btn--block"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Enroll Now `);
						else return [createTextVNode(" Enroll Now ")];
					}),
					_: 1
				}, _parent));
				_push(`<p class="course-side__hint" data-v-29cefe96>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "calendar",
					size: 14
				}, null, _parent));
				_push(` Cohort dates shared on enquiry. </p></div></aside></div></div></section>`);
				if (related.value.length) {
					_push(`<section class="section surface-elev" data-v-29cefe96><div class="container" data-v-29cefe96>`);
					_push(ssrRenderComponent(_sfc_main$78, {
						eyebrow: "Keep exploring",
						title: "Other courses"
					}, null, _parent));
					_push(`<div class="grid grid-3" data-v-29cefe96><!--[-->`);
					ssrRenderList(related.value, (c, i) => {
						_push(ssrRenderComponent(CourseCard_default, mergeProps({
							key: c.slug,
							course: c
						}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)), null, _parent));
					});
					_push(`<!--]--></div></div></section>`);
				} else _push(`<!---->`);
				_push(ssrRenderComponent(CtaBand_default, {
					eyebrow: "Seats are limited",
					title: `Ready to start ${course.value.title}?`,
					text: "Tell us youâ€™re interested and weâ€™ll share the next cohort dates, full syllabus and enrollment details.",
					"primary-label": "Enroll Now",
					"primary-to": "/contact#enroll",
					"secondary-label": "Browse All Courses",
					"secondary-to": "/academy"
				}, null, _parent));
				_push(`</div>`);
			}
		};
	}
};
var _sfc_setup$31 = _sfc_main$31.setup;
_sfc_main$31.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/CourseDetailView.vue");
	return _sfc_setup$31 ? _sfc_setup$31(props, ctx) : void 0;
};
var CourseDetailView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$31, [["__scopeId", "data-v-29cefe96"]]);
// resources/js/engineerContent.js
var engineerGroups = [
	{
		en: "Full Stack & DevOps Engineers",
		ar: "مهندسو Full Stack وDevOps",
		links: [
			{
				slug: "python-developers",
				en: "Hire Python Developers",
				ar: "توظيف مطوري Python"
			},
			{
				slug: "devops-developers",
				en: "Hire DevOps Developers",
				ar: "توظيف مهندسي DevOps"
			},
			{
				slug: "react-js-developers",
				en: "Hire React JS Developers",
				ar: "توظيف مطوري React JS"
			}
		]
	},
	{
		en: "Mobile App Engineers",
		ar: "مهندسو تطبيقات الجوال",
		links: [
			{
				slug: "flutter-developers",
				en: "Hire Flutter Developers",
				ar: "توظيف مطوري Flutter"
			},
			{
				slug: "react-native-developers",
				en: "Hire React Native Developers",
				ar: "توظيف مطوري React Native"
			},
			{
				slug: "android-developers",
				en: "Hire Android Developers",
				ar: "توظيف مطوري Android"
			}
		]
	},
	{
		en: "Web Applications",
		ar: "تطبيقات الويب",
		links: [
			{
				slug: "ruby-on-rails-developers",
				en: "Hire Ruby on Rails Developers",
				ar: "توظيف مطوري Ruby on Rails"
			},
			{
				slug: "django-developers",
				en: "Hire Django Developers",
				ar: "توظيف مطوري Django"
			},
			{
				slug: "go-lang-developers",
				en: "Hire Go Developers",
				ar: "توظيف مطوري Go"
			}
		]
	}
];
var engineers = [
	{
		slug: "machine-learning-engineers",
		icon: "sparkles",
		group: "AI & Data Engineers",
		title: "Machine Learning Engineers",
		titleAr: "مهندسو تعلم الآلة",
		short: "Build, evaluate and deploy machine learning systems that solve practical business problems.",
		shortAr: "بناء وتقييم ونشر أنظمة تعلم الآلة لحل تحديات الأعمال الفعلية.",
		overview: "Bring machine learning into production with engineers who can work across data preparation, model development, evaluation and deployment. We match the team to your use case and existing platform.",
		overviewAr: "أدخل تعلم الآلة إلى بيئة الإنتاج مع مهندسين يعملون على إعداد البيانات وتطوير النماذج وتقييمها ونشرها. نختار الفريق وفق حالة الاستخدام والمنصة الحالية لديك.",
		capabilities: [
			"Model development and evaluation",
			"Feature engineering and data pipelines",
			"Model serving and monitoring",
			"Computer vision and NLP applications"
		],
		capabilitiesAr: [
			"تطوير النماذج وتقييمها",
			"هندسة الخصائص وخطوط البيانات",
			"تقديم النماذج ومراقبتها",
			"تطبيقات الرؤية الحاسوبية ومعالجة اللغة"
		],
		technologies: [
			"Python",
			"PyTorch",
			"TensorFlow",
			"scikit-learn",
			"MLflow"
		]
	},
	{
		slug: "data-scientist-engineers",
		icon: "database",
		group: "AI & Data Engineers",
		title: "Data Scientists",
		titleAr: "علماء البيانات",
		short: "Turn business data into useful analysis, forecasts and data products.",
		shortAr: "تحويل بيانات الأعمال إلى تحليلات وتوقعات ومنتجات بيانات مفيدة.",
		overview: "Add analytical capacity to your team for discovery, experimentation and decision support. Our data scientists help organize questions, validate assumptions and communicate results in ways stakeholders can act on.",
		overviewAr: "عزز فريقك بالتحليل والاستكشاف والتجارب ودعم القرار. يساعدك علماء البيانات على تنظيم الأسئلة والتحقق من الفرضيات وعرض النتائج بطريقة عملية لأصحاب القرار.",
		capabilities: [
			"Exploratory and statistical analysis",
			"Forecasting and predictive models",
			"Experiment design and measurement",
			"Data visualization and stakeholder reporting"
		],
		capabilitiesAr: [
			"التحليل الاستكشافي والإحصائي",
			"التنبؤ والنماذج التحليلية",
			"تصميم التجارب وقياس النتائج",
			"تصور البيانات وإعداد التقارير"
		],
		technologies: [
			"Python",
			"SQL",
			"Pandas",
			"Jupyter",
			"Power BI"
		]
	},
	{
		slug: "python-developers",
		icon: "code",
		group: "Full Stack & DevOps Engineers",
		title: "Python Developers",
		titleAr: "مطورو Python",
		short: "Ship backend services, APIs and automation with maintainable Python code.",
		shortAr: "تطوير خدمات خلفية وواجهات API وأتمتة باستخدام Python قابل للصيانة.",
		overview: "Extend your delivery team with Python developers for backend products, integrations, data workflows and automation. Engineers work within your code review and release practices from the start.",
		overviewAr: "عزز فريق التطوير بمطوري Python للأنظمة الخلفية والتكاملات وتدفقات البيانات والأتمتة، مع الالتزام بممارسات مراجعة الكود والإصدار لديك.",
		capabilities: [
			"Backend APIs and service development",
			"Django, FastAPI and Flask applications",
			"Data processing and integrations",
			"Testing, performance and maintenance"
		],
		capabilitiesAr: [
			"واجهات API وخدمات خلفية",
			"تطبيقات Django وFastAPI وFlask",
			"معالجة البيانات والتكاملات",
			"الاختبارات والأداء والصيانة"
		],
		technologies: [
			"Python",
			"Django",
			"FastAPI",
			"PostgreSQL",
			"Redis"
		]
	},
	{
		slug: "devops-developers",
		icon: "server",
		group: "Full Stack & DevOps Engineers",
		title: "DevOps Engineers",
		titleAr: "مهندسو DevOps",
		short: "Improve delivery pipelines, infrastructure reliability and cloud operations.",
		shortAr: "تحسين مسارات التسليم وموثوقية البنية التحتية وعمليات السحابة.",
		overview: "Bring in DevOps expertise to make releases repeatable, infrastructure observable and cloud usage easier to manage. We can support a defined migration, a platform improvement or ongoing collaboration with your engineers.",
		overviewAr: "أضف خبرة DevOps لجعل الإصدارات قابلة للتكرار والبنية التحتية قابلة للمراقبة واستخدام السحابة أسهل في الإدارة، لمشروع نقل أو تحسين منصة أو تعاون مستمر.",
		capabilities: [
			"CI/CD pipeline design and automation",
			"Cloud infrastructure and Infrastructure as Code",
			"Containers, orchestration and deployment",
			"Monitoring, incident readiness and optimization"
		],
		capabilitiesAr: [
			"تصميم وأتمتة مسارات CI/CD",
			"البنية السحابية والبنية ككود",
			"الحاويات والتنظيم والنشر",
			"المراقبة والاستعداد للحوادث والتحسين"
		],
		technologies: [
			"AWS",
			"Docker",
			"Kubernetes",
			"Terraform",
			"GitHub Actions"
		]
	},
	{
		slug: "react-js-developers",
		icon: "layout",
		group: "Full Stack & DevOps Engineers",
		title: "React JS Developers",
		titleAr: "مطورو React JS",
		short: "Build responsive web products and interfaces with a reusable React foundation.",
		shortAr: "بناء منتجات وواجهات ويب متجاوبة بهندسة React قابلة لإعادة الاستخدام.",
		overview: "Add frontend engineers who can turn product requirements and design systems into accessible, production-ready React applications. They collaborate with backend, design and QA roles to keep delivery moving.",
		overviewAr: "أضف مهندسي واجهات يحولون متطلبات المنتج وأنظمة التصميم إلى تطبيقات React متاحة وجاهزة للإنتاج، بالتعاون مع فرق الخلفية والتصميم وضمان الجودة.",
		capabilities: [
			"Reusable React components and application architecture",
			"Responsive interfaces and accessibility",
			"API integration and state management",
			"Frontend testing and performance tuning"
		],
		capabilitiesAr: [
			"مكونات React قابلة لإعادة الاستخدام",
			"واجهات متجاوبة وإمكانية الوصول",
			"تكامل API وإدارة الحالة",
			"اختبارات الواجهة وتحسين الأداء"
		],
		technologies: [
			"React",
			"TypeScript",
			"Next.js",
			"Redux",
			"Jest"
		]
	},
	{
		slug: "flutter-developers",
		icon: "smartphone",
		group: "Mobile App Engineers",
		title: "Flutter Developers",
		titleAr: "مطورو Flutter",
		short: "Create polished cross-platform mobile apps from a shared Flutter codebase.",
		shortAr: "إنشاء تطبيقات جوال متقنة ومتعددة المنصات باستخدام Flutter.",
		overview: "Hire Flutter developers to build and evolve iOS and Android applications with shared product logic and carefully adapted platform experiences. Engineers can join at discovery, implementation or ongoing feature delivery.",
		overviewAr: "استعن بمطوري Flutter لبناء تطبيقات iOS وAndroid وتطويرها بمنطق مشترك وتجربة تراعي كل منصة. يمكن للمهندسين الانضمام في الاستكشاف أو التنفيذ أو تطوير الميزات.",
		capabilities: [
			"Cross-platform app architecture",
			"Custom UI and native integrations",
			"API, authentication and offline workflows",
			"Store preparation and release support"
		],
		capabilitiesAr: [
			"هندسة تطبيقات متعددة المنصات",
			"واجهات مخصصة وتكاملات أصلية",
			"واجهات API والمصادقة والعمل دون اتصال",
			"إعداد المتاجر ودعم النشر"
		],
		technologies: [
			"Flutter",
			"Dart",
			"Firebase",
			"REST APIs",
			"Git"
		]
	},
	{
		slug: "react-native-developers",
		icon: "smartphone",
		group: "Mobile App Engineers",
		title: "React Native Developers",
		titleAr: "مطورو React Native",
		short: "Deliver iOS and Android features using React Native and shared product expertise.",
		shortAr: "تطوير ميزات iOS وAndroid باستخدام React Native وخبرة مشتركة بالمنتج.",
		overview: "Extend your mobile team with React Native developers who build maintainable app features, connect platform services and support a reliable release cycle across both stores.",
		overviewAr: "عزز فريق الجوال بمطوري React Native لبناء ميزات قابلة للصيانة وربط خدمات المنصات ودعم دورة إصدار موثوقة على المتجرين.",
		capabilities: [
			"Cross-platform application development",
			"Native modules and device integrations",
			"Mobile API and data workflows",
			"Automated testing and store releases"
		],
		capabilitiesAr: [
			"تطوير تطبيقات متعددة المنصات",
			"الوحدات الأصلية وتكامل الأجهزة",
			"واجهات الجوال وتدفقات البيانات",
			"الاختبارات الآلية وإصدارات المتاجر"
		],
		technologies: [
			"React Native",
			"TypeScript",
			"Expo",
			"Firebase",
			"Detox"
		]
	},
	{
		slug: "android-developers",
		icon: "smartphone",
		group: "Mobile App Engineers",
		title: "Android Developers",
		titleAr: "مطورو Android",
		short: "Build native Android applications designed for real devices and users.",
		shortAr: "تطوير تطبيقات Android أصلية مصممة للأجهزة والمستخدمين الفعليين.",
		overview: "Add native Android expertise for new applications, complex device features or modernization of an existing product. Our engineers focus on stability, clear architecture and an experience that works across device sizes.",
		overviewAr: "أضف خبرة Android الأصلية للتطبيقات الجديدة وميزات الأجهزة المعقدة أو تحديث منتج قائم، مع التركيز على الاستقرار والهندسة الواضحة ودعم أحجام الأجهزة المختلفة.",
		capabilities: [
			"Native Android app architecture",
			"Kotlin development and Android APIs",
			"Device, location and notification features",
			"Testing, performance and Play Store releases"
		],
		capabilitiesAr: [
			"هندسة تطبيقات Android الأصلية",
			"تطوير Kotlin وواجهات Android",
			"ميزات الجهاز والموقع والإشعارات",
			"الاختبارات والأداء والنشر على Play Store"
		],
		technologies: [
			"Kotlin",
			"Jetpack Compose",
			"Android SDK",
			"Room",
			"Firebase"
		]
	},
	{
		slug: "ruby-on-rails-developers",
		icon: "code",
		group: "Web Applications",
		title: "Ruby on Rails Developers",
		titleAr: "مطورو Ruby on Rails",
		short: "Develop and maintain robust web products with Ruby on Rails.",
		shortAr: "تطوير وصيانة منتجات ويب موثوقة باستخدام Ruby on Rails.",
		overview: "Bring Ruby on Rails developers into your team to deliver product features, improve application foundations and connect external services. We focus on readable code, dependable tests and releases that fit your workflow.",
		overviewAr: "أضف مطوري Ruby on Rails لفريقك لتطوير ميزات المنتج وتحسين أساس التطبيق وربط الخدمات الخارجية، مع التركيز على كود واضح واختبارات موثوقة وإصدارات تناسب سير العمل.",
		capabilities: [
			"Rails applications and API development",
			"Database design and query optimization",
			"Background jobs and third-party integrations",
			"Automated tests and ongoing upgrades"
		],
		capabilitiesAr: [
			"تطبيقات Rails وتطوير API",
			"تصميم قواعد البيانات وتحسين الاستعلامات",
			"المهام الخلفية وتكامل الخدمات",
			"الاختبارات الآلية والتحديثات المستمرة"
		],
		technologies: [
			"Ruby",
			"Rails",
			"PostgreSQL",
			"Redis",
			"RSpec"
		]
	},
	{
		slug: "django-developers",
		icon: "code",
		group: "Web Applications",
		title: "Django Developers",
		titleAr: "مطورو Django",
		short: "Build secure, scalable web applications and APIs with Django.",
		shortAr: "بناء تطبيقات ويب وواجهات API آمنة وقابلة للتوسع باستخدام Django.",
		overview: "Hire Django developers to build data-backed web applications, business platforms and APIs. Engineers can help design application structure, integrate existing systems and keep quality high as the product grows.",
		overviewAr: "استعن بمطوري Django لبناء تطبيقات ويب ومنصات أعمال وواجهات API تعتمد على البيانات، مع تصميم بنية التطبيق وربط الأنظمة والحفاظ على الجودة مع النمو.",
		capabilities: [
			"Django applications and REST APIs",
			"Authentication, permissions and admin workflows",
			"Data modeling and integrations",
			"Testing, security and performance improvements"
		],
		capabilitiesAr: [
			"تطبيقات Django وواجهات REST API",
			"المصادقة والصلاحيات ولوحات الإدارة",
			"نمذجة البيانات والتكاملات",
			"الاختبارات والأمان وتحسين الأداء"
		],
		technologies: [
			"Python",
			"Django",
			"Django REST Framework",
			"PostgreSQL",
			"Celery"
		]
	},
	{
		slug: "go-lang-developers",
		icon: "code",
		group: "Web Applications",
		title: "Go Developers",
		titleAr: "مطورو Go",
		short: "Create efficient backend services and APIs with Go.",
		shortAr: "إنشاء خدمات خلفية وواجهات API فعالة باستخدام Go.",
		overview: "Add Go engineering capacity for backend services, distributed systems and performance-sensitive APIs. We help build clear service boundaries, observable deployments and code that is straightforward to support.",
		overviewAr: "عزز فريقك بخبرة Go للخدمات الخلفية والأنظمة الموزعة وواجهات API التي تتطلب أداءً عاليًا، مع حدود واضحة للخدمات ونشر قابل للمراقبة وكود يسهل دعمه.",
		capabilities: [
			"Go backend and microservice development",
			"Concurrent processing and service integration",
			"API design and data persistence",
			"Profiling, testing and production readiness"
		],
		capabilitiesAr: [
			"تطوير خدمات Go والأنظمة المصغرة",
			"المعالجة المتزامنة وربط الخدمات",
			"تصميم API وحفظ البيانات",
			"تحليل الأداء والاختبارات والجاهزية للإنتاج"
		],
		technologies: [
			"Go",
			"gRPC",
			"PostgreSQL",
			"Docker",
			"Kubernetes"
		]
	}
];
var engineerHiringProcess = {
	en: [
		{
			title: "Share your needs",
			text: "Tell us about the role, skills, team and delivery goals."
		},
		{
			title: "Meet candidates",
			text: "Review relevant profiles and speak with engineers before deciding."
		},
		{
			title: "Start collaborating",
			text: "Agree on onboarding, communication and the first milestones."
		}
	],
	ar: [
		{
			title: "شارك احتياجاتك",
			text: "أخبرنا عن الدور والمهارات والفريق وأهداف التسليم."
		},
		{
			title: "تعرّف على المرشحين",
			text: "راجع الملفات المناسبة وتحدث مع المهندسين قبل الاختيار."
		},
		{
			title: "ابدأ التعاون",
			text: "اتفق على التهيئة والتواصل والمراحل الأولى للعمل."
		}
	]
};
// resources/js/Pages/EngineerDetailView.vue
var EngineerDetailView_exports = /* @__PURE__ */ __exportAll({ default: () => EngineerDetailView_default });
var _sfc_main$30 = {
	__name: "EngineerDetailView",
	__ssrInlineRender: true,
	props: { slug: {
		type: String,
		default: ""
	} },
	setup(__props) {
		const props = __props;
		const { preferences } = inject("sitePreferences");
		const engineer = computed(() => engineers.find((item) => item.slug === props.slug) ?? null);
		const isArabic = computed(() => preferences.locale === "ar");
		const engineerTitle = computed(() => engineer.value ? isArabic.value ? engineer.value.titleAr : engineer.value.title : "");
		const process = computed(() => engineerHiringProcess[isArabic.value ? "ar" : "en"]);
		function localized(english, arabic) {
			return isArabic.value ? arabic : english;
		}
		function engineerText(field) {
			if (!engineer.value) return "";
			return isArabic.value ? engineer.value[`${field}Ar`] ?? engineer.value[field] : engineer.value[field];
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			if (!engineer.value) _push(ssrRenderComponent(NotFoundInline_default, mergeProps({
				title: localized("That engineering role doesn’t exist", "هذا التخصص الهندسي غير متوفر"),
				text: localized("Browse the engineering roles we can help you hire for.", "استعرض التخصصات الهندسية التي يمكننا مساعدتك في توظيفها."),
				"back-to": "/engineers",
				"back-label": localized("All Engineers", "جميع المهندسين")
			}, _attrs), null, _parent));
			else {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "engineer-detail" }, _attrs))} data-v-c2c3a3d1><section class="page-hero" data-v-c2c3a3d1><div class="bg-grid" aria-hidden="true" data-v-c2c3a3d1></div><div class="bg-glow engineer-detail__glow" aria-hidden="true" data-v-c2c3a3d1></div><div class="container" data-v-c2c3a3d1><nav${ssrRenderAttrs(mergeProps({
					class: "breadcrumbs",
					"aria-label": "Breadcrumb"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-c2c3a3d1>`);
				_push(ssrRenderComponent(unref(Link), { href: "/" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(localized("Home", "الرئيسية"))}`);
						else return [createTextVNode(toDisplayString(localized("Home", "الرئيسية")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`<span class="sep" data-v-c2c3a3d1>/</span>`);
				_push(ssrRenderComponent(unref(Link), { href: "/engineers" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(localized("Engineers", "المهندسون"))}`);
						else return [createTextVNode(toDisplayString(localized("Engineers", "المهندسون")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`<span class="sep" data-v-c2c3a3d1>/</span><span aria-current="page" data-v-c2c3a3d1>${ssrInterpolate(engineerTitle.value)}</span></nav><div class="page-hero__inner" data-v-c2c3a3d1><span${ssrRenderAttrs(mergeProps({ class: "icon-tile engineer-detail__icon" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-c2c3a3d1>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: engineer.value.icon }, null, _parent));
				_push(`</span><span${ssrRenderAttrs(mergeProps({ class: "eyebrow" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 40)))} data-v-c2c3a3d1>${ssrInterpolate(localized("Flexible engineering talent", "خبرات هندسية مرنة"))}</span><h1${ssrRenderAttrs(mergeProps({ class: "display engineer-detail__title" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-c2c3a3d1>${ssrInterpolate(localized("Hire", "استعن بـ"))} ${ssrInterpolate(engineerTitle.value)}</h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-c2c3a3d1>${ssrInterpolate(engineerText("short"))}</p><div${ssrRenderAttrs(mergeProps({ class: "btn-group" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 180)))} data-v-c2c3a3d1>`);
				_push(ssrRenderComponent(unref(Link), {
					href: "/contact",
					class: "btn btn--primary btn--lg"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`${ssrInterpolate(localized("Discuss this role", "ناقش هذا التخصص"))} `);
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "arrow-right",
								class: "icon-arrow"
							}, null, _parent, _scopeId));
						} else return [createTextVNode(toDisplayString(localized("Discuss this role", "ناقش هذا التخصص")) + " ", 1), createVNode(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(unref(Link), {
					href: "/engineers",
					class: "btn btn--ghost btn--lg"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(localized("Browse all engineers", "استعرض جميع المهندسين"))}`);
						else return [createTextVNode(toDisplayString(localized("Browse all engineers", "استعرض جميع المهندسين")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</div></div></div></section><section class="section" data-v-c2c3a3d1><div class="container engineer-detail__intro-grid" data-v-c2c3a3d1><div data-v-c2c3a3d1>`);
				_push(ssrRenderComponent(_sfc_main$78, {
					eyebrow: localized("Role overview", "نظرة عامة على الدور"),
					title: localized("A specialist who fits your team", "متخصص ينسجم مع فريقك")
				}, null, _parent));
				_push(`<p class="engineer-detail__overview" data-v-c2c3a3d1>${ssrInterpolate(engineerText("overview"))}</p></div><aside class="engineer-detail__capabilities card" data-v-c2c3a3d1><h2 data-v-c2c3a3d1>${ssrInterpolate(localized("How they can help", "كيف يمكنهم مساعدتك"))}</h2><ul class="feature-list" data-v-c2c3a3d1><!--[-->`);
				ssrRenderList(engineerText("capabilities"), (capability) => {
					_push(`<li data-v-c2c3a3d1>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "check-circle",
						size: 18
					}, null, _parent));
					_push(` ${ssrInterpolate(capability)}</li>`);
				});
				_push(`<!--]--></ul></aside></div></section><section class="section surface-elev" data-v-c2c3a3d1><div class="container engineer-detail__stack-grid" data-v-c2c3a3d1><div data-v-c2c3a3d1>`);
				_push(ssrRenderComponent(_sfc_main$78, {
					eyebrow: localized("Relevant expertise", "الخبرات المناسبة"),
					title: localized("Tools that match your project", "أدوات تناسب مشروعك")
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(localized("The exact stack depends on your product and existing systems. These are common tools for this role.", "تتحدد التقنيات وفق منتجك وأنظمتك الحالية. وهذه أدوات شائعة لهذا التخصص."))}`);
						else return [createTextVNode(toDisplayString(localized("The exact stack depends on your product and existing systems. These are common tools for this role.", "تتحدد التقنيات وفق منتجك وأنظمتك الحالية. وهذه أدوات شائعة لهذا التخصص.")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="cluster engineer-detail__technologies" data-v-c2c3a3d1><!--[-->`);
				ssrRenderList(engineer.value.technologies, (technology) => {
					_push(`<span class="tag" data-v-c2c3a3d1>${ssrInterpolate(technology)}</span>`);
				});
				_push(`<!--]--></div></div></section><section class="section" data-v-c2c3a3d1><div class="container" data-v-c2c3a3d1>`);
				_push(ssrRenderComponent(_sfc_main$78, {
					eyebrow: localized("How hiring works", "خطوات التوظيف"),
					title: localized("A simple way to add the right skills", "طريقة بسيطة لإضافة المهارات المناسبة")
				}, null, _parent));
				_push(`<div class="grid grid-3 engineer-detail__process" data-v-c2c3a3d1><!--[-->`);
				ssrRenderList(process.value, (step, index) => {
					_push(`<article class="card engineer-detail__step" data-v-c2c3a3d1><span class="engineer-detail__step-index" data-v-c2c3a3d1>0${ssrInterpolate(index + 1)}</span><h3 data-v-c2c3a3d1>${ssrInterpolate(step.title)}</h3><p data-v-c2c3a3d1>${ssrInterpolate(step.text)}</p></article>`);
				});
				_push(`<!--]--></div></div></section>`);
				_push(ssrRenderComponent(CtaBand_default, {
					eyebrow: localized("Let’s talk about your team", "لنتحدث عن فريقك"),
					title: localized(`Looking for ${engineer.value.title}?`, `هل تبحث عن ${engineerTitle.value}؟`),
					text: localized("Share the role, timeline and skills you have in mind. We’ll help you work out the next step.", "شاركنا الدور والجدول الزمني والمهارات المطلوبة، وسنساعدك في تحديد الخطوة التالية."),
					"primary-label": localized("Contact our team", "تواصل مع فريقنا"),
					"primary-to": "/contact",
					"secondary-label": localized("All engineering roles", "جميع الأدوار الهندسية"),
					"secondary-to": "/engineers"
				}, null, _parent));
				_push(`</div>`);
			}
		};
	}
};
var _sfc_setup$30 = _sfc_main$30.setup;
_sfc_main$30.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/EngineerDetailView.vue");
	return _sfc_setup$30 ? _sfc_setup$30(props, ctx) : void 0;
};
var EngineerDetailView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$30, [["__scopeId", "data-v-c2c3a3d1"]]);
// resources/js/Pages/EngineersView.vue
var EngineersView_exports = /* @__PURE__ */ __exportAll({ default: () => EngineersView_default });
var _sfc_main$29 = {
	__name: "EngineersView",
	__ssrInlineRender: true,
	setup(__props) {
		const { preferences } = inject("sitePreferences");
		const hiringGroups = computed(() => [{
			en: "AI & Data Engineers",
			ar: "مهندسو الذكاء الاصطناعي والبيانات",
			engineers: engineers.filter((engineer) => engineer.group === "AI & Data Engineers")
		}, ...engineerGroups.map((group) => ({
			...group,
			engineers: group.links.map((link) => engineers.find((engineer) => engineer.slug === link.slug)).filter(Boolean)
		}))]);
		const process = computed(() => engineerHiringProcess[preferences.locale === "ar" ? "ar" : "en"]);
		function localized(english, arabic) {
			return preferences.locale === "ar" ? arabic : english;
		}
		function engineerTitle(engineer) {
			return preferences.locale === "ar" ? engineer.titleAr : engineer.title;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "engineers-page" }, _attrs))} data-v-2e2ff258><section class="page-hero" data-v-2e2ff258><div class="bg-grid" aria-hidden="true" data-v-2e2ff258></div><div class="container" data-v-2e2ff258><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-2e2ff258>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(localized("Home", "الرئيسية"))}`);
					else return [createTextVNode(toDisplayString(localized("Home", "الرئيسية")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-2e2ff258>/</span><span aria-current="page" data-v-2e2ff258>${ssrInterpolate(localized("Engineers", "المهندسون"))}</span></nav><div class="page-hero__inner" data-v-2e2ff258><span${ssrRenderAttrs(mergeProps({ class: "eyebrow" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-2e2ff258>${ssrInterpolate(localized("Flexible engineering talent", "خبرات هندسية مرنة"))}</span><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-2e2ff258>${ssrInterpolate(localized("Meet the engineers", "تعرّف على المهندسين"))} <span class="text-accent" data-v-2e2ff258>${ssrInterpolate(localized("who move work forward", "الذين يدفعون العمل للأمام"))}</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-2e2ff258>${ssrInterpolate(localized("Add experienced engineers to your team for a project, a product milestone or ongoing delivery. Start with the skills you need and a clear plan for working together.", "أضف مهندسين ذوي خبرة لفريقك لمشروع أو مرحلة من المنتج أو تسليم مستمر. ابدأ بالمهارات المطلوبة وخطة واضحة للتعاون."))}</p><div${ssrRenderAttrs(mergeProps({ class: "btn-group" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 180)))} data-v-2e2ff258>`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/contact",
				class: "btn btn--primary"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`${ssrInterpolate(localized("Talk to our team", "تحدث إلى فريقنا"))} `);
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						}, null, _parent, _scopeId));
					} else return [createTextVNode(toDisplayString(localized("Talk to our team", "تحدث إلى فريقنا")) + " ", 1), createVNode(_sfc_main$79, {
						name: "arrow-right",
						class: "icon-arrow"
					})];
				}),
				_: 1
			}, _parent));
			_push(`<a href="#engineering-roles" class="btn btn--ghost" data-v-2e2ff258>${ssrInterpolate(localized("Explore engineers", "استكشف المهندسين"))}</a></div></div></div></section><section id="engineering-roles" class="section" data-v-2e2ff258><div class="container" data-v-2e2ff258>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: localized("Engineering roles", "الأدوار الهندسية"),
				title: localized("Find the expertise your roadmap needs", "اعثر على الخبرات التي تحتاجها خطتك")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(localized("Browse focused engineering roles, then open a dedicated page to see how each specialist can contribute.", "استعرض الأدوار الهندسية ثم افتح صفحة كل تخصص لمعرفة كيف يمكن للمهندس المساهمة."))}`);
					else return [createTextVNode(toDisplayString(localized("Browse focused engineering roles, then open a dedicated page to see how each specialist can contribute.", "استعرض الأدوار الهندسية ثم افتح صفحة كل تخصص لمعرفة كيف يمكن للمهندس المساهمة.")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<!--[-->`);
			ssrRenderList(hiringGroups.value, (group, groupIndex) => {
				_push(`<div${ssrRenderAttrs(mergeProps({
					key: group.en,
					class: "engineers-group"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, groupIndex * 60)))} data-v-2e2ff258><h2 class="engineers-group__title" data-v-2e2ff258>${ssrInterpolate(localized(group.en, group.ar))}</h2><div class="grid grid-3" data-v-2e2ff258><!--[-->`);
				ssrRenderList(group.engineers, (engineer) => {
					_push(ssrRenderComponent(unref(Link), {
						key: engineer.slug,
						href: `/engineers/${engineer.slug}`,
						class: "engineer-card card card--hover card--interactive"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<span class="icon-tile" data-v-2e2ff258${_scopeId}>`);
								_push(ssrRenderComponent(_sfc_main$79, { name: engineer.icon }, null, _parent, _scopeId));
								_push(`</span><h3 data-v-2e2ff258${_scopeId}>${ssrInterpolate(engineerTitle(engineer))}</h3><p data-v-2e2ff258${_scopeId}>${ssrInterpolate(localized(engineer.short, engineer.shortAr))}</p><span class="link-arrow engineer-card__link" data-v-2e2ff258${_scopeId}>${ssrInterpolate(localized("Explore this role", "استكشف هذا التخصص"))} `);
								_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
								_push(`</span>`);
							} else return [
								createVNode("span", { class: "icon-tile" }, [createVNode(_sfc_main$79, { name: engineer.icon }, null, 8, ["name"])]),
								createVNode("h3", null, toDisplayString(engineerTitle(engineer)), 1),
								createVNode("p", null, toDisplayString(localized(engineer.short, engineer.shortAr)), 1),
								createVNode("span", { class: "link-arrow engineer-card__link" }, [createTextVNode(toDisplayString(localized("Explore this role", "استكشف هذا التخصص")) + " ", 1), createVNode(_sfc_main$79, { name: "arrow-right" })])
							];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div></div>`);
			});
			_push(`<!--]--></div></section><section class="section surface-elev engineer-process" data-v-2e2ff258><div class="container" data-v-2e2ff258>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: localized("A straightforward start", "بداية واضحة"),
				title: localized("From role brief to working together", "من تحديد الدور إلى بدء التعاون")
			}, null, _parent));
			_push(`<div class="grid grid-3 engineer-process__grid" data-v-2e2ff258><!--[-->`);
			ssrRenderList(process.value, (step, index) => {
				_push(`<article class="engineer-process__step card" data-v-2e2ff258><span class="engineer-process__index" data-v-2e2ff258>0${ssrInterpolate(index + 1)}</span><h3 data-v-2e2ff258>${ssrInterpolate(step.title)}</h3><p data-v-2e2ff258>${ssrInterpolate(step.text)}</p></article>`);
			});
			_push(`<!--]--></div></div></section>`);
			_push(ssrRenderComponent(CtaBand_default, {
				eyebrow: localized("Build your team", "كوّن فريقك"),
				title: localized("Tell us which skills you need", "أخبرنا بالمهارات التي تحتاجها"),
				text: localized("We’ll talk through your goals, team setup and timeline, then suggest a practical way to get started.", "سنناقش أهدافك وتركيبة الفريق والجدول الزمني ثم نقترح طريقة عملية للبدء."),
				"primary-label": localized("Discuss your requirements", "ناقش متطلباتك"),
				"primary-to": "/contact",
				"secondary-label": localized("View services", "استعرض الخدمات"),
				"secondary-to": "/services"
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$29 = _sfc_main$29.setup;
_sfc_main$29.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/EngineersView.vue");
	return _sfc_setup$29 ? _sfc_setup$29(props, ctx) : void 0;
};
var EngineersView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$29, [["__scopeId", "data-v-2e2ff258"]]);
// resources/js/Pages/FaqView.vue
var FaqView_exports = /* @__PURE__ */ __exportAll({ default: () => FaqView_default });
var _sfc_main$28 = {
	__name: "FaqView",
	__ssrInlineRender: true,
	props: {
		faqGroups: {
			type: Array,
			default: () => []
		},
		allFaqs: {
			type: Array,
			default: () => []
		}
	},
	setup(__props) {
		const open = ref(`${__props.faqGroups[0]?.key}-0`);
		function key(groupKey, i) {
			return `${groupKey}-${i}`;
		}
		function isOpen(groupKey, i) {
			return open.value === key(groupKey, i);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "faq-page" }, _attrs))} data-v-ba2d3183><section class="page-hero page-hero--compact" data-v-ba2d3183><div class="bg-grid" aria-hidden="true" data-v-ba2d3183></div><div class="container" data-v-ba2d3183><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-ba2d3183>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-ba2d3183>/</span><span aria-current="page" data-v-ba2d3183>FAQ</span></nav><div class="page-hero__inner" data-v-ba2d3183><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-ba2d3183>Questions, <span class="text-accent" data-v-ba2d3183>answered</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-ba2d3183> Straight answers about how we work, what things cost, and how the Academy runs. Can’t find what you need? Just ask. </p></div></div></section><section class="section section--flush-top" data-v-ba2d3183><div class="container container--narrow" data-v-ba2d3183><!--[-->`);
			ssrRenderList(__props.faqGroups, (group) => {
				_push(`<div class="faq-group" data-v-ba2d3183><h2${ssrRenderAttrs(mergeProps({ class: "faq-group__title" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-ba2d3183><span class="icon-tile icon-tile--sm" data-v-ba2d3183>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: group.icon,
					size: 18
				}, null, _parent));
				_push(`</span> ${ssrInterpolate(group.label)}</h2><div class="faq-list" data-v-ba2d3183><!--[-->`);
				ssrRenderList(group.items, (item, i) => {
					_push(`<div${ssrRenderAttrs(mergeProps({
						key: i,
						class: ["faq-item", { "is-open": isOpen(group.key, i) }]
					}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 40)))} data-v-ba2d3183><h3 data-v-ba2d3183><button class="faq-item__q"${ssrRenderAttr("aria-expanded", isOpen(group.key, i))}${ssrRenderAttr("aria-controls", `faq-${group.key}-${i}`)} data-v-ba2d3183><span data-v-ba2d3183>${ssrInterpolate(item.q)}</span>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "chevron-down",
						size: 20,
						class: "faq-item__chev"
					}, null, _parent));
					_push(`</button></h3><div${ssrRenderAttr("id", `faq-${group.key}-${i}`)} class="faq-item__a" style="${ssrRenderStyle(isOpen(group.key, i) ? null : { display: "none" })}" data-v-ba2d3183><p data-v-ba2d3183>${ssrInterpolate(item.a)}</p></div></div>`);
				});
				_push(`<!--]--></div></div>`);
			});
			_push(`<!--]--></div></section>`);
			_push(ssrRenderComponent(CtaBand_default, {
				eyebrow: "Still have a question?",
				title: "Ask us directly — we reply fast",
				text: "Send us a message or book a free consultation. We’ll get back to you within one business day.",
				"primary-label": "Get a Free Consultation",
				"primary-to": "/consultation",
				"secondary-label": "Contact Us",
				"secondary-to": "/contact"
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$28 = _sfc_main$28.setup;
_sfc_main$28.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/FaqView.vue");
	return _sfc_setup$28 ? _sfc_setup$28(props, ctx) : void 0;
};
var FaqView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$28, [["__scopeId", "data-v-ba2d3183"]]);
// resources/js/Components/ui/ServiceCard.vue
var _sfc_main$27 = {
	__name: "ServiceCard",
	__ssrInlineRender: true,
	props: {
		service: {
			type: Object,
			required: true
		},
		learnMoreLabel: {
			type: String,
			default: "Learn more"
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Link), mergeProps({
				href: `/services/${__props.service.slug}`,
				class: "service-card card card--hover card--interactive"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<span class="icon-tile" data-v-3bb08008${_scopeId}>`);
						_push(ssrRenderComponent(_sfc_main$79, { name: __props.service.icon }, null, _parent, _scopeId));
						_push(`</span><h3 class="service-card__title" data-v-3bb08008${_scopeId}>${ssrInterpolate(__props.service.title)}</h3><p class="service-card__text" data-v-3bb08008${_scopeId}>${ssrInterpolate(__props.service.short)}</p><span class="link-arrow service-card__link" data-v-3bb08008${_scopeId}>${ssrInterpolate(__props.learnMoreLabel)} `);
						_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
						_push(`</span>`);
					} else return [
						createVNode("span", { class: "icon-tile" }, [createVNode(_sfc_main$79, { name: __props.service.icon }, null, 8, ["name"])]),
						createVNode("h3", { class: "service-card__title" }, toDisplayString(__props.service.title), 1),
						createVNode("p", { class: "service-card__text" }, toDisplayString(__props.service.short), 1),
						createVNode("span", { class: "link-arrow service-card__link" }, [createTextVNode(toDisplayString(__props.learnMoreLabel) + " ", 1), createVNode(_sfc_main$79, { name: "arrow-right" })])
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$27 = _sfc_main$27.setup;
_sfc_main$27.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/ServiceCard.vue");
	return _sfc_setup$27 ? _sfc_setup$27(props, ctx) : void 0;
};
var ServiceCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$27, [["__scopeId", "data-v-3bb08008"]]);
// resources/js/Components/ui/ProjectCard.vue
var _sfc_main$26 = {
	__name: "ProjectCard",
	__ssrInlineRender: true,
	props: { project: {
		type: Object,
		required: true
	} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Link), mergeProps({
				href: `/work/${__props.project.slug}`,
				class: "project-card"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="project-card__media" data-v-17b916b6${_scopeId}><img${ssrRenderAttr("src", __props.project.image)}${ssrRenderAttr("alt", __props.project.name + " — " + __props.project.industry)} loading="lazy" data-v-17b916b6${_scopeId}><span class="project-card__cat badge" data-v-17b916b6${_scopeId}>${ssrInterpolate(__props.project.category)}</span><div class="project-card__overlay" data-v-17b916b6${_scopeId}><span class="link-arrow" data-v-17b916b6${_scopeId}>View case study `);
						_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-up-right" }, null, _parent, _scopeId));
						_push(`</span></div></div><div class="project-card__body" data-v-17b916b6${_scopeId}><div class="project-card__meta" data-v-17b916b6${_scopeId}>${ssrInterpolate(__props.project.industry)}</div><h3 class="project-card__title" data-v-17b916b6${_scopeId}>${ssrInterpolate(__props.project.name)}</h3><p class="project-card__summary" data-v-17b916b6${_scopeId}>${ssrInterpolate(__props.project.summary)}</p>`);
						if (__props.project.tech?.length) {
							_push(`<div class="project-card__foot" data-v-17b916b6${_scopeId}><!--[-->`);
							ssrRenderList(__props.project.tech.slice(0, 3), (t) => {
								_push(`<span class="project-card__tag" data-v-17b916b6${_scopeId}>${ssrInterpolate(t)}</span>`);
							});
							_push(`<!--]-->`);
							if (__props.project.tech.length > 3) _push(`<span class="project-card__tag" data-v-17b916b6${_scopeId}>+${ssrInterpolate(__props.project.tech.length - 3)}</span>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else _push(`<!---->`);
						_push(`</div>`);
					} else return [createVNode("div", { class: "project-card__media" }, [
						createVNode("img", {
							src: __props.project.image,
							alt: __props.project.name + " — " + __props.project.industry,
							loading: "lazy"
						}, null, 8, ["src", "alt"]),
						createVNode("span", { class: "project-card__cat badge" }, toDisplayString(__props.project.category), 1),
						createVNode("div", { class: "project-card__overlay" }, [createVNode("span", { class: "link-arrow" }, [createTextVNode("View case study "), createVNode(_sfc_main$79, { name: "arrow-up-right" })])])
					]), createVNode("div", { class: "project-card__body" }, [
						createVNode("div", { class: "project-card__meta" }, toDisplayString(__props.project.industry), 1),
						createVNode("h3", { class: "project-card__title" }, toDisplayString(__props.project.name), 1),
						createVNode("p", { class: "project-card__summary" }, toDisplayString(__props.project.summary), 1),
						__props.project.tech?.length ? (openBlock(), createBlock("div", {
							key: 0,
							class: "project-card__foot"
						}, [(openBlock(true), createBlock(Fragment, null, renderList(__props.project.tech.slice(0, 3), (t) => {
							return openBlock(), createBlock("span", {
								key: t,
								class: "project-card__tag"
							}, toDisplayString(t), 1);
						}), 128)), __props.project.tech.length > 3 ? (openBlock(), createBlock("span", {
							key: 0,
							class: "project-card__tag"
						}, "+" + toDisplayString(__props.project.tech.length - 3), 1)) : createCommentVNode("", true)])) : createCommentVNode("", true)
					])];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$26 = _sfc_main$26.setup;
_sfc_main$26.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/ProjectCard.vue");
	return _sfc_setup$26 ? _sfc_setup$26(props, ctx) : void 0;
};
var ProjectCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$26, [["__scopeId", "data-v-17b916b6"]]);
// resources/js/Pages/HomeView.vue
var HomeView_exports = /* @__PURE__ */ __exportAll({ default: () => HomeView_default });
var _sfc_main$25 = {
	__name: "HomeView",
	__ssrInlineRender: true,
	props: {
		homeServices: {
			type: Array,
			default: () => []
		},
		featuredProjects: {
			type: Array,
			default: () => []
		},
		stats: {
			type: Array,
			default: () => []
		},
		clientTestimonials: {
			type: Array,
			default: () => []
		},
		recentPosts: {
			type: Array,
			default: () => []
		},
		techCategories: {
			type: Array,
			default: () => []
		},
		differentiators: {
			type: Array,
			default: () => []
		},
		processSteps: {
			type: Array,
			default: () => []
		},
		courses: {
			type: Array,
			default: () => []
		}
	},
	setup(__props) {
		const swiperModules = [Navigation, Pagination];
		const servicesPreview = __props.homeServices.slice(0, 6);
		__props.courses.map((c) => c.title);
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<!--[-->`);
			_push(ssrRenderComponent(unref(Head), { title: "Custom Web, Mobile and AI Software Development | Infinicode System" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<meta head-key="description" name="description" content="Infinicode System builds custom web, mobile, SaaS, CRM, POS, API, and AI software for growing businesses." data-v-19890af1${_scopeId}><link head-key="canonical" rel="canonical" href="https://infinicodesystem.site/" data-v-19890af1${_scopeId}><meta head-key="og:title" property="og:title" content="Custom Web, Mobile and AI Software Development | Infinicode System" data-v-19890af1${_scopeId}><meta head-key="og:description" property="og:description" content="Custom software engineering for web, mobile, SaaS, CRM, POS, API, and AI workflows." data-v-19890af1${_scopeId}><meta head-key="og:type" property="og:type" content="website" data-v-19890af1${_scopeId}>`);
					else return [
						createVNode("meta", {
							"head-key": "description",
							name: "description",
							content: "Infinicode System builds custom web, mobile, SaaS, CRM, POS, API, and AI software for growing businesses."
						}),
						createVNode("link", {
							"head-key": "canonical",
							rel: "canonical",
							href: "https://infinicodesystem.site/"
						}),
						createVNode("meta", {
							"head-key": "og:title",
							property: "og:title",
							content: "Custom Web, Mobile and AI Software Development | Infinicode System"
						}),
						createVNode("meta", {
							"head-key": "og:description",
							property: "og:description",
							content: "Custom software engineering for web, mobile, SaaS, CRM, POS, API, and AI workflows."
						}),
						createVNode("meta", {
							"head-key": "og:type",
							property: "og:type",
							content: "website"
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`<div class="home" data-v-19890af1><section class="hero" data-v-19890af1><div class="container hero__layout" data-v-19890af1><div class="hero__content" data-v-19890af1><h1${ssrRenderAttrs(mergeProps({ class: "display hero__title reveal" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))} data-v-19890af1> Smart Software Real Growth </h1><p${ssrRenderAttrs(mergeProps({ class: "lead hero__lead reveal" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 160)))} data-v-19890af1> CodeWire Solutions designs, builds and scales web, mobile and AI products â€” from first prototype to production. A senior team, fixed timelines and honest communication, start to finish. </p><div${ssrRenderAttrs(mergeProps({ class: "btn-group hero__cta reveal" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 240)))} data-v-19890af1>`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/contact",
				class: "btn btn--primary btn--lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(` Start a Project `);
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						}, null, _parent, _scopeId));
					} else return [createTextVNode(" Start a Project "), createVNode(_sfc_main$79, {
						name: "arrow-right",
						class: "icon-arrow"
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				href: "/work",
				class: "btn btn--ghost btn--lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`View Our Work`);
					else return [createTextVNode("View Our Work")];
				}),
				_: 1
			}, _parent));
			_push(`</div><ul${ssrRenderAttrs(mergeProps({ class: "hero__points reveal" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 320)))} data-v-19890af1><!--[-->`);
			ssrRenderList(_ctx.heroPoints, (p) => {
				_push(`<li data-v-19890af1>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "check",
					size: 16
				}, null, _parent));
				_push(` ${ssrInterpolate(p)}</li>`);
			});
			_push(`<!--]--></ul></div><div${ssrRenderAttrs(mergeProps({
				class: "hero__visual reveal",
				"aria-hidden": "true"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal, 180)))} data-v-19890af1><span class="hv-numeral" data-v-19890af1>50<sup data-v-19890af1>+</sup></span><svg class="hv-svg" viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-19890af1><circle cx="240" cy="240" r="220" stroke="currentColor" stroke-width="0.75" stroke-dasharray="6 10" opacity="0.18" data-v-19890af1></circle><circle cx="240" cy="240" r="160" stroke="currentColor" stroke-width="1" opacity="0.12" data-v-19890af1></circle><circle cx="240" cy="240" r="100" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 8" opacity="0.2" data-v-19890af1></circle><path d="M240 80 A160 160 0 1 1 80.5 285" stroke="var(--yellow)" stroke-width="2" stroke-linecap="round" opacity="0.7" data-v-19890af1></path><line x1="20" y1="240" x2="460" y2="240" stroke="currentColor" stroke-width="0.6" opacity="0.1" data-v-19890af1></line><line x1="240" y1="20" x2="240" y2="460" stroke="currentColor" stroke-width="0.6" opacity="0.1" data-v-19890af1></line><line x1="60" y1="60" x2="90" y2="60" stroke="currentColor" stroke-width="1.2" opacity="0.22" data-v-19890af1></line><line x1="60" y1="60" x2="60" y2="90" stroke="currentColor" stroke-width="1.2" opacity="0.22" data-v-19890af1></line><line x1="420" y1="60" x2="390" y2="60" stroke="currentColor" stroke-width="1.2" opacity="0.22" data-v-19890af1></line><line x1="420" y1="60" x2="420" y2="90" stroke="currentColor" stroke-width="1.2" opacity="0.22" data-v-19890af1></line><line x1="60" y1="420" x2="90" y2="420" stroke="currentColor" stroke-width="1.2" opacity="0.22" data-v-19890af1></line><line x1="60" y1="420" x2="60" y2="390" stroke="currentColor" stroke-width="1.2" opacity="0.22" data-v-19890af1></line><line x1="420" y1="420" x2="390" y2="420" stroke="currentColor" stroke-width="1.2" opacity="0.22" data-v-19890af1></line><line x1="420" y1="420" x2="420" y2="390" stroke="currentColor" stroke-width="1.2" opacity="0.22" data-v-19890af1></line><circle cx="240" cy="80" r="5" fill="var(--yellow)" data-v-19890af1></circle><circle cx="240" cy="80" r="11" stroke="var(--yellow)" stroke-width="1" opacity="0.35" data-v-19890af1></circle></svg><div class="hv-chip hv-chip--top" data-v-19890af1><strong data-v-19890af1>50+</strong><span data-v-19890af1>Projects delivered</span></div><div class="hv-chip hv-chip--right" data-v-19890af1><strong data-v-19890af1>98%</strong><span data-v-19890af1>On-time rate</span></div><div class="hv-chip hv-chip--bottom" data-v-19890af1><strong data-v-19890af1>5.0</strong><span data-v-19890af1>Avg. client rating</span></div><div class="hv-chip hv-chip--left" data-v-19890af1><strong data-v-19890af1>6+</strong><span data-v-19890af1>Years in market</span></div></div></div></section><section class="section section--tight surface-elev stats-band" data-v-19890af1><div class="container" data-v-19890af1><p${ssrRenderAttrs(mergeProps({ class: "eyebrow eyebrow--center" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-19890af1>By the numbers</p><div class="grid grid-4 stats-band__grid" data-v-19890af1><!--[-->`);
			ssrRenderList(__props.stats, (s, i) => {
				_push(ssrRenderComponent(StatItem_default, mergeProps({
					key: s.label,
					value: s.value,
					suffix: s.suffix,
					label: s.label
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 70)), null, _parent));
			});
			_push(`<!--]--></div></div></section><section class="section" data-v-19890af1><div class="container" data-v-19890af1><div class="between services__head" data-v-19890af1>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: "What we do",
				title: "End-to-end product engineering"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` From first prototype to production scale â€” one senior team across the whole stack. `);
					else return [createTextVNode(" From first prototype to production scale â€” one senior team across the whole stack. ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				href: "/services",
				class: "btn btn--ghost services__head-cta"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(` All Services `);
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						}, null, _parent, _scopeId));
					} else return [createTextVNode(" All Services "), createVNode(_sfc_main$79, {
						name: "arrow-right",
						class: "icon-arrow"
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="grid grid-3" data-v-19890af1><!--[-->`);
			ssrRenderList(unref(servicesPreview), (s, i) => {
				_push(ssrRenderComponent(ServiceCard_default, mergeProps({
					key: s.slug,
					service: s
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)), null, _parent));
			});
			_push(`<!--]--></div></div></section><section class="section surface-elev" data-v-19890af1><div class="container" data-v-19890af1>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				center: "",
				eyebrow: "Selected work",
				title: "Products weâ€™ve helped bring to life"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` A look at the real products we have designed, built and launched — across web, mobile, e-commerce, AI and more. `);
					else return [createTextVNode(" A look at the real products we have designed, built and launched — across web, mobile, e-commerce, AI and more. ")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-3" data-v-19890af1><!--[-->`);
			ssrRenderList(__props.featuredProjects, (p, i) => {
				_push(ssrRenderComponent(ProjectCard_default, mergeProps({
					key: p.slug,
					project: p
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 70)), null, _parent));
			});
			_push(`<!--]--></div><div${ssrRenderAttrs(mergeProps({ class: "section-cta" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-19890af1>`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/work",
				class: "btn btn--ghost"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(` Explore all case studies `);
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						}, null, _parent, _scopeId));
					} else return [createTextVNode(" Explore all case studies "), createVNode(_sfc_main$79, {
						name: "arrow-right",
						class: "icon-arrow"
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></section><section class="section" data-v-19890af1><div class="container" data-v-19890af1>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: "Why CodeWire",
				title: "A partner you can actually build with"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` We combine senior engineering with honest communication â€” so you get software that works, on a timeline you can trust. `);
					else return [createTextVNode(" We combine senior engineering with honest communication â€” so you get software that works, on a timeline you can trust. ")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-3" data-v-19890af1><!--[-->`);
			ssrRenderList(__props.differentiators, (d, i) => {
				_push(`<article${ssrRenderAttrs(mergeProps({
					key: d.title,
					class: "card why-card"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))} data-v-19890af1><span class="icon-tile" data-v-19890af1>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: d.icon }, null, _parent));
				_push(`</span><h3 class="why-card__title" data-v-19890af1>${ssrInterpolate(d.title)}</h3><p class="why-card__text" data-v-19890af1>${ssrInterpolate(d.text)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section class="section surface-elev process" data-v-19890af1><div class="container" data-v-19890af1>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				center: "",
				eyebrow: "How we work",
				title: "A proven six-step process"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Transparent, collaborative and built around your goals â€” from first call to long-term support. `);
					else return [createTextVNode(" Transparent, collaborative and built around your goals â€” from first call to long-term support. ")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-3 process__grid" data-v-19890af1><!--[-->`);
			ssrRenderList(__props.processSteps, (step, i) => {
				_push(`<article${ssrRenderAttrs(mergeProps({
					key: step.no,
					class: "process-step"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))} data-v-19890af1><span class="big-number process-step__no" style="color:var(--yellow);" data-v-19890af1>${ssrInterpolate(step.no)}</span> <h3 class="process-step__title" data-v-19890af1>${ssrInterpolate(step.title)}</h3><p class="process-step__text" data-v-19890af1>${ssrInterpolate(step.text)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section class="section surface-elev testi-section" data-v-19890af1><div class="container" data-v-19890af1><div${ssrRenderAttrs(mergeProps({ class: "testi-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-19890af1>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: "What clients say",
				title: "Trusted by the teams we work with"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Real reviews from clients and students we have worked with. `);
					else return [createTextVNode(" Real reviews from clients and students we have worked with. ")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="testi-nav" data-v-19890af1><button class="testi-nav__btn" id="testi-prev" aria-label="Previous review" data-v-19890af1>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "arrow-left",
				size: 18
			}, null, _parent));
			_push(`</button><button class="testi-nav__btn" id="testi-next" aria-label="Next review" data-v-19890af1>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "arrow-right",
				size: 18
			}, null, _parent));
			_push(`</button></div></div>`);
			_push(ssrRenderComponent(unref(Swiper), {
				class: "testi-swiper",
				modules: swiperModules,
				"slides-per-view": 1,
				"space-between": 28,
				loop: true,
				pagination: {
					clickable: true,
					el: ".testi-pagination"
				},
				navigation: {
					prevEl: "#testi-prev",
					nextEl: "#testi-next"
				},
				breakpoints: {
					640: { slidesPerView: 1 },
					768: { slidesPerView: 2 },
					1100: { slidesPerView: 3 }
				}
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<!--[-->`);
						ssrRenderList(__props.clientTestimonials, (t, i) => {
							_push(ssrRenderComponent(unref(SwiperSlide), { key: i }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(TestimonialCard_default, { item: t }, null, _parent, _scopeId));
									else return [createVNode(TestimonialCard_default, { item: t }, null, 8, ["item"])];
								}),
								_: 2
							}, _parent, _scopeId));
						});
						_push(`<!--]-->`);
					} else return [(openBlock(true), createBlock(Fragment, null, renderList(__props.clientTestimonials, (t, i) => {
						return openBlock(), createBlock(unref(SwiperSlide), { key: i }, {
							default: withCtx(() => [createVNode(TestimonialCard_default, { item: t }, null, 8, ["item"])]),
							_: 2
						}, 1024);
					}), 128))];
				}),
				_: 1
			}, _parent));
			_push(`<div class="testi-pagination" data-v-19890af1></div></div></section><section class="section surface-elev" data-v-19890af1><div class="container" data-v-19890af1><div class="between services__head" data-v-19890af1>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: "Insights",
				title: "From the CodeWire blog"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Practical thinking on building, shipping and scaling software. `);
					else return [createTextVNode(" Practical thinking on building, shipping and scaling software. ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				href: "/blog",
				class: "btn btn--ghost services__head-cta"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(` All Articles `);
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						}, null, _parent, _scopeId));
					} else return [createTextVNode(" All Articles "), createVNode(_sfc_main$79, {
						name: "arrow-right",
						class: "icon-arrow"
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="grid grid-3" data-v-19890af1><!--[-->`);
			ssrRenderList(__props.recentPosts, (post, i) => {
				_push(ssrRenderComponent(PostCard_default, mergeProps({
					key: post.slug,
					post
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 70)), null, _parent));
			});
			_push(`<!--]--></div></div></section>`);
			_push(ssrRenderComponent(CtaBand_default, null, null, _parent));
			_push(`</div><!--]-->`);
		};
	}
};
var _sfc_setup$25 = _sfc_main$25.setup;
_sfc_main$25.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/HomeView.vue");
	return _sfc_setup$25 ? _sfc_setup$25(props, ctx) : void 0;
};
var HomeView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$25, [["__scopeId", "data-v-19890af1"]]);
// resources/js/Pages/NotFoundView.vue
var NotFoundView_exports = /* @__PURE__ */ __exportAll({ default: () => NotFoundView_default });
var _sfc_main$24 = {
	__name: "NotFoundView",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "notfound" }, _attrs))} data-v-34c7bc39><div class="bg-grid" aria-hidden="true" data-v-34c7bc39></div><div class="bg-glow notfound__glow" aria-hidden="true" data-v-34c7bc39></div><div class="container" data-v-34c7bc39><div${ssrRenderAttrs(mergeProps({ class: "notfound__inner" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-34c7bc39><span class="badge badge--dot" data-v-34c7bc39>Error 404</span><p class="notfound__code" aria-hidden="true" data-v-34c7bc39>4<span class="text-accent" data-v-34c7bc39>0</span>4</p><h1 class="h2 balance notfound__title" data-v-34c7bc39>This page took a wrong turn</h1><p class="notfound__text" data-v-34c7bc39> The page you’re looking for doesn’t exist, moved, or never shipped. Let’s get you back on track. </p><div class="btn-group notfound__actions" data-v-34c7bc39>`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/",
				class: "btn btn--primary btn--lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-left",
							size: 18
						}, null, _parent, _scopeId));
						_push(` Back to Home `);
					} else return [createVNode(_sfc_main$79, {
						name: "arrow-left",
						size: 18
					}), createTextVNode(" Back to Home ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				href: "/contact",
				class: "btn btn--ghost btn--lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Contact Us`);
					else return [createTextVNode("Contact Us")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="notfound__links" data-v-34c7bc39><span class="notfound__links-label" data-v-34c7bc39>Popular pages</span><nav class="notfound__links-list" data-v-34c7bc39>`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/services",
				class: "link-arrow"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`Services `);
						_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
					} else return [createTextVNode("Services "), createVNode(_sfc_main$79, { name: "arrow-right" })];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				href: "/work",
				class: "link-arrow"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`Our Work `);
						_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
					} else return [createTextVNode("Our Work "), createVNode(_sfc_main$79, { name: "arrow-right" })];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				href: "/academy",
				class: "link-arrow"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`Academy `);
						_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
					} else return [createTextVNode("Academy "), createVNode(_sfc_main$79, { name: "arrow-right" })];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				href: "/blog",
				class: "link-arrow"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`Blog `);
						_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
					} else return [createTextVNode("Blog "), createVNode(_sfc_main$79, { name: "arrow-right" })];
				}),
				_: 1
			}, _parent));
			_push(`</nav></div></div></div></section>`);
		};
	}
};
var _sfc_setup$24 = _sfc_main$24.setup;
_sfc_main$24.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/NotFoundView.vue");
	return _sfc_setup$24 ? _sfc_setup$24(props, ctx) : void 0;
};
var NotFoundView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$24, [["__scopeId", "data-v-34c7bc39"]]);
// resources/js/Pages/ResourcesView.vue
var ResourcesView_exports = /* @__PURE__ */ __exportAll({ default: () => ResourcesView_default });
var _sfc_main$23 = {
	__name: "ResourcesView",
	__ssrInlineRender: true,
	props: {
		resources: {
			type: Array,
			default: () => []
		},
		resourceTypes: {
			type: Array,
			default: () => []
		}
	},
	setup(__props) {
		const activeType = ref("All");
		const filtered = computed(() => activeType.value === "All" ? __props.resources : __props.resources.filter((r) => r.type === activeType.value));
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "res-page" }, _attrs))} data-v-27c05c39><section class="page-hero page-hero--compact" data-v-27c05c39><div class="bg-grid" aria-hidden="true" data-v-27c05c39></div><div class="container" data-v-27c05c39><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-27c05c39>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-27c05c39>/</span><span aria-current="page" data-v-27c05c39>Resources</span></nav><div class="page-hero__inner" data-v-27c05c39><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-27c05c39>Guides &amp; <span class="text-accent" data-v-27c05c39>downloads</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-27c05c39> Practical checklists, templates and guides drawn from how we actually build. Free, no fluff, straight to the point. </p></div></div></section><section class="section section--flush-top" data-v-27c05c39><div class="container" data-v-27c05c39><div${ssrRenderAttrs(mergeProps({
				class: "res-filter",
				role: "tablist"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-27c05c39><!--[-->`);
			ssrRenderList(__props.resourceTypes, (type) => {
				_push(`<button class="${ssrRenderClass([{ "is-active": activeType.value === type }, "res-filter__btn"])}" role="tab"${ssrRenderAttr("aria-selected", activeType.value === type)} data-v-27c05c39>${ssrInterpolate(type)}</button>`);
			});
			_push(`<!--]--></div>`);
			if (filtered.value.length) {
				_push(`<div class="grid grid-3 res-grid" data-v-27c05c39><!--[-->`);
				ssrRenderList(filtered.value, (r, i) => {
					_push(`<article${ssrRenderAttrs(mergeProps({
						key: r.title,
						class: "res-card card card--hover"
					}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))} data-v-27c05c39><div class="res-card__top" data-v-27c05c39><span class="icon-tile icon-tile--sm" data-v-27c05c39>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: r.icon,
						size: 20
					}, null, _parent));
					_push(`</span><span class="res-card__format" data-v-27c05c39>${ssrInterpolate(r.format)}</span></div><h2 class="res-card__title" data-v-27c05c39>${ssrInterpolate(r.title)}</h2><p class="res-card__desc" data-v-27c05c39>${ssrInterpolate(r.description)}</p><div class="res-card__foot" data-v-27c05c39><span class="badge badge--outline" data-v-27c05c39>${ssrInterpolate(r.type)}</span></div><button class="btn btn--ghost btn--sm btn--block res-card__cta" type="button" disabled data-v-27c05c39>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "clock",
						size: 16
					}, null, _parent));
					_push(` Coming soon </button></article>`);
				});
				_push(`<!--]--></div>`);
			} else {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "res-empty" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-27c05c39><span class="icon-tile" data-v-27c05c39>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: "search" }, null, _parent));
				_push(`</span><p data-v-27c05c39>No resources in this category yet â€” check back soon.</p><button class="btn btn--ghost btn--sm" type="button" data-v-27c05c39> Show all resources </button></div>`);
			}
			_push(`</div></section>`);
			_push(ssrRenderComponent(CtaBand_default, {
				eyebrow: "Want the real thing?",
				title: "Skip the guide â€” talk to the team",
				text: "Sometimes a 20-minute conversation beats any download. Book a free consultation and get advice specific to your project.",
				"primary-label": "Get a Free Consultation",
				"primary-to": "/consultation",
				"secondary-label": "Read the Blog",
				"secondary-to": "/blog"
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$23 = _sfc_main$23.setup;
_sfc_main$23.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/ResourcesView.vue");
	return _sfc_setup$23 ? _sfc_setup$23(props, ctx) : void 0;
};
var ResourcesView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$23, [["__scopeId", "data-v-27c05c39"]]);
// resources/js/Pages/ReviewsView.vue
var ReviewsView_exports = /* @__PURE__ */ __exportAll({ default: () => ReviewsView_default });
var _sfc_main$22 = {
	__name: "ReviewsView",
	__ssrInlineRender: true,
	props: {
		clientTestimonials: {
			type: Array,
			default: () => []
		},
		studentTestimonials: {
			type: Array,
			default: () => []
		}
	},
	setup(__props) {
		const tabs = [{
			key: "clients",
			label: "Client reviews",
			icon: "briefcase",
			items: __props.clientTestimonials
		}, {
			key: "students",
			label: "Student reviews",
			icon: "graduation-cap",
			items: __props.studentTestimonials
		}];
		const active = ref("clients");
		const activeItems = computed(() => tabs.find((t) => t.key === active.value)?.items || []);
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "reviews-page" }, _attrs))} data-v-8264a7b1><section class="page-hero page-hero--compact" data-v-8264a7b1><div class="bg-grid" aria-hidden="true" data-v-8264a7b1></div><div class="container" data-v-8264a7b1><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-8264a7b1>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-8264a7b1>/</span><span aria-current="page" data-v-8264a7b1>Reviews</span></nav><div class="page-hero__inner" data-v-8264a7b1><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-8264a7b1>What people <span class="text-accent" data-v-8264a7b1>say</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-8264a7b1> Feedback from the clients we build for and the students we train. We only publish reviews we can stand behind. </p></div></div></section><section class="section section--flush-top" data-v-8264a7b1><div class="container" data-v-8264a7b1><div${ssrRenderAttrs(mergeProps({
				class: "reviews-tabs",
				role: "tablist"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-8264a7b1><!--[-->`);
			ssrRenderList(tabs, (t) => {
				_push(`<button class="${ssrRenderClass([{ "is-active": active.value === t.key }, "reviews-tab"])}" role="tab"${ssrRenderAttr("aria-selected", active.value === t.key)} data-v-8264a7b1>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: t.icon,
					size: 16
				}, null, _parent));
				_push(` ${ssrInterpolate(t.label)} <span class="reviews-tab__count" data-v-8264a7b1>${ssrInterpolate(t.items.length)}</span></button>`);
			});
			_push(`<!--]--></div><div class="grid grid-3 reviews-grid" data-v-8264a7b1><!--[-->`);
			ssrRenderList(activeItems.value, (item, i) => {
				_push(ssrRenderComponent(TestimonialCard_default, mergeProps({
					key: active.value + i,
					item
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)), null, _parent));
			});
			_push(`<!--]--></div></div></section>`);
			_push(ssrRenderComponent(CtaBand_default, {
				eyebrow: "Letâ€™s write the next one together",
				title: "Become a client â€” or a graduate",
				text: "Whether you want software built or the skills to build it yourself, weâ€™d love to help. Start with a free conversation.",
				"primary-label": "Get a Free Consultation",
				"primary-to": "/consultation",
				"secondary-label": "Explore the Academy",
				"secondary-to": "/academy"
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$22 = _sfc_main$22.setup;
_sfc_main$22.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/ReviewsView.vue");
	return _sfc_setup$22 ? _sfc_setup$22(props, ctx) : void 0;
};
var ReviewsView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$22, [["__scopeId", "data-v-8264a7b1"]]);
// resources/js/Components/ui/ServiceVisual.vue
var _sfc_main$21 = {
	__name: "ServiceVisual",
	__ssrInlineRender: true,
	props: {
		slug: {
			type: String,
			required: true
		},
		copy: {
			type: Object,
			required: true
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: ["service-visual", `service-visual--${__props.slug}`],
				"aria-hidden": "true"
			}, _attrs))} data-v-6b49d1db><div class="visual-window__top" data-v-6b49d1db><span data-v-6b49d1db></span><span data-v-6b49d1db></span><span data-v-6b49d1db></span><small data-v-6b49d1db>${ssrInterpolate(__props.copy.visualTitle)}</small></div>`);
			if (__props.slug === "web-development") {
				_push(`<div class="web-scene visual-window__body" data-v-6b49d1db><aside class="web-scene__rail" data-v-6b49d1db><!--[-->`);
				ssrRenderList(5, (i) => {
					_push(`<i data-v-6b49d1db></i>`);
				});
				_push(`<!--]--></aside><div class="web-scene__main" data-v-6b49d1db><div class="mock-heading" data-v-6b49d1db><b data-v-6b49d1db>${ssrInterpolate(__props.copy.panels[0])}</b><span data-v-6b49d1db>•••</span></div><div class="web-scene__chart" data-v-6b49d1db><!--[-->`);
				ssrRenderList([
					36,
					58,
					46,
					76,
					62,
					94,
					70,
					100
				], (height, i) => {
					_push(`<i style="${ssrRenderStyle({ height: `${height}%` })}" data-v-6b49d1db></i>`);
				});
				_push(`<!--]--></div><div class="web-scene__tiles" data-v-6b49d1db><!--[-->`);
				ssrRenderList(__props.copy.panels.slice(1), (label) => {
					_push(`<span data-v-6b49d1db>${ssrInterpolate(label)}</span>`);
				});
				_push(`<!--]--></div></div></div>`);
			} else if (__props.slug === "mobile-development") {
				_push(`<div class="mobile-scene visual-window__body" data-v-6b49d1db><div class="phone-mock" data-v-6b49d1db><div class="phone-mock__notch" data-v-6b49d1db></div><span class="phone-mock__greeting" data-v-6b49d1db>${ssrInterpolate(__props.copy.panels[0])}</span><div class="phone-mock__hero" data-v-6b49d1db>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "calendar",
					size: 25
				}, null, _parent));
				_push(`</div><div class="phone-mock__line" data-v-6b49d1db></div><div class="phone-mock__line phone-mock__line--short" data-v-6b49d1db></div><div class="phone-mock__action" data-v-6b49d1db>${ssrInterpolate(__props.copy.panels[1])}</div><div class="phone-mock__bottom" data-v-6b49d1db><i data-v-6b49d1db></i><i data-v-6b49d1db></i><i data-v-6b49d1db></i></div></div><div class="mobile-scene__notes" data-v-6b49d1db><!--[-->`);
				ssrRenderList(__props.copy.panels, (label, i) => {
					_push(`<span data-v-6b49d1db><b data-v-6b49d1db>0${ssrInterpolate(i + 1)}</b>${ssrInterpolate(label)}</span>`);
				});
				_push(`<!--]--></div></div>`);
			} else if (__props.slug === "ui-ux-design") {
				_push(`<div class="design-scene visual-window__body" data-v-6b49d1db><div class="design-scene__toolbar" data-v-6b49d1db><i data-v-6b49d1db></i><i data-v-6b49d1db></i><i data-v-6b49d1db></i><span data-v-6b49d1db>Prototype · Flow 04</span></div><div class="design-scene__canvas" data-v-6b49d1db><div class="design-card design-card--survey" data-v-6b49d1db>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: "users" }, null, _parent));
				_push(`<b data-v-6b49d1db>${ssrInterpolate(__props.copy.panels[0])}</b><span data-v-6b49d1db></span><span data-v-6b49d1db></span></div><div class="design-card design-card--screen" data-v-6b49d1db><small data-v-6b49d1db>Welcome back</small><b data-v-6b49d1db>Make it simple.</b><span data-v-6b49d1db></span><span data-v-6b49d1db></span><i data-v-6b49d1db>Continue</i></div><div class="design-card design-card--kit" data-v-6b49d1db>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: "layers" }, null, _parent));
				_push(`<b data-v-6b49d1db>${ssrInterpolate(__props.copy.panels[2])}</b><div data-v-6b49d1db><i data-v-6b49d1db></i><i data-v-6b49d1db></i><i data-v-6b49d1db></i></div></div><div class="design-scene__connector" data-v-6b49d1db></div></div></div>`);
			} else if (__props.slug === "wordpress-development") {
				_push(`<div class="cms-scene visual-window__body" data-v-6b49d1db><aside class="cms-scene__menu" data-v-6b49d1db><b data-v-6b49d1db>W</b><!--[-->`);
				ssrRenderList(5, (i) => {
					_push(`<i data-v-6b49d1db></i>`);
				});
				_push(`<!--]--></aside><div class="cms-scene__editor" data-v-6b49d1db><div class="cms-scene__toolbar" data-v-6b49d1db><span data-v-6b49d1db>${ssrInterpolate(__props.copy.panels[0])}</span><span data-v-6b49d1db>Preview　 Publish</span></div><div class="cms-scene__page" data-v-6b49d1db><small data-v-6b49d1db>YOUR BRAND · JOURNAL</small><b data-v-6b49d1db>Stories worth sharing.</b><span data-v-6b49d1db></span><div data-v-6b49d1db><i data-v-6b49d1db></i><i data-v-6b49d1db></i><i data-v-6b49d1db></i></div></div></div></div>`);
			} else if (__props.slug === "ecommerce-development") {
				_push(`<div class="commerce-scene visual-window__body" data-v-6b49d1db><div class="commerce-scene__shop" data-v-6b49d1db><div class="commerce-scene__nav" data-v-6b49d1db><b data-v-6b49d1db>GOOD GOODS</b><span data-v-6b49d1db>Shop　 About　 `);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "cart",
					size: 15
				}, null, _parent));
				_push(`</span></div><div class="commerce-scene__product" data-v-6b49d1db><div class="commerce-scene__product-art" data-v-6b49d1db><i data-v-6b49d1db></i><i data-v-6b49d1db></i><i data-v-6b49d1db></i></div><div data-v-6b49d1db><small data-v-6b49d1db>FEATURED COLLECTION</small><b data-v-6b49d1db>Everyday essentials</b><span data-v-6b49d1db>Thoughtfully made for daily life.</span><button data-v-6b49d1db>Explore collection　→</button></div></div><div class="commerce-scene__steps" data-v-6b49d1db><!--[-->`);
				ssrRenderList(__props.copy.panels, (label, i) => {
					_push(`<span data-v-6b49d1db><b data-v-6b49d1db>0${ssrInterpolate(i + 1)}</b>${ssrInterpolate(label)}</span>`);
				});
				_push(`<!--]--></div></div></div>`);
			} else if (__props.slug === "ai-integration") {
				_push(`<div class="ai-scene visual-window__body" data-v-6b49d1db><div class="ai-scene__sources" data-v-6b49d1db><!--[-->`);
				ssrRenderList(__props.copy.panels, (label, i) => {
					_push(`<span data-v-6b49d1db>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: i === 0 ? "database" : i === 1 ? "search" : "shield-check",
						size: 17
					}, null, _parent));
					_push(`${ssrInterpolate(label)}</span>`);
				});
				_push(`<!--]--></div><div class="ai-scene__chat" data-v-6b49d1db><div class="ai-scene__question" data-v-6b49d1db>How do I update our billing details?</div><div class="ai-scene__answer" data-v-6b49d1db><span data-v-6b49d1db>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "sparkles",
					size: 16
				}, null, _parent));
				_push(` Assistant</span><p data-v-6b49d1db>Open Settings, then choose Billing to edit the company payment details.</p><small data-v-6b49d1db>Sources · Billing guide, section 2</small></div><div class="ai-scene__input" data-v-6b49d1db>Ask about your workspace… <b data-v-6b49d1db>↑</b></div></div></div>`);
			} else if (__props.slug === "devops-cloud") {
				_push(`<div class="pipeline-scene visual-window__body" data-v-6b49d1db><div class="pipeline-scene__meta" data-v-6b49d1db><span data-v-6b49d1db>main · latest change</span><b data-v-6b49d1db><i data-v-6b49d1db></i> Release healthy</b></div><div class="pipeline-scene__flow" data-v-6b49d1db><!--[-->`);
				ssrRenderList(__props.copy.panels, (label, i) => {
					_push(`<!--[--><div class="pipeline-node" data-v-6b49d1db><span data-v-6b49d1db>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: i === 0 ? "code" : i === 1 ? "check-circle" : "cloud",
						size: 20
					}, null, _parent));
					_push(`</span><b data-v-6b49d1db>${ssrInterpolate(label)}</b><small data-v-6b49d1db>${ssrInterpolate([
						"Complete",
						"Passed",
						"Monitoring"
					][i])}</small></div>`);
					if (i < 2) _push(`<i class="pipeline-connector" data-v-6b49d1db></i>`);
					else _push(`<!---->`);
					_push(`<!--]-->`);
				});
				_push(`<!--]--></div><div class="pipeline-scene__terminal" data-v-6b49d1db><span data-v-6b49d1db>✓ Build completed</span><span data-v-6b49d1db>✓ Tests passed</span><span data-v-6b49d1db>✓ Health checks green</span></div></div>`);
			} else if (__props.slug === "qa-testing") {
				_push(`<div class="qa-scene visual-window__body" data-v-6b49d1db><div class="qa-scene__summary" data-v-6b49d1db><span class="qa-scene__ring" data-v-6b49d1db><b data-v-6b49d1db>98</b><small data-v-6b49d1db>checks</small></span><div data-v-6b49d1db><small data-v-6b49d1db>RELEASE CANDIDATE · #184</small><b data-v-6b49d1db>Quality gate passed</b><span data-v-6b49d1db>All critical journeys verified</span></div></div><div class="qa-scene__checks" data-v-6b49d1db><!--[-->`);
				ssrRenderList(__props.copy.panels, (label, i) => {
					_push(`<span data-v-6b49d1db>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "check-circle",
						size: 17
					}, null, _parent));
					_push(`<b data-v-6b49d1db>${ssrInterpolate(label)}</b><small data-v-6b49d1db>${ssrInterpolate([
						"12 cases",
						"46 cases",
						"3 scenarios"
					][i])}</small></span>`);
				});
				_push(`<!--]--></div></div>`);
			} else {
				_push(`<div class="roadmap-scene visual-window__body" data-v-6b49d1db><div class="roadmap-scene__current" data-v-6b49d1db><small data-v-6b49d1db>NOW</small><b data-v-6b49d1db>Disconnected tools</b><span data-v-6b49d1db>Manual handoffs · duplicate data</span></div><div class="roadmap-scene__track" data-v-6b49d1db><i data-v-6b49d1db></i><i data-v-6b49d1db></i><i data-v-6b49d1db></i></div><div class="roadmap-scene__phases" data-v-6b49d1db><!--[-->`);
				ssrRenderList(__props.copy.panels, (label, i) => {
					_push(`<span data-v-6b49d1db><b data-v-6b49d1db>0${ssrInterpolate(i + 1)}</b><strong data-v-6b49d1db>${ssrInterpolate(label)}</strong><small data-v-6b49d1db>${ssrInterpolate([
						"Map and prioritize",
						"Connect the workflow",
						"Modern platform"
					][i])}</small></span>`);
				});
				_push(`<!--]--></div><div class="roadmap-scene__future" data-v-6b49d1db>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: "layers" }, null, _parent));
				_push(`<span data-v-6b49d1db><small data-v-6b49d1db>FUTURE STATE</small><b data-v-6b49d1db>Connected operations</b></span></div></div>`);
			}
			_push(`<div class="visual-window__caption" data-v-6b49d1db><span class="visual-window__pulse" data-v-6b49d1db></span>${ssrInterpolate(__props.copy.visualNote)}</div></div>`);
		};
	}
};
var _sfc_setup$21 = _sfc_main$21.setup;
_sfc_main$21.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/ServiceVisual.vue");
	return _sfc_setup$21 ? _sfc_setup$21(props, ctx) : void 0;
};
var ServiceVisual_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$21, [["__scopeId", "data-v-6b49d1db"]]);
// resources/js/serviceTranslations.js
var serviceArabic = {
	"web-development": {
		short: "تطبيقات ومنصات ويب سريعة وقابلة للتوسع باستخدام أطر عمل حديثة.",
		problem: "تتوقف الأدوات الجاهزة عن مواكبة النمو وتبطئ فريقك. أنت بحاجة إلى برمجيات مصممة لطريقة عمل شركتك.",
		solution: "نصمم ونطور تطبيقات ويب مخصصة، من المنصات الداخلية إلى المنتجات الموجهة للعملاء، بهندسة واضحة وواجهات برمجية موثوقة وأداء يواكب نموك.",
		features: [
			"منصات SaaS وأنظمة داخلية مخصصة",
			"تطبيقات ويب تقدمية (PWA)",
			"تصميم واجهات REST وGraphQL البرمجية",
			"ميزات فورية ولوحات معلومات",
			"تكاملات الطرف الثالث والمدفوعات",
			"تحسين الأداء ومؤشرات الويب الأساسية"
		]
	},
	"mobile-development": {
		short: "تطبيقات iOS وAndroid بجودة أصلية من قاعدة برمجية واحدة.",
		problem: "يقضي عملاؤك وقتهم على هواتفهم، لكن تطوير تطبيقين منفصلين لـ iOS وAndroid بطيء ومكلف.",
		solution: "نطور تطبيقات متعددة المنصات بمظهر وأداء أصليين، مع العمل دون اتصال والإشعارات الفورية وتجربة سلسة، ثم نطلقها على المتجرين من قاعدة برمجية واحدة.",
		features: [
			"تطوير متعدد المنصات باستخدام React Native أو Flutter",
			"تطبيقات iOS وAndroid أصلية عند الحاجة",
			"العمل دون اتصال ومزامنة البيانات",
			"الإشعارات الفورية",
			"النشر على App Store وPlay Store",
			"تحليلات التطبيق وتقارير الأعطال"
		]
	},
	"ui-ux-design": {
		short: "تصميم منتجات قائم على البحث يحول الزوار إلى مستخدمين.",
		problem: "تؤدي الواجهات المربكة إلى تراجع التحويل والاحتفاظ بالمستخدمين، مهما كانت جودة التقنية وراءها.",
		solution: "نرسم رحلات المستخدم، ونبني النماذج الأولية بسرعة، ونصمم واجهات متاحة ومتوافقة مع علامتك التجارية، مدعومة بنظام تصميم قابل لإعادة الاستخدام.",
		features: [
			"أبحاث تجربة المستخدم وتدفقاته",
			"الهيكلة الأولية والنماذج التفاعلية",
			"أنظمة التصميم ومكتبات المكونات",
			"تدقيق إمكانية الوصول (WCAG)",
			"تصميم التفاعل والحركة",
			"اختبار سهولة الاستخدام"
		]
	},
	"wordpress-development": {
		short: "قوالب وإضافات مخصصة ومواقع WordPress بلا واجهة تقليدية.",
		problem: "القوالب العامة بطيئة ومزدحمة وصعبة التوسعة، وغالبًا لا تناسب علامتك أو سير عملك.",
		solution: "نطور قوالب وإضافات خفيفة، أو نفصل WordPress كواجهة خلفية لموقع حديث، ليكون سريعًا وآمنًا وسهل الإدارة.",
		features: [
			"تطوير قوالب مخصصة",
			"تطوير إضافات مخصصة",
			"WordPress منفصل الواجهة (Headless)",
			"متاجر WooCommerce",
			"تحسين السرعة وتعزيز الأمان",
			"نقل المحتوى"
		]
	},
	"ecommerce-development": {
		short: "متاجر إلكترونية عالية التحويل وقابلة للتوسع مع نمو منتجاتك.",
		problem: "تترك عمليات الدفع البطيئة والكتالوجات المعقدة والارتباط بمنصة واحدة إيرادات محتملة دون استثمار.",
		solution: "نبني ونحسن واجهات المتاجر المخصصة أو القائمة على Shopify وWooCommerce، مع دفع سلس وإدارة مخزون واضحة وتحليلات مفيدة.",
		features: [
			"واجهات متاجر مخصصة ومنفصلة الواجهة",
			"Shopify وWooCommerce",
			"تحسين الدفع وعمليات الشراء",
			"إدارة المخزون والطلبات",
			"الاشتراكات والأسواق متعددة البائعين",
			"تحسين معدل التحويل"
		]
	},
	"ai-integration": {
		short: "ميزات ذكاء اصطناعي عملية تضيف قيمة حقيقية إلى منتجك.",
		problem: "الذكاء الاصطناعي حاضر في كل مكان، لكن إضافته بلا خطة تهدر الميزانية وتنتج ميزات شكلية لا يستخدمها العملاء.",
		solution: "ندمج نماذج اللغة والتعلم الآلي حيث تفيد منتجك فعلًا، مثل المساعدات والبحث والأتمتة وفهم المستندات، مع ضوابط واضحة وتكاليف محسوبة.",
		features: [
			"تكامل نماذج اللغة وروبوتات المحادثة",
			"التوليد المعزز بالاسترجاع (RAG)",
			"البحث الدلالي والبحث بالذكاء الاصطناعي",
			"أتمتة سير العمل",
			"استخراج المستندات والبيانات",
			"تقييم النماذج وضوابط الاستخدام"
		]
	},
	"devops-cloud": {
		short: "بنية تحتية موثوقة وعمليات CI/CD وسحابة تتوسع عند الحاجة.",
		problem: "عمليات النشر اليدوية والانقطاعات المفاجئة وفواتير السحابة المتزايدة تجعل إطلاق التحديثات بطيئًا ومحفوفًا بالمخاطر.",
		solution: "نؤتمت مسار التسليم، ونعرّف البنية التحتية برمجيًا، ونضبط المراقبة حتى تصبح الإصدارات مستقرة والتوافر مرتفعًا والتكاليف قابلة للتوقع.",
		features: [
			"مسارات التكامل والنشر المستمر CI/CD",
			"البنية التحتية كتعليمات برمجية",
			"الحاويات وKubernetes",
			"المراقبة والرصد",
			"تحسين تكاليف السحابة",
			"عمليات نشر دون توقف"
		]
	},
	"qa-testing": {
		short: "اختبارات آلية ويدوية تمنحك الثقة عند الإطلاق بدل المفاجآت.",
		problem: "تؤثر الأخطاء التي تظهر بعد الإطلاق على الثقة والتكلفة، وتبطئ كل إصدار لاحق.",
		solution: "نبني تغطية اختبار تناسب مستوى المخاطر لديك، من اختبارات شاملة وواجهات API والأداء إلى ضمان جودة يدوي منظم قبل كل إطلاق.",
		features: [
			"استراتيجية الاختبار والتخطيط",
			"اختبارات شاملة آلية",
			"اختبارات API والتكامل",
			"اختبارات الأداء والحمل",
			"اختبارات يدوية واستكشافية",
			"اختبارات الانحدار ضمن CI"
		]
	},
	"digital-transformation": {
		short: "تحديث الأنظمة والعمليات القديمة لتناسب طريقة عملك اليوم.",
		problem: "تعيق الأنظمة القديمة والعمليات اليدوية فرق العمل وتجعل النمو أكثر صعوبة.",
		solution: "نقيّم تقنياتك ونضع خارطة تحديث منخفضة المخاطر، ثم ننقل الأنظمة أو نؤتمت العمليات خطوة بخطوة مع استمرار العمل.",
		features: [
			"تحديث الأنظمة القديمة",
			"أتمتة العمليات",
			"ترحيل البيانات والتكامل",
			"الانتقال إلى السحابة",
			"استشارات تقنية",
			"تمكين الفرق"
		]
	}
};
// resources/js/servicePageContent.js
var servicePageContent = {
	"web-development": {
		en: {
			overview: "From the first product prototype to a platform serving a growing customer base, we build web software around your real workflows. Each engagement covers the decisions behind the code: clear requirements, maintainable architecture, accessible interfaces and a release plan your team can own.",
			outcomes: [
				"A product shaped around your business rules",
				"A foundation that can grow without a costly rewrite",
				"Connected systems with dependable data flow"
			],
			useCases: [
				"Customer portals and SaaS products",
				"Internal tools and workflow dashboards",
				"API platforms and system integrations"
			],
			faqs: [
				{
					question: "Can you take over an existing web application?",
					answer: "Yes. We review the codebase, deployment setup and priority issues first, then agree on a practical improvement plan before making changes."
				},
				{
					question: "Can you work with our existing technology stack?",
					answer: "Yes. We can extend a suitable existing stack, or explain the trade-offs if a different foundation would better support your goals."
				},
				{
					question: "Will our team be able to maintain the product?",
					answer: "We document important decisions, use clear code conventions and can include handover sessions so your team understands how the product fits together."
				}
			]
		},
		ar: {
			overview: "من النموذج الأولي إلى المنصة التي تخدم قاعدة عملاء متنامية، نبني برمجيات ويب تناسب سير العمل الفعلي لديك. يشمل العمل تحديد المتطلبات والهندسة القابلة للصيانة والواجهات المتاحة وخطة إطلاق يستطيع فريقك إدارتها.",
			outcomes: [
				"منتج مصمم وفق قواعد عملك",
				"أساس قابل للنمو دون إعادة بناء مكلفة",
				"أنظمة مترابطة وتدفق بيانات موثوق"
			],
			useCases: [
				"بوابات العملاء ومنتجات SaaS",
				"أدوات داخلية ولوحات سير العمل",
				"منصات API وتكامل الأنظمة"
			],
			faqs: [
				{
					question: "هل يمكنكم استلام تطبيق ويب قائم؟",
					answer: "نعم. نراجع قاعدة الكود وإعدادات النشر والمشكلات ذات الأولوية، ثم نتفق على خطة تحسين عملية قبل البدء."
				},
				{
					question: "هل يمكنكم العمل بتقنياتنا الحالية؟",
					answer: "نعم. يمكننا توسيع التقنيات المناسبة لديك، أو توضيح الخيارات إذا كان أساس تقني مختلف سيخدم أهدافك بصورة أفضل."
				},
				{
					question: "هل سيتمكن فريقنا من صيانة المنتج؟",
					answer: "نوثق القرارات المهمة ونتبع أسلوبًا واضحًا في كتابة الكود، ويمكننا تقديم جلسات تسليم لشرح مكونات المنتج لفريقك."
				}
			]
		}
	},
	"mobile-development": {
		en: {
			overview: "We plan and build mobile experiences around the moments your customers need your product most. From onboarding and offline behavior to store submission and analytics, the app is designed to feel dependable in everyday use and straightforward to improve after launch.",
			outcomes: [
				"Consistent experiences across iOS and Android",
				"A simpler release path for new features",
				"Useful insight into crashes and user behavior"
			],
			useCases: [
				"Customer and member apps",
				"Field service and operations tools",
				"Booking, commerce and on-demand products"
			],
			faqs: [
				{
					question: "Should we build native or cross-platform?",
					answer: "We recommend the approach after reviewing your required device features, performance needs, budget and release timeline."
				},
				{
					question: "Do you help publish the app?",
					answer: "Yes. We prepare release builds, store listings and submission materials, and support the review process for the Apple App Store and Google Play."
				},
				{
					question: "Can the app connect to our current website or system?",
					answer: "Yes. We can connect the app to your existing APIs, identity provider, payment services and operational systems where suitable interfaces are available."
				}
			]
		},
		ar: {
			overview: "نخطط ونبني تجربة الجوال حول اللحظات التي يحتاج فيها عملاؤك إلى منتجك. من التسجيل والعمل دون اتصال إلى النشر والتحليلات، نصمم التطبيق ليكون موثوقًا في الاستخدام اليومي وسهل التطوير بعد الإطلاق.",
			outcomes: [
				"تجربة متناسقة على iOS وAndroid",
				"مسار أبسط لإطلاق الميزات الجديدة",
				"معلومات مفيدة عن الأعطال وسلوك المستخدم"
			],
			useCases: [
				"تطبيقات العملاء والأعضاء",
				"أدوات الخدمات الميدانية والعمليات",
				"الحجوزات والتجارة والخدمات عند الطلب"
			],
			faqs: [
				{
					question: "هل نختار تطبيقًا أصليًا أم متعدد المنصات؟",
					answer: "نوصي بالنهج المناسب بعد مراجعة ميزات الأجهزة والأداء والميزانية والجدول الزمني للإطلاق."
				},
				{
					question: "هل تساعدون في نشر التطبيق؟",
					answer: "نعم. نجهز نسخ الإصدار وصفحات المتاجر ومواد التقديم، وندعم المراجعة في Apple App Store وGoogle Play."
				},
				{
					question: "هل يتصل التطبيق بموقعنا أو أنظمتنا الحالية؟",
					answer: "نعم. يمكننا ربط التطبيق بواجهات API الحالية وخدمات الهوية والدفع والأنظمة التشغيلية المناسبة."
				}
			]
		}
	},
	"ui-ux-design": {
		en: {
			overview: "Good product design makes the next step clear. We combine user research, information architecture and interface design to reduce friction, explain complex workflows and give your engineering team a practical system to build from.",
			outcomes: [
				"User journeys grounded in real needs",
				"Consistent interfaces across key screens",
				"Design files and components ready for implementation"
			],
			useCases: [
				"New product discovery and MVP design",
				"Redesigns for usability or conversion",
				"Design systems for growing product teams"
			],
			faqs: [
				{
					question: "Do you design before the product requirements are finalized?",
					answer: "Yes. Discovery and prototyping can help clarify requirements, test assumptions and make implementation decisions earlier."
				},
				{
					question: "Will the designs be ready for developers?",
					answer: "We provide organized Figma files, reusable components and implementation notes, and can work directly with your engineers during handoff."
				},
				{
					question: "Can you improve one part of an existing product?",
					answer: "Yes. We can focus on a specific journey, screen group or accessibility issue instead of redesigning the entire product."
				}
			]
		},
		ar: {
			overview: "يجعل تصميم المنتج الجيد الخطوة التالية واضحة. نجمع بين أبحاث المستخدم وهندسة المعلومات وتصميم الواجهات لتقليل التعقيد وشرح سير العمل ومنح فريق التطوير نظامًا عمليًا للبناء عليه.",
			outcomes: [
				"رحلات مستخدم مبنية على احتياجات حقيقية",
				"واجهات متناسقة عبر الشاشات المهمة",
				"ملفات ومكونات تصميم جاهزة للتنفيذ"
			],
			useCases: [
				"اكتشاف منتج جديد وتصميم نسخة أولية",
				"إعادة تصميم لتحسين سهولة الاستخدام أو التحويل",
				"أنظمة تصميم لفرق المنتجات المتنامية"
			],
			faqs: [
				{
					question: "هل تصممون قبل اكتمال متطلبات المنتج؟",
					answer: "نعم. يساعد الاستكشاف والنمذجة الأولية على توضيح المتطلبات واختبار الافتراضات واتخاذ قرارات التنفيذ مبكرًا."
				},
				{
					question: "هل تكون التصاميم جاهزة للمطورين؟",
					answer: "نوفر ملفات Figma منظمة ومكونات قابلة لإعادة الاستخدام وملاحظات للتنفيذ، ويمكننا التنسيق مباشرة مع المطورين أثناء التسليم."
				},
				{
					question: "هل يمكنكم تحسين جزء واحد من منتج قائم؟",
					answer: "نعم. يمكننا التركيز على رحلة أو مجموعة شاشات أو مشكلة في إمكانية الوصول دون إعادة تصميم المنتج كاملًا."
				}
			]
		}
	},
	"wordpress-development": {
		en: {
			overview: "Your content team should be able to publish confidently without fighting the website. We create WordPress experiences that are fast, secure and easy to manage, from custom editorial tools to headless setups connected to a modern frontend.",
			outcomes: [
				"A site aligned with your brand and publishing workflow",
				"A cleaner content editing experience",
				"Improved performance and a maintainable setup"
			],
			useCases: [
				"Business and editorial websites",
				"Custom WordPress themes and plugins",
				"Headless CMS and WooCommerce builds"
			],
			faqs: [
				{
					question: "Can you improve an existing WordPress website?",
					answer: "Yes. We can assess the theme, plugins, speed and security, then scope targeted fixes or a larger rebuild."
				},
				{
					question: "Will our team be able to edit the content?",
					answer: "Yes. We build clear editing controls and can train your team to manage pages, media and common content updates."
				},
				{
					question: "Do you support WooCommerce?",
					answer: "Yes. We can build or improve WooCommerce stores, including product layouts, checkout and integrations."
				}
			]
		},
		ar: {
			overview: "يجب أن يتمكن فريق المحتوى من النشر بثقة دون مواجهة صعوبات في الموقع. نبني مواقع WordPress سريعة وآمنة وسهلة الإدارة، من أدوات التحرير المخصصة إلى أنظمة Headless المرتبطة بواجهة حديثة.",
			outcomes: [
				"موقع يناسب علامتك وسير النشر لديك",
				"تجربة أسهل لتحرير المحتوى",
				"أداء أفضل وبنية قابلة للصيانة"
			],
			useCases: [
				"مواقع الشركات والمحتوى",
				"قوالب وإضافات WordPress مخصصة",
				"أنظمة Headless ومتاجر WooCommerce"
			],
			faqs: [
				{
					question: "هل يمكنكم تحسين موقع WordPress قائم؟",
					answer: "نعم. نراجع القالب والإضافات والسرعة والأمان، ثم نحدد إصلاحات مناسبة أو إعادة بناء أوسع."
				},
				{
					question: "هل يستطيع فريقنا تحرير المحتوى؟",
					answer: "نعم. ننشئ أدوات تحرير واضحة ويمكننا تدريب فريقك على إدارة الصفحات والوسائط والتحديثات المعتادة."
				},
				{
					question: "هل تدعمون WooCommerce؟",
					answer: "نعم. نبني متاجر WooCommerce أو نحسنها، بما يشمل صفحات المنتجات والدفع والتكاملات."
				}
			]
		}
	},
	"ecommerce-development": {
		en: {
			overview: "An online store has to make discovery, checkout and order management work together. We improve the complete shopping journey, connect the tools behind it and build a storefront that your team can operate as your catalog and sales grow.",
			outcomes: [
				"A clearer path from product discovery to checkout",
				"Connected payments, inventory and order workflows",
				"A storefront built to support new products and channels"
			],
			useCases: [
				"New direct-to-consumer stores",
				"Shopify or WooCommerce improvements",
				"Custom catalogs, subscriptions and marketplaces"
			],
			faqs: [
				{
					question: "Can you work with our current commerce platform?",
					answer: "Yes. We work with Shopify and WooCommerce and can advise when a custom or headless storefront is appropriate."
				},
				{
					question: "Can you connect payment and shipping providers?",
					answer: "Yes. We integrate supported payment, shipping, inventory and analytics services based on your region and operating needs."
				},
				{
					question: "Can you improve checkout without replacing the whole store?",
					answer: "Yes. We can focus on checkout, product discovery, performance or another part of the buying journey."
				}
			]
		},
		ar: {
			overview: "يحتاج المتجر الإلكتروني إلى تنسيق اكتشاف المنتجات والدفع وإدارة الطلبات. نحسن رحلة الشراء كاملة، ونربط الأدوات التي تديرها، ونبني واجهة يستطيع فريقك تشغيلها مع نمو المنتجات والمبيعات.",
			outcomes: [
				"مسار أوضح من اكتشاف المنتج إلى الدفع",
				"ترابط الدفع والمخزون والطلبات",
				"واجهة تدعم المنتجات وقنوات البيع الجديدة"
			],
			useCases: [
				"متاجر مباشرة للمستهلك",
				"تحسين متاجر Shopify أو WooCommerce",
				"كتالوجات مخصصة واشتراكات وأسواق متعددة البائعين"
			],
			faqs: [
				{
					question: "هل يمكنكم العمل على منصة التجارة الحالية؟",
					answer: "نعم. نعمل مع Shopify وWooCommerce ونوضح متى تكون الواجهة المخصصة أو Headless مناسبة."
				},
				{
					question: "هل يمكنكم ربط الدفع والشحن؟",
					answer: "نعم. ندمج خدمات الدفع والشحن والمخزون والتحليلات المدعومة وفق بلدك واحتياجات التشغيل."
				},
				{
					question: "هل يمكن تحسين الدفع دون استبدال المتجر كاملًا؟",
					answer: "نعم. يمكننا التركيز على الدفع أو اكتشاف المنتجات أو الأداء أو أي جزء آخر من رحلة الشراء."
				}
			]
		}
	},
	"ai-integration": {
		en: {
			overview: "Useful AI starts with a well-defined job, trustworthy data and a way to measure results. We identify where automation or language models can help, integrate them into your product and add evaluation, human review and cost controls appropriate to the use case.",
			outcomes: [
				"AI features tied to a real user or business need",
				"Reliable grounding in your approved information",
				"Visibility into quality, safety and operating cost"
			],
			useCases: [
				"Support assistants and internal knowledge search",
				"Document extraction and classification",
				"Workflow automation and decision support"
			],
			faqs: [
				{
					question: "How do you decide whether AI is a good fit?",
					answer: "We start with the task, available data and success criteria. If a simpler rule-based solution is safer or more effective, we will recommend it."
				},
				{
					question: "Can the AI use our company documents?",
					answer: "Yes. We can build retrieval and search workflows over approved content, with access controls and a review of data handling requirements."
				},
				{
					question: "How do you reduce inaccurate responses?",
					answer: "We combine retrieval, evaluation, constrained outputs and human escalation where needed, then monitor quality after release."
				}
			]
		},
		ar: {
			overview: "يبدأ الذكاء الاصطناعي المفيد بمهمة واضحة وبيانات موثوقة وطريقة لقياس النتائج. نحدد فرص الأتمتة والنماذج اللغوية، ونربطها بمنتجك، ونضيف التقييم والمراجعة البشرية وضبط التكلفة حسب الاستخدام.",
			outcomes: [
				"ميزات ذكاء اصطناعي مرتبطة بحاجة فعلية",
				"إجابات مستندة إلى معلوماتك المعتمدة",
				"وضوح الجودة والسلامة وتكلفة التشغيل"
			],
			useCases: [
				"مساعدات الدعم والبحث في المعرفة الداخلية",
				"استخراج المستندات وتصنيفها",
				"أتمتة سير العمل ودعم القرار"
			],
			faqs: [
				{
					question: "كيف تحددون إن كان الذكاء الاصطناعي مناسبًا؟",
					answer: "نبدأ بالمهمة والبيانات المتاحة ومعايير النجاح. إذا كان الحل القائم على قواعد أبسط وأكثر أمانًا أو فعالية، فسنوصي به."
				},
				{
					question: "هل يمكن للذكاء الاصطناعي استخدام مستندات شركتنا؟",
					answer: "نعم. يمكننا بناء البحث والاسترجاع على محتوى معتمد، مع ضوابط وصول ومراجعة لطريقة معالجة البيانات."
				},
				{
					question: "كيف تقللون الإجابات غير الدقيقة؟",
					answer: "نجمع بين الاسترجاع والتقييم والمخرجات المحددة والتصعيد إلى الموظف عند الحاجة، ثم نراقب الجودة بعد الإطلاق."
				}
			]
		}
	},
	"devops-cloud": {
		en: {
			overview: "A reliable delivery platform helps your team release changes safely and understand what is happening in production. We improve deployment automation, infrastructure, monitoring and cloud usage in steps that fit your current team and risk profile.",
			outcomes: [
				"Repeatable deployments with fewer manual steps",
				"Clearer visibility into uptime and system health",
				"Infrastructure and cloud costs your team can understand"
			],
			useCases: [
				"CI/CD setup and release automation",
				"Cloud migration and infrastructure as code",
				"Monitoring, reliability and cost reviews"
			],
			faqs: [
				{
					question: "Can you work with our current cloud provider?",
					answer: "Yes. We can improve an existing AWS, Azure or Google Cloud setup and recommend changes based on your workloads."
				},
				{
					question: "Do you need to replace our infrastructure?",
					answer: "Usually not. We assess the current environment and prioritize safe improvements, migrations or automation where they provide clear value."
				},
				{
					question: "Can you support the team after setup?",
					answer: "Yes. We can document runbooks, train your engineers and agree on ongoing support or periodic reliability reviews."
				}
			]
		},
		ar: {
			overview: "تساعد منصة التسليم الموثوقة فريقك على إطلاق التغييرات بأمان وفهم ما يحدث في بيئة الإنتاج. نحسن النشر والبنية التحتية والمراقبة واستخدام السحابة تدريجيًا بما يناسب فريقك ومستوى المخاطر.",
			outcomes: [
				"عمليات نشر قابلة للتكرار وخطوات يدوية أقل",
				"رؤية أوضح للتوافر وصحة الأنظمة",
				"بنية وتكاليف سحابية مفهومة لفريقك"
			],
			useCases: [
				"إعداد CI/CD وأتمتة الإصدارات",
				"الانتقال إلى السحابة والبنية ككود",
				"مراجعة المراقبة والموثوقية والتكاليف"
			],
			faqs: [
				{
					question: "هل يمكنكم العمل مع مزود السحابة الحالي؟",
					answer: "نعم. نحسن إعداد AWS أو Azure أو Google Cloud القائم ونقترح التغييرات وفق أحمال العمل."
				},
				{
					question: "هل يلزم استبدال بنيتنا التحتية؟",
					answer: "غالبًا لا. نقيّم البيئة الحالية ونرتب التحسينات الآمنة أو النقل أو الأتمتة التي تحقق قيمة واضحة."
				},
				{
					question: "هل تدعمون الفريق بعد الإعداد؟",
					answer: "نعم. نوثق إجراءات التشغيل وندرب المهندسين ويمكننا الاتفاق على دعم مستمر أو مراجعات دورية للموثوقية."
				}
			]
		}
	},
	"qa-testing": {
		en: {
			overview: "Testing should protect the parts of your product that matter most without slowing every release. We map critical user journeys, choose the right balance of automated and manual checks, and make results visible in the workflow your team already uses.",
			outcomes: [
				"Faster feedback on changes that could break key flows",
				"A test strategy matched to business risk",
				"Release confidence with actionable defect reports"
			],
			useCases: [
				"Pre-release quality reviews",
				"Automation for critical web and mobile journeys",
				"API, integration and performance testing"
			],
			faqs: [
				{
					question: "Do you test manually, automatically, or both?",
					answer: "Both when appropriate. We automate stable, repeatable checks and use exploratory testing for new or complex behavior."
				},
				{
					question: "Can you add tests to an existing project?",
					answer: "Yes. We review the product and current test setup, then add coverage around the highest-risk user journeys first."
				},
				{
					question: "Will tests run as part of our release process?",
					answer: "We can connect suitable automated checks to your CI pipeline and document how the team should review failures."
				}
			]
		},
		ar: {
			overview: "تحمي الاختبارات الأجزاء الأهم في منتجك دون إبطاء كل إصدار. نحدد رحلات المستخدم الأساسية، ونختار التوازن المناسب بين الاختبارات الآلية واليدوية، ونجعل النتائج واضحة ضمن سير العمل الحالي للفريق.",
			outcomes: [
				"اكتشاف أسرع للتغييرات التي قد تكسر المسارات المهمة",
				"استراتيجية اختبار تناسب مخاطر العمل",
				"ثقة أكبر بالإطلاق وتقارير أخطاء قابلة للتنفيذ"
			],
			useCases: [
				"مراجعات الجودة قبل الإطلاق",
				"أتمتة الرحلات المهمة على الويب والجوال",
				"اختبارات API والتكامل والأداء"
			],
			faqs: [
				{
					question: "هل تختبرون يدويًا أم آليًا أم بالطريقتين؟",
					answer: "نستخدم الطريقتين عند الحاجة. نؤتمت الفحوصات المستقرة والمتكررة ونستخدم الاختبار الاستكشافي للسلوك الجديد أو المعقد."
				},
				{
					question: "هل يمكنكم إضافة اختبارات إلى مشروع قائم؟",
					answer: "نعم. نراجع المنتج والاختبارات الموجودة، ثم نبدأ بتغطية رحلات المستخدم الأعلى خطورة."
				},
				{
					question: "هل تعمل الاختبارات ضمن عملية الإصدار؟",
					answer: "يمكننا ربط الفحوصات الآلية المناسبة بمسار CI وتوثيق طريقة مراجعة الفريق لحالات الفشل."
				}
			]
		}
	},
	"digital-transformation": {
		en: {
			overview: "Modernization works best when it improves daily operations without putting the business on hold. We help you understand the current systems, prioritize the changes with the clearest value and move in manageable phases with a plan for data, people and continuity.",
			outcomes: [
				"A practical roadmap tied to operational goals",
				"Less dependence on manual or disconnected workflows",
				"A phased transition that keeps essential work moving"
			],
			useCases: [
				"Legacy application modernization",
				"Process automation and system integration",
				"Cloud adoption and data migration planning"
			],
			faqs: [
				{
					question: "Do we need to replace all of our current systems?",
					answer: "No. We identify what should be retained, integrated, improved or replaced, and sequence the work to reduce disruption."
				},
				{
					question: "How do you keep operations running during a change?",
					answer: "We plan migrations in phases, validate data and workflows, and agree on rollback and communication steps before a transition."
				},
				{
					question: "Can you help us decide what to modernize first?",
					answer: "Yes. We map constraints and opportunities, then prioritize work by business value, risk, dependencies and team capacity."
				}
			]
		},
		ar: {
			overview: "يكون التحديث أنجح عندما يحسن العمليات اليومية دون تعطيل العمل. نساعدك على فهم الأنظمة الحالية وترتيب التغييرات ذات القيمة الواضحة والتنفيذ على مراحل عملية تراعي البيانات والفرق واستمرارية العمل.",
			outcomes: [
				"خارطة طريق عملية مرتبطة بأهداف التشغيل",
				"اعتماد أقل على الإجراءات اليدوية والأنظمة المنفصلة",
				"انتقال تدريجي يحافظ على سير العمل الأساسي"
			],
			useCases: [
				"تحديث التطبيقات والأنظمة القديمة",
				"أتمتة العمليات وربط الأنظمة",
				"اعتماد السحابة وتخطيط نقل البيانات"
			],
			faqs: [
				{
					question: "هل نحتاج إلى استبدال جميع الأنظمة الحالية؟",
					answer: "لا. نحدد ما ينبغي الإبقاء عليه أو ربطه أو تحسينه أو استبداله، ثم نرتب العمل لتقليل التعطيل."
				},
				{
					question: "كيف يستمر العمل أثناء التغيير؟",
					answer: "نخطط للنقل على مراحل ونتحقق من البيانات وسير العمل ونتفق على التراجع والتواصل قبل الانتقال."
				},
				{
					question: "هل تساعدون في اختيار أولويات التحديث؟",
					answer: "نعم. نحدد القيود والفرص ثم نرتب العمل حسب القيمة والمخاطر والاعتماديات وقدرة الفريق."
				}
			]
		}
	}
};
// resources/js/serviceShowcases.js
/** Service-specific page copy and visual labels for the detail page. */
var serviceShowcases = {
	"web-development": {
		en: {
			eyebrow: "Product engineering",
			heading: "A web platform built around your workflows",
			description: "Bring customer journeys, team operations and business data into one dependable product. Start with the core workflow, then extend the platform without rebuilding its foundation.",
			visualTitle: "Operations workspace",
			visualNote: "Live product overview",
			panels: [
				"Revenue overview",
				"Customer workspace",
				"Connected API"
			],
			metrics: [
				["99.9%", "availability target"],
				["3", "connected systems"],
				["Live", "release visibility"]
			],
			sectionTitle: "From first screen to dependable platform",
			sectionCopy: "We shape the architecture around the work your product needs to do: clear interfaces for people, stable APIs for systems and a data model that can evolve.",
			steps: [
				[
					"01",
					"Map the workflow",
					"Identify users, rules, permissions and the data that moves through the product."
				],
				[
					"02",
					"Build the product core",
					"Deliver the essential journeys and integrations in reviewable increments."
				],
				[
					"03",
					"Prepare for growth",
					"Measure performance, document key decisions and leave room for new capabilities."
				]
			]
		},
		ar: {
			eyebrow: "هندسة المنتجات",
			heading: "منصة ويب مصممة وفق سير عملك",
			description: "اجمع رحلات العملاء وعمليات الفريق وبيانات العمل في منتج موثوق. ابدأ بسير العمل الأساسي ثم وسّع المنصة دون إعادة بناء أساسها.",
			visualTitle: "مساحة العمليات",
			visualNote: "نظرة مباشرة على المنتج",
			panels: [
				"نظرة عامة على الإيرادات",
				"مساحة العملاء",
				"واجهة API مترابطة"
			],
			metrics: [
				["99.9%", "هدف التوافر"],
				["3", "أنظمة مترابطة"],
				["مباشر", "وضوح الإصدارات"]
			],
			sectionTitle: "من الشاشة الأولى إلى منصة موثوقة",
			sectionCopy: "نصمم الهندسة حول ما يحتاج منتجك إلى إنجازه: واجهات واضحة للأشخاص وواجهات API مستقرة للأنظمة ونموذج بيانات قابل للتطور.",
			steps: [
				[
					"01",
					"تحديد سير العمل",
					"تحديد المستخدمين والقواعد والصلاحيات والبيانات المتدفقة عبر المنتج."
				],
				[
					"02",
					"بناء جوهر المنتج",
					"تنفيذ الرحلات الأساسية والتكاملات على مراحل قابلة للمراجعة."
				],
				[
					"03",
					"الاستعداد للنمو",
					"قياس الأداء وتوثيق القرارات وترك مساحة للميزات القادمة."
				]
			]
		}
	},
	"mobile-development": {
		en: {
			eyebrow: "Mobile product studio",
			heading: "A useful app, ready for the moments that matter",
			description: "Design the mobile journey around how people actually use their phones: quick actions, reliable sync, helpful notifications and a release process your team can repeat.",
			visualTitle: "Field app preview",
			visualNote: "One product across iOS and Android",
			panels: [
				"Today’s schedule",
				"Offline sync ready",
				"Push updates enabled"
			],
			metrics: [
				["iOS + Android", "shared product vision"],
				["Offline", "resilient journeys"],
				["Store-ready", "release preparation"]
			],
			sectionTitle: "Designed for real-world mobile use",
			sectionCopy: "We plan around connectivity, device capabilities and the small details that make an app feel natural—then support the path from first prototype to store review.",
			steps: [
				[
					"01",
					"Choose the right approach",
					"Match native or cross-platform development to your product and device needs."
				],
				[
					"02",
					"Prototype key journeys",
					"Validate onboarding, core actions and edge cases before full implementation."
				],
				[
					"03",
					"Launch with confidence",
					"Prepare store assets, analytics and crash reporting for the first release."
				]
			]
		},
		ar: {
			eyebrow: "استوديو منتجات الجوال",
			heading: "تطبيق مفيد جاهز للحظات المهمة",
			description: "صمم تجربة الجوال حسب استخدام الناس لهواتفهم: إجراءات سريعة ومزامنة موثوقة وإشعارات مفيدة ومسار إصدار يستطيع فريقك تكراره.",
			visualTitle: "معاينة تطبيق ميداني",
			visualNote: "منتج واحد على iOS وAndroid",
			panels: [
				"جدول اليوم",
				"المزامنة دون اتصال جاهزة",
				"التحديثات الفورية مفعلة"
			],
			metrics: [
				["iOS + Android", "رؤية منتج موحدة"],
				["دون اتصال", "رحلات موثوقة"],
				["جاهز للمتجر", "تحضير الإصدار"]
			],
			sectionTitle: "مصمم للاستخدام اليومي الواقعي",
			sectionCopy: "نخطط للاتصال وميزات الأجهزة والتفاصيل التي تجعل التطبيق طبيعيًا، ثم ندعم المسار من النموذج الأولي إلى مراجعة المتجر.",
			steps: [
				[
					"01",
					"اختيار النهج المناسب",
					"مواءمة التطوير الأصلي أو متعدد المنصات مع المنتج والأجهزة المطلوبة."
				],
				[
					"02",
					"تصميم الرحلات الأساسية",
					"اختبار التسجيل والإجراءات المهمة والحالات الاستثنائية قبل التنفيذ الكامل."
				],
				[
					"03",
					"إطلاق بثقة",
					"تجهيز مواد المتجر والتحليلات وتقارير الأعطال للإصدار الأول."
				]
			]
		}
	},
	"ui-ux-design": {
		en: {
			eyebrow: "Research-led design",
			heading: "Turn confusing journeys into clear product decisions",
			description: "Give customers a clear next step and give engineers a design system they can build from. Research, prototypes and usability checks make product decisions visible before they become expensive code.",
			visualTitle: "Prototype canvas",
			visualNote: "Journey mapped from insight to interface",
			panels: [
				"Research insight",
				"Testable prototype",
				"Reusable components"
			],
			metrics: [
				["WCAG", "accessibility considered"],
				["Figma", "handoff-ready files"],
				["Tested", "flows before build"]
			],
			sectionTitle: "Make the experience tangible before engineering",
			sectionCopy: "We connect evidence from users to page structure, interaction patterns and reusable components, so each design choice has a reason and a path to implementation.",
			steps: [
				[
					"01",
					"Understand the user",
					"Review feedback, tasks and friction points in the current experience."
				],
				[
					"02",
					"Explore the flow",
					"Sketch alternatives and test a clickable prototype with real scenarios."
				],
				[
					"03",
					"Hand off a system",
					"Package components, states and guidance for efficient implementation."
				]
			]
		},
		ar: {
			eyebrow: "تصميم قائم على البحث",
			heading: "حوّل الرحلات المربكة إلى قرارات واضحة",
			description: "امنح العملاء خطوة تالية واضحة والمطورين نظام تصميم يمكنهم البناء عليه. يجعل البحث والنماذج واختبارات الاستخدام قرارات المنتج واضحة قبل أن تصبح كودًا مكلفًا.",
			visualTitle: "لوحة النموذج الأولي",
			visualNote: "رحلة من المعلومة إلى الواجهة",
			panels: [
				"نتيجة بحث",
				"نموذج قابل للاختبار",
				"مكونات قابلة لإعادة الاستخدام"
			],
			metrics: [
				["WCAG", "مراعاة إمكانية الوصول"],
				["Figma", "ملفات جاهزة للتسليم"],
				["مختبرة", "رحلات قبل التطوير"]
			],
			sectionTitle: "اجعل التجربة ملموسة قبل التطوير",
			sectionCopy: "نربط أدلة المستخدم بهيكل الصفحات وأنماط التفاعل والمكونات القابلة لإعادة الاستخدام لتكون لكل قرار تصميمي غاية وخطوة تنفيذ.",
			steps: [
				[
					"01",
					"فهم المستخدم",
					"مراجعة الملاحظات والمهام ونقاط التعقيد في التجربة الحالية."
				],
				[
					"02",
					"استكشاف الرحلة",
					"رسم بدائل واختبار نموذج تفاعلي مع سيناريوهات واقعية."
				],
				[
					"03",
					"تسليم نظام تصميم",
					"تجهيز المكونات والحالات والإرشادات لتسهيل التنفيذ."
				]
			]
		}
	},
	"wordpress-development": {
		en: {
			eyebrow: "Content platform engineering",
			heading: "A publishing experience your team can own",
			description: "Keep the editing experience simple while giving the site a lean, secure technical foundation. Custom blocks and content models help your team publish without depending on a developer for every update.",
			visualTitle: "Editorial control room",
			visualNote: "Content structured for your team",
			panels: [
				"Page builder blocks",
				"Editorial review",
				"Media library"
			],
			metrics: [
				["Custom", "content model"],
				["Lean", "theme and plugins"],
				["Headless", "optional delivery"]
			],
			sectionTitle: "Make publishing part of the product",
			sectionCopy: "We adapt WordPress to your editorial process: structured content, predictable page layouts and permissions that keep day-to-day publishing manageable.",
			steps: [
				[
					"01",
					"Review the publishing model",
					"Map content types, contributors, approvals and migration needs."
				],
				[
					"02",
					"Build the editing experience",
					"Create a focused theme and reusable blocks that match your brand."
				],
				[
					"03",
					"Harden and hand over",
					"Tune speed and security, then train editors on their real workflows."
				]
			]
		},
		ar: {
			eyebrow: "هندسة منصات المحتوى",
			heading: "تجربة نشر يملكها فريقك",
			description: "حافظ على سهولة التحرير مع أساس تقني خفيف وآمن. تساعد الكتل المخصصة ونماذج المحتوى فريقك على النشر دون الاعتماد على مطور لكل تحديث.",
			visualTitle: "غرفة التحرير",
			visualNote: "محتوى منظم لفريقك",
			panels: [
				"كتل بناء الصفحات",
				"مراجعة تحريرية",
				"مكتبة الوسائط"
			],
			metrics: [
				["مخصص", "نموذج المحتوى"],
				["خفيف", "قالب وإضافات"],
				["Headless", "تسليم اختياري"]
			],
			sectionTitle: "اجعل النشر جزءًا من المنتج",
			sectionCopy: "نكيّف WordPress وفق عملية التحرير لديك: محتوى منظم وقوالب متوقعة وصلاحيات تجعل النشر اليومي سهل الإدارة.",
			steps: [
				[
					"01",
					"مراجعة نموذج النشر",
					"تحديد أنواع المحتوى والمساهمين والموافقات واحتياجات النقل."
				],
				[
					"02",
					"بناء تجربة التحرير",
					"إنشاء قالب مركز وكتل قابلة لإعادة الاستخدام تناسب علامتك."
				],
				[
					"03",
					"تأمين وتسليم الموقع",
					"تحسين السرعة والأمان ثم تدريب المحررين على سير عملهم."
				]
			]
		}
	},
	"ecommerce-development": {
		en: {
			eyebrow: "Commerce experience",
			heading: "A smoother path from product discovery to checkout",
			description: "Help shoppers find the right product, trust the checkout and get clear order updates. Connect catalog, payments and fulfilment so the storefront works as one commercial system.",
			visualTitle: "Storefront conversion path",
			visualNote: "Product discovery through fulfilment",
			panels: [
				"Product detail",
				"Secure checkout",
				"Order fulfilled"
			],
			metrics: [
				["Catalog", "easy to explore"],
				["Checkout", "fewer friction points"],
				["Orders", "connected operations"]
			],
			sectionTitle: "Treat the storefront as a complete buying journey",
			sectionCopy: "We look at product discovery, cart behavior, payment options and post-purchase updates together, then improve the parts that matter to your customers and operators.",
			steps: [
				[
					"01",
					"Map the buying journey",
					"Find drop-off points across search, product pages, cart and payment."
				],
				[
					"02",
					"Connect commerce operations",
					"Align inventory, shipping, payments and customer notifications."
				],
				[
					"03",
					"Improve with evidence",
					"Track the right funnel signals and make focused conversion improvements."
				]
			]
		},
		ar: {
			eyebrow: "تجربة التجارة",
			heading: "مسار أسهل من اكتشاف المنتج إلى الدفع",
			description: "ساعد المتسوقين على العثور على المنتج المناسب وإتمام الدفع بثقة ومتابعة الطلب. اربط الكتالوج والمدفوعات والتنفيذ ليعمل المتجر كنظام تجاري متكامل.",
			visualTitle: "مسار تحويل المتجر",
			visualNote: "من اكتشاف المنتج إلى التوصيل",
			panels: [
				"تفاصيل المنتج",
				"دفع آمن",
				"تم تنفيذ الطلب"
			],
			metrics: [
				["كتالوج", "سهل الاستكشاف"],
				["الدفع", "عوائق أقل"],
				["الطلبات", "عمليات مترابطة"]
			],
			sectionTitle: "تعامل مع المتجر كرحلة شراء كاملة",
			sectionCopy: "نراجع اكتشاف المنتجات وسلوك السلة وخيارات الدفع وتحديثات ما بعد الشراء معًا، ثم نحسن ما يهم العملاء وفريق التشغيل.",
			steps: [
				[
					"01",
					"تحديد رحلة الشراء",
					"العثور على نقاط الانسحاب في البحث وصفحات المنتج والسلة والدفع."
				],
				[
					"02",
					"ربط عمليات التجارة",
					"تنسيق المخزون والشحن والمدفوعات وإشعارات العملاء."
				],
				[
					"03",
					"التحسين بالبيانات",
					"متابعة إشارات مسار الشراء المناسبة وتحسين التحويل بخطوات مركزة."
				]
			]
		}
	},
	"ai-integration": {
		en: {
			eyebrow: "Applied AI",
			heading: "AI features grounded in your product and your data",
			description: "Move past demos to a useful workflow. Connect approved knowledge, retrieval and model responses with clear evaluation, human escalation and operating-cost visibility.",
			visualTitle: "Knowledge assistant",
			visualNote: "Grounded answers with source context",
			panels: [
				"Approved knowledge",
				"Relevant retrieval",
				"Reviewed answer"
			],
			metrics: [
				["RAG", "context-aware responses"],
				["Human review", "when confidence is low"],
				["Tracked", "quality and usage cost"]
			],
			sectionTitle: "Build a reliable path from question to answer",
			sectionCopy: "A production AI feature needs more than a model call. We shape the knowledge sources, retrieval behavior and review path around what a correct answer means in your business.",
			steps: [
				[
					"01",
					"Select a useful task",
					"Define the user need and how a successful outcome will be measured."
				],
				[
					"02",
					"Connect trusted context",
					"Prepare approved sources, access rules and retrieval behavior."
				],
				[
					"03",
					"Evaluate before scaling",
					"Check answer quality, escalation paths, latency and cost."
				]
			]
		},
		ar: {
			eyebrow: "ذكاء اصطناعي تطبيقي",
			heading: "ميزات ذكاء اصطناعي مرتبطة بمنتجك وبياناتك",
			description: "انتقل من العرض التجريبي إلى سير عمل مفيد. اربط المعرفة المعتمدة والاسترجاع وإجابات النموذج بالتقييم والتصعيد البشري ووضوح تكاليف التشغيل.",
			visualTitle: "مساعد المعرفة",
			visualNote: "إجابات مستندة إلى مصادر واضحة",
			panels: [
				"معرفة معتمدة",
				"استرجاع ذو صلة",
				"إجابة تمت مراجعتها"
			],
			metrics: [
				["RAG", "إجابات مرتبطة بالسياق"],
				["مراجعة بشرية", "عند انخفاض الثقة"],
				["متابعة", "الجودة وتكلفة الاستخدام"]
			],
			sectionTitle: "ابنِ مسارًا موثوقًا من السؤال إلى الإجابة",
			sectionCopy: "تحتاج ميزة الذكاء الاصطناعي في بيئة الإنتاج إلى أكثر من استدعاء نموذج. نصمم مصادر المعرفة والاسترجاع والمراجعة وفق معنى الإجابة الصحيحة في عملك.",
			steps: [
				[
					"01",
					"اختيار مهمة مفيدة",
					"تحديد حاجة المستخدم وطريقة قياس النتيجة الناجحة."
				],
				[
					"02",
					"ربط سياق موثوق",
					"إعداد المصادر المعتمدة وقواعد الوصول وآلية الاسترجاع."
				],
				[
					"03",
					"التقييم قبل التوسع",
					"فحص جودة الإجابات والتصعيد والسرعة والتكلفة."
				]
			]
		}
	},
	"devops-cloud": {
		en: {
			eyebrow: "Cloud delivery",
			heading: "A calmer release path and infrastructure you can see",
			description: "Make delivery repeatable and production easier to understand. Automate build and deployment steps, add useful monitoring and shape cloud resources around the real workload.",
			visualTitle: "Release pipeline",
			visualNote: "A change moves through visible quality gates",
			panels: [
				"Commit",
				"Build + test",
				"Deploy + observe"
			],
			metrics: [
				["Automated", "repeatable releases"],
				["Observable", "service health signals"],
				["Right-sized", "cloud resources"]
			],
			sectionTitle: "Turn infrastructure into a dependable product capability",
			sectionCopy: "We improve delivery in practical stages, with clear rollback paths and runbooks so your engineers can understand and operate the platform after handover.",
			steps: [
				[
					"01",
					"Assess the current platform",
					"Review deployment friction, incidents, cloud use and team ownership."
				],
				[
					"02",
					"Automate safe delivery",
					"Add pipeline checks, infrastructure definitions and controlled releases."
				],
				[
					"03",
					"Observe and tune",
					"Make service health visible and adjust reliability and spend over time."
				]
			]
		},
		ar: {
			eyebrow: "التسليم السحابي",
			heading: "إصدارات أكثر هدوءًا وبنية تحتية واضحة",
			description: "اجعل التسليم قابلًا للتكرار والإنتاج أسهل للفهم. أتمت خطوات البناء والنشر وأضف مراقبة مفيدة وصمم موارد السحابة وفق أحمال العمل الفعلية.",
			visualTitle: "مسار الإصدار",
			visualNote: "يمر التغيير عبر بوابات جودة واضحة",
			panels: [
				"تغيير الكود",
				"بناء واختبار",
				"نشر ومراقبة"
			],
			metrics: [
				["مؤتمت", "إصدارات قابلة للتكرار"],
				["مرئي", "مؤشرات صحة الخدمة"],
				["ملائم", "موارد سحابية مناسبة"]
			],
			sectionTitle: "اجعل البنية التحتية قدرة موثوقة للمنتج",
			sectionCopy: "نحسن التسليم على مراحل عملية مع مسارات تراجع واضحة وإجراءات تشغيل تساعد المهندسين على فهم المنصة وإدارتها بعد التسليم.",
			steps: [
				[
					"01",
					"تقييم المنصة الحالية",
					"مراجعة صعوبات النشر والحوادث واستخدام السحابة وملكية الفريق."
				],
				[
					"02",
					"أتمتة التسليم الآمن",
					"إضافة فحوصات للمسار وتعريف البنية وإصدارات مضبوطة."
				],
				[
					"03",
					"المراقبة والتحسين",
					"توضيح صحة الخدمة وضبط الموثوقية والإنفاق بمرور الوقت."
				]
			]
		}
	},
	"qa-testing": {
		en: {
			eyebrow: "Product quality",
			heading: "Protect the journeys customers rely on",
			description: "Focus testing effort on the failures that would hurt users or operations most. Combine a purposeful automation suite with exploratory checks and actionable release reports.",
			visualTitle: "Quality gate",
			visualNote: "Risk-based checks before a release",
			panels: [
				"Critical journey",
				"Regression suite",
				"Release decision"
			],
			metrics: [
				["API + UI", "checks at the right layer"],
				["Risk-led", "coverage priorities"],
				["Actionable", "defect evidence"]
			],
			sectionTitle: "Put confidence where it changes the release decision",
			sectionCopy: "We build coverage around important behavior instead of chasing a test count. The result is a useful signal developers can act on before changes reach customers.",
			steps: [
				[
					"01",
					"Prioritize product risk",
					"Identify critical journeys, recent defects and high-impact integrations."
				],
				[
					"02",
					"Choose the right checks",
					"Balance API, browser, performance and exploratory testing."
				],
				[
					"03",
					"Make quality visible",
					"Run checks in the delivery workflow and report clear reproduction steps."
				]
			]
		},
		ar: {
			eyebrow: "جودة المنتج",
			heading: "احمِ الرحلات التي يعتمد عليها العملاء",
			description: "ركز الاختبار على الأعطال الأكثر ضررًا للمستخدمين أو العمليات. اجمع بين الأتمتة الهادفة والاختبارات الاستكشافية وتقارير إصدار قابلة للتنفيذ.",
			visualTitle: "بوابة الجودة",
			visualNote: "فحوصات قائمة على المخاطر قبل الإصدار",
			panels: [
				"رحلة أساسية",
				"اختبارات الانحدار",
				"قرار الإصدار"
			],
			metrics: [
				["API + UI", "فحوصات في المستوى المناسب"],
				["حسب المخاطر", "أولويات التغطية"],
				["قابل للتنفيذ", "أدلة العيوب"]
			],
			sectionTitle: "ضع الثقة حيث تؤثر في قرار الإصدار",
			sectionCopy: "نبني التغطية حول السلوك المهم بدل مطاردة عدد الاختبارات. والنتيجة إشارة مفيدة يستطيع المطورون العمل عليها قبل وصول التغييرات للعملاء.",
			steps: [
				[
					"01",
					"ترتيب مخاطر المنتج",
					"تحديد الرحلات المهمة والعيوب الحديثة والتكاملات عالية الأثر."
				],
				[
					"02",
					"اختيار الفحوصات المناسبة",
					"موازنة اختبارات API والمتصفح والأداء والاستكشاف."
				],
				[
					"03",
					"إظهار الجودة",
					"تشغيل الفحوصات ضمن التسليم وتقديم خطوات واضحة لإعادة إنتاج العيوب."
				]
			]
		}
	},
	"digital-transformation": {
		en: {
			eyebrow: "Modernization roadmap",
			heading: "Move essential work forward without stopping the business",
			description: "Modernize in deliberate phases: understand what you have, keep valuable systems working, connect the gaps and replace components only when the case is clear.",
			visualTitle: "Modernization roadmap",
			visualNote: "A phased path from current state to connected operations",
			panels: [
				"Understand",
				"Connect",
				"Modernize"
			],
			metrics: [
				["Phased", "manageable change"],
				["Integrated", "connected information"],
				["Enabled", "teams ready to operate"]
			],
			sectionTitle: "Sequence change around business continuity",
			sectionCopy: "We turn a broad transformation goal into a practical roadmap with dependencies, owners and measurable milestones—so improvement can happen while essential work continues.",
			steps: [
				[
					"01",
					"Map systems and processes",
					"Understand constraints, duplicate work, data and stakeholder needs."
				],
				[
					"02",
					"Prioritize the roadmap",
					"Rank opportunities by value, risk, dependency and team capacity."
				],
				[
					"03",
					"Modernize in increments",
					"Deliver improvements in phases, validate adoption and transfer ownership."
				]
			]
		},
		ar: {
			eyebrow: "خارطة التحديث",
			heading: "طوّر العمل الأساسي دون إيقاف المؤسسة",
			description: "حدّث الأنظمة على مراحل مدروسة: افهم الموجود، وأبقِ الأنظمة المفيدة قيد التشغيل، واربط الفجوات، واستبدل المكونات عندما تتضح الحاجة.",
			visualTitle: "خارطة التحديث",
			visualNote: "مسار مرحلي من الوضع الحالي إلى عمليات مترابطة",
			panels: [
				"الفهم",
				"الربط",
				"التحديث"
			],
			metrics: [
				["مرحلي", "تغيير قابل للإدارة"],
				["مترابط", "معلومات متصلة"],
				["مُمكّن", "فرق جاهزة للتشغيل"]
			],
			sectionTitle: "رتب التغيير بما يحافظ على استمرارية العمل",
			sectionCopy: "نحول هدف التحول الواسع إلى خارطة عملية تتضمن الاعتماديات والمسؤولين والمراحل القابلة للقياس، لتستمر العمليات الأساسية أثناء التحسين.",
			steps: [
				[
					"01",
					"رسم الأنظمة والعمليات",
					"فهم القيود والعمل المكرر والبيانات واحتياجات أصحاب المصلحة."
				],
				[
					"02",
					"ترتيب خارطة الطريق",
					"ترتيب الفرص حسب القيمة والمخاطر والاعتماديات وقدرة الفريق."
				],
				[
					"03",
					"التحديث على مراحل",
					"تنفيذ التحسينات والتحقق من تبنيها ونقل المسؤولية."
				]
			]
		}
	}
};
// resources/js/Pages/ServiceDetailView.vue
var ServiceDetailView_exports = /* @__PURE__ */ __exportAll({ default: () => ServiceDetailView_default });
var _sfc_main$20 = {
	__name: "ServiceDetailView",
	__ssrInlineRender: true,
	props: {
		service: {
			type: Object,
			default: null
		},
		services: {
			type: Array,
			default: () => []
		},
		slug: {
			type: String,
			default: ""
		}
	},
	setup(__props) {
		const props = __props;
		const { preferences } = inject("sitePreferences");
		const service = computed(() => props.service);
		const language = computed(() => preferences.locale === "ar" ? "ar" : "en");
		const showcase = computed(() => serviceShowcases[service.value?.slug]?.[language.value] ?? serviceShowcases["web-development"].en);
		const serviceContent = computed(() => servicePageContent[service.value?.slug]?.[language.value] ?? servicePageContent[service.value?.slug]?.en ?? {
			overview: "",
			outcomes: [],
			useCases: [],
			faqs: []
		});
		const arabicServiceTitles = {
			"web-development": "تطوير تطبيقات الويب",
			"mobile-development": "تطوير تطبيقات الجوال",
			"ui-ux-design": "تصميم واجهات وتجربة المستخدم",
			"wordpress-development": "تطوير ووردبريس وأنظمة إدارة المحتوى",
			"ecommerce-development": "تطوير التجارة الإلكترونية",
			"ai-integration": "تكامل الذكاء الاصطناعي",
			"devops-cloud": "ديف أوبس والحلول السحابية",
			"qa-testing": "ضمان الجودة والاختبار",
			"digital-transformation": "التحول الرقمي"
		};
		const serviceTitle = computed(() => service.value ? language.value === "ar" ? arabicServiceTitles[service.value.slug] : service.value.title : "");
		const serviceFeatures = computed(() => {
			if (!service.value) return [];
			if (language.value !== "ar") return service.value.features;
			return serviceArabic[service.value.slug]?.features ?? service.value.features;
		});
		const related = computed(() => service.value ? props.services.filter((item) => item.slug !== service.value.slug).slice(0, 3).map((item) => ({
			...item,
			title: language.value === "ar" ? arabicServiceTitles[item.slug] ?? item.title : item.title,
			short: language.value === "ar" ? serviceArabic[item.slug]?.short ?? item.short : item.short
		})) : []);
		const featureIcons = [
			"layers",
			"zap",
			"target",
			"shield-check",
			"layout",
			"cpu"
		];
		function localized(english, arabic) {
			return language.value === "ar" ? arabic : english;
		}
		function serviceField(field) {
			if (!service.value) return "";
			if (language.value !== "ar") return service.value[field];
			return serviceArabic[service.value.slug]?.[field] ?? service.value[field];
		}
		onMounted(() => {
			if (!service.value) return;
			trackViewContent({
				contentName: service.value.title,
				contentType: "service",
				contentIds: [service.value.slug]
			});
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			if (!service.value) _push(ssrRenderComponent(NotFoundInline_default, mergeProps({
				title: localized("That service doesn’t exist", "هذه الخدمة غير متوفرة"),
				text: localized("We couldn’t find the service you were looking for. Browse everything we offer instead.", "لم نعثر على الخدمة المطلوبة. يمكنك استعراض جميع خدماتنا."),
				"back-to": "/services",
				"back-label": localized("All Services", "جميع الخدمات")
			}, _attrs), null, _parent));
			else {
				_push(`<main${ssrRenderAttrs(mergeProps({
					class: ["service-detail", `service-detail--${service.value.slug}`],
					dir: unref(preferences).locale === "ar" ? "rtl" : "ltr"
				}, _attrs))} data-v-d07dcaad><section class="service-hero" data-v-d07dcaad><div class="service-hero__glow" aria-hidden="true" data-v-d07dcaad></div><div class="container" data-v-d07dcaad><nav${ssrRenderAttrs(mergeProps({
					class: "breadcrumbs",
					"aria-label": "Breadcrumb"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-d07dcaad>`);
				_push(ssrRenderComponent(unref(Link), { href: "/" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(localized("Home", "الرئيسية"))}`);
						else return [createTextVNode(toDisplayString(localized("Home", "الرئيسية")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`<span class="sep" data-v-d07dcaad>/</span>`);
				_push(ssrRenderComponent(unref(Link), { href: "/services" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(localized("Services", "الخدمات"))}`);
						else return [createTextVNode(toDisplayString(localized("Services", "الخدمات")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`<span class="sep" data-v-d07dcaad>/</span><span aria-current="page" data-v-d07dcaad>${ssrInterpolate(serviceTitle.value)}</span></nav><div class="service-hero__grid" data-v-d07dcaad><div class="service-hero__copy" data-v-d07dcaad><span${ssrRenderAttrs(mergeProps({ class: "service-kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-d07dcaad>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: service.value.icon,
					size: 17
				}, null, _parent));
				_push(` ${ssrInterpolate(showcase.value.eyebrow)}</span><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-d07dcaad>${ssrInterpolate(showcase.value.heading)}</h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-d07dcaad>${ssrInterpolate(showcase.value.description)}</p><div${ssrRenderAttrs(mergeProps({ class: "btn-group" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 180)))} data-v-d07dcaad>`);
				_push(ssrRenderComponent(unref(Link), {
					href: "/consultation#book",
					class: "btn btn--primary btn--lg"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`${ssrInterpolate(localized("Plan this service", "ناقش هذه الخدمة"))} `);
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "arrow-right",
								class: "icon-arrow"
							}, null, _parent, _scopeId));
						} else return [createTextVNode(toDisplayString(localized("Plan this service", "ناقش هذه الخدمة")) + " ", 1), createVNode(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(unref(Link), {
					href: "/work",
					class: "btn btn--ghost btn--lg"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(localized("See our work", "شاهد أعمالنا"))}`);
						else return [createTextVNode(toDisplayString(localized("See our work", "شاهد أعمالنا")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</div></div><div${ssrRenderAttrs(mergeProps({ class: "service-hero__visual" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))} data-v-d07dcaad>`);
				_push(ssrRenderComponent(ServiceVisual_default, {
					slug: service.value.slug,
					copy: showcase.value
				}, null, _parent));
				_push(`</div></div><div${ssrRenderAttrs(mergeProps({ class: "service-metrics" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 220)))} data-v-d07dcaad><!--[-->`);
				ssrRenderList(showcase.value.metrics, (metric) => {
					_push(`<article class="service-metric" data-v-d07dcaad><strong data-v-d07dcaad>${ssrInterpolate(metric[0])}</strong><span data-v-d07dcaad>${ssrInterpolate(metric[1])}</span></article>`);
				});
				_push(`<!--]--></div></div></section><section class="section service-story" data-v-d07dcaad><div class="container service-story__grid" data-v-d07dcaad><div${ssrRenderAttrs(mergeProps({ class: "service-story__intro" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-d07dcaad><span class="section-eyebrow" data-v-d07dcaad>${ssrInterpolate(localized("The opportunity", "الفرصة"))}</span><h2 data-v-d07dcaad>${ssrInterpolate(showcase.value.sectionTitle)}</h2><p data-v-d07dcaad>${ssrInterpolate(showcase.value.sectionCopy)}</p><p class="service-story__overview" data-v-d07dcaad>${ssrInterpolate(serviceContent.value.overview)}</p></div><div${ssrRenderAttrs(mergeProps({ class: "service-outcomes" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))} data-v-d07dcaad><h3 data-v-d07dcaad>${ssrInterpolate(localized("What changes for your team", "ما الذي سيتغير لفريقك"))}</h3><!--[-->`);
				ssrRenderList(serviceContent.value.outcomes, (outcome, index) => {
					_push(`<article class="service-outcome" data-v-d07dcaad><span data-v-d07dcaad>0${ssrInterpolate(index + 1)}</span><p data-v-d07dcaad>${ssrInterpolate(outcome)}</p>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "arrow-up-right",
						size: 18
					}, null, _parent));
					_push(`</article>`);
				});
				_push(`<!--]--></div></div></section><section class="section service-capabilities surface-elev" data-v-d07dcaad><div class="container service-capabilities__grid" data-v-d07dcaad><div${ssrRenderAttrs(mergeProps({ class: "service-capabilities__heading" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-d07dcaad><span class="section-eyebrow" data-v-d07dcaad>${ssrInterpolate(localized("What we deliver", "ما نقدمه"))}</span><h2 data-v-d07dcaad>${ssrInterpolate(localized("The right capabilities for this work", "القدرات المناسبة لهذا العمل"))}</h2><p data-v-d07dcaad>${ssrInterpolate(serviceField("solution"))}</p><div class="service-capabilities__stack" data-v-d07dcaad><span data-v-d07dcaad>${ssrInterpolate(localized("Typical technologies", "تقنيات مستخدمة"))}</span><div class="cluster" data-v-d07dcaad><!--[-->`);
				ssrRenderList(service.value.tech, (technology) => {
					_push(`<span class="tag" data-v-d07dcaad>${ssrInterpolate(technology)}</span>`);
				});
				_push(`<!--]--></div></div></div><div${ssrRenderAttrs(mergeProps({ class: "capability-grid" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 90)))} data-v-d07dcaad><!--[-->`);
				ssrRenderList(serviceFeatures.value, (feature, index) => {
					_push(`<article class="capability-card" data-v-d07dcaad><span class="capability-card__number" data-v-d07dcaad>0${ssrInterpolate(index + 1)}</span>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: featureIcons[index % featureIcons.length],
						size: 20
					}, null, _parent));
					_push(`<h3 data-v-d07dcaad>${ssrInterpolate(feature)}</h3></article>`);
				});
				_push(`<!--]--></div></div></section><section class="section service-approach" data-v-d07dcaad><div class="container" data-v-d07dcaad><div${ssrRenderAttrs(mergeProps({ class: "service-approach__head" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-d07dcaad><div data-v-d07dcaad><span class="section-eyebrow" data-v-d07dcaad>${ssrInterpolate(localized("A tailored approach", "نهج مخصص"))}</span><h2 data-v-d07dcaad>${ssrInterpolate(showcase.value.sectionTitle)}</h2></div><p data-v-d07dcaad>${ssrInterpolate(localized("We shape the plan around the risks, users and systems specific to this service.", "نصمم الخطة وفق المخاطر والمستخدمين والأنظمة الخاصة بهذه الخدمة."))}</p></div><div class="${ssrRenderClass([`service-steps--${service.value.slug}`, "service-steps"])}" data-v-d07dcaad><!--[-->`);
				ssrRenderList(showcase.value.steps, (step, index) => {
					_push(`<article${ssrRenderAttrs(mergeProps({
						key: step[1],
						class: "service-step"
					}, ssrGetDirectiveProps(_ctx, _directive_reveal, index * 70)))} data-v-d07dcaad><span class="service-step__number" data-v-d07dcaad>${ssrInterpolate(step[0])}</span><div data-v-d07dcaad><h3 data-v-d07dcaad>${ssrInterpolate(step[1])}</h3><p data-v-d07dcaad>${ssrInterpolate(step[2])}</p></div>`);
					if (index < showcase.value.steps.length - 1) {
						_push(`<span class="service-step__connector" data-v-d07dcaad>`);
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-right",
							size: 17
						}, null, _parent));
						_push(`</span>`);
					} else _push(`<!---->`);
					_push(`</article>`);
				});
				_push(`<!--]--></div><div${ssrRenderAttrs(mergeProps({ class: "service-uses" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 180)))} data-v-d07dcaad><span data-v-d07dcaad>${ssrInterpolate(localized("Typical project fit", "أمثلة على المشاريع المناسبة"))}</span><ul data-v-d07dcaad><!--[-->`);
				ssrRenderList(serviceContent.value.useCases, (useCase) => {
					_push(`<li data-v-d07dcaad>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "check-circle",
						size: 17
					}, null, _parent));
					_push(`${ssrInterpolate(useCase)}</li>`);
				});
				_push(`<!--]--></ul></div></div></section><section class="section service-faq surface-elev" data-v-d07dcaad><div class="container service-faq__grid" data-v-d07dcaad><div data-v-d07dcaad><span class="section-eyebrow" data-v-d07dcaad>${ssrInterpolate(localized("Service questions", "أسئلة حول الخدمة"))}</span><h2 data-v-d07dcaad>${ssrInterpolate(localized("Details before you decide", "تفاصيل تساعدك على اتخاذ القرار"))}</h2><p data-v-d07dcaad>${ssrInterpolate(localized("Tell us where you are today and we’ll help you choose a sensible next step.", "أخبرنا عن وضعك الحالي وسنساعدك في اختيار الخطوة المناسبة."))}</p></div><div class="service-faq__items" data-v-d07dcaad><!--[-->`);
				ssrRenderList(serviceContent.value.faqs, (faq) => {
					_push(`<details class="service-faq__item" data-v-d07dcaad><summary data-v-d07dcaad>${ssrInterpolate(faq.question)}`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "plus",
						size: 18
					}, null, _parent));
					_push(`</summary><p data-v-d07dcaad>${ssrInterpolate(faq.answer)}</p></details>`);
				});
				_push(`<!--]--></div></div></section>`);
				if (related.value.length) {
					_push(`<section class="section service-related" data-v-d07dcaad><div class="container" data-v-d07dcaad><div class="service-related__head" data-v-d07dcaad><div data-v-d07dcaad><span class="section-eyebrow" data-v-d07dcaad>${ssrInterpolate(localized("Connected expertise", "خبرات تكمل بعضها"))}</span><h2 data-v-d07dcaad>${ssrInterpolate(localized("Services that pair well with this", "خدمات تكمل هذه الخدمة"))}</h2></div>`);
					_push(ssrRenderComponent(unref(Link), {
						href: "/services",
						class: "link-arrow"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`${ssrInterpolate(localized("All services", "جميع الخدمات"))} `);
								_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
							} else return [createTextVNode(toDisplayString(localized("All services", "جميع الخدمات")) + " ", 1), createVNode(_sfc_main$79, { name: "arrow-right" })];
						}),
						_: 1
					}, _parent));
					_push(`</div><div class="grid grid-3" data-v-d07dcaad><!--[-->`);
					ssrRenderList(related.value, (item, index) => {
						_push(ssrRenderComponent(ServiceCard_default, mergeProps({
							key: item.slug,
							service: item,
							"learn-more-label": localized("Explore service", "استكشف الخدمة")
						}, ssrGetDirectiveProps(_ctx, _directive_reveal, index * 60)), null, _parent));
					});
					_push(`<!--]--></div></div></section>`);
				} else _push(`<!---->`);
				_push(ssrRenderComponent(CtaBand_default, {
					eyebrow: localized(`Ready to talk ${service.value.title.toLowerCase()}?`, `هل تريد التحدث عن ${serviceTitle.value}؟`),
					title: localized("Let’s plan the right next step", "لنخطط للخطوة المناسبة"),
					text: localized("Book a free consultation to discuss your goals, constraints and the best way to move this work forward.", "احجز استشارة مجانية لمناقشة أهدافك وقيودك وأفضل طريقة للمضي قدمًا."),
					"primary-label": localized("Book a consultation", "احجز استشارة"),
					"primary-to": "/consultation",
					"secondary-label": localized("View our work", "شاهد أعمالنا"),
					"secondary-to": "/work"
				}, null, _parent));
				_push(`</main>`);
			}
		};
	}
};
var _sfc_setup$20 = _sfc_main$20.setup;
_sfc_main$20.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/ServiceDetailView.vue");
	return _sfc_setup$20 ? _sfc_setup$20(props, ctx) : void 0;
};
var ServiceDetailView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$20, [["__scopeId", "data-v-d07dcaad"]]);
// resources/js/Components/StaticServiceLandingPage.vue
var _sfc_main$19 = {
	__name: "StaticServiceLandingPage",
	__ssrInlineRender: true,
	props: { page: {
		type: Object,
		required: true
	} },
	setup(__props) {
		const props = __props;
		const canonicalUrl = computed(() => `https://infinicodesystem.site/services/${props.page.slug}`);
		const schema = computed(() => ({
			"@context": "https://schema.org",
			"@type": "Service",
			name: props.page.title,
			description: props.page.metaDescription,
			url: canonicalUrl.value,
			provider: {
				"@type": "Organization",
				name: "Infinicode System",
				url: "https://infinicodesystem.site"
			},
			areaServed: [
				"United States",
				"United Kingdom",
				"United Arab Emirates",
				"Qatar"
			]
		}));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(unref(Head), { title: __props.page.metaTitle }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<meta head-key="description" name="description"${ssrRenderAttr("content", __props.page.metaDescription)}${_scopeId}><link head-key="canonical" rel="canonical"${ssrRenderAttr("href", canonicalUrl.value)}${_scopeId}><meta head-key="og:title" property="og:title"${ssrRenderAttr("content", __props.page.title)}${_scopeId}><meta head-key="og:description" property="og:description"${ssrRenderAttr("content", __props.page.metaDescription)}${_scopeId}><meta head-key="og:type" property="og:type" content="website"${_scopeId}><meta head-key="og:url" property="og:url"${ssrRenderAttr("content", canonicalUrl.value)}${_scopeId}><meta head-key="twitter:card" name="twitter:card" content="summary_large_image"${_scopeId}>`);
						ssrRenderVNode(_push, createVNode(resolveDynamicComponent("script"), {
							"head-key": "service-schema",
							type: "application/ld+json"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(JSON.stringify(schema.value))}`);
								else return [createTextVNode(toDisplayString(JSON.stringify(schema.value)), 1)];
							}),
							_: 1
						}), _parent, _scopeId);
					} else return [
						createVNode("meta", {
							"head-key": "description",
							name: "description",
							content: __props.page.metaDescription
						}, null, 8, ["content"]),
						createVNode("link", {
							"head-key": "canonical",
							rel: "canonical",
							href: canonicalUrl.value
						}, null, 8, ["href"]),
						createVNode("meta", {
							"head-key": "og:title",
							property: "og:title",
							content: __props.page.title
						}, null, 8, ["content"]),
						createVNode("meta", {
							"head-key": "og:description",
							property: "og:description",
							content: __props.page.metaDescription
						}, null, 8, ["content"]),
						createVNode("meta", {
							"head-key": "og:type",
							property: "og:type",
							content: "website"
						}),
						createVNode("meta", {
							"head-key": "og:url",
							property: "og:url",
							content: canonicalUrl.value
						}, null, 8, ["content"]),
						createVNode("meta", {
							"head-key": "twitter:card",
							name: "twitter:card",
							content: "summary_large_image"
						}),
						(openBlock(), createBlock(resolveDynamicComponent("script"), {
							"head-key": "service-schema",
							type: "application/ld+json"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(JSON.stringify(schema.value)), 1)]),
							_: 1
						}))
					];
				}),
				_: 1
			}, _parent));
			_push(`<main class="landing-page"><header class="landing-hero landing-service-hero"><div class="landing-shell landing-hero__grid"><div><nav class="landing-breadcrumbs" aria-label="Breadcrumb">`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span aria-hidden="true">/</span>`);
			_push(ssrRenderComponent(unref(Link), { href: "/services" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Services`);
					else return [createTextVNode("Services")];
				}),
				_: 1
			}, _parent));
			_push(`<span aria-hidden="true">/</span><span aria-current="page">${ssrInterpolate(__props.page.shortTitle)}</span></nav><div class="landing-kicker">${ssrInterpolate(__props.page.keyword)}</div><h1>${ssrInterpolate(__props.page.title)}</h1><p class="landing-hero__copy">${ssrInterpolate(__props.page.metaDescription)}</p><div class="landing-hero__actions">`);
			_push(ssrRenderComponent(unref(Link), {
				class: "landing-button",
				href: "/consultation"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Plan your project <span aria-hidden="true"${_scopeId}>→</span>`);
					else return [createTextVNode("Plan your project "), createVNode("span", { "aria-hidden": "true" }, "→")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				class: "landing-button landing-button--outline",
				href: "/work"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Explore our work`);
					else return [createTextVNode("Explore our work")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="landing-region-note" aria-label="Markets served"><span>USA</span><span>UK</span><span>UAE</span><span>Qatar</span></div></div>`);
			_push(ssrRenderComponent(_sfc_main$71, {
				title: __props.page.visualTitle,
				steps: __props.page.visualSteps,
				footer: __props.page.visualFooter
			}, null, _parent));
			_push(`</div></header><section class="landing-section landing-section--white"><div class="landing-shell landing-lead-grid"><div class="landing-lead"><div class="landing-kicker">Designed around your operation</div><h2>${ssrInterpolate(__props.page.leadTitle)}</h2><p>${ssrInterpolate(__props.page.intro)}</p></div><div class="landing-takeaways"><!--[-->`);
			ssrRenderList(__props.page.outcomes, (item, index) => {
				_push(`<article class="landing-takeaway"><span class="landing-takeaway__mark" aria-hidden="true">${ssrInterpolate(index + 1)}</span><div><strong>${ssrInterpolate(item.title)}</strong><p>${ssrInterpolate(item.text)}</p></div></article>`);
			});
			_push(`<!--]--></div></div></section><section class="landing-section"><div class="landing-shell"><div class="landing-section__heading"><div class="landing-kicker">What we build</div><h2>${ssrInterpolate(__props.page.capabilitiesTitle)}</h2><p>${ssrInterpolate(__props.page.capabilitiesIntro)}</p></div><div class="landing-service-grid"><!--[-->`);
			ssrRenderList(__props.page.capabilities, (item, index) => {
				_push(`<article class="landing-card landing-service-card"><span class="landing-card__index">0${ssrInterpolate(index + 1)}</span><h3>${ssrInterpolate(item.title)}</h3><p>${ssrInterpolate(item.text)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section class="landing-section landing-section--white"><div class="landing-shell"><div class="landing-section__heading"><div class="landing-kicker">A clear delivery path</div><h2>${ssrInterpolate(__props.page.processTitle)}</h2></div><div class="landing-process-grid"><!--[-->`);
			ssrRenderList(__props.page.process, (item, index) => {
				_push(`<article class="landing-card"><span class="landing-card__index">0${ssrInterpolate(index + 1)}</span><h3>${ssrInterpolate(item.title)}</h3><p>${ssrInterpolate(item.text)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section class="landing-section"><div class="landing-shell landing-lead-grid"><div class="landing-section__heading"><div class="landing-kicker">Built for real teams</div><h2>${ssrInterpolate(__props.page.fitTitle)}</h2><p>${ssrInterpolate(__props.page.fitIntro)}</p></div><div class="landing-faqs"><!--[-->`);
			ssrRenderList(__props.page.faqs, (faq) => {
				_push(`<article class="landing-faq"><h3>${ssrInterpolate(faq.question)}</h3><p>${ssrInterpolate(faq.answer)}</p></article>`);
			});
			_push(`<!--]--></div></div></section><section class="landing-section landing-section--white"><div class="landing-shell"><div class="landing-cta"><div class="landing-kicker">Serving teams across four markets</div><h2>${ssrInterpolate(__props.page.ctaTitle)}</h2><p>${ssrInterpolate(__props.page.ctaText)}</p>`);
			_push(ssrRenderComponent(unref(Link), {
				class: "landing-button",
				href: "/consultation"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Talk through your workflow <span aria-hidden="true"${_scopeId}>→</span>`);
					else return [createTextVNode("Talk through your workflow "), createVNode("span", { "aria-hidden": "true" }, "→")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></section></main><!--]-->`);
		};
	}
};
var _sfc_setup$19 = _sfc_main$19.setup;
_sfc_main$19.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/StaticServiceLandingPage.vue");
	return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
// resources/js/Pages/Services/AiAutomation.vue
var AiAutomation_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$18 });
var _sfc_main$18 = {
	__name: "AiAutomation",
	__ssrInlineRender: true,
	setup(__props) {
		const page = {
			slug: "ai-automation",
			shortTitle: "AI automation",
			title: "AI Automation and Integration for Real Business Workflows",
			metaTitle: "AI Automation and Integration Services | Infinicode System",
			metaDescription: "Connect AI to practical workflows with document processing, retrieval, automation, privacy controls, and human review.",
			keyword: "AI automation development company",
			visualTitle: "Put AI to work responsibly",
			visualSteps: [
				"Select a measurable task",
				"Ground output in trusted data",
				"Review and improve safely"
			],
			visualFooter: "Useful AI with clear boundaries and human control.",
			leadTitle: "Make AI useful by connecting it to a workflow people already need.",
			intro: "We help organizations find a specific, measurable use for AI and integrate it with existing systems. That includes knowledge retrieval, document extraction, classification, drafting, and automation—with guardrails and human review where the impact requires it.",
			outcomes: [
				{
					title: "Focused use case",
					text: "Start with a bounded task and a baseline to compare against."
				},
				{
					title: "Trusted context",
					text: "Respect data access, source quality, privacy, and retention."
				},
				{
					title: "Visible quality",
					text: "Measure errors, review effort, latency, and cost as usage grows."
				}
			],
			capabilitiesTitle: "AI capabilities connected to business systems",
			capabilitiesIntro: "We use AI where it improves interpretation and keep explicit rules where predictable behavior matters.",
			capabilities: [
				{
					title: "Document workflows",
					text: "Classify, extract, validate, and route documents with traceable human review."
				},
				{
					title: "Knowledge assistants",
					text: "Retrieve approved information with citations and access-aware answers."
				},
				{
					title: "Process automation",
					text: "Use AI for suggestions and deterministic workflows for controlled actions."
				}
			],
			processTitle: "A controlled path from use case to production",
			process: [
				{
					title: "Select",
					text: "Choose a task with measurable value, usable data, and a safe review path."
				},
				{
					title: "Evaluate",
					text: "Test representative cases, quality limits, privacy, cost, and latency."
				},
				{
					title: "Integrate",
					text: "Connect services with permission checks, validation, and fallbacks."
				},
				{
					title: "Monitor",
					text: "Review output quality, user corrections, errors, and changing data."
				}
			],
			fitTitle: "For teams seeking useful automation, not an AI demo",
			fitIntro: "We work with product and operations teams across the USA, UK, UAE, and Qatar to scope responsible AI pilots.",
			faqs: [
				{
					question: "Can AI be integrated into an existing application?",
					answer: "Yes. We can connect AI capabilities to existing APIs and workflows while keeping access control and business rules in the application."
				},
				{
					question: "How do you prevent unreliable AI output?",
					answer: "We test on representative cases, ground output in approved sources, validate structured results, and send uncertain or high-impact decisions to human review."
				},
				{
					question: "Do all automation projects need AI?",
					answer: "No. Stable, deterministic rules are often simpler to test and operate. We use AI where interpretation adds value and explicit rules where consistency is essential."
				}
			],
			ctaTitle: "Find the right task before investing in AI.",
			ctaText: "Bring one repetitive process. We can assess its data, risk, and success measures, then shape a focused pilot with appropriate safeguards."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$19, mergeProps({ page }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$18 = _sfc_main$18.setup;
_sfc_main$18.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Services/AiAutomation.vue");
	return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
// resources/js/Pages/Services/ApiDevelopment.vue
var ApiDevelopment_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$17 });
var _sfc_main$17 = {
	__name: "ApiDevelopment",
	__ssrInlineRender: true,
	setup(__props) {
		const page = {
			slug: "api-development",
			shortTitle: "API development",
			title: "API Development and Integration That Keeps Systems in Sync",
			metaTitle: "API Development and Integration Services | Infinicode System",
			metaDescription: "Design reliable APIs connecting CRM, ERP, payments, logistics, mobile apps, ecommerce, and internal systems.",
			keyword: "API development company",
			visualTitle: "Make every integration dependable",
			visualSteps: [
				"Define stable contracts",
				"Protect data and identity",
				"Monitor and recover operations"
			],
			visualFooter: "Secure interfaces backed by observable operations.",
			leadTitle: "Connect business systems without losing control of the data.",
			intro: "We design APIs and integrations that make data exchange predictable. That means clear contracts, secure authentication, compatibility, retries, monitoring, and ownership—not just a successful request in a demo.",
			outcomes: [
				{
					title: "Stable contracts",
					text: "Give teams consistent schemas, examples, errors, and version rules."
				},
				{
					title: "Secure boundaries",
					text: "Control identity, scopes, validation, and sensitive information."
				},
				{
					title: "Recoverable operations",
					text: "Make failures visible and provide replay and reconciliation paths."
				}
			],
			capabilitiesTitle: "API work across the full integration lifecycle",
			capabilitiesIntro: "Plan both sides of the connection and the people who will support it.",
			capabilities: [
				{
					title: "API design and development",
					text: "Build versioned REST APIs, authentication, validation, and documentation."
				},
				{
					title: "System integrations",
					text: "Connect CRM, ERP, payment, logistics, ecommerce, and mobile platforms."
				},
				{
					title: "Events and reliability",
					text: "Design webhooks, background processing, idempotency, monitoring, and recovery."
				}
			],
			processTitle: "From integration map to supportable connection",
			process: [
				{
					title: "Map",
					text: "Identify systems, events, data owners, volume, and latency expectations."
				},
				{
					title: "Contract",
					text: "Define schemas, permissions, versions, errors, and test fixtures."
				},
				{
					title: "Implement",
					text: "Build with validation, safe retries, security, and observability."
				},
				{
					title: "Operate",
					text: "Test recovery, document support, and monitor integration health."
				}
			],
			fitTitle: "For products that need to work across systems",
			fitIntro: "We support teams across the USA, UK, UAE, and Qatar with new APIs, integration delivery, and reliability improvements.",
			faqs: [
				{
					question: "Can you integrate with third-party software?",
					answer: "Yes. We assess available APIs, authentication, rate limits, data contracts, and support constraints before proposing an approach."
				},
				{
					question: "How do you handle API failures?",
					answer: "We design timeouts, bounded retries, idempotent operations, monitoring, and reconciliation so failures can be diagnosed and recovered."
				},
				{
					question: "Can you document and version an existing API?",
					answer: "Yes. We can map current behavior, document contracts, and introduce a compatibility and change process."
				}
			],
			ctaTitle: "Make your systems work together with confidence.",
			ctaText: "Tell us which systems need to connect and what currently breaks. We can map an integration plan with clear ownership and recovery."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$19, mergeProps({ page }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$17 = _sfc_main$17.setup;
_sfc_main$17.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Services/ApiDevelopment.vue");
	return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
// resources/js/Pages/Services/CrmErpDevelopment.vue
var CrmErpDevelopment_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$16 });
var _sfc_main$16 = {
	__name: "CrmErpDevelopment",
	__ssrInlineRender: true,
	setup(__props) {
		const page = {
			slug: "crm-erp-development",
			shortTitle: "CRM and ERP development",
			title: "Custom CRM and ERP Development for Connected Workflows",
			metaTitle: "Custom CRM and ERP Development | Infinicode System",
			metaDescription: "Build workflow-focused CRM and ERP software for better visibility, automation, permissions, integrations, and reporting.",
			keyword: "custom CRM development company",
			visualTitle: "Connect people, records, and decisions",
			visualSteps: [
				"Map roles and workflows",
				"Unify trusted business data",
				"Automate with clear controls"
			],
			visualFooter: "Purpose-built business systems, designed to evolve.",
			leadTitle: "Give teams one dependable way to move work forward.",
			intro: "We design CRM and ERP systems around the way your teams sell, serve, purchase, approve, and report. Start with a workflow gap, then build the records, permissions, and integrations needed to make it visible and manageable.",
			outcomes: [
				{
					title: "Less manual handoff",
					text: "Connect teams and remove repetitive re-entry across tools."
				},
				{
					title: "Clear accountability",
					text: "Make ownership, approvals, permissions, and history visible."
				},
				{
					title: "Useful reporting",
					text: "Build around measures teams can trust and act on."
				}
			],
			capabilitiesTitle: "Business software that matches your operating model",
			capabilitiesIntro: "A system should support how your organization works without hiding important exceptions.",
			capabilities: [
				{
					title: "CRM platforms",
					text: "Manage relationships, pipelines, service requests, and customer operations."
				},
				{
					title: "ERP workflows",
					text: "Connect purchasing, inventory, finance operations, approvals, and reporting."
				},
				{
					title: "Migration and integration",
					text: "Move data carefully and connect existing tools through stable APIs."
				}
			],
			processTitle: "From process map to working business system",
			process: [
				{
					title: "Observe",
					text: "Understand current work, pain points, roles, and system boundaries."
				},
				{
					title: "Model",
					text: "Define records, states, permissions, reports, and exceptions."
				},
				{
					title: "Pilot",
					text: "Build a focused workflow, migrate representative data, and test with users."
				},
				{
					title: "Expand",
					text: "Measure adoption and extend the system in controlled phases."
				}
			],
			fitTitle: "For organizations whose workflows no longer fit the tools",
			fitIntro: "We help teams across the USA, UK, UAE, and Qatar compare configuration, integration, and custom development before committing to a solution.",
			faqs: [
				{
					question: "Should we build a custom CRM instead of using a packaged product?",
					answer: "Only when important workflow needs cannot be met through practical configuration or integration and the long-term ownership case is clear."
				},
				{
					question: "Can you migrate data from spreadsheets or an older CRM?",
					answer: "Yes. We inventory sources, define mappings, test imports, reconcile records, and plan a controlled cutover."
				},
				{
					question: "Can CRM and ERP workflows be connected?",
					answer: "Yes. We plan system boundaries and data ownership so customer, inventory, purchasing, and operational records stay consistent."
				}
			],
			ctaTitle: "Make your systems work the way your business does.",
			ctaText: "Bring one workflow that is creating friction. We can map the gap and identify whether configuration, integration, or custom software is the right next step."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$19, mergeProps({ page }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$16 = _sfc_main$16.setup;
_sfc_main$16.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Services/CrmErpDevelopment.vue");
	return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
// resources/js/Pages/Services/CustomSoftware.vue
var CustomSoftware_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$15 });
var _sfc_main$15 = {
	__name: "CustomSoftware",
	__ssrInlineRender: true,
	setup(__props) {
		const page = {
			slug: "custom-software",
			shortTitle: "Custom software",
			title: "Custom Software Development for Complex Business Workflows",
			metaTitle: "Custom Software Development Services | Infinicode System",
			metaDescription: "Turn complex workflows into reliable web, mobile, SaaS, CRM, POS, and AI software built around your business.",
			keyword: "custom software development company",
			visualTitle: "Turn a business problem into working software",
			visualSteps: [
				"Understand the real process",
				"Build a focused first release",
				"Measure and improve"
			],
			visualFooter: "Purpose-built software with a clear path to ownership.",
			leadTitle: "Build software around what makes your operation different.",
			intro: "When off-the-shelf tools create friction across teams and systems, custom software can bring the workflow together. We help validate the opportunity, design a focused release, and build a product your organization can operate and evolve.",
			outcomes: [
				{
					title: "A focused first step",
					text: "Translate business needs into an achievable, testable release."
				},
				{
					title: "Connected workflows",
					text: "Join people, data, and systems while preserving useful controls."
				},
				{
					title: "Clear ownership",
					text: "Plan documentation, deployment, support, and future changes."
				}
			],
			capabilitiesTitle: "Custom products for the way your teams work",
			capabilitiesIntro: "Choose the product shape that solves the workflow without adding unnecessary complexity.",
			capabilities: [
				{
					title: "Web platforms and portals",
					text: "Customer and staff experiences, dashboards, approvals, and reporting."
				},
				{
					title: "Business systems",
					text: "CRM, ERP, POS, inventory, workflow automation, and connected data."
				},
				{
					title: "Product engineering",
					text: "SaaS platforms, mobile applications, APIs, and AI-enabled features."
				}
			],
			processTitle: "A practical route from problem to production",
			process: [
				{
					title: "Discover",
					text: "Map users, goals, existing tools, risks, and success measures."
				},
				{
					title: "Prototype",
					text: "Test assumptions and user workflows before committing to broad scope."
				},
				{
					title: "Deliver",
					text: "Build in reviewable increments with quality and integration checks."
				},
				{
					title: "Support",
					text: "Prepare launch, monitoring, handover, and continuous improvement."
				}
			],
			fitTitle: "For businesses ready to improve a workflow with software",
			fitIntro: "We work with teams across the USA, UK, UAE, and Qatar. We will also tell you when configuration or integration is a better answer than a custom build.",
			faqs: [
				{
					question: "How do we know if custom software is right for us?",
					answer: "Start by measuring the workflow gap and comparing configuration, integration, and custom development against total ownership and business impact."
				},
				{
					question: "Can we begin with a small release?",
					answer: "Yes. A focused pilot helps validate value and reduce risk before extending the system to more teams or workflows."
				},
				{
					question: "Who owns the code and project knowledge?",
					answer: "We plan for clear repository, account, documentation, and deployment ownership so your team can maintain and evolve the product."
				}
			],
			ctaTitle: "Solve the workflow—not just add another tool.",
			ctaText: "Share the process that is holding your team back. We can help determine the right solution and shape a first release with measurable value."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$19, mergeProps({ page }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$15 = _sfc_main$15.setup;
_sfc_main$15.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Services/CustomSoftware.vue");
	return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
// resources/js/Pages/Services/LaravelDevelopment.vue
var LaravelDevelopment_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$14 });
var _sfc_main$14 = {
	__name: "LaravelDevelopment",
	__ssrInlineRender: true,
	setup(__props) {
		const page = {
			slug: "laravel-development",
			shortTitle: "Laravel development",
			title: "Laravel Development Services for Business-Critical Software",
			metaTitle: "Laravel Development Services | Infinicode System",
			metaDescription: "Build secure Laravel applications, APIs, dashboards, and SaaS products with a delivery plan designed around your workflows.",
			keyword: "Laravel development company",
			visualTitle: "Build software your team can own",
			visualSteps: [
				"Map business workflows",
				"Deliver tested increments",
				"Prepare for real operations"
			],
			visualFooter: "Laravel engineering, from discovery to support.",
			leadTitle: "Practical Laravel engineering for products that need to work every day.",
			intro: "We build and improve Laravel applications around the people, rules, and integrations behind your business. That includes customer portals, internal platforms, APIs, dashboards, and SaaS products—with a focus on maintainability and safe releases.",
			outcomes: [
				{
					title: "Clear scope",
					text: "Know the first release, assumptions, dependencies, and review points."
				},
				{
					title: "Dependable engineering",
					text: "Build around testing, access control, observability, and secure integrations."
				},
				{
					title: "Long-term ownership",
					text: "Keep code, deployment knowledge, and product decisions understandable."
				}
			],
			capabilitiesTitle: "Laravel solutions shaped around your operation",
			capabilitiesIntro: "Start with the business outcome and choose the smallest architecture that supports it safely.",
			capabilities: [
				{
					title: "Business platforms",
					text: "Custom workflows, approvals, permissions, reporting, and staff portals."
				},
				{
					title: "APIs and integrations",
					text: "Versioned endpoints and reliable connections to payment, CRM, ERP, and mobile systems."
				},
				{
					title: "SaaS products",
					text: "Tenant-aware applications with onboarding, roles, billing rules, and operational controls."
				}
			],
			processTitle: "A visible delivery process",
			process: [
				{
					title: "Discover",
					text: "Map users, tasks, systems, constraints, and measures of success."
				},
				{
					title: "Design",
					text: "Define workflows, data boundaries, architecture, and release priorities."
				},
				{
					title: "Build and verify",
					text: "Deliver working increments with tests, review, and deployment evidence."
				},
				{
					title: "Launch and improve",
					text: "Prepare support, monitoring, handover, and a measured improvement plan."
				}
			],
			fitTitle: "Built for teams that need clarity and a capable partner",
			fitIntro: "We work with product owners and operations teams in the USA, UK, UAE, and Qatar. Project fit starts with a workflow and an honest conversation about the result you need.",
			faqs: [
				{
					question: "Can you improve an existing Laravel application?",
					answer: "Yes. We can review the codebase and deployment process, identify operational risks, and agree on a safe sequence for improvements."
				},
				{
					question: "Do you build APIs as well as web applications?",
					answer: "Yes. API design, authentication, integrations, background jobs, and monitoring can be planned as part of the application or as a focused service."
				},
				{
					question: "How do projects begin?",
					answer: "We start by understanding users, workflows, data, dependencies, and success measures, then propose a scoped first release and review plan."
				}
			],
			ctaTitle: "Make your next Laravel release useful, secure, and supportable.",
			ctaText: "Bring the workflow you want to improve. We will help map a practical first step and a delivery approach your team can follow."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$19, mergeProps({ page }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$14 = _sfc_main$14.setup;
_sfc_main$14.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Services/LaravelDevelopment.vue");
	return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
// resources/js/Pages/Services/PosInventory.vue
var PosInventory_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$13 });
var _sfc_main$13 = {
	__name: "PosInventory",
	__ssrInlineRender: true,
	setup(__props) {
		const page = {
			slug: "pos-inventory",
			shortTitle: "POS and inventory",
			title: "POS and Inventory Software Built for Daily Operations",
			metaTitle: "POS and Inventory Software Development | Infinicode System",
			metaDescription: "Connect checkout, stock, purchasing, locations, payments, reporting, and integrations in one operational system.",
			keyword: "custom POS software development",
			visualTitle: "Keep sales and stock in sync",
			visualSteps: [
				"Capture every transaction",
				"Track stock movement",
				"Reconcile across locations"
			],
			visualFooter: "Operational clarity from counter to warehouse.",
			leadTitle: "Reliable checkout starts with the process behind the counter.",
			intro: "We build POS and inventory workflows that help teams manage products, transactions, stock movement, purchasing, and location-level visibility. The design accounts for devices, payment systems, connectivity, and what staff need when something goes wrong.",
			outcomes: [
				{
					title: "Consistent transactions",
					text: "Make pricing, discounts, returns, and approvals explicit."
				},
				{
					title: "Trusted stock visibility",
					text: "Represent location, availability, reservation, and in-transit states."
				},
				{
					title: "Connected operations",
					text: "Coordinate payments, accounting, ecommerce, and fulfillment."
				}
			],
			capabilitiesTitle: "One view of sales, stock, and fulfilment",
			capabilitiesIntro: "A practical POS system supports the complete shift—not only a successful checkout.",
			capabilities: [
				{
					title: "Checkout and payments",
					text: "Product lookup, price rules, discounts, receipts, refunds, and payment-device integration."
				},
				{
					title: "Inventory operations",
					text: "Receiving, counts, transfers, replenishment, adjustments, and multi-location visibility."
				},
				{
					title: "Reporting and integrations",
					text: "Connect financial, ecommerce, CRM, and logistics systems with reconciliation."
				}
			],
			processTitle: "Design for continuity from pilot to rollout",
			process: [
				{
					title: "Map the shift",
					text: "Observe sales, returns, stock changes, close, and exception handling."
				},
				{
					title: "Define boundaries",
					text: "Agree on data owners, device needs, access, and integration contracts."
				},
				{
					title: "Pilot in context",
					text: "Test transactions, staff training, outages, and reconciliation in one operation."
				},
				{
					title: "Roll out safely",
					text: "Expand with monitoring, clear support, and a fallback plan."
				}
			],
			fitTitle: "For teams where sales and stock accuracy matter every day",
			fitIntro: "We work with growing retailers, distributors, and service operations across the USA, UK, UAE, and Qatar.",
			faqs: [
				{
					question: "Can a POS system work across multiple locations?",
					answer: "Yes. Location-specific stock, transfers, permissions, pricing, and reporting should be modeled explicitly."
				},
				{
					question: "Can the system keep working during an internet outage?",
					answer: "Offline behavior depends on payment and data requirements. We define which actions can be safely queued and how they reconcile when connectivity returns."
				},
				{
					question: "Do you integrate payment terminals and accounting tools?",
					answer: "We assess available APIs, hardware, provider rules, and regional requirements before planning the integration."
				}
			],
			ctaTitle: "Connect the full operation behind each sale.",
			ctaText: "We can map your checkout and stock workflows, identify integration needs, and plan a POS pilot that protects business continuity."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$19, mergeProps({ page }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$13 = _sfc_main$13.setup;
_sfc_main$13.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Services/PosInventory.vue");
	return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
// resources/js/Pages/Services/ReactNativeDevelopment.vue
var ReactNativeDevelopment_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$12 });
var _sfc_main$12 = {
	__name: "ReactNativeDevelopment",
	__ssrInlineRender: true,
	setup(__props) {
		const page = {
			slug: "react-native-development",
			shortTitle: "React Native development",
			title: "React Native App Development for iOS and Android",
			metaTitle: "React Native App Development | Infinicode System",
			metaDescription: "Plan, build, test, and launch cross-platform mobile apps with API integration, real-device QA, and ongoing support.",
			keyword: "React Native app development company",
			visualTitle: "One product flow across mobile",
			visualSteps: [
				"Design for real users",
				"Connect trusted APIs",
				"Test devices and release"
			],
			visualFooter: "Cross-platform delivery with platform-aware quality.",
			leadTitle: "Mobile apps should fit the user’s day, device, and connectivity.",
			intro: "We build React Native applications that connect mobile experiences to business systems. From product discovery and interface design through API integration, device testing, store release, and post-launch improvement.",
			outcomes: [
				{
					title: "User-first scope",
					text: "Prioritize real journeys, accessibility, offline behavior, and device needs."
				},
				{
					title: "Connected workflows",
					text: "Coordinate mobile and backend API contracts with clear owners."
				},
				{
					title: "Confident launch",
					text: "Test on representative devices and prepare store and support operations."
				}
			],
			capabilitiesTitle: "Mobile product work from idea to release",
			capabilitiesIntro: "Cross-platform development works best when product and platform constraints are understood early.",
			capabilities: [
				{
					title: "Product discovery and UX",
					text: "Map user journeys, edge cases, permissions, navigation, and design systems."
				},
				{
					title: "API and device integration",
					text: "Connect identity, payments, notifications, camera, location, and business APIs."
				},
				{
					title: "QA and store delivery",
					text: "Cover devices, accessibility, crash reporting, privacy details, and release checks."
				}
			],
			processTitle: "A mobile delivery path that reduces surprises",
			process: [
				{
					title: "Frame the product",
					text: "Define users, outcomes, journeys, device needs, and release goals."
				},
				{
					title: "Prototype the risks",
					text: "Validate platform-specific features, API dependencies, and uncertain interactions."
				},
				{
					title: "Build and test",
					text: "Deliver increments and verify them on representative iOS and Android devices."
				},
				{
					title: "Pilot and launch",
					text: "Prepare app-store assets, monitoring, support, and a feedback loop."
				}
			],
			fitTitle: "For teams building a mobile experience around a real workflow",
			fitIntro: "We partner with organizations across the USA, UK, UAE, and Qatar to turn a product brief into a maintainable mobile release.",
			faqs: [
				{
					question: "Can one React Native codebase support iOS and Android?",
					answer: "Yes, with shared product logic and platform-specific adjustments where the user experience or device capability requires them."
				},
				{
					question: "Do you help with API and backend work?",
					answer: "Yes. We can coordinate API contracts and integration needs with your existing team or include backend work in the delivery scope."
				},
				{
					question: "How do you prepare an app for launch?",
					answer: "We plan device coverage, accessibility, privacy disclosures, crash reporting, store requirements, and a controlled pilot before broad rollout."
				}
			],
			ctaTitle: "Build a mobile product your customers can rely on.",
			ctaText: "Share your user journey and constraints. We can help validate the platform approach and plan a focused first release."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$19, mergeProps({ page }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$12 = _sfc_main$12.setup;
_sfc_main$12.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Services/ReactNativeDevelopment.vue");
	return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
// resources/js/Pages/Services/SaasDevelopment.vue
var SaasDevelopment_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$11 });
var _sfc_main$11 = {
	__name: "SaasDevelopment",
	__ssrInlineRender: true,
	setup(__props) {
		const page = {
			slug: "saas-development",
			shortTitle: "SaaS product development",
			title: "SaaS Product Development from Product Idea to Launch",
			metaTitle: "SaaS Product Development Services | Infinicode System",
			metaDescription: "Plan and build scalable SaaS products with architecture, tenancy, billing, onboarding, roles, analytics, and support.",
			keyword: "SaaS development company",
			visualTitle: "Build a product customers can grow with",
			visualSteps: [
				"Validate product value",
				"Design tenant and billing rules",
				"Launch and learn from usage"
			],
			visualFooter: "A clear product path from idea through operation.",
			leadTitle: "SaaS success depends on product clarity and operational foundations.",
			intro: "We help teams turn a product idea into a SaaS release customers can adopt and the business can operate. Scope includes tenancy, roles, onboarding, billing behavior, integrations, analytics, support, and a plan for what comes next.",
			outcomes: [
				{
					title: "Validated first release",
					text: "Focus on the customer outcome that proves the product has value."
				},
				{
					title: "Tenant-safe architecture",
					text: "Make isolation, access, and lifecycle rules explicit early."
				},
				{
					title: "Operational readiness",
					text: "Prepare billing, support, monitoring, and customer onboarding."
				}
			],
			capabilitiesTitle: "The foundations behind a successful SaaS product",
			capabilitiesIntro: "Build a coherent product system—not just a collection of screens and subscription buttons.",
			capabilities: [
				{
					title: "Product and MVP planning",
					text: "Validate customer journeys, priorities, and the smallest useful release."
				},
				{
					title: "Multi-tenant applications",
					text: "Plan tenant isolation, roles, configuration, audit, and data lifecycle."
				},
				{
					title: "Billing and adoption",
					text: "Connect plans, entitlements, onboarding, analytics, and customer support."
				}
			],
			processTitle: "A product-led path to a dependable SaaS launch",
			process: [
				{
					title: "Validate",
					text: "Clarify the customer, problem, value proposition, and assumptions."
				},
				{
					title: "Shape",
					text: "Define the first release, tenancy, roles, commercial rules, and integrations."
				},
				{
					title: "Build",
					text: "Deliver and test product workflows with real user feedback."
				},
				{
					title: "Operate",
					text: "Prepare onboarding, support, billing operations, and product measurement."
				}
			],
			fitTitle: "For founders and teams turning expertise into a product",
			fitIntro: "We partner with product owners across the USA, UK, UAE, and Qatar who need a clear route from idea to an operable first release.",
			faqs: [
				{
					question: "What belongs in a SaaS MVP?",
					answer: "The smallest end-to-end capability that solves a meaningful customer problem, with enough onboarding, access, and support to use it safely."
				},
				{
					question: "Do you plan SaaS billing and subscriptions?",
					answer: "Yes. We define plans, entitlements, trials, upgrades, failed payments, cancellation, and how each state affects access."
				},
				{
					question: "How do you approach scalability?",
					answer: "We begin with expected usage and measurable service needs, then build appropriate isolation, monitoring, and capacity controls without unnecessary complexity."
				}
			],
			ctaTitle: "Turn your product idea into a release customers can use.",
			ctaText: "We can help validate the product workflow, model SaaS foundations, and plan a focused path to launch."
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(_sfc_main$19, mergeProps({ page }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$11 = _sfc_main$11.setup;
_sfc_main$11.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Services/SaasDevelopment.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
// resources/js/Pages/ServicesView.vue
var ServicesView_exports = /* @__PURE__ */ __exportAll({ default: () => ServicesView_default });
var _sfc_main$10 = {
	__name: "ServicesView",
	__ssrInlineRender: true,
	props: { services: {
		type: Array,
		default: () => []
	} },
	setup(__props) {
		const { preferences } = inject("sitePreferences");
		const serviceTitles = {
			"web-development": "تطوير تطبيقات الويب",
			"mobile-development": "تطوير تطبيقات الجوال",
			"ui-ux-design": "تصميم واجهات وتجربة المستخدم",
			"wordpress-development": "تطوير ووردبريس وأنظمة إدارة المحتوى",
			"ecommerce-development": "تطوير التجارة الإلكترونية",
			"ai-integration": "تكامل الذكاء الاصطناعي",
			"devops-cloud": "ديف أوبس والحلول السحابية",
			"qa-testing": "ضمان الجودة والاختبار",
			"digital-transformation": "التحول الرقمي"
		};
		function localized(english, arabic) {
			return preferences.locale === "ar" ? arabic : english;
		}
		function serviceTitle(service) {
			return preferences.locale === "ar" ? serviceTitles[service.slug] ?? service.title : service.title;
		}
		function serviceField(service, field) {
			if (preferences.locale !== "ar") return service[field];
			return serviceArabic[service.slug]?.[field] ?? service[field];
		}
		function serviceFeatures(service) {
			if (preferences.locale !== "ar") return service.features;
			return serviceArabic[service.slug]?.features ?? service.features;
		}
		const engagementModels = [
			{
				slug: "flexible",
				icon: "users",
				en: "Flexible Teams",
				ar: "فرق مرنة",
				description: "Add the expertise you need as project priorities shift.",
				descriptionAr: "أضف الخبرات التي تحتاجها مع تغيّر أولويات المشروع."
			},
			{
				slug: "dedicated",
				icon: "briefcase",
				en: "Dedicated Teams",
				ar: "فرق مخصصة",
				description: "Work with a stable team aligned with your product roadmap.",
				descriptionAr: "اعمل مع فريق ثابت ومتوافق مع خطة تطوير منتجك."
			},
			{
				slug: "end-to-end",
				icon: "layers",
				en: "End-to-End Delivery",
				ar: "التنفيذ من البداية إلى النهاية",
				description: "Move from discovery and design through launch and support.",
				descriptionAr: "انتقل من دراسة الفكرة والتصميم إلى الإطلاق والدعم."
			}
		];
		const industries = [
			{
				icon: "heart",
				en: "Healthcare",
				ar: "الرعاية الصحية",
				description: "Secure digital experiences for providers and patients.",
				descriptionAr: "تجارب رقمية آمنة لمقدمي الرعاية والمرضى."
			},
			{
				icon: "cloud",
				en: "Software as a Service",
				ar: "البرمجيات كخدمة",
				description: "Reliable SaaS products built for recurring growth.",
				descriptionAr: "منتجات SaaS موثوقة ومهيأة للنمو المستمر."
			},
			{
				icon: "cart",
				en: "E-commerce & Retail",
				ar: "التجارة الإلكترونية والتجزئة",
				description: "Smooth storefronts, payments and operations.",
				descriptionAr: "متاجر ومدفوعات وعمليات سلسة."
			},
			{
				icon: "send",
				en: "Logistics & Distribution",
				ar: "الخدمات اللوجستية والتوزيع",
				description: "Connected workflows for inventory and delivery.",
				descriptionAr: "سير عمل مترابط للمخزون والتوصيل."
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "services-page" }, _attrs))} data-v-1834b253><section class="page-hero" data-v-1834b253><div class="bg-grid" aria-hidden="true" data-v-1834b253></div><div class="container" data-v-1834b253><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-1834b253>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(localized("Home", "الرئيسية"))}`);
					else return [createTextVNode(toDisplayString(localized("Home", "الرئيسية")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-1834b253>/</span><span aria-current="page" data-v-1834b253>${ssrInterpolate(localized("Services", "الخدمات"))}</span></nav><div class="page-hero__inner" data-v-1834b253><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-1834b253>${ssrInterpolate(localized("Software that fits how you", "برمجيات تناسب طريقة عملك"))} <span class="text-accent" data-v-1834b253>${ssrInterpolate(localized("actually work", "بالفعل"))}</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-1834b253>${ssrInterpolate(localized("From custom web and mobile apps to AI, cloud and QA — we cover the full product lifecycle with one senior team, so nothing falls through the cracks.", "من تطبيقات الويب والجوال المخصصة إلى الذكاء الاصطناعي والسحابة وضمان الجودة، نغطي دورة حياة المنتج كاملة بفريق خبير واحد."))}</p><div${ssrRenderAttrs(mergeProps({ class: "btn-group" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 180)))} data-v-1834b253>`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/contact",
				class: "btn btn--primary"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`${ssrInterpolate(localized("Get a Free Consultation", "احصل على استشارة مجانية"))} `);
						_push(ssrRenderComponent(_sfc_main$79, {
							name: "arrow-right",
							class: "icon-arrow"
						}, null, _parent, _scopeId));
					} else return [createTextVNode(toDisplayString(localized("Get a Free Consultation", "احصل على استشارة مجانية")) + " ", 1), createVNode(_sfc_main$79, {
						name: "arrow-right",
						class: "icon-arrow"
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Link), {
				href: "/work",
				class: "btn btn--ghost"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(localized("See the results", "شاهد النتائج"))}`);
					else return [createTextVNode(toDisplayString(localized("See the results", "شاهد النتائج")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div${ssrRenderAttrs(mergeProps({ class: "services-jump" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 220)))} data-v-1834b253><!--[-->`);
			ssrRenderList(__props.services, (s) => {
				_push(`<a${ssrRenderAttr("href", `#${s.slug}`)} class="tag services-jump__tag" data-v-1834b253>${ssrInterpolate(serviceTitle(s))}</a>`);
			});
			_push(`<!--]--></div></div></section><!--[-->`);
			ssrRenderList(__props.services, (s, i) => {
				_push(`<section${ssrRenderAttr("id", s.slug)} class="${ssrRenderClass([i % 2 === 1 ? "surface-elev" : "", "section service-block"])}" data-v-1834b253><div class="container" data-v-1834b253><div class="${ssrRenderClass([{ "service-block__grid--rev": i % 2 === 1 }, "service-block__grid"])}" data-v-1834b253><div${ssrRenderAttrs(mergeProps({ class: "service-block__intro" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-1834b253><span class="icon-tile" data-v-1834b253>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: s.icon }, null, _parent));
				_push(`</span><span class="service-block__index" data-v-1834b253>${ssrInterpolate(localized("Service", "خدمة"))} ${ssrInterpolate(String(i + 1).padStart(2, "0"))}</span><h2 class="h2" data-v-1834b253>${ssrInterpolate(serviceTitle(s))}</h2><p class="service-block__short" data-v-1834b253>${ssrInterpolate(serviceField(s, "short"))}</p><div class="service-block__pt" data-v-1834b253><h3 class="service-block__ptitle" data-v-1834b253><span class="dot" data-v-1834b253></span> ${ssrInterpolate(localized("The challenge", "التحدي"))}</h3><p data-v-1834b253>${ssrInterpolate(serviceField(s, "problem"))}</p></div><div class="service-block__pt" data-v-1834b253><h3 class="service-block__ptitle service-block__ptitle--accent" data-v-1834b253><span class="dot dot--accent" data-v-1834b253></span> ${ssrInterpolate(localized("How we help", "كيف نساعدك"))}</h3><p data-v-1834b253>${ssrInterpolate(serviceField(s, "solution"))}</p></div></div><div${ssrRenderAttrs(mergeProps({ class: "service-block__detail" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))} data-v-1834b253><div class="card service-block__card" data-v-1834b253><h3 class="service-block__caption" data-v-1834b253>${ssrInterpolate(localized("What’s included", "ما الذي تتضمنه الخدمة"))}</h3><ul class="feature-list" data-v-1834b253><!--[-->`);
				ssrRenderList(serviceFeatures(s), (f) => {
					_push(`<li data-v-1834b253>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "check-circle",
						size: 18
					}, null, _parent));
					_push(` ${ssrInterpolate(f)}</li>`);
				});
				_push(`<!--]--></ul><h3 class="service-block__caption" data-v-1834b253>${ssrInterpolate(localized("Typical stack", "التقنيات المستخدمة"))}</h3><div class="cluster" data-v-1834b253><!--[-->`);
				ssrRenderList(s.tech, (t) => {
					_push(`<span class="tag" data-v-1834b253>${ssrInterpolate(t)}</span>`);
				});
				_push(`<!--]--></div><div class="service-block__links" data-v-1834b253>`);
				_push(ssrRenderComponent(unref(Link), {
					href: `/services/${s.slug}`,
					class: "link-arrow service-block__link service-block__link--primary"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`${ssrInterpolate(localized("See full details", "عرض التفاصيل"))} `);
							_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
						} else return [createTextVNode(toDisplayString(localized("See full details", "عرض التفاصيل")) + " ", 1), createVNode(_sfc_main$79, { name: "arrow-right" })];
					}),
					_: 2
				}, _parent));
				_push(ssrRenderComponent(unref(Link), {
					href: "/contact",
					class: "link-arrow service-block__link"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`${ssrInterpolate(localized("Discuss a project", "ناقش مشروعك"))} `);
							_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
						} else return [createTextVNode(toDisplayString(localized("Discuss a project", "ناقش مشروعك")) + " ", 1), createVNode(_sfc_main$79, { name: "arrow-right" })];
					}),
					_: 2
				}, _parent));
				_push(`</div></div></div></div></div></section>`);
			});
			_push(`<!--]--><section id="engagement-models" class="section engagement-section surface-elev" data-v-1834b253><div class="container" data-v-1834b253>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: localized("Engagement models", "نماذج التعاون"),
				title: localized("A team structure that fits your goals", "فريق يناسب أهدافك"),
				center: ""
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(localized("Choose the level of support that fits your roadmap, timeline and in-house capacity.", "اختر مستوى الدعم المناسب لخطتك الزمنية وفريقك الداخلي وأهدافك."))}`);
					else return [createTextVNode(toDisplayString(localized("Choose the level of support that fits your roadmap, timeline and in-house capacity.", "اختر مستوى الدعم المناسب لخطتك الزمنية وفريقك الداخلي وأهدافك.")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-3" data-v-1834b253><!--[-->`);
			ssrRenderList(engagementModels, (model) => {
				_push(`<article class="card engagement-card" data-v-1834b253><span class="icon-tile" data-v-1834b253>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: model.icon }, null, _parent));
				_push(`</span><h3 data-v-1834b253>${ssrInterpolate(localized(model.en, model.ar))}</h3><p data-v-1834b253>${ssrInterpolate(localized(model.description, model.descriptionAr))}</p>`);
				_push(ssrRenderComponent(unref(Link), {
					href: `/contact?model=${model.slug}`,
					class: "link-arrow"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`${ssrInterpolate(localized("Talk to our team", "تواصل مع فريقنا"))} `);
							_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
						} else return [createTextVNode(toDisplayString(localized("Talk to our team", "تواصل مع فريقنا")) + " ", 1), createVNode(_sfc_main$79, { name: "arrow-right" })];
					}),
					_: 2
				}, _parent));
				_push(`</article>`);
			});
			_push(`<!--]--></div></div></section><section id="industries" class="section industries-section" data-v-1834b253><div class="container" data-v-1834b253>`);
			_push(ssrRenderComponent(_sfc_main$78, {
				eyebrow: localized("Industries", "القطاعات"),
				title: localized("Built for the way your industry works", "حلول مصممة لطبيعة قطاعك"),
				center: ""
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(localized("We adapt the product, integrations and delivery plan to the needs of your market.", "نكيّف المنتج والتكاملات وخطة التنفيذ وفق احتياجات سوقك."))}`);
					else return [createTextVNode(toDisplayString(localized("We adapt the product, integrations and delivery plan to the needs of your market.", "نكيّف المنتج والتكاملات وخطة التنفيذ وفق احتياجات سوقك.")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<div class="grid grid-4" data-v-1834b253><!--[-->`);
			ssrRenderList(industries, (industry) => {
				_push(`<article class="card industry-card" data-v-1834b253><span class="icon-tile" data-v-1834b253>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: industry.icon }, null, _parent));
				_push(`</span><h3 data-v-1834b253>${ssrInterpolate(localized(industry.en, industry.ar))}</h3><p data-v-1834b253>${ssrInterpolate(localized(industry.description, industry.descriptionAr))}</p></article>`);
			});
			_push(`<!--]--></div></div></section>`);
			_push(ssrRenderComponent(CtaBand_default, {
				eyebrow: localized("Not sure where to start?", "غير متأكد من أين تبدأ؟"),
				title: localized("Tell us the problem — we’ll map the solution", "أخبرنا عن التحدي وسنقترح الحل"),
				text: localized("Book a free, no-pressure consultation. We’ll help you scope the work and recommend the right approach, even if that turns out not to be us.", "احجز استشارة مجانية بلا التزام. سنساعدك في تحديد نطاق العمل واختيار النهج المناسب.")
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$10 = _sfc_main$10.setup;
_sfc_main$10.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/ServicesView.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var ServicesView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$10, [["__scopeId", "data-v-1834b253"]]);
// resources/js/Pages/StaticBlogView.vue
var StaticBlogView_exports = /* @__PURE__ */ __exportAll({ default: () => _sfc_main$9 });
var _sfc_main$9 = {
	__name: "StaticBlogView",
	__ssrInlineRender: true,
	setup(__props) {
		const query = ref("");
		const activeCategory = ref("All topics");
		const posts = [
			{
				slug: "choose-laravel-development-company",
				title: "How to Choose a Laravel Development Company for a Business Platform",
				category: "Laravel development",
				excerpt: "A practical framework for comparing Laravel partners before a business platform project begins."
			},
			{
				slug: "laravel-saas-development-features",
				title: "Laravel SaaS Development: Features That Affect Cost and Timeline",
				category: "Laravel development",
				excerpt: "Understand how tenancy, billing, roles, onboarding, integrations, and testing affect a Laravel SaaS build."
			},
			{
				slug: "when-to-build-a-custom-crm",
				title: "When Should a Business Build a Custom CRM?",
				category: "CRM and ERP",
				excerpt: "A decision framework for teams that have outgrown spreadsheets or cannot fit their workflows into a packaged CRM."
			},
			{
				slug: "plan-secure-laravel-api-integration",
				title: "How to Plan a Secure Laravel API Integration",
				category: "Laravel development",
				excerpt: "A practical API checklist for authentication, validation, retries, logging, monitoring, and documentation."
			},
			{
				slug: "laravel-codebase-handover-checklist",
				title: "Taking Over an Existing Laravel Codebase: A Practical Checklist",
				category: "Laravel development",
				excerpt: "A safe handover checklist covering access, deployment, dependencies, tests, security, performance, and roadmap."
			},
			{
				slug: "prepare-before-hiring-react-native-team",
				title: "What to Prepare Before Hiring a React Native Development Team",
				category: "Mobile app development",
				excerpt: "Prepare product scope, user flows, APIs, platform requirements, analytics, testing, and launch details before mobile development begins."
			},
			{
				slug: "react-native-app-development-cost-drivers",
				title: "React Native App Development Cost Drivers",
				category: "Mobile app development",
				excerpt: "Learn which product, design, integration, testing, launch, and maintenance decisions influence a React Native project."
			},
			{
				slug: "react-native-vs-native-mobile-development",
				title: "React Native vs Native iOS and Android for a Business Product",
				category: "Mobile app development",
				excerpt: "Compare React Native with native development using product, performance, device, team, and maintenance factors."
			},
			{
				slug: "react-native-app-qa-checklist",
				title: "A QA Checklist for React Native Apps Before Launch",
				category: "Mobile app development",
				excerpt: "Check devices, accessibility, deep links, notifications, APIs, crash reporting, security, and store readiness."
			},
			{
				slug: "react-native-api-integration-guide",
				title: "How to Connect a React Native App to Business APIs",
				category: "Mobile app development",
				excerpt: "Plan authentication, data contracts, offline states, errors, analytics, and monitoring for a reliable mobile application."
			},
			{
				slug: "custom-crm-vs-off-the-shelf-crm",
				title: "Custom CRM vs Off-the-Shelf CRM for Growing Teams",
				category: "CRM and ERP",
				excerpt: "Compare workflow fit, integrations, ownership, reporting, rollout, and change control before choosing a CRM approach."
			},
			{
				slug: "crm-workflow-mapping-before-development",
				title: "How to Map Business Workflows Before Building CRM Software",
				category: "CRM and ERP",
				excerpt: "Learn how to document actors, states, approvals, exceptions, data ownership, and reporting before CRM development."
			},
			{
				slug: "erp-software-development-where-to-start",
				title: "ERP Software Development: Which Processes Should Be Automated First?",
				category: "CRM and ERP",
				excerpt: "Prioritize finance, inventory, purchasing, operations, approvals, and reporting before ERP development begins."
			},
			{
				slug: "role-based-business-dashboard-development",
				title: "Building Role-Based Dashboards for Business Teams",
				category: "CRM and ERP",
				excerpt: "Design useful dashboards with clear roles, metrics, permissions, alerts, exports, and audit history."
			},
			{
				slug: "custom-crm-data-migration-checklist",
				title: "How to Migrate Data into a Custom CRM Safely",
				category: "CRM and ERP",
				excerpt: "Plan inventory, mapping, cleansing, test migration, reconciliation, cutover, and rollback for a safer CRM migration."
			},
			{
				slug: "custom-pos-vs-packaged-pos",
				title: "Custom POS Software vs Packaged POS Platforms",
				category: "POS and inventory",
				excerpt: "Compare product fit, integrations, inventory, reporting, rollout, and support before choosing a POS approach."
			},
			{
				slug: "multi-location-inventory-system-planning",
				title: "How to Plan a Multi-Location Inventory System",
				category: "POS and inventory",
				excerpt: "Plan locations, stock movement, purchasing, reconciliation, permissions, and reporting for connected inventory operations."
			},
			{
				slug: "pos-and-inventory-integrations-guide",
				title: "POS and Inventory Integrations Every Growing Operation Needs",
				category: "POS and inventory",
				excerpt: "Review payments, accounting, ecommerce, logistics, CRM, and analytics integrations for POS and inventory systems."
			},
			{
				slug: "replace-inventory-spreadsheets",
				title: "How to Replace Spreadsheet-Based Stock Management",
				category: "POS and inventory",
				excerpt: "Plan a safer move from spreadsheet stock tracking to structured inventory workflows, permissions, alerts, and reporting."
			},
			{
				slug: "pos-software-discovery-checklist",
				title: "A Practical POS Software Discovery Checklist",
				category: "POS and inventory",
				excerpt: "Use this checklist to define users, products, pricing, returns, locations, reports, offline needs, and integrations."
			},
			{
				slug: "ai-automation-use-cases-business-operations",
				title: "AI Automation Use Cases for Business Operations",
				category: "AI automation",
				excerpt: "Explore practical AI automation use cases for support, documents, routing, reporting, approvals, and human review."
			},
			{
				slug: "workflow-automation-vs-ai-assistant",
				title: "When to Use Workflow Automation Instead of a Custom AI Assistant",
				category: "AI automation",
				excerpt: "Compare deterministic workflow automation with AI assistants using risk, variability, cost, governance, and escalation."
			},
			{
				slug: "rag-implementation-internal-knowledge-base",
				title: "RAG Implementation for an Internal Knowledge Base",
				category: "AI automation",
				excerpt: "Plan source quality, retrieval, permissions, evaluation, citations, updates, and human review for a RAG knowledge system."
			},
			{
				slug: "ai-document-processing-workflow",
				title: "AI Document Processing: From Upload to Verified Result",
				category: "AI automation",
				excerpt: "Design document ingestion, extraction, validation, exceptions, audit history, and human review."
			},
			{
				slug: "add-ai-to-existing-laravel-application",
				title: "How to Add AI to an Existing Laravel Application",
				category: "AI automation",
				excerpt: "Plan AI use cases, data boundaries, API design, privacy, fallback behavior, monitoring, and user review in Laravel."
			},
			{
				slug: "custom-software-discovery-workshop-guide",
				title: "Custom Software Discovery: What Happens Before Development Begins?",
				category: "Custom software",
				excerpt: "Learn how discovery maps users, workflows, risks, scope, prototypes, priorities, and estimates."
			},
			{
				slug: "scalable-multi-tenant-saas-architecture",
				title: "What Makes a Scalable Multi-Tenant SaaS Architecture?",
				category: "SaaS and APIs",
				excerpt: "Review tenant isolation, roles, billing, observability, performance, deployment, and support decisions."
			},
			{
				slug: "api-development-integration-planning",
				title: "API Development and Integration Planning for Business Systems",
				category: "SaaS and APIs",
				excerpt: "Plan contracts, authentication, versioning, retries, webhooks, monitoring, documentation, and ownership."
			},
			{
				slug: "reduce-custom-software-project-risk",
				title: "How to Reduce Risk in a Custom Software Project",
				category: "Custom software",
				excerpt: "Reduce custom software risk with discovery, milestones, demos, acceptance criteria, testing, change control, and launch planning."
			},
			{
				slug: "custom-software-launch-roadmap",
				title: "From Prototype to Production: A Custom Software Launch Roadmap",
				category: "Custom software",
				excerpt: "Follow a practical roadmap from prototype to architecture, build, QA, pilot, rollout, monitoring, and support."
			}
		];
		const categories = ["All topics", ...new Set(posts.map((post) => post.category))];
		const visiblePosts = computed(() => {
			const searchTerm = query.value.toLowerCase();
			return posts.filter((post) => {
				const categoryMatches = activeCategory.value === "All topics" || post.category === activeCategory.value;
				const searchMatches = !searchTerm || `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(searchTerm);
				return categoryMatches && searchMatches;
			});
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(unref(Head), { title: "Software Engineering Insights | Infinicode System" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<meta head-key="description" name="description" content="Practical software engineering guides on Laravel, mobile apps, CRM, POS, AI, SaaS, APIs, and custom product delivery."${_scopeId}><link head-key="canonical" rel="canonical" href="https://infinicodesystem.site/blog"${_scopeId}><meta head-key="og:title" property="og:title" content="Software Engineering Insights | Infinicode System"${_scopeId}><meta head-key="og:description" property="og:description" content="Practical guides for teams building and improving business software."${_scopeId}><meta head-key="og:type" property="og:type" content="website"${_scopeId}><meta head-key="og:url" property="og:url" content="https://infinicodesystem.site/blog"${_scopeId}>`);
					else return [
						createVNode("meta", {
							"head-key": "description",
							name: "description",
							content: "Practical software engineering guides on Laravel, mobile apps, CRM, POS, AI, SaaS, APIs, and custom product delivery."
						}),
						createVNode("link", {
							"head-key": "canonical",
							rel: "canonical",
							href: "https://infinicodesystem.site/blog"
						}),
						createVNode("meta", {
							"head-key": "og:title",
							property: "og:title",
							content: "Software Engineering Insights | Infinicode System"
						}),
						createVNode("meta", {
							"head-key": "og:description",
							property: "og:description",
							content: "Practical guides for teams building and improving business software."
						}),
						createVNode("meta", {
							"head-key": "og:type",
							property: "og:type",
							content: "website"
						}),
						createVNode("meta", {
							"head-key": "og:url",
							property: "og:url",
							content: "https://infinicodesystem.site/blog"
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`<main class="landing-page landing-blog-index"><header class="landing-hero"><div class="landing-shell landing-hero__grid"><div><nav class="landing-breadcrumbs" aria-label="Breadcrumb">`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span aria-hidden="true">/</span><span aria-current="page">Insights</span></nav><div class="landing-kicker">Engineering insights</div><h1>Better decisions for software that moves business forward.</h1><p class="landing-hero__copy">Field-tested guidance for planning, building, connecting, and improving the systems your teams depend on.</p><div class="landing-hero__meta"><span>${ssrInterpolate(posts.length)} practical guides</span><span>Laravel · Mobile · CRM · POS · AI · SaaS</span></div><div class="landing-hero__actions"><a class="landing-button" href="#insights">Explore all guides <span aria-hidden="true">↓</span></a>`);
			_push(ssrRenderComponent(unref(Link), {
				class: "landing-button landing-button--outline",
				href: "/consultation"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Talk through a project`);
					else return [createTextVNode("Talk through a project")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(_sfc_main$71, {
				title: "Ideas, grounded in delivery",
				steps: [
					"Understand the real workflow",
					"Make technical choices clear",
					"Ship and learn with confidence"
				],
				footer: "Practical insight from product to production."
			}, null, _parent));
			_push(`</div></header><section id="insights" class="landing-section"><div class="landing-shell"><div class="landing-section__heading"><div class="landing-kicker">Browse the library</div><h2>Find a guide for your next decision</h2><p>Search by technology, workflow, or delivery challenge. Every article is written as a standalone guide with its own examples and practical checklist.</p></div><div class="landing-blog-controls"><label class="landing-blog-search"><span class="landing-blog-search__icon" aria-hidden="true">⌕</span><span class="visually-hidden">Search insights</span><input${ssrRenderAttr("value", query.value)} type="search" placeholder="Search guides, topics, or workflows"></label><div class="landing-blog-filters" aria-label="Filter guides by topic"><!--[-->`);
			ssrRenderList(categories, (category) => {
				_push(`<button type="button"${ssrRenderAttr("aria-pressed", activeCategory.value === category)} class="${ssrRenderClass({ "is-active": activeCategory.value === category })}">${ssrInterpolate(category)}</button>`);
			});
			_push(`<!--]--></div></div><p class="landing-blog-count" aria-live="polite"> Showing ${ssrInterpolate(visiblePosts.value.length)} ${ssrInterpolate(visiblePosts.value.length === 1 ? "guide" : "guides")}</p>`);
			if (visiblePosts.value.length) {
				_push(`<div class="landing-blog-grid"><!--[-->`);
				ssrRenderList(visiblePosts.value, (post, index) => {
					_push(`<article class="landing-blog-card"><div class="${ssrRenderClass([`landing-blog-card__art--${index % 4}`, "landing-blog-card__art"])}" aria-hidden="true"><span class="landing-blog-card__art-number">${ssrInterpolate(String(index + 1).padStart(2, "0"))}</span><span class="landing-blog-card__art-line"></span><span class="landing-blog-card__art-dot"></span></div><div class="landing-blog-card__body"><span class="landing-blog-card__category">${ssrInterpolate(post.category)}</span><h3>${ssrInterpolate(post.title)}</h3><p>${ssrInterpolate(post.excerpt)}</p>`);
					_push(ssrRenderComponent(unref(Link), {
						href: `/blog/${post.slug}`,
						class: "landing-blog-card__link"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(` Read the guide <span aria-hidden="true"${_scopeId}>↗</span>`);
							else return [createTextVNode(" Read the guide "), createVNode("span", { "aria-hidden": "true" }, "↗")];
						}),
						_: 2
					}, _parent));
					_push(`</div></article>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<div class="landing-blog-empty"><strong>No guides match that search.</strong><button type="button">Clear filters</button></div>`);
			_push(`</div></section><section class="landing-section landing-section--white"><div class="landing-shell"><div class="landing-cta"><div class="landing-kicker">Building something important?</div><h2>Turn a complex workflow into a clear plan.</h2><p>Talk with our team about product discovery, software delivery, integrations, or a focused improvement to an existing platform.</p>`);
			_push(ssrRenderComponent(unref(Link), {
				class: "landing-button",
				href: "/consultation"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Discuss your project <span aria-hidden="true"${_scopeId}>→</span>`);
					else return [createTextVNode("Discuss your project "), createVNode("span", { "aria-hidden": "true" }, "→")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="landing-region-note" aria-label="Markets served"><span>United States</span><span>United Kingdom</span><span>United Arab Emirates</span><span>Qatar</span></div></div></div></section></main><!--]-->`);
		};
	}
};
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/StaticBlogView.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
// resources/js/Pages/StudentProjectsView.vue
var StudentProjectsView_exports = /* @__PURE__ */ __exportAll({ default: () => StudentProjectsView_default });
var _sfc_main$8 = {
	__name: "StudentProjectsView",
	__ssrInlineRender: true,
	props: { studentProjects: {
		type: Array,
		default: () => []
	} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "sp-page" }, _attrs))} data-v-d244c47c><section class="page-hero page-hero--compact" data-v-d244c47c><div class="bg-grid" aria-hidden="true" data-v-d244c47c></div><div class="container" data-v-d244c47c><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-d244c47c>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-d244c47c>/</span>`);
			_push(ssrRenderComponent(unref(Link), { href: "/academy" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Academy`);
					else return [createTextVNode("Academy")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-d244c47c>/</span><span aria-current="page" data-v-d244c47c>Student Projects</span></nav><div class="page-hero__inner" data-v-d244c47c><span${ssrRenderAttrs(mergeProps({ class: "badge badge--dot" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-d244c47c>CodeWire Academy</span><h1${ssrRenderAttrs(mergeProps({ class: "display sp-title" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-d244c47c>Built by our <span class="text-accent" data-v-d244c47c>students</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-d244c47c> Every CodeWire Academy track ends with real, deployable projects â€” not just tutorials. Hereâ€™s a preview of the kind of work our students ship. </p></div></div></section><section class="section" data-v-d244c47c><div class="container" data-v-d244c47c><div class="grid grid-3 sp-grid" data-v-d244c47c><!--[-->`);
			ssrRenderList(__props.studentProjects, (proj, i) => {
				_push(`<article${ssrRenderAttrs(mergeProps({
					key: proj.title,
					class: "sp-card card card--hover"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))} data-v-d244c47c><div class="sp-card__media" data-v-d244c47c><img${ssrRenderAttr("src", proj.image)}${ssrRenderAttr("alt", proj.title)} loading="lazy" data-v-d244c47c></div><div class="sp-card__body" data-v-d244c47c><span class="sp-card__course" data-v-d244c47c>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "graduation-cap",
					size: 14
				}, null, _parent));
				_push(` ${ssrInterpolate(proj.course)}</span><h2 class="sp-card__title" data-v-d244c47c>${ssrInterpolate(proj.title)}</h2><p class="sp-card__student" data-v-d244c47c>By ${ssrInterpolate(proj.student)}</p><div class="cluster sp-card__tech" data-v-d244c47c><!--[-->`);
				ssrRenderList(proj.tech, (t) => {
					_push(`<span class="tag" data-v-d244c47c>${ssrInterpolate(t)}</span>`);
				});
				_push(`<!--]--></div></div></article>`);
			});
			_push(`<!--]--></div></div></section>`);
			_push(ssrRenderComponent(CtaBand_default, {
				eyebrow: "Your project could be here",
				title: "Learn to build things worth showing",
				text: "Join a CodeWire Academy cohort and graduate with a portfolio of real, reviewed projects â€” not just a certificate.",
				"primary-label": "Explore Courses",
				"primary-to": "/academy",
				"secondary-label": "Ask About Enrollment",
				"secondary-to": "/contact#enroll"
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/StudentProjectsView.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var StudentProjectsView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$8, [["__scopeId", "data-v-d244c47c"]]);
// resources/js/Pages/TechnologiesView.vue
var TechnologiesView_exports = /* @__PURE__ */ __exportAll({ default: () => TechnologiesView_default });
var _sfc_main$7 = {
	__name: "TechnologiesView",
	__ssrInlineRender: true,
	props: { techCategories: {
		type: Array,
		default: () => []
	} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "tech-page" }, _attrs))} data-v-f88da6e4><section class="page-hero page-hero--compact" data-v-f88da6e4><div class="bg-grid" aria-hidden="true" data-v-f88da6e4></div><div class="container" data-v-f88da6e4><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-f88da6e4>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-f88da6e4>/</span><span aria-current="page" data-v-f88da6e4>Technologies</span></nav><div class="page-hero__inner" data-v-f88da6e4><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-f88da6e4>The tools we <span class="text-accent" data-v-f88da6e4>build with</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-f88da6e4> We choose technology to fit the problem, not the other way around. Here’s the stack our engineers reach for across web, mobile, cloud and AI work. </p></div></div></section><section class="section section--flush-top" data-v-f88da6e4><div class="container" data-v-f88da6e4><div class="grid grid-3" data-v-f88da6e4><!--[-->`);
			ssrRenderList(__props.techCategories, (cat, i) => {
				_push(`<article${ssrRenderAttrs(mergeProps({
					key: cat.key,
					class: "tech-card card card--hover"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))} data-v-f88da6e4><span class="icon-tile" data-v-f88da6e4>`);
				_push(ssrRenderComponent(_sfc_main$79, { name: cat.icon }, null, _parent));
				_push(`</span><h2 class="tech-card__title" data-v-f88da6e4>${ssrInterpolate(cat.label)}</h2><div class="cluster tech-card__items" data-v-f88da6e4><!--[-->`);
				ssrRenderList(cat.items, (t) => {
					_push(`<span class="tag" data-v-f88da6e4>${ssrInterpolate(t)}</span>`);
				});
				_push(`<!--]--></div></article>`);
			});
			_push(`<!--]--></div><p${ssrRenderAttrs(mergeProps({ class: "tech-note" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-f88da6e4>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "message",
				size: 16
			}, null, _parent));
			_push(` Don’t see your stack? We’re pragmatic about tools — tell us what you’re running and we’ll tell you honestly whether it’s a fit. </p></div></section>`);
			_push(ssrRenderComponent(CtaBand_default, {
				eyebrow: "Not sure what you need?",
				title: "We’ll recommend the right stack for your project",
				text: "Book a free consultation and we’ll suggest an architecture and toolset that fits your goals, team and budget.",
				"primary-label": "Get a Free Consultation",
				"primary-to": "/consultation",
				"secondary-label": "See Our Services",
				"secondary-to": "/services"
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/TechnologiesView.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var TechnologiesView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$7, [["__scopeId", "data-v-f88da6e4"]]);
// resources/js/Pages/WorkDetailView.vue
var WorkDetailView_exports = /* @__PURE__ */ __exportAll({ default: () => WorkDetailView_default });
var _sfc_main$6 = {
	__name: "WorkDetailView",
	__ssrInlineRender: true,
	props: {
		project: {
			type: Object,
			default: null
		},
		projects: {
			type: Array,
			default: () => []
		},
		slug: {
			type: String,
			default: ""
		}
	},
	setup(__props) {
		const props = __props;
		const projects = props.projects;
		const project = computed(() => props.project);
		const index = computed(() => projects.findIndex((p) => p.slug === props.slug));
		const prev = computed(() => index.value > 0 ? projects[index.value - 1] : null);
		const next = computed(() => index.value >= 0 && index.value < projects.length - 1 ? projects[index.value + 1] : null);
		onMounted(() => {
			if (!project.value) return;
			trackViewContent({
				contentName: project.value.title,
				contentType: "project",
				contentIds: [project.value.slug]
			});
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			if (!project.value) _push(ssrRenderComponent(NotFoundInline_default, mergeProps({
				title: "That case study doesnâ€™t exist",
				text: "We couldnâ€™t find the project you were looking for. Browse our full portfolio instead.",
				"back-to": "/work",
				"back-label": "Our Work"
			}, _attrs), null, _parent));
			else {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "work-detail" }, _attrs))} data-v-e9c42fe7><section class="page-hero page-hero--compact" data-v-e9c42fe7><div class="bg-grid" aria-hidden="true" data-v-e9c42fe7></div><div class="container" data-v-e9c42fe7><nav${ssrRenderAttrs(mergeProps({
					class: "breadcrumbs",
					"aria-label": "Breadcrumb"
				}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-e9c42fe7>`);
				_push(ssrRenderComponent(unref(Link), { href: "/" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Home`);
						else return [createTextVNode("Home")];
					}),
					_: 1
				}, _parent));
				_push(`<span class="sep" data-v-e9c42fe7>/</span>`);
				_push(ssrRenderComponent(unref(Link), { href: "/work" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Our Work`);
						else return [createTextVNode("Our Work")];
					}),
					_: 1
				}, _parent));
				_push(`<span class="sep" data-v-e9c42fe7>/</span><span aria-current="page" data-v-e9c42fe7>${ssrInterpolate(project.value.name)}</span></nav><div class="page-hero__inner" data-v-e9c42fe7><div${ssrRenderAttrs(mergeProps({ class: "work-detail__badges" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-e9c42fe7><span class="badge" data-v-e9c42fe7>${ssrInterpolate(project.value.category)}</span><span class="work-detail__industry" data-v-e9c42fe7>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "briefcase",
					size: 15
				}, null, _parent));
				_push(` ${ssrInterpolate(project.value.industry)}</span></div><h1${ssrRenderAttrs(mergeProps({ class: "display work-detail__title" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-e9c42fe7>${ssrInterpolate(project.value.name)}</h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-e9c42fe7>${ssrInterpolate(project.value.summary)}</p></div></div></section><section class="section section--flush-top" data-v-e9c42fe7><div class="container" data-v-e9c42fe7><div${ssrRenderAttrs(mergeProps({ class: "work-detail__media" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-e9c42fe7><img${ssrRenderAttr("src", project.value.image)}${ssrRenderAttr("alt", `${project.value.name} â€” ${project.value.industry}`)} data-v-e9c42fe7></div><div class="work-detail__body" data-v-e9c42fe7><div class="work-detail__main" data-v-e9c42fe7><article${ssrRenderAttrs(mergeProps({ class: "wd-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-e9c42fe7><h2 class="wd-block__title" data-v-e9c42fe7><span class="dot" data-v-e9c42fe7></span> The challenge</h2><p data-v-e9c42fe7>${ssrInterpolate(project.value.challenge)}</p></article><article${ssrRenderAttrs(mergeProps({ class: "wd-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-e9c42fe7><h2 class="wd-block__title wd-block__title--accent" data-v-e9c42fe7><span class="dot dot--accent" data-v-e9c42fe7></span> Our solution</h2><p data-v-e9c42fe7>${ssrInterpolate(project.value.solution)}</p></article><article${ssrRenderAttrs(mergeProps({ class: "wd-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-e9c42fe7><h2 class="wd-block__title" data-v-e9c42fe7>The results</h2><div class="wd-results" data-v-e9c42fe7><!--[-->`);
				ssrRenderList(project.value.results, (r) => {
					_push(`<div class="wd-result" data-v-e9c42fe7>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "trending-up",
						size: 18
					}, null, _parent));
					_push(` ${ssrInterpolate(r)}</div>`);
				});
				_push(`<!--]--></div></article>`);
				if (project.value.featureGroups?.length) {
					_push(`<article${ssrRenderAttrs(mergeProps({ class: "wd-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-e9c42fe7><h2 class="wd-block__title" data-v-e9c42fe7>Feature breakdown</h2><div class="wd-feature-groups" data-v-e9c42fe7><!--[-->`);
					ssrRenderList(project.value.featureGroups, (group) => {
						_push(`<div class="wd-feature-group" data-v-e9c42fe7><h3 class="wd-feature-group__title" data-v-e9c42fe7>${ssrInterpolate(group.title)}</h3><ul class="wd-feature-group__list" data-v-e9c42fe7><!--[-->`);
						ssrRenderList(group.items, (item) => {
							_push(`<li data-v-e9c42fe7>${ssrInterpolate(item)}</li>`);
						});
						_push(`<!--]--></ul></div>`);
					});
					_push(`<!--]--></div></article>`);
				} else _push(`<!---->`);
				if (project.value.architectureHighlights?.length) {
					_push(`<article${ssrRenderAttrs(mergeProps({ class: "wd-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-e9c42fe7><h2 class="wd-block__title wd-block__title--accent" data-v-e9c42fe7><span class="dot dot--accent" data-v-e9c42fe7></span> Architecture &amp; engineering highlights</h2><ul class="wd-list" data-v-e9c42fe7><!--[-->`);
					ssrRenderList(project.value.architectureHighlights, (item) => {
						_push(`<li data-v-e9c42fe7>${ssrInterpolate(item)}</li>`);
					});
					_push(`<!--]--></ul></article>`);
				} else _push(`<!---->`);
				if (project.value.techTable?.length) {
					_push(`<article${ssrRenderAttrs(mergeProps({ class: "wd-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-e9c42fe7><h2 class="wd-block__title" data-v-e9c42fe7>Tech stack summary</h2><div class="wd-tech-table" data-v-e9c42fe7><!--[-->`);
					ssrRenderList(project.value.techTable, (row) => {
						_push(`<div class="wd-tech-table__row" data-v-e9c42fe7><span class="wd-tech-table__layer" data-v-e9c42fe7>${ssrInterpolate(row.layer)}</span><span class="wd-tech-table__value" data-v-e9c42fe7>${ssrInterpolate(row.technology)}</span></div>`);
					});
					_push(`<!--]--></div></article>`);
				} else _push(`<!---->`);
				if (project.value.outcome) _push(`<article${ssrRenderAttrs(mergeProps({ class: "wd-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-e9c42fe7><h2 class="wd-block__title" data-v-e9c42fe7>Outcome</h2><p data-v-e9c42fe7>${ssrInterpolate(project.value.outcome)}</p></article>`);
				else _push(`<!---->`);
				_push(`</div><aside${ssrRenderAttrs(mergeProps({ class: "work-detail__side" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))} data-v-e9c42fe7><div class="wd-facts card" data-v-e9c42fe7><h3 class="wd-facts__title" data-v-e9c42fe7>Project details</h3><ul class="wd-facts__list" data-v-e9c42fe7><li data-v-e9c42fe7><span data-v-e9c42fe7>Client</span><strong data-v-e9c42fe7>${ssrInterpolate(project.value.industry)}</strong></li><li data-v-e9c42fe7><span data-v-e9c42fe7>Category</span><strong data-v-e9c42fe7>${ssrInterpolate(project.value.category)}</strong></li></ul><h4 class="wd-facts__label" data-v-e9c42fe7>Tech stack</h4><div class="cluster" data-v-e9c42fe7><!--[-->`);
				ssrRenderList(project.value.tech, (t) => {
					_push(`<span class="tag" data-v-e9c42fe7>${ssrInterpolate(t)}</span>`);
				});
				_push(`<!--]--></div>`);
				if (project.value.liveUrl && project.value.liveUrl !== "#") {
					_push(`<a${ssrRenderAttr("href", project.value.liveUrl)} target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--block wd-facts__cta" data-v-e9c42fe7>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "arrow-up-right",
						size: 16
					}, null, _parent));
					_push(` Visit Live Site </a>`);
				} else _push(`<!---->`);
				_push(ssrRenderComponent(unref(Link), {
					href: "/consultation#book",
					class: "btn btn--primary btn--block wd-facts__cta"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Start your project `);
						else return [createTextVNode(" Start your project ")];
					}),
					_: 1
				}, _parent));
				_push(`</div></aside></div><nav class="wd-nav" aria-label="Case study navigation" data-v-e9c42fe7>`);
				if (prev.value) _push(ssrRenderComponent(unref(Link), {
					href: `/work/${prev.value.slug}`,
					class: "wd-nav__link wd-nav__link--prev"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "arrow-left",
								size: 18
							}, null, _parent, _scopeId));
							_push(`<span data-v-e9c42fe7${_scopeId}><small data-v-e9c42fe7${_scopeId}>Previous</small> ${ssrInterpolate(prev.value.name)}</span>`);
						} else return [createVNode(_sfc_main$79, {
							name: "arrow-left",
							size: 18
						}), createVNode("span", null, [createVNode("small", null, "Previous"), createTextVNode(" " + toDisplayString(prev.value.name), 1)])];
					}),
					_: 1
				}, _parent));
				else _push(`<span data-v-e9c42fe7></span>`);
				if (next.value) _push(ssrRenderComponent(unref(Link), {
					href: `/work/${next.value.slug}`,
					class: "wd-nav__link wd-nav__link--next"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<span data-v-e9c42fe7${_scopeId}><small data-v-e9c42fe7${_scopeId}>Next</small> ${ssrInterpolate(next.value.name)}</span>`);
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "arrow-right",
								size: 18
							}, null, _parent, _scopeId));
						} else return [createVNode("span", null, [createVNode("small", null, "Next"), createTextVNode(" " + toDisplayString(next.value.name), 1)]), createVNode(_sfc_main$79, {
							name: "arrow-right",
							size: 18
						})];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`</nav></div></section>`);
				_push(ssrRenderComponent(CtaBand_default, {
					eyebrow: "Your project could be next",
					title: "Letâ€™s build something worth showing off",
					text: "Tell us what youâ€™re trying to achieve. Weâ€™ll bring the engineering, design and honesty to get it shipped.",
					"primary-label": "Book a Consultation",
					"primary-to": "/consultation",
					"secondary-label": "See More Work",
					"secondary-to": "/work"
				}, null, _parent));
				_push(`</div>`);
			}
		};
	}
};
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/WorkDetailView.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var WorkDetailView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["__scopeId", "data-v-e9c42fe7"]]);
// resources/js/Pages/WorkView.vue
var WorkView_exports = /* @__PURE__ */ __exportAll({ default: () => WorkView_default });
var _sfc_main$5 = {
	__name: "WorkView",
	__ssrInlineRender: true,
	props: {
		projects: {
			type: Array,
			default: () => []
		},
		projectCategories: {
			type: Array,
			default: () => []
		}
	},
	setup(__props) {
		const active = ref("All");
		const filtered = computed(() => active.value === "All" ? __props.projects : __props.projects.filter((p) => p.category === active.value));
		function countFor(cat) {
			return cat === "All" ? __props.projects.length : __props.projects.filter((p) => p.category === cat).length;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_reveal = resolveDirective("reveal");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "work-page" }, _attrs))} data-v-217c1fe8><section class="page-hero" data-v-217c1fe8><div class="bg-grid" aria-hidden="true" data-v-217c1fe8></div><div class="container" data-v-217c1fe8><nav${ssrRenderAttrs(mergeProps({
				class: "breadcrumbs",
				"aria-label": "Breadcrumb"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-217c1fe8>`);
			_push(ssrRenderComponent(unref(Link), { href: "/" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Home`);
					else return [createTextVNode("Home")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="sep" data-v-217c1fe8>/</span><span aria-current="page" data-v-217c1fe8>Our Work</span></nav><div class="page-hero__inner" data-v-217c1fe8><h1${ssrRenderAttrs(mergeProps({ class: "display" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60)))} data-v-217c1fe8>Work that <span class="text-accent" data-v-217c1fe8>speaks for itself</span></h1><p${ssrRenderAttrs(mergeProps({ class: "lead" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))} data-v-217c1fe8> A look at the kinds of products we build and the outcomes they drive â€” across web, mobile, e-commerce, AI and more. </p></div></div></section><section class="section section--flush-top work-body" data-v-217c1fe8><div class="container" data-v-217c1fe8><div${ssrRenderAttrs(mergeProps({
				class: "filter-bar",
				role: "tablist",
				"aria-label": "Filter projects by category"
			}, ssrGetDirectiveProps(_ctx, _directive_reveal)))} data-v-217c1fe8><!--[-->`);
			ssrRenderList(__props.projectCategories, (cat) => {
				_push(`<button class="${ssrRenderClass([{ "filter-chip--active": active.value === cat }, "filter-chip"])}" role="tab"${ssrRenderAttr("aria-selected", active.value === cat)} data-v-217c1fe8>${ssrInterpolate(cat)} <span class="filter-chip__count" data-v-217c1fe8>${ssrInterpolate(countFor(cat))}</span></button>`);
			});
			_push(`<!--]--></div><div${ssrRenderAttrs({
				name: "grid",
				class: "work-list"
			})} data-v-217c1fe8>`);
			ssrRenderList(filtered.value, (p, i) => {
				_push(`<article${ssrRenderAttr("id", p.slug)} class="${ssrRenderClass([{ "case--rev": i % 2 === 1 }, "case"])}" data-v-217c1fe8><div class="case__media" data-v-217c1fe8><img${ssrRenderAttr("src", p.image)}${ssrRenderAttr("alt", `${p.name} â€” ${p.industry}`)} loading="lazy" data-v-217c1fe8><span class="case__cat badge" data-v-217c1fe8>${ssrInterpolate(p.category)}</span>`);
				if (p.sample) _push(ssrRenderComponent(_sfc_main$77, { class: "case__flag" }, null, _parent));
				else _push(`<!---->`);
				_push(`</div><div class="case__content" data-v-217c1fe8><div class="case__meta" data-v-217c1fe8>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: "briefcase",
					size: 15
				}, null, _parent));
				_push(` ${ssrInterpolate(p.industry)}</div><h2 class="h3 case__title" data-v-217c1fe8>${ssrInterpolate(p.name)}</h2><p class="case__summary" data-v-217c1fe8>${ssrInterpolate(p.summary)}</p><div class="case__cs" data-v-217c1fe8><div data-v-217c1fe8><h3 class="case__label" data-v-217c1fe8>Challenge</h3><p data-v-217c1fe8>${ssrInterpolate(p.challenge)}</p></div><div data-v-217c1fe8><h3 class="case__label case__label--accent" data-v-217c1fe8>Solution</h3><p data-v-217c1fe8>${ssrInterpolate(p.solution)}</p></div></div><div class="case__results" data-v-217c1fe8><!--[-->`);
				ssrRenderList(p.results, (r) => {
					_push(`<div class="case__result" data-v-217c1fe8>`);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "trending-up",
						size: 16
					}, null, _parent));
					_push(` ${ssrInterpolate(r)}</div>`);
				});
				_push(`<!--]--></div><div class="cluster case__tech" data-v-217c1fe8><!--[-->`);
				ssrRenderList(p.tech, (t) => {
					_push(`<span class="tag" data-v-217c1fe8>${ssrInterpolate(t)}</span>`);
				});
				_push(`<!--]--></div>`);
				_push(ssrRenderComponent(unref(Link), {
					href: `/work/${p.slug}`,
					class: "link-arrow case__link"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(` Read full case study `);
							_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
						} else return [createTextVNode(" Read full case study "), createVNode(_sfc_main$79, { name: "arrow-right" })];
					}),
					_: 2
				}, _parent));
				_push(`</div></article>`);
			});
			_push(`</div>`);
			if (!filtered.value.length) {
				_push(`<p class="work-empty" data-v-217c1fe8> No projects in this category yet â€” `);
				_push(ssrRenderComponent(unref(Link), {
					href: "/contact",
					class: "link-arrow"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`start a new one `);
							_push(ssrRenderComponent(_sfc_main$79, { name: "arrow-right" }, null, _parent, _scopeId));
						} else return [createTextVNode("start a new one "), createVNode(_sfc_main$79, { name: "arrow-right" })];
					}),
					_: 1
				}, _parent));
				_push(`</p>`);
			} else _push(`<!---->`);
			_push(`</div></section>`);
			_push(ssrRenderComponent(CtaBand_default, {
				eyebrow: "Your project could be next",
				title: "Letâ€™s build something worth showing off",
				text: "Tell us what youâ€™re trying to achieve. Weâ€™ll bring the engineering, design and honesty to get it shipped."
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/WorkView.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var WorkView_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["__scopeId", "data-v-217c1fe8"]]);
// resources/js/Components/ui/SiteLogo.vue
var _sfc_main$4 = {
	__name: "SiteLogo",
	__ssrInlineRender: true,
	props: {
		variant: {
			type: String,
			default: "light"
		},
		showText: {
			type: Boolean,
			default: true
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Link), mergeProps({
				href: "/",
				class: ["logo", `logo--${__props.variant}`],
				"aria-label": "Infinicode IT Solutions — home"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<img class="logo__img" src="/storage/images/infinicode-logo.webp" alt="Infinicode System IT Solutions logo" width="38" height="38" loading="eager" decoding="async" data-v-4425a178${_scopeId}>`);
						if (__props.showText) _push(`<span class="logo__text" data-v-4425a178${_scopeId}><span class="logo__name" data-v-4425a178${_scopeId}>INFINICODE</span><span class="logo__sub" data-v-4425a178${_scopeId}>SYSTEM · IT SOLUTIONS</span></span>`);
						else _push(`<!---->`);
					} else return [createVNode("img", {
						class: "logo__img",
						src: "/storage/images/infinicode-logo.webp",
						alt: "Infinicode System IT Solutions logo",
						width: "38",
						height: "38",
						loading: "eager",
						decoding: "async"
					}), __props.showText ? (openBlock(), createBlock("span", {
						key: 0,
						class: "logo__text"
					}, [createVNode("span", { class: "logo__name" }, "INFINICODE"), createVNode("span", { class: "logo__sub" }, "SYSTEM · IT SOLUTIONS")])) : createCommentVNode("", true)];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/SiteLogo.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var SiteLogo_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["__scopeId", "data-v-4425a178"]]);
// resources/js/Components/layout/AppHeader.vue
var _sfc_main$3 = {
	__name: "AppHeader",
	__ssrInlineRender: true,
	setup(__props) {
		const page = usePage();
		const nav = computed(() => page.props.site?.nav ?? []);
		const { preferences, setLocale, setTheme } = inject("sitePreferences");
		const scrolled = ref(false);
		const menuOpen = ref(false);
		const servicesMenuOpen = ref(false);
		const engineersMenuOpen = ref(false);
		const headerElement = ref(null);
		const aiLinks = [
			{
				en: "AI & Machine Learning",
				ar: "الذكاء الاصطناعي وتعلم الآلة",
				to: "/services/ai-integration"
			},
			{
				en: "Automation & AI Agents",
				ar: "الأتمتة ووكلاء الذكاء الاصطناعي",
				to: "/services/ai-integration"
			},
			{
				en: "Business Intelligent Automation",
				ar: "أتمتة ذكاء الأعمال",
				to: "/services/digital-transformation"
			},
			{
				en: "Generative AI",
				ar: "الذكاء الاصطناعي التوليدي",
				to: "/services/ai-integration"
			},
			{
				en: "Computer Vision",
				ar: "الرؤية الحاسوبية",
				to: "/services/ai-integration"
			},
			{
				en: "AI Chatbot Development",
				ar: "تطوير روبوتات المحادثة",
				to: "/services/ai-integration"
			}
		];
		const serviceGroups = [
			{
				en: "Emerging Technologies",
				ar: "التقنيات الناشئة",
				links: [
					{
						en: "AI & Machine Learning",
						ar: "الذكاء الاصطناعي وتعلم الآلة",
						to: "/services/ai-integration"
					},
					{
						en: "E-commerce Platforms",
						ar: "منصات التجارة الإلكترونية",
						to: "/services/ecommerce-development"
					},
					{
						en: "Business Intelligent Automation",
						ar: "أتمتة ذكاء الأعمال",
						to: "/services/digital-transformation"
					},
					{
						en: "AI Chatbot Development",
						ar: "تطوير روبوتات المحادثة",
						to: "/services/ai-integration"
					}
				]
			},
			{
				en: "Software Development",
				ar: "تطوير البرمجيات",
				links: [
					{
						en: "Web Application Development",
						ar: "تطوير تطبيقات الويب",
						to: "/services/web-development"
					},
					{
						en: "Custom Software Development",
						ar: "تطوير برمجيات مخصصة",
						to: "/services/digital-transformation"
					},
					{
						en: "Mobile App Development",
						ar: "تطوير تطبيقات الجوال",
						to: "/services/mobile-development"
					},
					{
						en: "DevOps Services",
						ar: "خدمات ديف أوبس",
						to: "/services/devops-cloud"
					}
				]
			},
			{
				en: "Engagement Models",
				ar: "نماذج التعاون",
				links: [
					{
						en: "Flexible Teams",
						ar: "فرق مرنة",
						to: "/services#engagement-models"
					},
					{
						en: "Dedicated Teams",
						ar: "فرق مخصصة",
						to: "/services#engagement-models"
					},
					{
						en: "End-to-End Delivery",
						ar: "التنفيذ من البداية إلى النهاية",
						to: "/services#engagement-models"
					}
				]
			},
			{
				en: "Industries",
				ar: "القطاعات",
				links: [
					{
						en: "Healthcare",
						ar: "الرعاية الصحية",
						to: "/services#industries"
					},
					{
						en: "Software as a Service (SaaS)",
						ar: "البرمجيات كخدمة",
						to: "/services#industries"
					},
					{
						en: "E-commerce & Retail",
						ar: "التجارة الإلكترونية والتجزئة",
						to: "/services#industries"
					},
					{
						en: "Logistics & Distribution",
						ar: "الخدمات اللوجستية والتوزيع",
						to: "/services#industries"
					}
				]
			}
		];
		const serviceColumns = [[serviceGroups[0], serviceGroups[2]], [serviceGroups[1], serviceGroups[3]]];
		function localized(english, arabic) {
			return preferences.locale === "ar" ? arabic : english;
		}
		function navLabel(item) {
			const [english, arabic] = {
				"/": ["Home", "الرئيسية"],
				"/services": ["Services", "الخدمات"],
				"/engineers": ["Engineers", "المهندسون"],
				"/work": ["Our Work", "أعمالنا"],
				"/about": ["About", "من نحن"],
				"/academy": ["Academy", "الأكاديمية"],
				"/blog": ["Blog", "المدونة"],
				"/careers": ["Careers", "الوظائف"],
				"/contact": ["Contact", "اتصل بنا"]
			}[item.to] ?? [item.label, item.label];
			return localized(english, arabic);
		}
		function isActive(to) {
			const path = page.url.split(/[?#]/)[0];
			const target = String(to).split(/[?#]/)[0];
			if (target === "/") return path === "/";
			return path === target || path.startsWith(target + "/");
		}
		function onScroll() {
			scrolled.value = window.scrollY > 24;
		}
		function closeMobileMenu() {
			menuOpen.value = false;
		}
		function closeServicesMenu() {
			servicesMenuOpen.value = false;
		}
		function closeEngineersMenu() {
			engineersMenuOpen.value = false;
		}
		function onKey(event) {
			if (event.key === "Escape") {
				closeMobileMenu();
				closeServicesMenu();
				closeEngineersMenu();
			}
		}
		function onDocumentClick(event) {
			if (headerElement.value && !headerElement.value.contains(event.target)) {
				closeServicesMenu();
				closeEngineersMenu();
			}
		}
		watch(menuOpen, (open) => {
			document.body.style.overflow = open ? "hidden" : "";
		});
		watch(() => page.url, () => {
			closeMobileMenu();
			closeServicesMenu();
			closeEngineersMenu();
		});
		onMounted(() => {
			onScroll();
			window.addEventListener("scroll", onScroll, { passive: true });
			window.addEventListener("keydown", onKey);
			document.addEventListener("click", onDocumentClick);
		});
		onBeforeUnmount(() => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("keydown", onKey);
			document.removeEventListener("click", onDocumentClick);
			document.body.style.overflow = "";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<header${ssrRenderAttrs(mergeProps({
				ref_key: "headerElement",
				ref: headerElement,
				class: ["header", { "header--solid": scrolled.value || menuOpen.value || servicesMenuOpen.value || engineersMenuOpen.value }]
			}, _attrs))} data-v-452becf9><div class="container container--wide header__inner" data-v-452becf9>`);
			_push(ssrRenderComponent(SiteLogo_default, { variant: "dark" }, null, _parent));
			_push(`<nav class="header__nav" aria-label="Primary" data-v-452becf9><!--[-->`);
			ssrRenderList(nav.value, (item) => {
				_push(`<!--[-->`);
				if (item.to === "/services") {
					_push(`<button class="${ssrRenderClass([{ "Link-active": isActive(item.to) || servicesMenuOpen.value }, "header__link header__services-trigger"])}"${ssrRenderAttr("aria-expanded", servicesMenuOpen.value)} aria-controls="services-menu" data-v-452becf9>${ssrInterpolate(localized("Services", "الخدمات"))} `);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "chevron-down",
						size: 16
					}, null, _parent));
					_push(`</button>`);
				} else if (item.to === "/engineers") {
					_push(`<button class="${ssrRenderClass([{ "Link-active": isActive(item.to) || engineersMenuOpen.value }, "header__link header__services-trigger"])}"${ssrRenderAttr("aria-expanded", engineersMenuOpen.value)} aria-controls="engineers-menu" data-v-452becf9>${ssrInterpolate(localized("Engineers", "المهندسون"))} `);
					_push(ssrRenderComponent(_sfc_main$79, {
						name: "chevron-down",
						size: 16
					}, null, _parent));
					_push(`</button>`);
				} else _push(ssrRenderComponent(unref(Link), {
					href: item.to,
					class: ["header__link", {
						"Link-active": isActive(item.to),
						"header__link--secondary": [
							"/about",
							"/academy",
							"/careers",
							"/contact"
						].includes(item.to)
					}]
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(navLabel(item))}`);
						else return [createTextVNode(toDisplayString(navLabel(item)), 1)];
					}),
					_: 2
				}, _parent));
				_push(`<!--]-->`);
			});
			_push(`<!--]--></nav><div class="header__actions" data-v-452becf9>`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/contact",
				class: "btn btn--primary btn--sm header__cta"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(localized("Start a Project", "ابدأ مشروعًا"))}`);
					else return [createTextVNode(toDisplayString(localized("Start a Project", "ابدأ مشروعًا")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<label class="header__language-wrap" data-v-452becf9><span class="sr-only" data-v-452becf9>${ssrInterpolate(localized("Choose language", "اختر اللغة"))}</span><select class="header__language"${ssrRenderAttr("value", unref(preferences).locale)} data-v-452becf9><option value="en" data-v-452becf9>English</option><option value="ar" data-v-452becf9>العربية</option></select></label><button class="header__theme" type="button"${ssrRenderAttr("aria-label", unref(preferences).theme === "dark" ? localized("Switch to light mode", "التبديل إلى الوضع الفاتح") : localized("Switch to dark mode", "التبديل إلى الوضع الداكن"))}${ssrRenderAttr("title", unref(preferences).theme === "dark" ? localized("Switch to light mode", "التبديل إلى الوضع الفاتح") : localized("Switch to dark mode", "التبديل إلى الوضع الداكن"))} data-v-452becf9>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: unref(preferences).theme === "dark" ? "sun" : "moon",
				size: 19
			}, null, _parent));
			_push(`</button><button class="header__burger"${ssrRenderAttr("aria-expanded", menuOpen.value)} aria-controls="mobile-menu"${ssrRenderAttr("aria-label", localized("Toggle menu", "فتح القائمة"))} data-v-452becf9>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: menuOpen.value ? "x" : "menu",
				size: 26
			}, null, _parent));
			_push(`</button></div></div>`);
			if (servicesMenuOpen.value) {
				_push(`<section id="services-menu" class="services-menu"${ssrRenderAttr("aria-label", localized("Services menu", "قائمة الخدمات"))} data-v-452becf9><div class="container container--wide services-menu__grid" data-v-452becf9><aside class="services-menu__feature" data-v-452becf9><span class="services-menu__eyebrow" data-v-452becf9>${ssrInterpolate(localized("AI innovation for every need", "ابتكار الذكاء الاصطناعي لكل احتياج"))}</span><h2 data-v-452becf9>${ssrInterpolate(localized("AI & Automation", "الذكاء الاصطناعي والأتمتة"))}</h2><!--[-->`);
				ssrRenderList(aiLinks, (link) => {
					_push(ssrRenderComponent(unref(Link), {
						key: link.en,
						href: link.to,
						class: "services-menu__feature-link",
						onClick: closeServicesMenu
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`${ssrInterpolate(localized(link.en, link.ar))} `);
								_push(ssrRenderComponent(_sfc_main$79, {
									name: "arrow-up-right",
									size: 16
								}, null, _parent, _scopeId));
							} else return [createTextVNode(toDisplayString(localized(link.en, link.ar)) + " ", 1), createVNode(_sfc_main$79, {
								name: "arrow-up-right",
								size: 16
							})];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></aside><!--[-->`);
				ssrRenderList(serviceColumns, (column) => {
					_push(`<div class="services-menu__column" data-v-452becf9><!--[-->`);
					ssrRenderList(column, (group) => {
						_push(`<div class="services-menu__group" data-v-452becf9><h3 data-v-452becf9>${ssrInterpolate(localized(group.en, group.ar))}</h3><!--[-->`);
						ssrRenderList(group.links, (link) => {
							_push(ssrRenderComponent(unref(Link), {
								key: link.en,
								href: link.to,
								class: "services-menu__link",
								onClick: closeServicesMenu
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`${ssrInterpolate(localized(link.en, link.ar))} `);
										_push(ssrRenderComponent(_sfc_main$79, {
											name: "arrow-right",
											size: 15
										}, null, _parent, _scopeId));
									} else return [createTextVNode(toDisplayString(localized(link.en, link.ar)) + " ", 1), createVNode(_sfc_main$79, {
										name: "arrow-right",
										size: 15
									})];
								}),
								_: 2
							}, _parent));
						});
						_push(`<!--]--></div>`);
					});
					_push(`<!--]--></div>`);
				});
				_push(`<!--]--><aside class="services-menu__all" data-v-452becf9><span data-v-452becf9>${ssrInterpolate(localized("Solutions", "الحلول"))}</span>`);
				_push(ssrRenderComponent(unref(Link), {
					href: "/services",
					onClick: closeServicesMenu
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`${ssrInterpolate(localized("See all services", "عرض جميع الخدمات"))} `);
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "arrow-right",
								size: 17
							}, null, _parent, _scopeId));
						} else return [createTextVNode(toDisplayString(localized("See all services", "عرض جميع الخدمات")) + " ", 1), createVNode(_sfc_main$79, {
							name: "arrow-right",
							size: 17
						})];
					}),
					_: 1
				}, _parent));
				_push(`</aside></div></section>`);
			} else _push(`<!---->`);
			if (engineersMenuOpen.value) {
				_push(`<section id="engineers-menu" class="services-menu engineers-menu"${ssrRenderAttr("aria-label", localized("Engineers menu", "قائمة المهندسين"))} data-v-452becf9><div class="container container--wide services-menu__grid engineers-menu__grid" data-v-452becf9><aside class="services-menu__feature" data-v-452becf9><span class="services-menu__eyebrow" data-v-452becf9>${ssrInterpolate(localized("AI & Data Engineers", "مهندسو الذكاء الاصطناعي والبيانات"))}</span><h2 data-v-452becf9>${ssrInterpolate(localized("Engineer Hiring", "توظيف المهندسين"))}</h2>`);
				_push(ssrRenderComponent(unref(Link), {
					href: "/engineers/machine-learning-engineers",
					class: "services-menu__feature-link",
					onClick: closeEngineersMenu
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`${ssrInterpolate(localized("Hire Machine Learning Engineers", "توظيف مهندسي تعلم الآلة"))} `);
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "arrow-up-right",
								size: 16
							}, null, _parent, _scopeId));
						} else return [createTextVNode(toDisplayString(localized("Hire Machine Learning Engineers", "توظيف مهندسي تعلم الآلة")) + " ", 1), createVNode(_sfc_main$79, {
							name: "arrow-up-right",
							size: 16
						})];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(unref(Link), {
					href: "/engineers/data-scientist-engineers",
					class: "services-menu__feature-link",
					onClick: closeEngineersMenu
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`${ssrInterpolate(localized("Hire Data Scientists", "توظيف علماء البيانات"))} `);
							_push(ssrRenderComponent(_sfc_main$79, {
								name: "arrow-up-right",
								size: 16
							}, null, _parent, _scopeId));
						} else return [createTextVNode(toDisplayString(localized("Hire Data Scientists", "توظيف علماء البيانات")) + " ", 1), createVNode(_sfc_main$79, {
							name: "arrow-up-right",
							size: 16
						})];
					}),
					_: 1
				}, _parent));
				_push(`</aside><!--[-->`);
				ssrRenderList(unref(engineerGroups), (group) => {
					_push(`<div class="services-menu__column" data-v-452becf9><div class="services-menu__group" data-v-452becf9><h3 data-v-452becf9>${ssrInterpolate(localized(group.en, group.ar))}</h3><!--[-->`);
					ssrRenderList(group.links, (link) => {
						_push(ssrRenderComponent(unref(Link), {
							key: link.slug,
							href: `/engineers/${link.slug}`,
							class: "services-menu__link",
							onClick: closeEngineersMenu
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`${ssrInterpolate(localized(link.en, link.ar))} `);
									_push(ssrRenderComponent(_sfc_main$79, {
										name: "arrow-right",
										size: 15
									}, null, _parent, _scopeId));
								} else return [createTextVNode(toDisplayString(localized(link.en, link.ar)) + " ", 1), createVNode(_sfc_main$79, {
									name: "arrow-right",
									size: 15
								})];
							}),
							_: 2
						}, _parent));
					});
					_push(`<!--]--></div></div>`);
				});
				_push(`<!--]--></div></section>`);
			} else _push(`<!---->`);
			if (menuOpen.value) _push(`<div class="header__overlay" data-v-452becf9></div>`);
			else _push(`<!---->`);
			if (menuOpen.value) {
				_push(`<nav id="mobile-menu" class="header__panel section--dark" aria-label="Mobile" data-v-452becf9><!--[-->`);
				ssrRenderList(nav.value, (item) => {
					_push(ssrRenderComponent(unref(Link), {
						key: item.to,
						href: item.to,
						class: ["header__panel-link", { "Link-active": isActive(item.to) }],
						onClick: closeMobileMenu
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`${ssrInterpolate(navLabel(item))} `);
								_push(ssrRenderComponent(_sfc_main$79, {
									name: "arrow-up-right",
									size: 18
								}, null, _parent, _scopeId));
							} else return [createTextVNode(toDisplayString(navLabel(item)) + " ", 1), createVNode(_sfc_main$79, {
								name: "arrow-up-right",
								size: 18
							})];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]-->`);
				_push(ssrRenderComponent(unref(Link), {
					href: "/contact",
					class: "btn btn--primary btn--block header__panel-cta",
					onClick: closeMobileMenu
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(localized("Start a Project", "ابدأ مشروعًا"))}`);
						else return [createTextVNode(toDisplayString(localized("Start a Project", "ابدأ مشروعًا")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</nav>`);
			} else _push(`<!---->`);
			_push(`</header>`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/layout/AppHeader.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var AppHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["__scopeId", "data-v-452becf9"]]);
// resources/js/Components/layout/AppFooter.vue
var _sfc_main$2 = {
	__name: "AppFooter",
	__ssrInlineRender: true,
	setup(__props) {
		const page = usePage();
		const { preferences } = inject("sitePreferences");
		const company = computed(() => page.props.site.company);
		const contact = computed(() => page.props.site.contact);
		const socials = computed(() => page.props.site.socials);
		const footerColumns = computed(() => page.props.site.footerColumns);
		ref("");
		ref(false);
		ref("");
		const year = computed(() => 2026);
		function columnTitle(title) {
			if (preferences.locale !== "ar") return title;
			return {
				Company: "الشركة",
				Services: "الخدمات",
				Academy: "الأكاديمية",
				Resources: "الموارد"
			}[title] ?? title;
		}
		function linkLabel(label) {
			if (preferences.locale !== "ar") return label;
			return {
				"About Us": "من نحن",
				"Our Work": "أعمالنا",
				Reviews: "آراء العملاء",
				Careers: "الوظائف",
				Contact: "اتصل بنا",
				"Web Development": "تطوير الويب",
				"Mobile App Development": "تطوير تطبيقات الجوال",
				"UI/UX Design": "تصميم واجهات وتجربة المستخدم",
				"AI Integration": "تكامل الذكاء الاصطناعي",
				"DevOps & Cloud": "ديف أوبس والسحابة",
				"All Services": "جميع الخدمات",
				"All Courses": "جميع الدورات",
				"WordPress Development": "تطوير ووردبريس",
				"AI with Python": "الذكاء الاصطناعي باستخدام بايثون",
				"MERN Stack": "تقنيات ميرن",
				"Student Projects": "مشاريع الطلاب",
				Blog: "المدونة",
				"Case Studies": "دراسات الحالة",
				Technologies: "التقنيات",
				"Guides & Downloads": "الأدلة والتنزيلات",
				FAQ: "الأسئلة الشائعة",
				"Book a Consultation": "احجز استشارة"
			}[label] ?? label;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<footer${ssrRenderAttrs(mergeProps({ class: "footer section--dark" }, _attrs))} data-v-f1a1d75d><div class="container container--wide" data-v-f1a1d75d><div class="footer__main" data-v-f1a1d75d><div class="footer__brand" data-v-f1a1d75d>`);
			_push(ssrRenderComponent(SiteLogo_default, null, null, _parent));
			_push(`<p class="footer__desc" data-v-f1a1d75d>${ssrInterpolate(unref(preferences).locale === "ar" ? "نساعد الشركات على تصميم المنتجات الرقمية وبنائها وإطلاقها وتطويرها." : company.value.description)}</p><ul class="footer__contact" data-v-f1a1d75d><li data-v-f1a1d75d>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "mail",
				size: 16
			}, null, _parent));
			_push(`<a${ssrRenderAttr("href", `mailto:${contact.value.email}`)} data-v-f1a1d75d>${ssrInterpolate(contact.value.email)}</a></li><li data-v-f1a1d75d>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "phone",
				size: 16
			}, null, _parent));
			_push(`<a${ssrRenderAttr("href", `tel:${contact.value.phoneHref}`)} data-v-f1a1d75d>${ssrInterpolate(contact.value.phone)}</a></li><li data-v-f1a1d75d>`);
			_push(ssrRenderComponent(_sfc_main$79, {
				name: "map-pin",
				size: 16
			}, null, _parent));
			_push(`<span data-v-f1a1d75d>${ssrInterpolate(contact.value.address.city)}</span></li></ul><div class="footer__socials" data-v-f1a1d75d><!--[-->`);
			ssrRenderList(socials.value, (s) => {
				_push(`<a${ssrRenderAttr("href", s.url)} class="footer__social" target="_blank" rel="noopener noreferrer"${ssrRenderAttr("aria-label", s.name)} data-v-f1a1d75d>`);
				_push(ssrRenderComponent(_sfc_main$79, {
					name: s.icon,
					size: 18
				}, null, _parent));
				_push(`</a>`);
			});
			_push(`<!--]--></div></div><nav class="footer__cols"${ssrRenderAttr("aria-label", unref(preferences).locale === "ar" ? "روابط التذييل" : "Footer")} data-v-f1a1d75d><!--[-->`);
			ssrRenderList(footerColumns.value, (col) => {
				_push(`<div class="footer__col" data-v-f1a1d75d><h3 class="footer__col-title" data-v-f1a1d75d>${ssrInterpolate(columnTitle(col.title))}</h3><ul data-v-f1a1d75d><!--[-->`);
				ssrRenderList(col.links, (link) => {
					_push(`<li data-v-f1a1d75d>`);
					_push(ssrRenderComponent(unref(Link), { href: link.to }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(linkLabel(link.label))}`);
							else return [createTextVNode(toDisplayString(linkLabel(link.label)), 1)];
						}),
						_: 2
					}, _parent));
					_push(`</li>`);
				});
				_push(`<!--]--></ul></div>`);
			});
			_push(`<!--]--></nav></div><div class="footer__bar" data-v-f1a1d75d><p data-v-f1a1d75d>© ${ssrInterpolate(year.value)} ${ssrInterpolate(company.value.name)}. ${ssrInterpolate(unref(preferences).locale === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved.")}</p><div class="footer__legal" data-v-f1a1d75d>`);
			_push(ssrRenderComponent(unref(Link), { href: "/contact" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(preferences).locale === "ar" ? "سياسة الخصوصية" : "Privacy Policy")}`);
					else return [createTextVNode(toDisplayString(unref(preferences).locale === "ar" ? "سياسة الخصوصية" : "Privacy Policy"), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<span aria-hidden="true" data-v-f1a1d75d>·</span>`);
			_push(ssrRenderComponent(unref(Link), { href: "/contact" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(preferences).locale === "ar" ? "شروط الخدمة" : "Terms of Service")}`);
					else return [createTextVNode(toDisplayString(unref(preferences).locale === "ar" ? "شروط الخدمة" : "Terms of Service"), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div></footer>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/layout/AppFooter.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var AppFooter_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["__scopeId", "data-v-f1a1d75d"]]);
// resources/js/Components/ui/CookieConsent.vue
var _sfc_main$1 = {
	__name: "CookieConsent",
	__ssrInlineRender: true,
	setup(__props) {
		const visible = ref(false);
		onMounted(() => {
			if (!window.__META_PIXEL_ID__) return;
			if (window.__META_REQUIRE_CONSENT__ === false) return;
			visible.value = !hasDecided();
			window.addEventListener("cw:open-consent", () => {
				visible.value = true;
			});
		});
		return (_ctx, _push, _parent, _attrs) => {
			if (visible.value) _push(`<div${ssrRenderAttrs(mergeProps({
				class: "consent",
				role: "dialog",
				"aria-live": "polite",
				"aria-label": "Cookie preferences"
			}, _attrs))} data-v-5b4189c8><div class="consent__body" data-v-5b4189c8><p class="consent__text" data-v-5b4189c8> We use essential cookies to run this site. With your permission we also use marketing cookies (Meta Pixel) to measure how well our ads work. You can change your mind at any time. </p><div class="consent__actions" data-v-5b4189c8><button type="button" class="btn btn--ghost btn--sm" data-v-5b4189c8> Essential only </button><button type="button" class="btn btn--primary btn--sm" data-v-5b4189c8> Accept all </button></div></div></div>`);
			else _push(`<!---->`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/CookieConsent.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var CookieConsent_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["__scopeId", "data-v-5b4189c8"]]);
// resources/js/Layouts/AppLayout.vue
var _sfc_main = {
	__name: "AppLayout",
	__ssrInlineRender: true,
	setup(__props) {
		function readPreference(key, fallback) {
			if (typeof window === "undefined") return fallback;
			try {
				return window.localStorage.getItem(key) || fallback;
			} catch (error) {
				return fallback;
			}
		}
		const preferences = reactive({
			theme: readPreference("site-theme", "light"),
			locale: readPreference("site-locale", "en")
		});
		const page = usePage();
		const contact = computed(() => page.props.site.contact);
		function setTheme(theme) {
			preferences.theme = theme;
			document.documentElement.dataset.theme = theme;
			try {
				window.localStorage.setItem("site-theme", theme);
			} catch (error) {
				return;
			}
		}
		function setLocale(locale) {
			preferences.locale = locale;
			document.documentElement.lang = locale;
			document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
			try {
				window.localStorage.setItem("site-locale", locale);
			} catch (error) {
				return;
			}
		}
		provide("sitePreferences", {
			preferences,
			setTheme,
			setLocale
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><a class="skip-link" href="#main">Skip to content</a>`);
			_push(ssrRenderComponent(AppHeader_default, null, null, _parent));
			_push(`<main id="main">`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</main>`);
			_push(ssrRenderComponent(AppFooter_default, null, null, _parent));
			_push(`<a class="wa-widget"${ssrRenderAttr("href", `https://wa.me/${contact.value.whatsapp}`)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"><span class="wa-widget__pulse" aria-hidden="true"></span><svg class="wa-widget__icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12.002 2C6.477 2 2 6.477 2 12.002c0 1.765.462 3.422 1.268 4.86L2 22l5.29-1.247A9.959 9.959 0 0 0 12.002 22C17.525 22 22 17.525 22 12.002 22 6.477 17.525 2 12.002 2Zm5.613 13.647c-.234.66-1.37 1.264-1.877 1.307-.484.041-.94.21-3.17-.66-2.683-1.044-4.4-3.78-4.532-3.957-.13-.176-1.065-1.416-1.065-2.703 0-1.286.674-1.917.912-2.176.237-.26.52-.325.693-.325l.499.01c.16.006.376-.061.588.449.22.528.748 1.826.813 1.959.065.134.108.29.022.467-.086.176-.13.285-.26.439l-.39.455c-.13.13-.265.27-.114.53.15.26.668 1.102 1.435 1.785.987.879 1.818 1.15 2.078 1.28.26.13.41.108.562-.065.152-.174.648-.757.822-1.017.173-.26.347-.216.585-.13.238.087 1.51.713 1.77.843.26.13.433.195.497.304.065.108.065.63-.17 1.29Z"></path></svg><span class="wa-widget__tooltip">Chat on WhatsApp</span></a>`);
			_push(ssrRenderComponent(CookieConsent_default, null, null, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/AppLayout.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
// resources/js/ssr.js
var pages = /* #__PURE__ */ Object.assign({
	"./Pages/AboutView.vue": AboutView_exports,
	"./Pages/AcademyView.vue": AcademyView_exports,
	"./Pages/Blog/AddAiToExistingLaravelApplication.vue": AddAiToExistingLaravelApplication_exports,
	"./Pages/Blog/AiAutomationUseCasesBusinessOperations.vue": AiAutomationUseCasesBusinessOperations_exports,
	"./Pages/Blog/AiDocumentProcessingWorkflow.vue": AiDocumentProcessingWorkflow_exports,
	"./Pages/Blog/ApiDevelopmentIntegrationPlanning.vue": ApiDevelopmentIntegrationPlanning_exports,
	"./Pages/Blog/ChooseLaravelDevelopmentCompany.vue": ChooseLaravelDevelopmentCompany_exports,
	"./Pages/Blog/CrmWorkflowMappingBeforeDevelopment.vue": CrmWorkflowMappingBeforeDevelopment_exports,
	"./Pages/Blog/CustomCrmDataMigrationChecklist.vue": CustomCrmDataMigrationChecklist_exports,
	"./Pages/Blog/CustomCrmVsOffTheShelfCrm.vue": CustomCrmVsOffTheShelfCrm_exports,
	"./Pages/Blog/CustomPosVsPackagedPos.vue": CustomPosVsPackagedPos_exports,
	"./Pages/Blog/CustomSoftwareDiscoveryWorkshopGuide.vue": CustomSoftwareDiscoveryWorkshopGuide_exports,
	"./Pages/Blog/CustomSoftwareLaunchRoadmap.vue": CustomSoftwareLaunchRoadmap_exports,
	"./Pages/Blog/ErpSoftwareDevelopmentWhereToStart.vue": ErpSoftwareDevelopmentWhereToStart_exports,
	"./Pages/Blog/LaravelCodebaseHandoverChecklist.vue": LaravelCodebaseHandoverChecklist_exports,
	"./Pages/Blog/LaravelSaasDevelopmentFeatures.vue": LaravelSaasDevelopmentFeatures_exports,
	"./Pages/Blog/MultiLocationInventorySystemPlanning.vue": MultiLocationInventorySystemPlanning_exports,
	"./Pages/Blog/PlanSecureLaravelApiIntegration.vue": PlanSecureLaravelApiIntegration_exports,
	"./Pages/Blog/PosAndInventoryIntegrationsGuide.vue": PosAndInventoryIntegrationsGuide_exports,
	"./Pages/Blog/PosSoftwareDiscoveryChecklist.vue": PosSoftwareDiscoveryChecklist_exports,
	"./Pages/Blog/PrepareBeforeHiringReactNativeTeam.vue": PrepareBeforeHiringReactNativeTeam_exports,
	"./Pages/Blog/RagImplementationInternalKnowledgeBase.vue": RagImplementationInternalKnowledgeBase_exports,
	"./Pages/Blog/ReactNativeApiIntegrationGuide.vue": ReactNativeApiIntegrationGuide_exports,
	"./Pages/Blog/ReactNativeAppDevelopmentCostDrivers.vue": ReactNativeAppDevelopmentCostDrivers_exports,
	"./Pages/Blog/ReactNativeAppQaChecklist.vue": ReactNativeAppQaChecklist_exports,
	"./Pages/Blog/ReactNativeVsNativeMobileDevelopment.vue": ReactNativeVsNativeMobileDevelopment_exports,
	"./Pages/Blog/ReduceCustomSoftwareProjectRisk.vue": ReduceCustomSoftwareProjectRisk_exports,
	"./Pages/Blog/ReplaceInventorySpreadsheets.vue": ReplaceInventorySpreadsheets_exports,
	"./Pages/Blog/RoleBasedBusinessDashboardDevelopment.vue": RoleBasedBusinessDashboardDevelopment_exports,
	"./Pages/Blog/ScalableMultiTenantSaasArchitecture.vue": ScalableMultiTenantSaasArchitecture_exports,
	"./Pages/Blog/WhenToBuildACustomCrm.vue": WhenToBuildACustomCrm_exports,
	"./Pages/Blog/WorkflowAutomationVsAiAssistant.vue": WorkflowAutomationVsAiAssistant_exports,
	"./Pages/BlogPostView.vue": BlogPostView_exports,
	"./Pages/BlogView.vue": BlogView_exports,
	"./Pages/CareersView.vue": CareersView_exports,
	"./Pages/ConsultationView.vue": ConsultationView_exports,
	"./Pages/ContactView.vue": ContactView_exports,
	"./Pages/CourseDetailView.vue": CourseDetailView_exports,
	"./Pages/EngineerDetailView.vue": EngineerDetailView_exports,
	"./Pages/EngineersView.vue": EngineersView_exports,
	"./Pages/FaqView.vue": FaqView_exports,
	"./Pages/HomeView.vue": HomeView_exports,
	"./Pages/NotFoundView.vue": NotFoundView_exports,
	"./Pages/ResourcesView.vue": ResourcesView_exports,
	"./Pages/ReviewsView.vue": ReviewsView_exports,
	"./Pages/ServiceDetailView.vue": ServiceDetailView_exports,
	"./Pages/Services/AiAutomation.vue": AiAutomation_exports,
	"./Pages/Services/ApiDevelopment.vue": ApiDevelopment_exports,
	"./Pages/Services/CrmErpDevelopment.vue": CrmErpDevelopment_exports,
	"./Pages/Services/CustomSoftware.vue": CustomSoftware_exports,
	"./Pages/Services/LaravelDevelopment.vue": LaravelDevelopment_exports,
	"./Pages/Services/PosInventory.vue": PosInventory_exports,
	"./Pages/Services/ReactNativeDevelopment.vue": ReactNativeDevelopment_exports,
	"./Pages/Services/SaasDevelopment.vue": SaasDevelopment_exports,
	"./Pages/ServicesView.vue": ServicesView_exports,
	"./Pages/StaticBlogView.vue": StaticBlogView_exports,
	"./Pages/StudentProjectsView.vue": StudentProjectsView_exports,
	"./Pages/TechnologiesView.vue": TechnologiesView_exports,
	"./Pages/WorkDetailView.vue": WorkDetailView_exports,
	"./Pages/WorkView.vue": WorkView_exports
});
createServer((page) => createInertiaApp({
	page,
	render: renderToString,
	resolve: (name) => {
		const pageModule = pages[`./Pages/${name}.vue`];
		if (!pageModule) throw new Error(`Page not found: ${name}`);
		const pageComponent = pageModule.default;
		if (pageComponent.layout === void 0) pageComponent.layout = _sfc_main;
		return pageComponent;
	},
	setup({ App, props, plugin }) {
		return createSSRApp({ render: () => h(App, props) }).use(plugin);
	}
}));
export {};
