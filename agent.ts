/agent
 ├── template-agent.js
 import { enforceHTML, enforceCSS } from "./formatter.js";
import { rules } from "./rules.js";

export function processTemplate(input) {
  return {
    html: enforceHTML(input.html, rules),
    css: enforceCSS(input.css, rules)
  };
}
 ├──/rules.js
 export const rules = {
  html: {
    structure: ["header", "main", "footer"],
    indent: 2,
    semantic: true
  },
  css: {
    naming: "kebab-case",
    spacing: "consistent",
    theme: "minimal-dark"
  }
};
 ├── /formatter.js
 export function enforceHTML(html, rules) {
  // basic structure enforcement
  if (!html.includes("<main>")) {
    html = `<main>\n${html}\n</main>`;
  }
  return html;
}

export function enforceCSS(css, rules) {
  // enforce naming style (simple example)
  return css.replace(/_/g, "-");
}


