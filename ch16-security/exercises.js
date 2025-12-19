import { log } from "../shared/utils/log.js";

export function escapeHTML(str) {
  return str.replace(/[&<>"']/g, c => (
    { "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[c]
  ));
}

log("ch16", escapeHTML("<b>XSS</b>"));
