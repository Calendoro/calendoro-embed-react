import { useEffect, useRef } from "react";
import { jsx } from "react/jsx-runtime";
// packages/embed-react/src/index.tsx
/** Where the shim lives; pass your verified custom domain's copy to keep everything on it. */
var DEFAULT_EMBED_JS_URL = "https://calendoro.com/compat/cal/embed.js";
var loads = /* @__PURE__ */ new Map();
/** Loads the shim once per URL and resolves with window.Cal. */
function loadCal(embedJsUrl = DEFAULT_EMBED_JS_URL, w = window) {
	if (w.Cal) return Promise.resolve(w.Cal);
	let p = loads.get(embedJsUrl);
	if (!p) {
		p = new Promise((resolve, reject) => {
			const s = w.document.createElement("script");
			s.src = embedJsUrl;
			s.async = true;
			s.onload = () => w.Cal ? resolve(w.Cal) : reject(/* @__PURE__ */ new Error("Calendoro embed loaded without defining Cal"));
			s.onerror = () => {
				loads.delete(embedJsUrl);
				reject(/* @__PURE__ */ new Error(`could not load ${embedJsUrl}`));
			};
			w.document.head.appendChild(s);
		});
		loads.set(embedJsUrl, p);
	}
	return p;
}
/** Same shape as @calcom/embed-react's getCalApi: resolves with Cal, or Cal.ns[namespace]. */
async function getCalApi(options = {}) {
	const cal = await loadCal(options.embedJsUrl);
	return options.namespace ? cal.ns[options.namespace] : cal;
}
/** Inline booking page. */
function Cal({ calLink, config, namespace, embedJsUrl, style, className }) {
	const ref = useRef(null);
	const configKey = JSON.stringify(config ?? {});
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		let cancelled = false;
		getCalApi({
			...embedJsUrl ? { embedJsUrl } : {},
			...namespace ? { namespace } : {}
		}).then((api) => {
			if (cancelled) return;
			el.replaceChildren();
			api("inline", {
				elementOrSelector: el,
				calLink,
				config: JSON.parse(configKey)
			});
		});
		return () => {
			cancelled = true;
		};
	}, [
		calLink,
		configKey,
		namespace,
		embedJsUrl
	]);
	return /* @__PURE__ */ jsx("div", {
		ref,
		style,
		className
	});
}
export { Cal, Cal as default, DEFAULT_EMBED_JS_URL, getCalApi, loadCal };
