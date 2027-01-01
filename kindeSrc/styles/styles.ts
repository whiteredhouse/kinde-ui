import { designTokens } from "./tokens";

// Kinde's widget reads --kinde-* custom properties. Each entry below points one
// of them at an AgentiScale design token. The tokens switch between light and
// dark with the system preference, so the "-dark" twin Kinde reads in dark
// mode gets the same value.
const kindeProperties: Record<string, string> = {
  // Page and type
  "base-font-family": "var(--as-font-family-sans)",
  "base-font-family-mono": "var(--as-font-family-mono)",
  "base-font-size": "15px",
  "base-line-height": "1.5",
  "base-color": "var(--as-color-text-primary)",
  "base-background-color": "var(--as-color-bg-canvas)",
  "base-accent-color": "var(--as-color-accent-strong)",
  "heading-color": "var(--as-color-text-primary)",
  "heading-font-family": "var(--as-font-family-display)",
  "shared-color-text-label": "var(--as-color-text-primary)",
  "shared-color-text-caption": "var(--as-color-text-secondary)",
  "shared-color-invalid": "var(--as-color-danger-fg)",
  "shared-color-disabled-background": "var(--as-color-bg-sunken)",
  "shared-color-disabled-text": "var(--as-color-text-tertiary)",

  // Focus: the console's 2px ring with a 2px gap
  "base-focus-outline-color": "var(--as-c-focus-ring)",
  "base-focus-outline-width": "var(--as-c-focus-width)",
  "base-focus-outline-offset": "var(--as-c-focus-offset)",
  "base-focus-outline-style": "solid",

  // Buttons: near-black primary (lime in dark), outlined secondary, pills, 40px tall
  "button-border-radius": "var(--as-c-button-radius)",
  "button-block-size": "var(--as-c-button-height-comfortable)",
  "layout-auth-buttons-gap": "var(--as-space-12)",
  "button-font-size": "14px",
  "button-font-weight": "var(--as-font-weight-semibold)",
  "button-primary-background-color": "var(--as-c-button-primary-bg)",
  "button-primary-background-color-hover": "var(--as-c-button-primary-bg-hover)",
  "button-primary-background-color-active": "var(--as-c-button-primary-bg-hover)",
  "button-primary-background-color-focus": "var(--as-c-button-primary-bg)",
  "button-primary-background-color-loading": "var(--as-c-button-primary-bg)",
  "button-primary-background-color-disabled": "var(--as-color-bg-sunken)",
  "button-primary-color": "var(--as-c-button-primary-text)",
  "button-primary-color-hover": "var(--as-c-button-primary-text)",
  "button-primary-color-active": "var(--as-c-button-primary-text)",
  "button-primary-color-focus": "var(--as-c-button-primary-text)",
  "button-primary-color-loading": "var(--as-c-button-primary-text)",
  "button-primary-color-disabled": "var(--as-color-text-tertiary)",
  "button-primary-border-color": "var(--as-c-button-primary-border)",
  "button-primary-border-width": "1px",
  "button-primary-border-style": "solid",
  "button-secondary-background-color": "var(--as-c-button-secondary-bg)",
  "button-secondary-background-color-hover": "var(--as-c-button-secondary-bg-hover)",
  "button-secondary-background-color-active": "var(--as-color-bg-pressed)",
  "button-secondary-background-color-focus": "var(--as-c-button-secondary-bg)",
  "button-secondary-background-color-loading": "var(--as-c-button-secondary-bg)",
  "button-secondary-background-color-disabled": "var(--as-color-bg-sunken)",
  "button-secondary-color": "var(--as-c-button-secondary-text)",
  "button-secondary-color-hover": "var(--as-c-button-secondary-text)",
  "button-secondary-color-active": "var(--as-c-button-secondary-text)",
  "button-secondary-color-focus": "var(--as-c-button-secondary-text)",
  "button-secondary-color-loading": "var(--as-c-button-secondary-text)",
  "button-secondary-color-disabled": "var(--as-color-text-tertiary)",
  "button-secondary-border-color": "var(--as-c-button-secondary-border)",
  "button-secondary-border-width": "1px",
  "button-secondary-border-style": "solid",
  "button-secondary-border-radius": "var(--as-c-button-radius)",
  "button-uncontained-color": "var(--as-color-text-link)",
  "button-uncontained-color-hover": "var(--as-color-text-link)",
  "button-uncontained-background-color-hover": "var(--as-color-bg-hover)",

  // Fields
  "control-select-text-border-radius": "var(--as-radius-sm)",
  "control-select-text-color": "var(--as-c-field-text)",
  "control-select-text-background-color": "var(--as-c-field-bg)",
  "control-select-text-background-color-hover": "var(--as-c-field-bg)",
  "control-select-text-background-color-focus": "var(--as-c-field-bg)",
  "control-select-text-background-color-invalid": "var(--as-c-field-bg)",
  "control-select-text-background-color-disabled": "var(--as-color-bg-sunken)",
  "control-select-text-background-color-readonly": "var(--as-color-bg-sunken)",
  "control-select-text-border-color": "var(--as-c-field-border)",
  "control-select-text-border-color-hover": "var(--as-color-text-secondary)",
  "control-select-text-border-color-focus": "var(--as-c-focus-ring)",
  "control-select-text-border-color-invalid": "var(--as-color-danger-fg)",
  "control-select-text-border-color-disabled": "var(--as-color-border-default)",
  "control-select-text-border-color-readonly": "var(--as-color-border-default)",
  "control-select-text-color-invalid": "var(--as-c-field-text)",
  "control-select-text-color-disabled": "var(--as-color-text-tertiary)",
  "control-select-text-color-readonly": "var(--as-color-text-secondary)",
  "control-label-color": "var(--as-color-text-primary)",
  "control-label-font-size": "14px",
  "control-label-font-weight": "var(--as-font-weight-semibold)",
  "control-associated-text-color": "var(--as-color-text-secondary)",
  "control-associated-text-font-size": "13px",
  "control-associated-text-invalid-message-color": "var(--as-color-danger-fg)",
  "control-checkable-border-color": "var(--as-c-field-border)",
  "control-checkable-background-color": "var(--as-c-field-bg)",
  "control-checkable-background-color-checked": "var(--as-color-text-primary)",
  "control-checkable-border-color-checked": "var(--as-color-text-primary)",

  // Links and the "or" separator
  "text-link-color": "var(--as-color-text-link)",
  "text-link-color-hover": "var(--as-color-text-link)",
  "text-link-color-active": "var(--as-color-text-link)",
  "text-link-color-focus": "var(--as-color-text-link)",
  "text-link-color-visited": "var(--as-color-text-link)",
  "text-link-font-weight": "var(--as-font-weight-semibold)",
  "choice-separator-color": "var(--as-color-text-tertiary)",

  // Cards and banners
  "card-background-color": "var(--as-color-bg-paper)",
  "card-border-color": "var(--as-color-border-default)",
  "card-border-radius": "var(--as-radius-lg)",
  "alert-banner-error-background-color": "var(--as-color-status-error-bg)",
  "alert-banner-error-border-color": "var(--as-color-status-error-border)",
  "alert-banner-error-color": "var(--as-color-status-error-text)",
  "alert-banner-info-background-color": "var(--as-color-bg-sunken)",
  "alert-banner-info-border-color": "var(--as-color-border-default)",
  "alert-banner-info-color": "var(--as-color-text-primary)",
  "alert-banner-border-radius": "var(--as-radius-sm)",
};

const kindeDeclarations = Object.entries(kindeProperties)
  .flatMap(([name, value]) => [
    `--kinde-${name}: ${value};`,
    `--kinde-${name}-dark: ${value};`,
  ])
  .join("\n    ");

const pageStyles = String.raw`
  /* Both fonts are served by the console with a CORS header for the Kinde origin. */
  @font-face {
    font-family: Inter;
    font-style: normal;
    font-weight: 100 900;
    font-display: swap;
    src: url("https://console.agentiscale.net/inter-latin.woff2") format("woff2");
  }

  @font-face {
    font-family: "Cabinet Grotesk";
    font-style: normal;
    font-weight: 800;
    font-display: swap;
    src: url("https://console.agentiscale.net/cabinet-grotesk-800.woff2") format("woff2");
  }

  :root {
    ${kindeDeclarations}
  }

  body {
    margin: 0;
    min-width: 320px;
    background: var(--as-color-bg-canvas);
    color: var(--as-color-text-primary);
    font-family: var(--as-font-family-sans);
    -webkit-font-smoothing: antialiased;
  }

  /* Sign-in column beside the hero panel; the panel drops below 960px. */
  .as-auth {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    min-height: 100dvh;
  }

  .as-auth-main {
    display: grid;
    place-items: center;
    padding: var(--as-space-24) var(--as-space-16);
  }

  .as-auth-card {
    width: min(100%, 420px);
    background: var(--as-color-bg-paper);
    border: 1px solid var(--as-color-border-default);
    border-radius: 16px;
    padding: clamp(24px, 6vw, 40px);
  }

  .as-auth-head {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .as-brand {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    margin-bottom: 36px;
    color: var(--as-color-text-primary);
    font-family: var(--as-font-family-display);
    font-size: 19px;
    font-weight: 800;
    letter-spacing: -0.02em;
    text-decoration: none;
  }

  .as-brand svg {
    width: 17px;
    height: 22px;
    color: var(--as-color-accent-strong);
  }

  .as-auth-title {
    margin: 0;
    font-family: var(--as-font-family-display);
    font-size: var(--as-type-h1-size);
    font-weight: var(--as-type-h1-weight);
    line-height: 1.12;
    letter-spacing: var(--as-type-h1-tracking);
    text-wrap: balance;
  }

  .as-auth-description {
    margin: var(--as-space-12) 0 0;
    font-size: 15px;
    color: var(--as-color-text-secondary);
  }

  .as-auth-widget {
    margin-top: var(--as-space-32);
  }

  [data-kinde-choice-separator] {
    font-size: 13px;
  }

  [data-kinde-button] {
    transition:
      background-color var(--as-duration-120) var(--as-easing-standard),
      border-color var(--as-duration-120) var(--as-easing-standard);
  }

  /* From three providers on, Kinde puts the sign-in buttons side by side and
     hides their labels. Keep one full-width button per row, label shown. */
  [data-kinde-layout-auth-buttons] {
    grid-template-columns: minmax(0, 1fr);
  }

  [data-kinde-layout-auth-buttons] [data-kinde-button] [data-kinde-button-text] {
    position: static;
    inline-size: auto;
    block-size: auto;
    clip-path: none;
  }

  /* Panel beside the form: the headline and the agents from agentiscale.net.
     Its colours come from the site: site/showcase.css in the AgentiScale repository. */
  .as-hero {
    --hero-top: #eef3e8;
    --hero-bottom: #d5e6c1;
    --hero-second: #3f6b22;
    --hero-quiet: #3e463a;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: var(--as-space-8);
    padding: clamp(32px, 4vw, 64px);
    border-radius: var(--as-radius-boundary);
    background: linear-gradient(var(--hero-top) 30%, var(--hero-bottom));
    text-align: center;
  }

  @media (prefers-color-scheme: dark) {
    .as-hero {
      --hero-top: #151615;
      --hero-bottom: #262c22;
      --hero-second: #c5ed93;
      --hero-quiet: #c7cac5;
    }
  }

  .as-hero-title {
    margin: 0;
    font-family: var(--as-font-family-display);
    font-size: clamp(44px, 5.2vw, 76px);
    font-weight: 800;
    line-height: 0.98;
    letter-spacing: -0.04em;
  }

  .as-hero-title span {
    display: block;
    color: var(--hero-second);
  }

  .as-hero-lede {
    max-width: 24em;
    margin: 22px 0 0;
    font-size: clamp(17px, 1.5vw, 20px);
    line-height: 1.45;
    color: var(--hero-quiet);
    text-wrap: balance;
  }

  /* The question and its answers, as on the site */
  .as-chat {
    display: grid;
    gap: 26px;
    width: min(100%, 480px);
    margin: clamp(40px, 6vh, 64px) 0 0;
    padding: 0;
    list-style: none;
    text-align: left;
  }

  .as-say {
    display: grid;
    grid-template-columns: 52px auto;
    column-gap: 12px;
    justify-content: start;
    align-items: end;
  }

  .as-app {
    width: 52px;
    height: 52px;
    border-radius: 27%;
    background: center / 56% no-repeat;
    box-shadow: 0 4px 10px -3px rgba(25, 40, 12, 0.4);
  }

  .as-app-claude {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23fff'%3E%3Cpath d='m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z'/%3E%3C/svg%3E"), linear-gradient(#e58a68, #c4603c);
    background-size: 56%, cover;
  }

  .as-app-antigravity {
    background-image: url("https://agentiscale.net/assets/antigravity.svg"), linear-gradient(#ffffff, #e6ebe2);
    background-size: 56%, cover;
  }

  .as-app-grok {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23fff'%3E%3Cpath fill-rule='evenodd' d='M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815'/%3E%3C/svg%3E"), linear-gradient(#2c332a, #0c0f0a);
    background-size: 56%, cover;
  }

  .as-say p {
    margin: 0;
    padding: 12px 18px;
    border-radius: 20px 20px 20px 4px;
    background: #c5ed93;
    color: #10150c;
    font-size: 16px;
    font-weight: 500;
    line-height: 1.35;
    text-wrap: balance;
    box-shadow: 0 10px 20px -10px rgba(30, 45, 20, 0.5);
  }

  .as-say small {
    grid-column: 2;
    margin: 8px 0 0 4px;
    font-size: 13px;
    line-height: 1.3;
    color: var(--hero-quiet);
  }

  .as-answer {
    grid-template-columns: auto 52px;
    justify-content: end;
  }

  .as-answer .as-app {
    grid-area: 1 / 2;
  }

  .as-answer p {
    border-radius: 20px 20px 4px 20px;
  }

  .as-answer small {
    grid-column: 1;
    margin: 8px 4px 0 0;
    text-align: right;
  }

  /* A short window keeps the headline and drops the picture. */
  @media (max-height: 619px) {
    .as-chat {
      display: none;
    }
  }

  @media (max-width: 959px) {
    .as-auth {
      grid-template-columns: minmax(0, 1fr);
    }

    .as-hero {
      display: none;
    }
  }

  @media (max-width: 479px) {
    .as-auth-main {
      place-items: start center;
    }

    .as-auth-card {
      border: 0;
      background: transparent;
      padding: var(--as-space-8) 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    [data-kinde-button] {
      transition: none;
    }
  }
`;

export const getStyles = (): string => designTokens + pageStyles;
