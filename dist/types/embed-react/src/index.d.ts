import { type CSSProperties } from "react";
export type CalApi = (action: string, ...args: unknown[]) => void;
type CalGlobal = CalApi & {
    ns: Record<string, CalApi>;
};
type Win = {
    Cal?: CalGlobal;
};
/** Where the shim lives; pass your verified custom domain's copy to keep everything on it. */
export declare const DEFAULT_EMBED_JS_URL = "https://calendoro.com/compat/cal/embed.js";
/** Loads the shim once per URL and resolves with window.Cal. */
export declare function loadCal(embedJsUrl?: string, w?: Win & Window): Promise<CalGlobal>;
/** Same shape as @calcom/embed-react's getCalApi: resolves with Cal, or Cal.ns[namespace]. */
export declare function getCalApi(options?: {
    embedJsUrl?: string;
    namespace?: string;
}): Promise<CalApi>;
export interface CalProps {
    /** "user/slug" or a full booking URL. */
    calLink: string;
    /** Prefill and display options: name, email, notes, theme, layout... */
    config?: Record<string, string>;
    namespace?: string;
    embedJsUrl?: string;
    style?: CSSProperties;
    className?: string;
}
/** Inline booking page. */
export default function Cal({ calLink, config, namespace, embedJsUrl, style, className }: CalProps): import("react").JSX.Element;
export { Cal };
