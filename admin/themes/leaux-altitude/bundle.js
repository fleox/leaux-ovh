import { jsxs as l, jsx as e, Fragment as R } from "react/jsx-runtime";
import { i18n as xe, pickPublicLocale as he, canonicalUrl as ae, pickFormat as $, buildPostUrl as me, postSortMillis as O, buildTermUrl as ie, SocialIcon as ge, socialLabel as ue, toast as fe } from "@agent-cms/runtime";
import { useState as Q, useEffect as be } from "react";
import { useTranslation as ve } from "react-i18next";
const _e = `@import url("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&display=swap");

/* Palette: a relief map at dusk. Every section owns a hypsometric tint. */
:root {
  --lx-night: #10163f;
  --lx-night-2: #1a2259;
  --lx-glacier: #e8eff3;
  --lx-snow: #f7fafb;
  --lx-ink: #141a42;
  --lx-muted: #535b84;
  --lx-line: #c6d2dc;
  --lx-bg: var(--lx-glacier);
  --lx-text: var(--lx-ink);
  --lx-code: var(--lx-night);
  --lx-tint: #6d4dff;
  --lx-deep: #4a2fd0;
  --lx-display: "Archivo", "Arial Narrow", sans-serif;
  --lx-serif: "Newsreader", Georgia, serif;
  --lx-gutter: clamp(16px, 4vw, 64px);
}
:root:not([data-theme="light"]) { color-scheme: light dark; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --lx-bg: var(--lx-night);
    --lx-text: var(--lx-glacier);
    --lx-muted: #a7afd6;
    --lx-line: #333c7a;
    --lx-snow: var(--lx-night-2);
    --lx-code: var(--lx-night-2);
  }
}
[data-rubric="transition-ia"] { --lx-tint: #8467ff; --lx-deep: #4a2fd0; }
[data-rubric="mes-projets"] { --lx-tint: #14c9ac; --lx-deep: #00776a; }
[data-rubric="passions"] { --lx-tint: #ff6b3d; --lx-deep: #c23a10; }
[data-rubric="news-tech-ia"] { --lx-tint: #45a8ff; --lx-deep: #0b60c0; }
[data-rubric="edito"] { --lx-tint: #ffc53d; --lx-deep: #805a00; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) [data-rubric] { --lx-deep: var(--lx-tint); }
}

*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 88px; }
body.lx { margin: 0; background: var(--lx-bg); color: var(--lx-text); font: 400 1.0625rem/1.55 var(--lx-display); overflow-x: clip; -webkit-font-smoothing: antialiased; }
.lx img { max-width: 100%; height: auto; display: block; }
.lx a { color: inherit; }
.lx :focus-visible { outline: 3px solid var(--lx-tint); outline-offset: 3px; border-radius: 2px; }
.lx h1, .lx h2, .lx h3 { font-family: var(--lx-display); margin: 0; text-wrap: balance; }

/* Header */
.lx-header { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; gap: 24px; min-height: 68px; padding: 0 var(--lx-gutter); background: var(--lx-night); color: var(--lx-glacier); }
.lx-header { transition: transform .35s cubic-bezier(.2, .7, .2, 1); }
.lx-header.is-hidden { transform: translateY(-100%); }
@media (prefers-reduced-motion: reduce) { .lx-header { transition: none; } }
.lx-brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font-weight: 800; font-stretch: 112%; white-space: nowrap; }
.lx-brand svg { width: 30px; height: 20px; fill: #ff6b3d; }
.lx-nav { margin-left: auto; }
.lx-nav ul { display: flex; align-items: center; gap: clamp(14px, 1.8vw, 28px); list-style: none; margin: 0; padding: 0; }
.lx-nav a { position: relative; padding: 6px 0; text-decoration: none; font-size: .95rem; font-weight: 500; }
.lx-nav a::after { content: ""; position: absolute; inset: auto 0 0; height: 2px; background: #ff6b3d; transform: scaleX(0); transform-origin: left; transition: transform .2s; }
.lx-nav a:hover::after, .lx-nav a[aria-current="page"]::after { transform: scaleX(1); }
.lx-header__tools { display: flex; align-items: center; gap: 6px; }
.lx-iconbtn { width: 44px; height: 44px; display: grid; place-items: center; background: none; border: 0; color: inherit; cursor: pointer; }
.lx-iconbtn svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
.lx-burger { display: none; }
@media (max-width: 960px) {
  .lx-burger { display: grid; }
  .lx-header__tools { margin-left: auto; }
  .lx-nav { position: fixed; inset: 68px 0 0; margin: 0; padding: 32px var(--lx-gutter); background: var(--lx-night); visibility: hidden; opacity: 0; transition: opacity .2s; overflow-y: auto; }
  .lx-nav.is-open { visibility: visible; opacity: 1; }
  .lx-nav ul { flex-direction: column; align-items: flex-start; gap: 16px; }
  .lx-nav a { font-size: clamp(2rem, 9vw, 3rem); font-weight: 800; font-stretch: 110%; line-height: 1.1; }
}

/* Hero */
.lx-hero { position: relative; isolation: isolate; height: calc(100svh - 68px); min-height: 560px; max-height: 1100px; overflow: hidden; background: var(--lx-night); color: var(--lx-snow); }
.lx-hero__canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
.lx-hero__canvas--front { z-index: 3; pointer-events: none; }
.lx-hero__copy { position: absolute; inset: auto 0 41%; z-index: 1; padding: 0 var(--lx-gutter); }
.lx-hero::after { content: ""; position: absolute; inset: auto 0 0; height: 22%; z-index: 4; pointer-events: none; background: linear-gradient(transparent, var(--lx-night)); }
.lx-hero__tagline { max-width: 34ch; margin: 0 0 clamp(16px, 3vh, 32px); font: italic 400 clamp(1.15rem, 1.7vw, 1.6rem)/1.3 var(--lx-serif); color: #cdd6f4; }
.lx-hero__name { font-size: min(15.4vw, 24vh, 22rem); font-weight: 900; font-stretch: 125%; line-height: .84; letter-spacing: -.035em; color: var(--lx-glacier); }
.lx-hero__name span { display: block; }
.lx-hero__name span:last-child { padding-left: .62em; }
.lx-hero__static { position: absolute; inset: auto 0 0; width: 100%; height: 42%; z-index: 2; }
.lx-hero__static path { fill: var(--lx-night-2); }
.lx-hero__static path:nth-child(2) { fill: #3b2a96; }
.lx-hero__static path:nth-child(3) { fill: #ff6b3d; }
.lx-hero.is-live .lx-hero__static { display: none; }
@media (max-width: 640px) {
  .lx-hero { height: min(calc(100svh - 68px), 150vw); }
  .lx-hero__copy { inset: 20px 0 auto; }
  .lx-hero__name { font-size: 16vw; }
  .lx-hero__name span:last-child { padding-left: 0; }
}

/* Panorama: the orientation table */
.lx-pano { position: relative; background: var(--lx-night); color: var(--lx-glacier); padding-top: clamp(48px, 8vw, 110px); }
.lx-pano__title { padding: 0 var(--lx-gutter); font-size: clamp(2.2rem, 5vw, 4.5rem); font-weight: 800; font-stretch: 112%; letter-spacing: -.02em; line-height: 1; }
.lx-pano__stage { position: relative; margin-top: clamp(60px, 8vw, 110px); aspect-ratio: 1600 / 620; }
.lx-pano__stage > svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; }
.lx-peak { transition: transform .35s cubic-bezier(.2, .9, .3, 1.2); }
.lx-peak__lit { fill: var(--lx-tint); }
.lx-peak__shade { fill: var(--lx-night); opacity: .3; }
.lx-pano:has([data-label="transition-ia"] a:hover) [data-peak="transition-ia"],
.lx-pano:has([data-label="mes-projets"] a:hover) [data-peak="mes-projets"],
.lx-pano:has([data-label="passions"] a:hover) [data-peak="passions"],
.lx-pano:has([data-label="news-tech-ia"] a:hover) [data-peak="news-tech-ia"],
.lx-pano:has([data-label="edito"] a:hover) [data-peak="edito"],
a:hover > .lx-peak { transform: translateY(-16px); }
.lx-pano__labels { list-style: none; margin: 0; padding: 0; }
.lx-pano__labels li { position: absolute; width: max-content; max-width: 19ch; transform: translate(-50%, calc(-100% - 14px)); text-align: center; }
.lx-pano__labels li::after { content: ""; display: block; width: 2px; height: 12px; margin: 6px auto 0; background: var(--lx-tint); }
.lx-pano__labels a { display: block; text-decoration: none; }
.lx-pano__labels strong { display: block; font-size: clamp(1.05rem, 1.7vw, 1.7rem); font-weight: 800; font-stretch: 108%; line-height: 1.05; }
.lx-pano__labels span { display: block; margin-top: 4px; font-size: .9rem; line-height: 1.25; color: #c3cbea; }
.lx-pano__labels a:hover strong { color: var(--lx-tint); }
@media (max-width: 860px) {
  .lx-pano__stage { aspect-ratio: auto; display: flex; flex-direction: column; }
  .lx-pano__stage > svg { position: relative; inset: auto; order: 2; aspect-ratio: 1600 / 620; height: auto; margin-top: 8px; }
  .lx-pano__labels { padding: 0 var(--lx-gutter); }
  .lx-pano__labels li { position: static; transform: none; width: auto; max-width: none; text-align: left; border-left: 6px solid var(--lx-tint); margin-bottom: 18px; padding-left: 14px; left: auto !important; top: auto !important; }
  .lx-pano__labels li::after { display: none; }
  .lx-pano__labels strong { font-size: 1.5rem; }
  .lx-pano__labels span { font-size: 1rem; }
}

/* Home: one block per section */
.lx-shelves { display: grid; gap: clamp(72px, 9vw, 128px); max-width: 1320px; margin: 0 auto; padding: clamp(40px, 6vw, 80px) var(--lx-gutter) clamp(110px, 12vw, 170px); }
.lx-shelf__head { position: relative; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 14px 32px; padding-bottom: 20px; border-bottom: 2px solid var(--lx-line); }
.lx-shelf__head::after { content: ""; position: absolute; left: 0; bottom: -2px; width: clamp(80px, 12vw, 160px); height: 2px; background: var(--lx-tint); }
.lx-shelf__title { display: flex; align-items: center; gap: .32em; font-size: clamp(2.1rem, 4.4vw, 3.8rem); font-weight: 900; font-stretch: 118%; letter-spacing: -.028em; line-height: 1; }
.lx-shelf__title svg { flex: none; width: .78em; height: .5em; fill: var(--lx-tint); }
.lx-shelf__title a { text-decoration: none; transition: color .2s; }
.lx-shelf__title a:hover { color: var(--lx-deep); }
.lx-shelf__tag { margin: 10px 0 0; font: italic 400 clamp(1.1rem, 1.5vw, 1.3rem)/1.35 var(--lx-serif); color: var(--lx-muted); }
.lx-shelf__all { display: inline-flex; align-items: center; gap: 10px; padding-bottom: 4px; font-weight: 700; white-space: nowrap; text-decoration: none; color: var(--lx-deep) !important; }
.lx-shelf__all svg, .lx-feature__cta svg { flex: none; }
.lx-shelf__all svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s; }
.lx-shelf__all:hover svg { transform: translateX(4px); }
.lx-shelf__grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(28px, 4vw, 64px); margin-top: clamp(28px, 3.5vw, 44px); }
.lx-shelf__side { display: grid; align-content: start; gap: clamp(22px, 2.6vw, 34px); }
.lx-shelf__side .lx-card + .lx-card { padding-top: clamp(22px, 2.6vw, 34px); border-top: 1px solid var(--lx-line); }
.lx-card { position: relative; }
.lx-card__art { position: relative; display: block; overflow: hidden; aspect-ratio: 16 / 10; background: var(--lx-tint); color: var(--lx-night); clip-path: polygon(0 6%, 14% 0, 34% 4%, 57% 0, 78% 4%, 100% 0, 100% 100%, 0 100%); }
.lx-card__art img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s cubic-bezier(.2, .7, .2, 1); }
.lx-card:hover .lx-card__art img { transform: scale(1.04); }
.lx-card__meta { margin: 0 0 8px; font-size: .9rem; font-weight: 600; color: var(--lx-muted); }
.lx-card h3 { font-size: 1.3rem; font-weight: 780; font-stretch: 104%; line-height: 1.14; letter-spacing: -.008em; }
.lx-card h3 a { text-decoration: none; background: linear-gradient(var(--lx-tint), var(--lx-tint)) 0 100% / 0 3px no-repeat; transition: background-size .3s; }
.lx-card h3 a:hover { background-size: 100% 3px; }
.lx-card--lead .lx-card__text { margin-top: 22px; }
.lx-card--lead h3 { font-size: clamp(1.7rem, 2.8vw, 2.6rem); font-weight: 850; font-stretch: 108%; line-height: 1.04; letter-spacing: -.015em; }
.lx-card__excerpt { max-width: 52ch; margin: 12px 0 0; font: 400 1.18rem/1.45 var(--lx-serif); color: var(--lx-muted); }
.lx-card:not(.lx-card--lead) { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 20px; align-items: center; }
.lx-card:not(.lx-card--lead) .lx-card__art { aspect-ratio: 3 / 2; clip-path: polygon(0 8%, 30% 0, 62% 6%, 100% 0, 100% 100%, 0 100%); }
.lx-shelf__grid--solo { grid-template-columns: minmax(0, 1fr); }
.lx-shelf__grid--solo .lx-card--lead { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(28px, 4vw, 64px); align-items: center; }
.lx-shelf__grid--solo .lx-card--lead .lx-card__text { margin-top: 0; }
.lx-shelves__more { margin: 0; padding-top: 28px; border-top: 2px solid var(--lx-line); text-align: center; }
.lx-shelves__more a { display: inline-block; padding: 14px 26px; border: 2px solid currentColor; text-decoration: none; transition: background-color .2s, color .2s; }
.lx-shelves__more a:hover { background: var(--lx-text); color: var(--lx-bg); }

/* Home: "Mes projets", one round logo per project */
.lx-projects { position: relative; isolation: isolate; overflow: hidden; margin: 0 calc(50% - 50vw); padding: clamp(110px, 12vw, 170px) 0; background: var(--lx-night); color: var(--lx-glacier); }
.lx-projects::before { content: ""; position: absolute; inset: 0; z-index: -1; background: radial-gradient(60% 80% at 85% 30%, color-mix(in srgb, var(--lx-tint) 22%, transparent), transparent 70%), radial-gradient(50% 70% at 5% 100%, color-mix(in srgb, var(--lx-tint) 14%, transparent), transparent 70%); }
.lx-projects__art { position: absolute; inset: 0; z-index: -2; color: var(--lx-tint); opacity: .14; }
.lx-projects__edge { position: absolute; left: 0; bottom: -1px; width: 100%; height: clamp(44px, 7vw, 90px); }
.lx-projects__edge--top { top: -1px; bottom: auto; transform: rotate(180deg); }
.lx-projects__edge path { fill: var(--lx-bg); }
.lx-projects__inner { max-width: 1320px; margin: 0 auto; padding: 0 var(--lx-gutter); }
.lx-projects .lx-shelf__head { border-color: rgba(232, 239, 243, .18); }
.lx-projects .lx-shelf__tag { color: #c3cbea; }
.lx-projects .lx-shelf__title a:hover, .lx-projects .lx-shelf__all { color: var(--lx-tint) !important; }
.lx-projects__list { display: flex; flex-wrap: wrap; gap: clamp(32px, 5vw, 72px); margin: clamp(44px, 5vw, 72px) 0 0; padding: 0; list-style: none; }
.lx-projects__list a { display: flex; flex-direction: column; align-items: center; width: clamp(132px, 13vw, 176px); text-align: center; text-decoration: none; }
.lx-projects__logo { display: grid; place-items: center; width: clamp(112px, 10.5vw, 148px); aspect-ratio: 1; overflow: hidden; border-radius: 50%; background: #fff; box-shadow: 0 0 0 5px var(--lx-night), 0 0 0 7px var(--lx-tint), 0 22px 44px rgba(0, 0, 0, .38); transition: transform .4s cubic-bezier(.2, .9, .3, 1.2), box-shadow .3s; }
.lx-projects__logo img { width: 100%; height: 100%; object-fit: cover; }
.lx-projects__logo:not(:has(img)) { background: linear-gradient(140deg, var(--lx-tint), var(--lx-deep)); }
.lx-projects__logo > span { font-size: clamp(2rem, 3vw, 2.8rem); font-weight: 900; font-stretch: 120%; letter-spacing: -.02em; color: var(--lx-night); }
.lx-projects__list a:hover .lx-projects__logo, .lx-projects__list a:focus-visible .lx-projects__logo { transform: translateY(-8px); box-shadow: 0 0 0 5px var(--lx-night), 0 0 0 8px var(--lx-tint), 0 0 0 18px color-mix(in srgb, var(--lx-tint) 18%, transparent), 0 28px 50px rgba(0, 0, 0, .45); }
.lx-projects__name { margin-top: 24px; font-size: 1.25rem; font-weight: 800; font-stretch: 108%; line-height: 1.15; }
.lx-projects__list a:hover .lx-projects__name { color: var(--lx-tint); }
.lx-projects__tag { margin-top: 6px; font: italic 400 1rem/1.35 var(--lx-serif); color: #c3cbea; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .lx-projects { background: var(--lx-night-2); }
  :root:not([data-theme="light"]) .lx-projects__logo { box-shadow: 0 0 0 5px var(--lx-night-2), 0 0 0 7px var(--lx-tint), 0 22px 44px rgba(0, 0, 0, .38); }
}
:root[data-theme="dark"] .lx-projects { background: var(--lx-night-2); }

/* Home ends with the orientation table, straight into the footer */
.lx-pano__edge { position: absolute; left: 0; top: -1px; width: 100%; height: clamp(44px, 7vw, 90px); transform: rotate(180deg); }
.lx-pano__edge path { fill: var(--lx-bg); }
main:has(> .lx-pano:last-child) ~ .lx-footer { margin-top: 0; }
main:has(> .lx-pano:last-child) ~ .lx-footer .lx-footer__ridge { display: none; }

@media (max-width: 760px) {
  .lx-shelf__grid, .lx-shelf__grid--solo .lx-card--lead { grid-template-columns: minmax(0, 1fr); }
  .lx-shelf__grid--solo .lx-card--lead .lx-card__text { margin-top: 0; }
  .lx-card:not(.lx-card--lead) { grid-template-columns: 112px minmax(0, 1fr); gap: 16px; }
  .lx-card:not(.lx-card--lead) .lx-card__art { aspect-ratio: 1; }
  .lx-card h3 { font-size: 1.12rem; }
  .lx-projects__list { justify-content: center; gap: 36px 24px; }
  .lx-projects__list a { width: 140px; }
}

/* Sections and trail */
.lx-section { max-width: 1320px; margin: 0 auto; padding: clamp(64px, 9vw, 130px) var(--lx-gutter) clamp(48px, 7vw, 90px); }
.lx-section--flush { padding-top: clamp(32px, 5vw, 64px); }
.lx-section__title { font-size: clamp(2.2rem, 5vw, 4.5rem); font-weight: 800; font-stretch: 112%; letter-spacing: -.02em; line-height: 1; margin-bottom: clamp(36px, 5vw, 72px) !important; }
.lx-empty { font: italic 1.4rem/1.4 var(--lx-serif); color: var(--lx-muted); }
.lx-trail { position: relative; display: grid; gap: clamp(48px, 7vw, 104px); }
.lx-trail__path { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; z-index: 0; }
.lx-trail__path path { fill: none; stroke: #ff6b3d; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.lx-way { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(24px, 4vw, 64px); align-items: center; width: min(100%, 980px); }
.lx-way:nth-child(even of .lx-way) { justify-self: end; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); }
.lx-way:nth-child(even of .lx-way) .lx-way__art { order: 2; }
.lx-way--first { width: 100%; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
.lx-way__pin { position: absolute; left: -11px; top: 50%; width: 22px; height: 22px; border-radius: 50%; border: 5px solid var(--lx-bg); background: var(--lx-tint); z-index: 2; }
.lx-way:nth-child(even of .lx-way) .lx-way__pin { left: auto; right: -11px; }
.lx-way__art { position: relative; display: block; aspect-ratio: 8 / 5; overflow: hidden; background: var(--lx-tint); color: var(--lx-night); clip-path: polygon(0 7%, 14% 0, 34% 5%, 57% 0, 78% 4%, 100% 0, 100% 100%, 0 100%); transition: clip-path .4s ease; }
.lx-way:nth-child(3n) .lx-way__art { clip-path: polygon(0 0, 22% 5%, 41% 0, 66% 6%, 84% 1%, 100% 6%, 100% 100%, 0 100%); }
.lx-way__art:hover { clip-path: polygon(0 0, 14% 0, 34% 0, 57% 0, 78% 0, 100% 0, 100% 100%, 0 100%); }
.lx-way__art img { width: 100%; height: 100%; object-fit: cover; }
.lx-topo { display: block; width: 100%; height: 100%; }
.lx-topo path { fill: none; stroke: currentColor; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.lx-topo__minor { stroke-width: .8; opacity: .55; }
.lx-topo__major { stroke-width: 1.6; }
.lx-way__meta { display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 0 0 10px; font-size: .95rem; color: var(--lx-muted); }
.lx-way__meta a { color: var(--lx-deep); font-weight: 700; text-decoration: none; }
.lx-way__meta a:hover { text-decoration: underline; }
.lx-way h3 { font-size: clamp(1.55rem, 2.7vw, 2.5rem); font-weight: 800; font-stretch: 104%; line-height: 1.06; letter-spacing: -.012em; }
.lx-way--first h3 { font-size: clamp(2rem, 4vw, 3.8rem); font-stretch: 112%; line-height: 1; }
.lx-way h3 a { text-decoration: none; background: linear-gradient(var(--lx-tint), var(--lx-tint)) 0 100% / 0 3px no-repeat; transition: background-size .3s; }
.lx-way h3 a:hover { background-size: 100% 3px; }
.lx-way__excerpt { margin: 12px 0 0; font: 400 1.2rem/1.45 var(--lx-serif); color: var(--lx-muted); max-width: 46ch; }
.lx-more { margin: clamp(40px, 5vw, 64px) 0 0; font-weight: 700; }
@media (max-width: 760px) {
  .lx-trail { padding-left: 22px; }
  .lx-way, .lx-way--first, .lx-way:nth-child(even of .lx-way) { grid-template-columns: minmax(0, 1fr); gap: 16px; width: 100%; }
  .lx-way:nth-child(even of .lx-way) .lx-way__art { order: 0; }
  .lx-way__pin, .lx-way:nth-child(even of .lx-way) .lx-way__pin { left: -33px; right: auto; top: 12px; }
}

/* Color bands: top of article, category and author pages */
.lx-band { position: relative; overflow: hidden; isolation: isolate; background: var(--lx-tint); color: var(--lx-night); }
.lx-article:not([data-rubric]) .lx-band, .lx-band--author { background: var(--lx-night-2); color: var(--lx-glacier); }
.lx-band__art { position: absolute; inset: 0; z-index: -1; opacity: .5; transform-origin: 50% 0; }
.lx-band--category .lx-band__art, .lx-band--category .lx-band__inner { will-change: transform; }
.lx-band--photo { display: flex; align-items: flex-end; min-height: min(88vh, 860px); background: var(--lx-night) !important; color: #fff !important; }
.lx-band--photo .lx-band__art { opacity: 1; will-change: transform; }
.lx-band--photo .lx-band__inner { width: 100%; will-change: transform; }
.lx-band__photo img { width: 100%; height: 100%; object-fit: cover; }
/* "photo-shade" field: an extra veil over light images (the file itself is never darkened). */
.lx-band--photo[data-shade] .lx-band__photo::before { content: ""; position: absolute; inset: 0; background: rgba(16, 22, 63, .4); }
/* 3D header ("header-3d" field): the scene fills the photo frame under the veils; the text lets the pointer through to it. */
.lx-band__photo agent3d-scene { position: absolute; inset: 0; z-index: 0; display: block; width: 100%; height: 100%; }
.lx-band__photo::before, .lx-band__photo::after { z-index: 1; pointer-events: none; }
.lx-band--3d .lx-band__inner { pointer-events: none; }
.lx-band--3d .lx-band__inner a, .lx-band--3d .lx-band__inner button { pointer-events: auto; }
/* Readability veil, darker where the text sits (left on wide screens, bottom on phones); the image itself stays untouched. */
.lx-band__photo::after { content: ""; position: absolute; inset: 0; }
.lx-band--photo h1, .lx-band--photo .lx-band__lead, .lx-band--photo .lx-band__count { text-shadow: 0 2px 18px rgba(0,0,0,.45); }
.lx-band--photo .lx-band__count a { color: inherit; }
.lx-band__inner { max-width: 1320px; margin: 0 auto; padding: clamp(40px, 7vw, 96px) var(--lx-gutter) clamp(80px, 11vw, 150px); }
.lx-band h1 { font-weight: 900; letter-spacing: -.025em; line-height: .96; }
/* Same size as the home's featured title (.lx-feature__title) from desktop up; 2.5rem floor keeps phones unchanged. */
.lx-band--article h1 { max-width: 18ch; font-size: clamp(2.5rem, 5.2vw, 5rem); font-stretch: 112%; line-height: .98; }
.lx-band--category h1 { font-size: clamp(3.4rem, 13.5vw, 13rem); font-stretch: 125%; line-height: .88; letter-spacing: -.035em; }
.lx-band--author h1 { font-size: clamp(3rem, 10vw, 9rem); font-stretch: 120%; }
.lx-band__rubric { display: inline-block; margin-bottom: 18px; padding: 5px 12px 6px; background: var(--lx-night); color: var(--lx-glacier) !important; font-weight: 700; text-decoration: none; }
.lx-band__lead { max-width: 40ch; margin: 30px 0 0; font: 500 clamp(1.3rem, 2.2vw, 1.85rem)/1.25 var(--lx-serif); }
.lx-band__bio { max-width: 58ch; margin: 14px 0 0; font: 400 1.25rem/1.45 var(--lx-serif); }
.lx-band__count { display: flex; flex-wrap: wrap; gap: 4px 20px; margin: 22px 0 0; font-weight: 600; }
.lx-band__edge { position: absolute; inset: auto 0 -1px; width: 100%; height: clamp(44px, 7vw, 90px); }
.lx-band__edge path { fill: var(--lx-bg); }
/* Section pages: the latest post takes the band, its image behind the text */
.lx-sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.lx-brand-h { display: contents; font: inherit; }
.lx-band--feature { display: flex; align-items: flex-end; min-height: min(84vh, 800px); }
.lx-band--feature .lx-band__inner { padding-top: clamp(40px, 6vw, 80px); padding-bottom: clamp(84px, 9vw, 130px); }
.lx-band--feature .lx-band__inner { width: 100%; }
.lx-band--photo .lx-band__photo::after { background:
  radial-gradient(120% 90% at 0% 100%, color-mix(in srgb, var(--lx-tint) 26%, transparent) 0%, transparent 55%),
  linear-gradient(90deg, rgba(16,22,63,.9) 0%, rgba(16,22,63,.66) 42%, rgba(16,22,63,.12) 78%),
  linear-gradient(180deg, rgba(16,22,63,.35) 0%, rgba(16,22,63,0) 30%, rgba(16,22,63,.55) 100%); }
.lx-feature { max-width: 980px; }
.lx-feature__kicker { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin: 0; font-size: .8rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
.lx-feature__kicker > span:last-child { display: inline-flex; align-items: center; gap: 14px; }
.lx-feature__kicker > span:last-child::before { content: ""; width: 34px; height: 2px; background: var(--lx-tint); }
.lx-feature__rubric { padding: 6px 12px 6px; background: var(--lx-tint); color: var(--lx-night); letter-spacing: .1em; }
.lx-feature__title { max-width: 18ch; margin-top: clamp(18px, 2.4vw, 28px) !important; font-size: clamp(2.3rem, 5.2vw, 5rem); font-weight: 900; font-stretch: 112%; line-height: .98; letter-spacing: -.025em; }
.lx-feature__title a { text-decoration: none; background: linear-gradient(var(--lx-tint), var(--lx-tint)) 0 96% / 0 .07em no-repeat; transition: background-size .45s cubic-bezier(.2, .7, .2, 1); }
.lx-feature__title a:hover, .lx-feature__title a:focus-visible { background-size: 100% .07em; }
.lx-band--feature .lx-band__lead { max-width: 46ch; margin-top: clamp(16px, 2vw, 24px); font-size: clamp(1.2rem, 1.8vw, 1.6rem); }
.lx-section__title--small { font-size: clamp(1.9rem, 3.6vw, 3.2rem); }
.lx-feature__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 28px; margin-top: clamp(26px, 3.4vw, 40px); }
.lx-feature__foot .lx-band__count { margin: 0; opacity: .9; }
.lx-feature__cta { display: inline-flex; align-items: center; gap: 12px; padding: 15px 24px 15px 26px; background: var(--lx-tint); color: var(--lx-night) !important; font-weight: 800; font-stretch: 108%; text-decoration: none; clip-path: polygon(0 0, 100% 0, 100% 72%, calc(100% - 12px) 100%, 0 100%); transition: background-color .2s; }
.lx-feature__cta svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s; }
.lx-feature__cta:hover { background: #fff; }
.lx-feature__cta:hover svg { transform: translateX(4px); }
.lx-band--feature:not(.lx-band--photo) .lx-feature__rubric, .lx-band--feature:not(.lx-band--photo) .lx-feature__cta { background: var(--lx-night); color: var(--lx-glacier) !important; }
.lx-band--feature:not(.lx-band--photo) .lx-feature__kicker > span:last-child::before { background: var(--lx-night); }
.lx-section__title span { margin-left: .4em; font-size: .38em; font-weight: 600; font-stretch: 100%; letter-spacing: 0; color: var(--lx-muted); vertical-align: middle; }
@media (max-width: 760px) {
  .lx-band--feature { min-height: min(82vh, 720px); }
  .lx-band--photo .lx-band__photo::after { background:
    radial-gradient(140% 70% at 0% 100%, color-mix(in srgb, var(--lx-tint) 24%, transparent) 0%, transparent 60%),
    linear-gradient(180deg, rgba(16,22,63,.3) 0%, rgba(16,22,63,.35) 30%, rgba(16,22,63,.86) 70%, rgba(16,22,63,.92) 100%); }
  .lx-feature__title { font-size: clamp(2.1rem, 9.4vw, 3rem); }
  .lx-band--feature .lx-band__lead { font-size: 1.2rem; }
  .lx-feature__kicker > span:last-child::before { display: none; }
  .lx-feature__kicker { gap: 10px 12px; }
  .lx-section__title--small { font-size: 1.6rem; }
}
.lx-avatar { width: 120px; height: 120px; object-fit: cover; border-radius: 50%; margin-bottom: 20px; }
.lx-socials { display: flex; gap: 14px; list-style: none; margin: 18px 0 0; padding: 0; }

/* Reading */
.lx-figure { max-width: 1120px; margin: clamp(24px, 4vw, 48px) auto 0; padding: 0 var(--lx-gutter); }
.lx-figure img { width: 100%; }
.lx-figure figcaption { margin-top: 10px; font: italic 1rem/1.4 var(--lx-serif); color: var(--lx-muted); }
.lx-prose { max-width: calc(68ch + 2 * var(--lx-gutter)); margin: 0 auto; padding: clamp(32px, 5vw, 64px) var(--lx-gutter) clamp(40px, 6vw, 80px); font: 400 clamp(1.2rem, 1.1rem + .3vw, 1.34rem)/1.68 var(--lx-serif); }
.lx-prose--page { padding-top: 64px; }
.lx-prose > :first-child { margin-top: 0; }
.lx-prose p, .lx-prose ul, .lx-prose ol { margin: 0 0 1.15em; }
.lx-prose h2 { margin: 1.9em 0 .55em; font-size: clamp(1.75rem, 3vw, 2.5rem); font-weight: 800; font-stretch: 106%; line-height: 1.08; letter-spacing: -.012em; }
.lx-prose h3 { margin: 1.6em 0 .45em; font-size: clamp(1.3rem, 2vw, 1.6rem); font-weight: 750; line-height: 1.15; }
.lx-prose a { color: var(--lx-deep); text-decoration-thickness: 2px; text-underline-offset: 3px; }
.lx-prose li { margin-bottom: .4em; }
.lx-prose li::marker { color: var(--lx-deep); font-weight: 700; }
.lx-prose strong { font-weight: 650; }
.lx-prose img { margin: 1.6em 0; }
/* 3D photos (Agent3D): figure.lx-3d keeps the photo's frame (inline aspect-ratio); menu-loader.js turns it into a 3D scene near the viewport. */
.lx-prose .lx-3d { position: relative; margin: 1.6em 0; overflow: hidden; background: var(--lx-night); }
/* Scroll story ("scroll-story" field): a run of images pinned full screen while the reader scrolls (menu-loader.js sets the sizes and transforms). */
.lx-story { position: relative; width: 100vw; margin: 1.6em 0 1.6em calc(50% - 50vw); }
.lx-story__stage { position: sticky; top: 0; height: 100vh; height: 100lvh; overflow: hidden; }
.lx-story__stage::before { content: ""; position: absolute; inset: 0; background: var(--lx-night); opacity: var(--z, 0); }
.lx-story__item { position: absolute; inset: 0; will-change: transform; }
.lx-story__item[data-fit="contain"]::before { content: ""; position: absolute; inset: -40px; background: var(--bg) center / cover; filter: blur(28px) brightness(.55); opacity: var(--z, 0); }
.lx-story__media { position: absolute; margin: 0; transform-origin: 50% 50%; will-change: transform; }
.lx-prose .lx-story .lx-3d { position: absolute; margin: 0; opacity: 0; pointer-events: none; transition: opacity .35s ease; }
.lx-prose .lx-story .lx-3d.is-on { opacity: 1; pointer-events: auto; }
.lx-story__media img { display: block; width: 100%; height: 100%; margin: 0; object-fit: cover; }
.lx-3d__tilt { position: absolute; right: 10px; bottom: 10px; z-index: 3; display: inline-flex; align-items: center; gap: 7px; padding: 7px 12px 7px 9px; border: 0; border-radius: 999px; background: rgba(16, 22, 63, .72); color: #fff; font: 700 .78rem/1 var(--lx-display); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); cursor: pointer; }
.lx-3d__tilt svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; }
.lx-prose .lx-3d agent3d-scene { display: block; width: 100%; height: 100%; }
.lx-prose .lx-3d img { display: block; width: 100%; height: 100%; margin: 0; object-fit: cover; }
.lx-prose hr { height: 16px; margin: 2.4em 0; border: 0; background: var(--lx-deep); clip-path: polygon(0 100%, 8% 30%, 15% 70%, 27% 0, 38% 80%, 49% 25%, 62% 75%, 74% 10%, 87% 70%, 100% 100%, 100% 100%); }
.lx-prose blockquote { margin: 1.8em 0; padding: .1em 0 .1em clamp(18px, 3vw, 32px); border-left: 8px solid var(--lx-tint); font-size: 1.28em; font-style: italic; line-height: 1.34; }
.lx-prose blockquote p:last-child { margin-bottom: 0; }
.lx-prose .lx-pullquote { position: relative; margin: 2.2em calc(-1 * min(var(--lx-gutter), 48px)); padding: clamp(28px, 4vw, 44px) clamp(20px, 4vw, 48px) clamp(24px, 3.5vw, 36px); background: var(--lx-night); color: #fff; }
.lx-prose .lx-pullquote::before { content: "\\201C"; position: absolute; top: -.28em; left: clamp(12px, 3vw, 36px); color: var(--lx-tint); font: 900 clamp(5rem, 9vw, 7.5rem)/1 var(--lx-display); }
.lx-prose .lx-pullquote blockquote { margin: 0; padding: 0; border: 0; font: 800 clamp(1.45rem, 1.1rem + 1.4vw, 2.15rem)/1.16 var(--lx-display); font-stretch: 104%; font-style: normal; letter-spacing: -.01em; text-wrap: balance; }
.lx-prose .lx-pullquote blockquote p { margin: 0; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .lx-prose .lx-pullquote { background: var(--lx-night-2); } }
.lx-prose .lx-pullquote figcaption { margin-top: 14px; color: var(--lx-tint); font: 700 .62em/1.3 var(--lx-display); letter-spacing: .08em; text-transform: uppercase; }
.lx-prose .lx-case { margin: 2em 0; padding: 22px clamp(18px, 3vw, 28px) 18px; border: 2px solid var(--lx-text); border-top-width: 8px; border-top-color: var(--lx-tint); background: var(--lx-snow); font-size: .88em; line-height: 1.58; }
.lx-prose .lx-case p { margin: 0 0 .8em; }
.lx-prose .lx-case__tag { display: inline-block; margin-bottom: 12px !important; padding: 4px 10px; background: var(--lx-text); color: var(--lx-bg); font: 700 .74em/1.3 var(--lx-display); letter-spacing: .06em; text-transform: uppercase; }
.lx-prose .lx-case__title { font: 800 1.22em/1.2 var(--lx-display); }
.lx-prose .lx-case__src { margin: 0 !important; color: var(--lx-muted); font: 500 .8em/1.4 var(--lx-display); }
.lx-prose .lx-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2px; margin: 2em 0 .6em; background: var(--lx-text); border: 2px solid var(--lx-text); }
.lx-prose .lx-stats > div { padding: 20px 22px; background: var(--lx-bg); }
.lx-prose .lx-stats strong { display: block; color: var(--lx-deep); font: 900 clamp(2.6rem, 6vw, 3.6rem)/1 var(--lx-display); letter-spacing: -.02em; }
.lx-prose .lx-stats span { display: block; margin-top: 8px; font: 500 .74em/1.4 var(--lx-display); }
.lx-prose .lx-chart { margin: 2.2em 0; padding: clamp(18px, 3vw, 28px); border: 2px solid var(--lx-text); background: var(--lx-snow); font-family: var(--lx-display); }
.lx-prose .lx-chart__title { margin: 0 0 4px !important; font: 800 1.02em/1.25 var(--lx-display); }
.lx-prose .lx-chart__sub { margin: 0 0 18px !important; color: var(--lx-muted); font: 500 .72em/1.4 var(--lx-display); }
.lx-prose .lx-chart__legend { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: -6px 0 16px; padding: 0; list-style: none; font: 600 .7em/1.3 var(--lx-display); }
.lx-prose .lx-chart__legend li { display: flex; align-items: center; gap: 6px; margin: 0; }
.lx-prose .lx-chart__legend i { width: 12px; height: 12px; border-radius: 3px; background: var(--lx-line); }
.lx-prose .lx-chart__legend i.is-hi { background: var(--lx-deep); }
.lx-prose .lx-chart__cols { position: relative; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); align-items: end; gap: 2px clamp(2px, .8vw, 8px); height: clamp(190px, 32vw, 260px); padding-top: 26px; border-bottom: 1px solid var(--lx-text); background: repeating-linear-gradient(to top, transparent 0 calc(25% - 1px), color-mix(in srgb, var(--lx-line) 70%, transparent) calc(25% - 1px) 25%); }
.lx-prose .lx-chart__col { position: relative; display: flex; flex-direction: column; justify-content: flex-end; height: 100%; }
.lx-prose .lx-chart__bar { height: calc(var(--v) * 100%); min-height: 2px; border-radius: 4px 4px 0 0; background: var(--lx-line); transition: filter .15s; }
.lx-prose .lx-chart__col.is-hi .lx-chart__bar { background: var(--lx-deep); }
.lx-prose .lx-chart__col.is-part .lx-chart__bar { background: repeating-linear-gradient(135deg, var(--lx-deep) 0 6px, color-mix(in srgb, var(--lx-deep) 55%, transparent) 6px 9px); }
.lx-prose .lx-chart__val { position: absolute; bottom: calc(var(--v) * 100% + 4px); left: 50%; transform: translateX(-50%); white-space: nowrap; font: 800 .66em/1 var(--lx-display); font-variant-numeric: tabular-nums; }
.lx-prose .lx-chart__col:not(.is-lab) .lx-chart__val { display: none; }
.lx-prose .lx-chart__col:hover .lx-chart__bar { filter: brightness(1.15) saturate(1.2); }
.lx-prose .lx-chart__col:hover .lx-chart__val { display: block; z-index: 2; padding: 3px 6px; border-radius: 4px; background: var(--lx-text); color: var(--lx-bg); }
.lx-prose .lx-chart__axis { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 0 clamp(2px, .8vw, 8px); margin-top: 6px; color: var(--lx-muted); font: 600 .62em/1.2 var(--lx-display); text-align: center; }
.lx-prose .lx-chart__axis span { white-space: nowrap; }
.lx-prose .lx-chart__rows { display: grid; gap: 14px; margin: 0; }
.lx-prose .lx-chart__row { display: grid; grid-template-columns: minmax(84px, 130px) 1fr; align-items: center; gap: 4px 12px; font: 600 .74em/1.2 var(--lx-display); }
.lx-prose .lx-chart__row > span { grid-row: span 2; }
.lx-prose .lx-chart__hb { display: flex; white-space: nowrap; align-items: center; gap: 8px; font: 700 .9em/1 var(--lx-display); font-variant-numeric: tabular-nums; }
.lx-prose .lx-chart__hb i { display: block; width: calc(var(--v) * 82%); min-width: 2px; height: 12px; border-radius: 0 4px 4px 0; background: var(--lx-line); }
.lx-prose .lx-chart__hb.is-hi i { height: 16px; background: var(--lx-deep); }
.lx-prose .lx-chart__hb em { color: var(--lx-muted); font-style: normal; font-weight: 600; }
.lx-prose .lx-chart .lx-case__src { margin-top: 14px !important; }
.lx-prose .lx-chart details { margin-top: 10px; font: 500 .7em/1.4 var(--lx-display); }
.lx-prose .lx-chart summary { cursor: pointer; color: var(--lx-muted); }
.lx-prose .lx-chart table { margin: 8px 0 0; font-size: 1em; }
.lx-prose .lx-chart th, .lx-prose .lx-chart td { padding: 4px 8px; }
@media (max-width: 560px) { .lx-prose .lx-chart__axis span.is-minor { visibility: hidden; } .lx-prose .lx-chart__val { font-size: .56em; } .lx-prose .lx-chart__hb i { width: calc(var(--v) * 66%); } }
.lx-prose .lx-stats + .lx-case__src { margin-bottom: 1.4em !important; }
.lx-prose code { padding: .1em .3em; background: color-mix(in srgb, var(--lx-tint) 22%, transparent); font-size: .84em; font-family: ui-monospace, "SF Mono", Menlo, monospace; }
.lx-prose pre { margin: 1.7em calc(-1 * min(var(--lx-gutter), 32px)); padding: 22px 26px; overflow-x: auto; background: var(--lx-code); color: var(--lx-glacier); font-size: .82em; line-height: 1.6; }
.lx-prose pre code { padding: 0; background: none; font-size: inherit; }
.lx-prose table { width: 100%; margin: 0 0 1.4em; border-collapse: collapse; font-size: .9em; }
.lx-prose th, .lx-prose td { padding: 10px 12px; border-bottom: 1px solid var(--lx-line); text-align: left; }
.lx-tags { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; max-width: calc(68ch + 2 * var(--lx-gutter)); margin: 0 auto; padding: 0 var(--lx-gutter) 32px; }
.lx-tags li { padding: 3px 12px 4px; border: 2px solid var(--lx-deep); color: var(--lx-deep); font-weight: 600; font-size: .95rem; }
.lx-related { max-width: 1320px; margin: 0 auto; padding: clamp(32px, 5vw, 64px) var(--lx-gutter) 96px; }
.lx-related h2 { font-size: clamp(1.8rem, 3.4vw, 3rem); font-weight: 800; font-stretch: 110%; margin-bottom: 24px; }
.lx-related__list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0 32px; }
.lx-related__list a { display: block; padding: 16px 0 22px; border-top: 4px solid var(--lx-tint); text-decoration: none; font-size: 1.35rem; font-weight: 750; line-height: 1.14; }
.lx-related__list a:hover { color: var(--lx-deep); }
.lx-related__list small { display: block; margin-bottom: 6px; font-size: .95rem; font-weight: 400; color: var(--lx-muted); }

/* Video card (weekly review): a thumbnail that links to YouTube, no embed
   (no third-party player or cookies until the reader clicks). */
.lx-prose .lx-video { display: grid; grid-template-columns: minmax(0, 248px) minmax(0, 1fr); gap: 16px 22px; align-items: start; margin: 1.8em 0; padding: 16px; border: 2px solid var(--lx-line); background: var(--lx-snow); font: 500 .8em/1.5 var(--lx-display); }
.lx-prose .lx-video__thumb { position: relative; display: block; aspect-ratio: 16 / 9; overflow: hidden; border-radius: 4px; background: var(--lx-night); }
.lx-prose .lx-video__thumb img { width: 100%; height: 100%; margin: 0; object-fit: cover; transition: transform .35s cubic-bezier(.2, .7, .2, 1); }
.lx-prose .lx-video__thumb:hover img { transform: scale(1.05); }
.lx-prose .lx-video__thumb::after { content: ""; position: absolute; left: 50%; top: 50%; width: 56px; height: 40px; margin: -20px 0 0 -28px; border-radius: 10px; background: rgba(16, 22, 63, .84) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23fff' d='M8 5v14l11-7z'/%3E%3C/svg%3E") center / 20px no-repeat; transition: background-color .2s; }
.lx-prose .lx-video__thumb:hover::after { background-color: var(--lx-deep); }
.lx-prose .lx-video p { margin: 0 0 .6em; }
.lx-prose .lx-video p:last-child { margin-bottom: 0; }
.lx-prose .lx-video .lx-video__meta { margin-bottom: 4px; color: var(--lx-muted); font: 700 .78em/1.3 var(--lx-display); letter-spacing: .06em; text-transform: uppercase; }
.lx-prose .lx-video .lx-video__title { margin-bottom: 8px; font: 800 1.12em/1.25 var(--lx-display); }
.lx-prose .lx-video__title a { color: inherit; text-decoration: none; }
.lx-prose .lx-video__title a:hover { color: var(--lx-deep); text-decoration: underline; }
@media (max-width: 600px) { .lx-prose .lx-video { grid-template-columns: minmax(0, 1fr); } }

/* "En bref": key points at the top of a long post */
.lx-prose .lx-brief { margin: 0 0 2.4em; padding: 22px clamp(18px, 3vw, 30px) 20px; border-left: 8px solid var(--lx-tint); background: color-mix(in srgb, var(--lx-tint) 13%, var(--lx-snow)); font: 500 .8em/1.48 var(--lx-display); }
.lx-prose .lx-brief__tag { display: inline-block; margin: 0 0 14px; padding: 4px 10px 5px; background: var(--lx-tint); color: var(--lx-night); font: 800 .74em/1.1 var(--lx-display); letter-spacing: .1em; text-transform: uppercase; }
.lx-prose .lx-brief ul { display: grid; gap: 11px; margin: 0; padding: 0; list-style: none; }
.lx-prose .lx-brief li { position: relative; margin: 0; padding-left: 26px; }
.lx-prose .lx-brief li::before { content: ""; position: absolute; left: 0; top: .34em; width: 15px; height: 11px; background: var(--lx-deep); clip-path: polygon(0 100%, 34% 22%, 52% 56%, 74% 0, 100% 100%); }
.lx-prose .lx-brief strong { font-weight: 800; }

/* Table of contents ("toc" field). Without JS: an open list above the text.
   With JS (.is-live): a sticky bar showing the current section on narrow
   screens, a sticky rail in the left margin on wide ones. */
html:has(.lx-toc) { scroll-padding-top: 132px; }
.lx-body--toc { position: relative; }
.lx-toc { --lx-toc-top: 0px; position: relative; z-index: 25; max-width: calc(68ch + 2 * var(--lx-gutter)); margin: clamp(24px, 4vw, 40px) auto 0; padding: 0 var(--lx-gutter); font-family: var(--lx-display); }
.lx-toc__box { border: 2px solid var(--lx-line); background: var(--lx-bg); }
.lx-toc__bar { position: relative; display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 16px; cursor: pointer; list-style: none; user-select: none; }
.lx-toc__bar::-webkit-details-marker { display: none; }
.lx-toc__title { flex: none; color: var(--lx-deep); font: 800 .78rem/1 var(--lx-display); letter-spacing: .12em; text-transform: uppercase; }
.lx-toc__now { flex: 1; min-width: 0; overflow: hidden; color: var(--lx-text); font: 650 .98rem/1.2 var(--lx-display); white-space: nowrap; text-overflow: ellipsis; }
.lx-toc__chev { flex: none; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s; }
.lx-toc__box[open] .lx-toc__chev { transform: rotate(180deg); }
.lx-toc__progress { position: absolute; inset: auto auto -2px 0; width: calc(var(--lx-p, 0) * 100%); height: 3px; background: var(--lx-tint); }
.lx-toc__list { margin: 0; padding: 4px 8px 12px; list-style: none; }
.lx-toc__list li { margin: 0; }
.lx-toc__list a { display: flex; gap: 12px; padding: 9px 8px; border-radius: 4px; color: var(--lx-muted); font: 600 1rem/1.3 var(--lx-display); text-decoration: none; }
.lx-toc__list a:hover { color: var(--lx-text); background: color-mix(in srgb, var(--lx-tint) 12%, transparent); }
.lx-toc__list a[aria-current="true"] { color: var(--lx-text); }
.lx-toc__list a[aria-current="true"] .lx-toc__num { color: var(--lx-night); background: var(--lx-tint); }
.lx-toc__list .is-sub a { padding-left: 50px; font-size: .92rem; font-weight: 500; }
.lx-toc__num { flex: none; display: inline-grid; place-items: center; width: 30px; height: 22px; border-radius: 3px; color: var(--lx-deep); background: color-mix(in srgb, var(--lx-tint) 16%, transparent); font: 800 .76rem/1 var(--lx-display); font-variant-numeric: tabular-nums; transition: background .2s, color .2s; }

/* Narrow screens, JS on: sticky bar, the list drops down over the text. */
@media (max-width: 1199px) {
  .lx-toc.is-live { position: sticky; top: var(--lx-toc-top); margin-top: 0; padding: 0; max-width: none; transition: top .35s cubic-bezier(.2, .7, .2, 1); }
  body:has(.lx-header:not(.is-hidden)) .lx-toc.is-live { --lx-toc-top: 68px; }
  .lx-toc.is-live .lx-toc__box { border-width: 0 0 1px; background: color-mix(in srgb, var(--lx-bg) 94%, transparent); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
  .lx-toc.is-live .lx-toc__bar { max-width: calc(68ch + 2 * var(--lx-gutter)); margin: 0 auto; padding: 0 var(--lx-gutter); }
  .lx-toc.is-live .lx-toc__progress { left: 0; }
  .lx-toc.is-live .lx-toc__list { position: absolute; top: 100%; left: 50%; width: min(100%, calc(68ch + 2 * var(--lx-gutter))); max-height: calc(100svh - var(--lx-toc-top) - 120px); overflow-y: auto; overscroll-behavior: contain; transform: translateX(-50%); padding: 8px var(--lx-gutter) 16px; background: var(--lx-bg); border-bottom: 1px solid var(--lx-line); box-shadow: 0 24px 40px -18px rgba(16, 22, 63, .45); }
  .lx-toc:not(.is-live) .lx-toc__progress { display: none; }
}
@media (prefers-reduced-motion: reduce) { .lx-toc.is-live { transition: none; } }

/* Wide screens: the text on the left, aligned with the title; the contents
   stay open in a sticky column on the right, the rail fills as you read. */
@media (min-width: 1200px) {
  .lx-body--toc { display: grid; grid-template-columns: minmax(0, 1fr) minmax(220px, 272px); column-gap: clamp(40px, 4vw, 72px); max-width: 1320px; margin: 0 auto; padding: 0 var(--lx-gutter); }
  .lx-body--toc > .lx-prose { grid-column: 1; grid-row: 1; max-width: 68ch; margin: 0; padding-left: 0; padding-right: 0; }
  .lx-toc { grid-column: 2; grid-row: 1; align-self: start; position: sticky; top: calc(var(--lx-toc-top) + 28px); max-width: none; max-height: calc(100vh - var(--lx-toc-top) - 110px); margin: clamp(32px, 5vw, 64px) 0 0; padding: 0; overflow-y: auto; transition: top .35s cubic-bezier(.2, .7, .2, 1); }
  body:has(.lx-header:not(.is-hidden)) .lx-toc { --lx-toc-top: 68px; }
  .lx-toc__box { border: 0; background: none; }
  .lx-toc__bar { min-height: 0; padding: 0 0 14px 2px; cursor: default; pointer-events: none; }
  .lx-toc__now, .lx-toc__chev, .lx-toc__progress { display: none; }
  .lx-toc__list { position: relative; padding: 0; border-left: 2px solid var(--lx-line); }
  .lx-toc__list::before { content: ""; position: absolute; left: -2px; top: 0; width: 2px; height: calc(var(--lx-p, 0) * 100%); background: color-mix(in srgb, var(--lx-tint) 60%, transparent); }
  .lx-toc__list a { position: relative; margin-left: -2px; padding: 8px 6px 8px 14px; border-left: 2px solid transparent; border-radius: 0 4px 4px 0; font-size: .9rem; }
  .lx-toc__list a[aria-current="true"] { border-left-color: var(--lx-tint); }
  .lx-toc__list .is-sub a { padding-left: 56px; font-size: .84rem; }
  .lx-toc__num { width: 28px; height: 20px; font-size: .7rem; }
}

/* The reading climb */
.lx-climb { position: fixed; inset: auto 0 0; z-index: 20; height: 60px; pointer-events: none; }
.lx-climb svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.lx-climb path { fill: none; vector-effect: non-scaling-stroke; }
.lx-climb__base { stroke: var(--lx-muted); stroke-width: 1; opacity: .4; }
.lx-climb__done { stroke: var(--lx-tint); stroke-width: 3; }
.lx-climb__dot { position: absolute; left: 0; top: 0; width: 15px; height: 15px; margin: -7.5px 0 0 -7.5px; border-radius: 50%; background: var(--lx-tint); border: 3px solid var(--lx-night); }

/* 404 */
.lx-lost { position: relative; display: grid; place-items: center; min-height: calc(100svh - 68px); overflow: hidden; background: var(--lx-night); color: var(--lx-glacier); text-align: center; }
.lx-lost__art { position: absolute; inset: 0; color: #5a48d8; }
.lx-lost__copy { position: relative; padding: 32px var(--lx-gutter); }
.lx-lost__code { margin: 0; font-size: clamp(7rem, 30vw, 24rem); font-weight: 900; font-stretch: 125%; line-height: .8; letter-spacing: -.04em; color: #ff6b3d; }
.lx-lost h1 { margin-top: 18px; font-size: clamp(2rem, 5vw, 4rem); font-weight: 800; font-stretch: 112%; }
.lx-lost p:not(.lx-lost__code) { font: italic 1.35rem/1.4 var(--lx-serif); }
.lx-button { display: inline-block; margin-top: 8px; padding: 13px 22px 14px; background: #ff6b3d; color: var(--lx-night) !important; font-weight: 800; text-decoration: none; }
.lx-button:hover { background: var(--lx-glacier); }

/* Footer */
.lx-footer { position: relative; background: var(--lx-night); color: var(--lx-glacier); margin-top: 90px; }
.lx-footer__ridge { position: absolute; inset: auto 0 calc(100% - 1px); width: 100%; height: 90px; }
.lx-footer__ridge path { fill: var(--lx-night); }
.lx-footer__body { display: grid; grid-template-columns: 1fr auto; gap: 18px 40px; align-items: end; max-width: 1320px; margin: 0 auto; padding: 24px var(--lx-gutter) 90px; }
.lx-footer__name { grid-column: 1 / -1; display: flex; align-items: center; gap: clamp(14px, 2.2vw, 34px); margin: 0; font-size: clamp(2.6rem, 9vw, 8rem); font-weight: 900; font-stretch: 125%; line-height: .9; letter-spacing: -.03em; }
.lx-footer__name > span:last-child { width: min-content; }
.lx-footer__portrait { flex: none; position: relative; width: 1.62em; height: 1.62em; padding: .04em; border-radius: 50%; background: conic-gradient(from 210deg, #ff6b3d, #7c5cff, #4aa8ff, #ff6b3d); box-shadow: 0 .06em .2em rgba(0, 0, 0, .35); }
.lx-footer__portrait img { display: block; width: 100%; height: 100%; box-sizing: border-box; border: .035em solid var(--lx-night); border-radius: 50%; object-fit: cover; }
.lx-footer nav ul { display: flex; flex-wrap: wrap; gap: 8px 24px; list-style: none; margin: 0; padding: 0; }
.lx-footer__note { margin: 0; color: #a7afd6; font-size: .95rem; }

@media (prefers-reduced-motion: reduce) {
  .lx *, .lx *::before, .lx *::after { transition: none !important; animation: none !important; }
}

main:has(.lx-lost) + .lx-footer { margin-top: 0; }
main:has(.lx-lost) + .lx-footer .lx-footer__ridge { display: none; }

/* Qui suis-je: the career as a climb, a pin per stage */
.lx-article--about .lx-prose > p:first-child { font-size: 1.28em; line-height: 1.42; font-weight: 500; }
.lx-article--about .lx-prose h3 { position: relative; margin: 0; padding: 26px 0 4px 34px; border-left: 3px solid #ff6b3d; font-size: clamp(1.45rem, 2.6vw, 2.1rem); font-weight: 800; font-stretch: 108%; }
.lx-article--about .lx-prose h3::before { content: ""; position: absolute; left: -12px; top: 34px; width: 21px; height: 21px; border-radius: 50%; border: 5px solid var(--lx-bg); background: #ff6b3d; }
.lx-article--about .lx-prose h3 + p { margin: 0; padding: 0 0 12px 34px; border-left: 3px solid #ff6b3d; }
.lx-article--about .lx-prose h3 + p + p:has(> img) { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0; padding: 4px 0 16px 34px; border-left: 3px solid #ff6b3d; }
.lx-article--about .lx-prose h3 + p + p:has(> img) img { box-sizing: border-box; width: auto; max-width: 100%; height: 52px; margin: 0; padding: 7px 11px; border-radius: 8px; background: #fff; box-shadow: 0 1px 3px rgba(16, 22, 63, .18); object-fit: contain; }

/* Page transition: same-origin navigations only. Browsers without support
   simply load the page. */
@media (prefers-reduced-motion: no-preference) {
  @view-transition { navigation: auto; }
  .lx-header { view-transition-name: lx-header; }
  .lx-band--article { view-transition-name: lx-art; }
  .lx-band--article h1 { view-transition-name: lx-title; }
  ::view-transition-group(lx-header) { z-index: 5; }
  ::view-transition-group(lx-art), ::view-transition-group(lx-title) { animation-duration: .6s; animation-timing-function: cubic-bezier(.65, 0, .2, 1); }
  ::view-transition-group(lx-art) { overflow: clip; }
  ::view-transition-old(lx-art), ::view-transition-new(lx-art) { width: 100%; height: 100%; object-fit: cover; animation-duration: .6s; }
  ::view-transition-image-pair(lx-title) { isolation: auto; }
  ::view-transition-old(lx-title), ::view-transition-new(lx-title) { width: auto; height: 100%; object-fit: contain; object-position: left top; mix-blend-mode: normal; }
  ::view-transition-old(lx-title) { animation: lx-out .14s ease both; }
  ::view-transition-new(lx-title) { animation: lx-fade .3s .34s ease both; }
  ::view-transition-old(root) { animation: lx-out .3s ease both; }
  ::view-transition-new(root) { animation: lx-in .45s .12s ease both; }
  @keyframes lx-out { to { opacity: 0; } }
  @keyframes lx-fade { from { opacity: 0; } }
  @keyframes lx-in { from { opacity: 0; transform: translateY(24px); } }
}

/* Parallax of the section / photo bands, driven by the scroll on the compositor
   (smooth on phones). Browsers without scroll-driven animations use the JS
   fallback in menu-loader.js (mouse only). */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    /* Inset 0: the default (auto) takes html's scroll-padding-top (88 px, 132 px
       with a table of contents) and would start the animation before any scroll. */
    .lx-band--category, .lx-band--photo { view-timeline: --lx-band block; view-timeline-inset: 0; }
    .lx-band--category .lx-band__art, .lx-band--photo .lx-band__art { animation: lx-par-art linear both; animation-timeline: --lx-band; animation-range: exit-crossing 0% exit-crossing 100%; }
    .lx-band--category .lx-band__inner, .lx-band--photo .lx-band__inner { animation: lx-par-inner linear both; animation-timeline: --lx-band; animation-range: exit-crossing 0% exit-crossing 90%; }
  }
}
@keyframes lx-par-art { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(0, 42%, 0) scale(1.17); } }
@keyframes lx-par-inner { from { transform: translate3d(0, 0, 0); opacity: 1; } to { transform: translate3d(0, 30%, 0); opacity: 0; } }

/* Observatoire de l'IA: dashboard page (candidate for leaux-altitude 1.8.0). */
.lx-obs { --obs-0: #8a93b8; --obs-1: #4a2fd0; --obs-2: #0b8577; --obs-3: #c8461d; max-width: 1320px; margin: 0 auto; padding: clamp(28px, 4vw, 56px) var(--lx-gutter) clamp(90px, 10vw, 150px); font-family: var(--lx-display); }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .lx-obs { --obs-0: #7d86b3; --obs-1: #9a85ff; --obs-2: #14c9ac; --obs-3: #ff7a4d; }
}
.lx-obs__updated { display: flex; align-items: center; gap: 10px; margin: 0 0 18px; color: var(--lx-muted); font: 700 .78rem/1.3 var(--lx-display); letter-spacing: .06em; text-transform: uppercase; }
.lx-obs__live { width: 9px; height: 9px; border-radius: 50%; background: var(--obs-2); box-shadow: 0 0 0 0 color-mix(in srgb, var(--obs-2) 60%, transparent); animation: lx-obs-pulse 2.4s infinite; }
@keyframes lx-obs-pulse { 70% { box-shadow: 0 0 0 9px transparent; } 100% { box-shadow: 0 0 0 0 transparent; } }
@media (prefers-reduced-motion: reduce) { .lx-obs__live { animation: none; } }

/* Section accents (light, then dark). --acc fills marks, --acc-ink is the text-safe shade. */
.lx-obs [data-acc="securite"], .lx-obs[data-acc="securite"] { --acc: #d4531f; --acc-ink: #b33f10; }
.lx-obs [data-acc="adoption"] { --acc: #5b3ce0; --acc-ink: #4a2fd0; }
.lx-obs [data-acc="emploi"] { --acc: #0f9a88; --acc-ink: #0a7a6c; }
.lx-obs [data-acc="couts"] { --acc: #1a73d9; --acc-ink: #0b5bb5; }
.lx-obs [data-acc="modeles"] { --acc: #b8358f; --acc-ink: #9a2476; }
.lx-obs [data-acc="economie"] { --acc: #2f8f3a; --acc-ink: #23722c; }
.lx-obs [data-acc="energie"] { --acc: #d18b00; --acc-ink: #8f5e00; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .lx-obs [data-acc="securite"] { --acc: #ff7a4d; --acc-ink: #ff8f68; }
  :root:not([data-theme="light"]) .lx-obs [data-acc="adoption"] { --acc: #9a85ff; --acc-ink: #ad9cff; }
  :root:not([data-theme="light"]) .lx-obs [data-acc="emploi"] { --acc: #14c9ac; --acc-ink: #3fd8bf; }
  :root:not([data-theme="light"]) .lx-obs [data-acc="couts"] { --acc: #45a8ff; --acc-ink: #6cbaff; }
  :root:not([data-theme="light"]) .lx-obs [data-acc="modeles"] { --acc: #f070c8; --acc-ink: #f58fd5; }
  :root:not([data-theme="light"]) .lx-obs [data-acc="economie"] { --acc: #5fd36a; --acc-ink: #7ddd86; }
  :root:not([data-theme="light"]) .lx-obs [data-acc="energie"] { --acc: #ffc53d; --acc-ink: #ffd36a; }
}
.lx-obs .sa { --c: var(--acc); }

/* Compact header: title and lead side by side, key figures overlap the band so they show without scrolling. */
.lx-band--obs .lx-band__inner { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: end; gap: 14px clamp(28px, 4vw, 64px); padding: clamp(22px, 3vw, 40px) var(--lx-gutter) clamp(96px, 9vw, 124px); }
.lx-band--obs .lx-band__rubric { margin: 0; justify-self: start; }
.lx-band--obs .lx-obs__updated { margin: 0; align-self: center; color: inherit; opacity: .8; }
.lx-band--obs h1 { max-width: none; font-size: clamp(2.3rem, 4.4vw, 4rem); white-space: nowrap; }
.lx-band--obs .lx-band__lead { max-width: 44ch; margin: 0; font-size: clamp(1.05rem, 1.45vw, 1.32rem); line-height: 1.3; }
.lx-band--obs .lx-obs__live { background: var(--lx-night); }
.lx-band--obs + .lx-dash > .lx-obs { position: relative; z-index: 2; margin-top: clamp(-84px, -6vw, -48px); padding-top: 0; }
.lx-band--obs + .lx-dash > .lx-obs .lx-obs__kpis { box-shadow: 0 24px 48px -28px rgba(16, 22, 63, .5); }
@media (max-width: 900px) {
  .lx-band--obs .lx-band__inner { grid-template-columns: minmax(0, 1fr); gap: 10px; }
  .lx-band--obs h1 { white-space: normal; }
  .lx-band--obs .lx-obs__updated { order: 3; }
}
/* Key figures */
.lx-obs__kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(10px, 1.2vw, 16px); margin: 0; padding: 0; list-style: none; }
.lx-obs__kpis li { min-width: 0; }
.lx-obs__kpis a { position: relative; isolation: isolate; display: flex; flex-direction: column; height: 100%; box-sizing: border-box; overflow: hidden; padding: clamp(14px, 1.6vw, 20px) clamp(16px, 1.8vw, 22px) clamp(14px, 1.6vw, 18px); border: 2px solid var(--lx-text); background: radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, var(--acc) 13%, transparent), transparent 60%), var(--lx-snow); color: inherit; text-decoration: none; transition: transform .25s cubic-bezier(.2, .7, .2, 1), box-shadow .25s; }
.lx-obs__kpis a::before { content: ""; position: absolute; inset: 0 0 auto; height: 5px; background: var(--acc); }
.lx-obs__kpis a:hover { transform: translateY(-3px); box-shadow: 0 14px 28px -16px color-mix(in srgb, var(--acc) 70%, transparent); }
.lx-obs__kcat { display: flex; align-items: center; gap: 7px; margin-top: 2px; color: var(--lx-muted); font: 800 .68rem/1 var(--lx-display); letter-spacing: .09em; text-transform: uppercase; }
.lx-obs__kcat::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--acc); }
.lx-obs__kpis strong { margin-top: 12px; color: var(--acc-ink); font: 900 clamp(2rem, 3.4vw, 3rem)/1 var(--lx-display); font-stretch: 112%; letter-spacing: -.02em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.lx-obs__klab { position: relative; z-index: 1; max-width: 26ch; margin: 8px 0 14px; font: 600 .95rem/1.3 var(--lx-display); }
.lx-obs__kpis em { position: relative; z-index: 1; display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; margin-top: auto; padding: 4px 10px 4px 8px; border-radius: 999px; background: color-mix(in srgb, var(--acc) 15%, var(--lx-snow)); color: var(--acc-ink); font: 700 .76rem/1.2 var(--lx-display); font-style: normal; font-variant-numeric: tabular-nums; }
.lx-obs__kpis em b { font-size: 1.1em; line-height: 1; }
/* Home teaser: the page's key figures, copied at runtime (menu-loader.js). */
.lx-obs--home { max-width: none; margin: clamp(22px, 2.6vw, 32px) 0 0; padding: 0; }
.lx-obs-home__skel li { min-height: clamp(168px, 15vw, 196px); border: 2px solid var(--lx-line); background: linear-gradient(100deg, transparent 30%, color-mix(in srgb, var(--lx-tint) 9%, transparent) 50%, transparent 70%) 0 0 / 300% 100%, var(--lx-snow); animation: lx-obs-shimmer 1.6s linear infinite; }
@keyframes lx-obs-shimmer { to { background-position: -150% 0, 0 0; } }
.lx-obs--home .lx-obs__updated { margin: 16px 0 0; }
@media (prefers-reduced-motion: reduce) { .lx-obs-home__skel li { animation: none; } }
.lx-obs__spark { position: absolute; right: 0; bottom: 0; z-index: -1; width: 58%; height: 46%; overflow: visible; }
.lx-obs__spark path { fill: none; stroke: var(--acc); stroke-width: 2px; stroke-linejoin: round; vector-effect: non-scaling-stroke; opacity: .85; }
.lx-obs__spark path.is-area { fill: color-mix(in srgb, var(--acc) 16%, transparent); stroke: none; }
@media (max-width: 900px) { .lx-obs__kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { .lx-obs__kpis strong { font-size: 1.9rem; } .lx-obs__klab { font-size: .84rem; } .lx-obs__kpis em { font-size: .7rem; } }

/* Section nav */
.lx-obs__nav { --lx-obs-top: 0px; position: sticky; top: var(--lx-obs-top); z-index: 5; transition: top .35s cubic-bezier(.2, .7, .2, 1); margin: clamp(36px, 5vw, 64px) calc(var(--lx-gutter) * -1) 0; padding: 12px var(--lx-gutter); background: color-mix(in srgb, var(--lx-bg) 92%, transparent); backdrop-filter: blur(8px); border-bottom: 1px solid var(--lx-line); }
/* Follows the headroom header: glued to the top when it hides, under it when it shows (like .lx-toc). */
body:has(.lx-header:not(.is-hidden)) .lx-obs__nav { --lx-obs-top: 68px; }
@media (prefers-reduced-motion: reduce) { .lx-obs__nav { transition: none; } }
.lx-obs__nav ol { display: flex; gap: 8px; margin: 0; padding: 0; list-style: none; overflow-x: auto; scrollbar-width: none; }
.lx-obs__nav a { display: block; padding: 7px 14px; border: 2px solid var(--lx-text); border-radius: 999px; color: inherit; font: 700 .85rem/1 var(--lx-display); text-decoration: none; white-space: nowrap; }
.lx-obs__nav a:hover { background: var(--lx-text); color: var(--lx-bg); }

/* Sections */
.lx-obs__sec { scroll-margin-top: 140px; padding-top: clamp(48px, 6vw, 88px); }
.lx-obs__sec > header { position: relative; display: grid; grid-template-columns: auto 1fr; align-items: baseline; gap: 4px 18px; margin-bottom: clamp(20px, 3vw, 32px); padding-bottom: 18px; border-bottom: 2px solid var(--lx-line); }
.lx-obs__sec > header::after { content: ""; position: absolute; left: 0; bottom: -2px; width: clamp(80px, 12vw, 160px); height: 2px; background: var(--acc, var(--obs-1)); height: 3px; }
.lx-obs__num { color: var(--acc-ink, var(--obs-1)); font: 800 1rem/1 var(--lx-display); font-variant-numeric: tabular-nums; }
.lx-obs__sec h2 { font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 800; font-stretch: 112%; letter-spacing: -.02em; line-height: 1; }
.lx-obs__sec > header p { grid-column: 2; margin: 6px 0 0; color: var(--lx-muted); font: italic 400 clamp(1.08rem, 1.4vw, 1.25rem)/1.35 var(--lx-serif); }
.lx-obs__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(16px, 2vw, 24px); }
@media (max-width: 960px) { .lx-obs__grid { grid-template-columns: minmax(0, 1fr); } }

/* Cards */
.lx-obs__card { display: flex; flex-direction: column; min-width: 0; margin: 0; padding: clamp(18px, 2.4vw, 28px); border: 2px solid var(--lx-text); border-top: 5px solid var(--acc, var(--lx-text)); background: var(--lx-snow); scroll-margin-top: 140px; }
.lx-obs__card.is-wide { grid-column: 1 / -1; }
.lx-obs__card h3 { font-size: 1.18rem; font-weight: 800; line-height: 1.25; }
.lx-obs__take { margin: 8px 0 20px; font: 400 1.08rem/1.45 var(--lx-serif); }
.lx-obs__src { margin: auto 0 0; padding-top: 16px; color: var(--lx-muted); font: 500 .76rem/1.45 var(--lx-display); }
.lx-obs__src a { color: inherit; text-underline-offset: 2px; }
.lx-obs__legend { display: flex; flex-wrap: wrap; gap: 6px 18px; margin: -6px 0 14px; padding: 0; list-style: none; font: 600 .8rem/1.3 var(--lx-display); }
.lx-obs__legend li { display: flex; align-items: center; gap: 7px; }
.lx-obs__legend i { width: 14px; height: 4px; border-radius: 2px; background: var(--c); }

/* Series colors */
.lx-obs .s0 { --c: var(--obs-0); } .lx-obs .s1 { --c: var(--obs-1); } .lx-obs .s2 { --c: var(--obs-2); } .lx-obs .s3 { --c: var(--obs-3); }

/* Plot */
.lx-obs__chart { position: relative; padding: 8px 84px 0 44px; }
.lx-obs__plot { position: relative; height: var(--h, 230px); border-bottom: 1px solid var(--lx-text); }
.lx-obs__plot.is-cols { margin-right: -72px; }
.lx-obs__gy { position: absolute; left: 0; right: 0; height: 0; border-top: 1px solid color-mix(in srgb, var(--lx-line) 75%, transparent); }
.lx-obs__gy b { position: absolute; right: calc(100% + 8px); transform: translateY(-50%); color: var(--lx-muted); font: 600 .72rem/1 var(--lx-display); font-variant-numeric: tabular-nums; white-space: nowrap; }
.lx-obs__plot svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.lx-obs__plot svg { color: var(--c); }
.lx-obs__plot path.is-area { stroke: none; }
.lx-obs__plot path:not(.is-area) { fill: none; stroke: var(--c); stroke-width: 2.5px; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.lx-obs__plot path.is-dash { stroke-dasharray: 3 5; }
.lx-obs__dot { position: absolute; width: 10px; height: 10px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 2px var(--lx-snow); transform: translate(-50%, -50%); }
.lx-obs__end { position: absolute; left: calc(100% + 12px); display: flex; flex-direction: column; transform: translateY(-50%); color: var(--lx-muted); font: 600 .72rem/1.15 var(--lx-display); white-space: nowrap; }
.lx-obs__end small { font-size: 1em; }
.lx-obs__end b { color: var(--lx-text); font-size: 1.15em; font-weight: 800; font-variant-numeric: tabular-nums; }
.lx-obs__xl { position: relative; height: 16px; margin-top: 8px; color: var(--lx-muted); font: 600 .72rem/1 var(--lx-display); }
.lx-obs__xl span { position: absolute; transform: translateX(-50%); white-space: nowrap; }
.lx-obs__cols { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); align-items: end; gap: 2px; }
.lx-obs__cols span { height: calc(var(--v) * 100%); min-height: 2px; border-radius: 3px 3px 0 0; background: color-mix(in srgb, var(--acc) 30%, var(--lx-snow)); outline: none; transition: filter .15s; }
.lx-obs__cols span.is-hi { background: linear-gradient(to top, color-mix(in srgb, var(--acc) 78%, var(--lx-snow)), var(--acc)); }
.lx-obs__cols span.is-part { background: repeating-linear-gradient(135deg, var(--acc) 0 5px, color-mix(in srgb, var(--acc) 35%, transparent) 5px 8px); }
.lx-obs__cols span:hover, .lx-obs__cols span:focus-visible { filter: brightness(1.2) saturate(1.2); }
.lx-obs__pt { position: absolute; width: 11px; height: 11px; border-radius: 50%; background: color-mix(in srgb, var(--acc) 72%, transparent); box-shadow: 0 0 0 2px var(--lx-snow); transform: translate(-50%, -50%); outline: none; }
.lx-obs__pt:hover, .lx-obs__pt:focus-visible { z-index: 3; background: var(--acc); width: 15px; height: 15px; }
.lx-obs__hover { position: absolute; z-index: 6; top: 0; padding: 7px 10px; border-radius: 6px; background: var(--lx-text); color: var(--lx-bg); font: 600 .78rem/1.35 var(--lx-display); white-space: nowrap; pointer-events: none; transform: translateX(-50%); }
.lx-obs__hover b { display: block; margin-bottom: 2px; font-weight: 800; }
.lx-obs__hover i { display: inline-block; width: 8px; height: 8px; margin-right: 6px; border-radius: 50%; background: var(--c); }
.lx-obs__cross { position: absolute; top: 0; bottom: 0; width: 0; border-left: 1px dashed var(--lx-muted); pointer-events: none; }

/* Horizontal bars */
.lx-obs__bars { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; }
.lx-obs__bars li { display: grid; grid-template-columns: minmax(96px, 36%) 1fr; align-items: center; gap: 12px; font: 600 .86rem/1.25 var(--lx-display); }
.lx-obs__bars li > span { min-width: 0; overflow-wrap: anywhere; }
.lx-obs__bars em { display: block; color: var(--lx-muted); font: 500 .74rem/1.3 var(--lx-display); font-style: normal; }
.lx-obs__bars b { display: flex; align-items: center; gap: 8px; font-weight: 800; font-variant-numeric: tabular-nums; white-space: nowrap; }
.lx-obs__bars b i { flex: none; width: calc(var(--v) * (100% - 76px)); min-width: 2px; height: 14px; border-radius: 0 4px 4px 0; background: color-mix(in srgb, var(--acc) 34%, var(--lx-snow)); }
.lx-obs__bars li.is-hi b i { background: linear-gradient(90deg, color-mix(in srgb, var(--acc) 70%, var(--lx-snow)), var(--acc)); }
.lx-obs__bars li.is-proj b i { background: repeating-linear-gradient(135deg, var(--obs-0) 0 5px, color-mix(in srgb, var(--obs-0) 35%, transparent) 5px 8px); }
.lx-obs__bars li.is-gap { color: var(--lx-muted); }

.lx-obs__bars.is-div li.is-pos b i { background: var(--acc); }
.lx-obs__bars.is-div li.is-neg b i { background: var(--obs-3); }
/* Mini stats, pending, data tables */
.lx-obs__mini { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px; background: var(--lx-line); border: 2px solid var(--lx-line); }
.lx-obs__mini div { padding: 16px; background: var(--lx-snow); }
.lx-obs__mini strong { display: block; color: var(--acc-ink); font: 900 clamp(1.7rem, 3vw, 2.3rem)/1 var(--lx-display); font-variant-numeric: tabular-nums; }
.lx-obs__mini span { display: block; margin-top: 6px; color: var(--lx-muted); font: 600 .76rem/1.35 var(--lx-display); }
.lx-obs__pending { display: grid; place-items: center; min-height: 200px; padding: 20px; border: 2px dashed var(--lx-line); color: var(--lx-muted); font: 600 .9rem/1.4 var(--lx-display); text-align: center; }
.lx-obs__data { min-width: 0; max-width: 100%; margin-top: 12px; font-size: .82rem; }
.lx-obs__data td:first-child { white-space: normal; min-width: 9em; }
.lx-obs__data summary { display: inline-flex; cursor: pointer; color: var(--lx-text); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
.lx-obs__scroll { max-width: 100%; max-height: 280px; margin-top: 10px; overflow: auto; border: 1px solid var(--lx-line); }
.lx-obs__data table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.lx-obs__data th, .lx-obs__data td { padding: 6px 10px; border-bottom: 1px solid var(--lx-line); text-align: left; white-space: nowrap; }
.lx-obs__data th { position: sticky; top: 0; background: var(--lx-snow); }

/* Method */
.lx-obs__prose { max-width: 72ch; font: 400 1.12rem/1.6 var(--lx-serif); }
.lx-obs__prose li { margin-bottom: .6em; }
.lx-obs__prose strong { font-family: var(--lx-display); font-size: .92em; }

@media (max-width: 520px) {
  .lx-obs__chart { padding-left: 38px; padding-right: 64px; }
  .lx-obs__plot.is-cols { margin-right: -56px; }
  .lx-obs__end { left: calc(100% + 8px); font-size: .66rem; }
  .lx-obs__end small { display: none; }
  .lx-obs__bars li { grid-template-columns: minmax(0, 1fr); gap: 4px; }
}

/* Scroll reveal (only when JS opted in and motion is allowed): cards fade up, lines draw left to right, bars grow. */
@media (prefers-reduced-motion: no-preference) {
  .lx-obs-anim .lx-obs__card, .lx-obs-anim .lx-obs__kpis li { opacity: 0; transform: translateY(14px); transition: opacity .6s ease, transform .6s cubic-bezier(.2, .7, .2, 1); }
  .lx-obs-anim .lx-obs__kpis li:nth-child(2) { transition-delay: .06s; } .lx-obs-anim .lx-obs__kpis li:nth-child(3) { transition-delay: .12s; }
  .lx-obs-anim .lx-obs__kpis li:nth-child(4) { transition-delay: .18s; } .lx-obs-anim .lx-obs__kpis li:nth-child(5) { transition-delay: .24s; } .lx-obs-anim .lx-obs__kpis li:nth-child(6) { transition-delay: .3s; }
  .lx-obs-anim .is-in .lx-obs__card, .lx-obs-anim .lx-obs__card.is-in, .lx-obs-anim .is-in > li { opacity: 1; transform: none; }
  .lx-obs-anim .lx-obs__plot svg, .lx-obs-anim .lx-obs__spark { clip-path: inset(-12px 100% -12px -12px); transition: clip-path 1.5s cubic-bezier(.45, .05, .25, 1) .25s; }
  .lx-obs-anim .is-in .lx-obs__plot svg, .lx-obs-anim .is-in .lx-obs__spark { clip-path: inset(-12px -12px -12px -12px); }
  .lx-obs-anim .lx-obs__dot, .lx-obs-anim .lx-obs__end { opacity: 0; transition: opacity .5s ease 1.5s; }
  .lx-obs-anim .is-in .lx-obs__dot, .lx-obs-anim .is-in .lx-obs__end { opacity: 1; }
  .lx-obs-anim .lx-obs__cols span { transform: scaleY(0); transform-origin: 50% 100%; transition: transform .7s cubic-bezier(.2, .7, .2, 1) calc(.2s + var(--i) * 18ms), filter .15s; }
  .lx-obs-anim .is-in .lx-obs__cols span { transform: none; }
  .lx-obs-anim .lx-obs__bars b i { transform: scaleX(0); transform-origin: 0 50%; transition: transform .9s cubic-bezier(.2, .7, .2, 1) calc(.2s + var(--i) * 70ms); }
  .lx-obs-anim .is-in .lx-obs__bars b i { transform: none; }
  .lx-obs-anim .lx-obs__pt { opacity: 0; scale: .3; transition: opacity .4s ease calc(.2s + var(--i) * 16ms), scale .4s cubic-bezier(.2, .7, .3, 1.4) calc(.2s + var(--i) * 16ms); }
  .lx-obs-anim .is-in .lx-obs__pt { opacity: 1; scale: 1; }
}
`, we = `// Leaux Altitude runtime, uploaded as theme-assets/leaux-altitude-menu.js.
// Menus, burger, the hero ridgelines, the trail, the reading climb and
// related posts. Every part fails silently: the static page stays usable.
(function () {
  "use strict";
  var meta = document.querySelector('meta[name="x-cms-base"]');
  var BASE = (meta && meta.getAttribute("content")) || "/";
  if (BASE.charAt(BASE.length - 1) !== "/") BASE += "/";
  function withBase(url) {
    if (!url || BASE === "/" || /^([a-z][a-z0-9+.-]*:|\\/\\/|#)/i.test(url) || url.indexOf(BASE) === 0) return url;
    return BASE + url.replace(/^\\//, "");
  }
  function pretty(url) { return url && url.replace(/(^|\\/)index\\.html(?=$|[?#])/, "$1"); }
  var here = pretty(location.pathname);
  var lang = document.documentElement.lang;
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var data = function (path) {
    return fetch(withBase(path), { credentials: "omit" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    });
  };

  /* Menus */
  function render(items) {
    var ul = document.createElement("ul");
    items.forEach(function (item) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = withBase(pretty(item.href));
      a.textContent = (item.labels && item.labels[lang]) || item.label;
      if (pretty(a.pathname) === here && !a.hash) a.setAttribute("aria-current", "page");
      li.appendChild(a);
      if (item.children && item.children.length) li.appendChild(render(item.children));
      ul.appendChild(li);
    });
    return ul;
  }
  function fill(menu) {
    ["header", "footer"].forEach(function (slot) {
      var host = document.querySelector('[data-cms-menu="' + slot + '"]');
      if (!host || !Array.isArray(menu[slot])) return;
      var old = host.querySelector("ul");
      var next = render(menu[slot]);
      if (old) host.replaceChild(next, old);
      else host.appendChild(next);
    });
  }
  function wireBurger() {
    var button = document.querySelector("[data-lx-burger]");
    var nav = document.getElementById("lx-nav");
    if (!button || !nav) return;
    function set(open) {
      button.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      document.documentElement.style.overflow = open ? "hidden" : "";
    }
    button.addEventListener("click", function () { set(button.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  }

  /* Hero ridgelines: one terrain drawn line by line, far to near. The far
     lines go on the back canvas, the near ones on the front canvas, so the
     mountains pass in front of the title. */
  function noiseMaker() {
    var size = 256, table = new Float32Array(size * size), i, seed = 20261031;
    for (i = 0; i < table.length; i++) {
      seed = (seed * 1664525 + 1013904223) | 0;
      table[i] = (seed >>> 8) / 16777216;
    }
    function at(x, y) { return table[((y & 255) << 8) | (x & 255)]; }
    return function (x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi;
      u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
      var a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
      return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v;
    };
  }
  function ridgelines(hero) {
    var back = hero.querySelector("[data-lx-back]");
    var front = hero.querySelector("[data-lx-front]");
    if (!back || !front || !back.getContext) return;
    var bctx = back.getContext("2d"), fctx = front.getContext("2d");
    if (!bctx || !fctx) return;
    var noise = noiseMaker();
    var W = 0, H = 0, horizon = .56, lines = 44, cut = 24, samples = 150;
    var far = [91, 61, 245], mid = [214, 76, 170], near = [255, 107, 61];
    var pointer = { x: -9, y: -9, sx: -9, sy: -9 };
    var start = performance.now(), visible = true, raf = 0;

    function size() {
      var ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      W = hero.clientWidth; H = hero.clientHeight;
      [back, front].forEach(function (c) { c.width = W * ratio; c.height = H * ratio; });
      bctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      fctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      // The ridges start just above the foot of the title, wherever it sits.
      var name = hero.querySelector(".lx-hero__name");
      if (name && H) horizon = Math.min(.7, Math.max(.3, (name.getBoundingClientRect().bottom - hero.getBoundingClientRect().top) / H - .03));
    }
    function ridged(x, z) {
      var n = noise(x, z);
      n = 1 - Math.abs(2 * n - 1);
      return n * n;
    }
    function height(x, z) {
      return ridged(x * 1.5 + 7, z * 1.1) * .62 + ridged(x * 3.6 + 2, z * 2.3) * .28 + noise(x * 9, z * 6) * .1;
    }
    function color(d, alpha) {
      var a = d < .55 ? far : mid, b = d < .55 ? mid : near, t = d < .55 ? d / .55 : (d - .55) / .45;
      return "rgba(" + Math.round(a[0] + (b[0] - a[0]) * t) + "," + Math.round(a[1] + (b[1] - a[1]) * t) + "," + Math.round(a[2] + (b[2] - a[2]) * t) + "," + alpha + ")";
    }
    function fillFor(d) {
      var k = Math.pow(d, 2.4);
      return "rgb(" + Math.round(16 + 92 * k) + "," + Math.round(22 + 14 * k) + "," + Math.round(63 + 66 * k) + ")";
    }
    function draw(now) {
      var t = (now - start) / 1000;
      var rise = calm ? 1 : Math.min(1, t / 1.8);
      rise = 1 - Math.pow(1 - rise, 3);
      var travel = (calm ? 0 : t * .05) + (window.scrollY || 0) * .0009;
      pointer.sx += (pointer.x - pointer.sx) * .08;
      pointer.sy += (pointer.y - pointer.sy) * .08;
      bctx.clearRect(0, 0, W, H);
      fctx.clearRect(0, 0, W, H);
      var i, s;
      for (i = 0; i < lines; i++) {
        var ctx = i < cut ? bctx : fctx;
        var d = i / (lines - 1);
        var base = H * (horizon + (1.1 - horizon) * Math.pow(d, 1.25));
        var amp = H * (.1 + .34 * d) * rise;
        var z = d * 2.6 - travel;
        ctx.beginPath();
        ctx.moveTo(-2, H + 2);
        for (s = 0; s <= samples; s++) {
          var u = s / samples, x = (u - .5) * (1 + d * .7);
          var edge = .55 + .45 * Math.sin(Math.PI * u);
          var dx = u - pointer.sx, dy = d - pointer.sy;
          var bump = Math.exp(-(dx * dx * 40 + dy * dy * 14)) * .22;
          ctx.lineTo(u * (W + 4) - 2, base - amp * (height(x * 2.4 + 5, z) * edge + bump));
        }
        ctx.lineTo(W + 2, H + 2);
        ctx.closePath();
        ctx.fillStyle = fillFor(d);
        ctx.fill();
        ctx.lineWidth = .7 + d * 1.1;
        ctx.strokeStyle = color(d, .4 + d * .6);
        ctx.stroke();
      }
    }
    function loop(now) {
      raf = 0;
      if (!visible) return;
      draw(now);
      if (!document.hidden) raf = requestAnimationFrame(loop);
    }
    function kick() { if (!raf && visible) raf = requestAnimationFrame(loop); }
    size();
    hero.classList.add("is-live");
    if (calm) {
      start = performance.now() - 4000;
      draw(performance.now());
      var still = function () { size(); draw(performance.now()); };
      window.addEventListener("resize", still);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(still);
      return;
    }
    window.addEventListener("resize", size);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
    hero.addEventListener("pointermove", function (e) {
      var box = hero.getBoundingClientRect();
      pointer.x = (e.clientX - box.left) / box.width;
      pointer.y = Math.pow(Math.max(0, ((e.clientY - box.top) / box.height - horizon) / (1.1 - horizon)), 1 / 1.25);
    });
    hero.addEventListener("pointerleave", function () { pointer.x = pointer.y = -9; });
    document.addEventListener("visibilitychange", kick);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; kick(); }).observe(hero);
    }
    kick();
  }

  /* The trail between the pins, drawn as the reader scrolls down. */
  function trail(host) {
    var pins = host.querySelectorAll(".lx-way__pin");
    if (pins.length < 2) return;
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    var path = document.createElementNS(ns, "path");
    svg.setAttribute("class", "lx-trail__path");
    svg.setAttribute("aria-hidden", "true");
    svg.appendChild(path);
    host.insertBefore(svg, host.firstChild);
    var length = 0, reached = 0;
    function layout() {
      var box = host.getBoundingClientRect(), d = "", last = null;
      for (var i = 0; i < pins.length; i++) {
        var p = pins[i].getBoundingClientRect();
        var x = p.left + p.width / 2 - box.left, y = p.top + p.height / 2 - box.top;
        if (!last) d = "M" + x + " " + y;
        else {
          // An S between two stages, roughened like a recorded GPS track.
          var wide = Math.abs(x - last.x) > 80;
          for (var k = 1; k <= 40; k++) {
            var t = k / 40, e = t * t * (3 - 2 * t), hump = Math.sin(Math.PI * t);
            var px = last.x + (x - last.x) * e + hump * (wide ? 0 : (i % 2 ? 16 : -16));
            var py = last.y + (y - last.y) * t;
            px += hump * (Math.sin(t * 19 + i * 2) * 7 + Math.sin(t * 47 + i * 5) * 3);
            py += hump * Math.sin(t * 31 + i) * (wide ? 6 : 2);
            d += "L" + px.toFixed(1) + " " + py.toFixed(1);
          }
        }
        last = { x: x, y: y };
      }
      path.setAttribute("d", d);
      length = path.getTotalLength();
      path.style.strokeDasharray = length + " " + length;
      update();
    }
    function update() {
      var box = host.getBoundingClientRect();
      var done = calm ? 1 : Math.min(1, Math.max(0, (innerHeight * .72 - box.top) / box.height));
      reached = Math.max(reached, done);
      path.style.strokeDashoffset = String(length * (1 - reached));
    }
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("load", layout);
    layout();
  }

  /* The reading climb: a dot walks the post's elevation profile. */
  function climb(host) {
    var prose = document.querySelector("[data-lx-prose]");
    var done = host.querySelector(".lx-climb__done");
    var dot = host.querySelector(".lx-climb__dot");
    if (!prose || !done || !dot) return;
    host.hidden = false;
    var length = done.getTotalLength();
    done.style.strokeDasharray = length + " " + length;
    function update() {
      var box = prose.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (innerHeight - box.top - 120) / (box.height)));
      done.style.strokeDashoffset = String(length * (1 - p));
      var at = done.getPointAtLength(length * p);
      dot.style.transform = "translate(" + (at.x / 1600) * host.clientWidth + "px," + at.y + "px)";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* Related posts: same section first, then the newest. */
  function related(host) {
    var list = host.querySelector(".lx-related__list");
    data("/data/posts.json").then(function (res) {
      var current = host.getAttribute("data-current"), term = host.getAttribute("data-term");
      var posts = (res.posts || []).filter(function (p) { return p.type === "post" && p.id !== current; });
      var picks = posts.filter(function (p) { return term && p.primaryTermId === term; }).concat(posts.filter(function (p) { return !term || p.primaryTermId !== term; })).slice(0, 3);
      if (!picks.length) return;
      picks.forEach(function (p) {
        var a = document.createElement("a");
        a.href = withBase("/" + p.url);
        var small = document.createElement("small");
        small.textContent = (p.category && p.category.name) || p.dateLabel || "";
        a.appendChild(small);
        a.appendChild(document.createTextNode(p.title));
        list.appendChild(a);
      });
      host.hidden = false;
    }).catch(function () {});
  }

  /* Section pages and photo headers: the map (or photo) drifts slower than the page and the title sinks
     behind the ridge edge, as if they sat at different depths. */
  function parallax(band) {
    var art = band.querySelector(".lx-band__art");
    var inner = band.querySelector(".lx-band__inner");
    if (!art || !inner) return;
    var queued = false;
    function apply() {
      queued = false;
      var box = band.getBoundingClientRect();
      var top = band.offsetTop;
      var moved = Math.max(0, (window.scrollY || 0) - top + 68);
      if (box.bottom < 0) return;
      art.style.transform = "translate3d(0," + (moved * .42).toFixed(1) + "px,0) scale(" + (1 + moved * .00022).toFixed(4) + ")";
      inner.style.transform = "translate3d(0," + (moved * .2).toFixed(1) + "px,0)";
      inner.style.opacity = String(Math.max(0, 1 - moved / (box.height * .95)).toFixed(3));
    }
    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(apply);
    }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    apply();
  }

  /* Header: slides away when reading down, comes back as soon as the
     reader scrolls up (headroom pattern). Stays put near the top of the
     page, while the mobile menu is open and while it holds keyboard focus. */
  function autoHide(header) {
    var nav = document.getElementById("lx-nav");
    var last = Math.max(0, window.scrollY || 0);
    var hidden = false, queued = false;
    function set(next) {
      if (next === hidden) return;
      hidden = next;
      header.classList.toggle("is-hidden", next);
    }
    function apply() {
      queued = false;
      var y = Math.max(0, window.scrollY || 0);
      var delta = y - last;
      var pinned = (nav && nav.classList.contains("is-open")) || header.querySelector(":focus-visible");
      if (pinned || y < 100) {
        set(false);
        last = y;
        return;
      }
      if (delta > 12) { set(true); last = y; }
      else if (delta < -8) { set(false); last = y; }
    }
    window.addEventListener("scroll", function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(apply);
    }, { passive: true });
    header.addEventListener("focusin", function () { set(false); });
  }

  /* Table of contents: highlights the section being read and, on narrow
     screens, becomes a sticky bar that shows it and opens on tap. */
  function toc(nav) {
    var box = nav.querySelector("details");
    var now = nav.querySelector("[data-lx-toc-now]");
    var links = nav.querySelectorAll(".lx-toc__list a");
    var prose = document.querySelector("[data-lx-prose]");
    var heads = [], labels = [];
    for (var i = 0; i < links.length; i++) {
      var h = document.getElementById(decodeURIComponent(links[i].hash.slice(1)));
      if (!h) continue;
      heads.push({ el: h, link: links[i] });
      labels.push(links[i].lastChild.textContent);
    }
    if (!heads.length || !box) return;
    var idle = now.textContent;
    var wide = window.matchMedia("(min-width: 1200px)");
    var current = -1, queued = false;
    nav.classList.add("is-live");
    function mode() {
      box.open = wide.matches;
    }
    function apply() {
      queued = false;
      var line = innerHeight * .3, k = -1;
      for (var i = 0; i < heads.length; i++) if (heads[i].el.getBoundingClientRect().top <= line) k = i;
      if (k !== current) {
        if (current >= 0) heads[current].link.removeAttribute("aria-current");
        if (k >= 0) heads[k].link.setAttribute("aria-current", "true");
        current = k;
        now.textContent = k >= 0 ? labels[k] : idle;
        // Keep the active entry visible when the rail scrolls.
        if (k >= 0 && wide.matches) {
          var a = heads[k].link, top = a.offsetTop, view = nav.scrollTop;
          if (top < view || top > view + nav.clientHeight - 40) nav.scrollTop = top - 40;
        }
      }
      if (prose) {
        var r = prose.getBoundingClientRect();
        var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
        nav.style.setProperty("--lx-p", p.toFixed(3));
      }
    }
    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(apply);
    }
    function close() {
      if (!wide.matches && box.open) box.open = false;
    }
    // A choice in the list closes the drop-down; the browser follows the anchor.
    nav.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest(".lx-toc__list a")) close();
    });
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !wide.matches && box.open) {
        box.open = false;
        nav.querySelector("summary").focus();
      }
    });
    // On wide screens the list is always open.
    box.addEventListener("toggle", function () {
      if (wide.matches && !box.open) box.open = true;
    });
    if (wide.addEventListener) wide.addEventListener("change", mode);
    mode();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    apply();
  }

  /* Page transition: the clicked post's map grows into the article header.
     The article side is named in the CSS, the head script names the card
     when coming back. Here we name the card we are leaving from. */
  function wireTransition() {
    window.addEventListener("pageswap", function (e) {
      if (!e.viewTransition || !e.activation || !e.activation.entry) return;
      if (window.lxVtName && window.lxVtPair) window.lxVtName(window.lxVtPair(new URL(e.activation.entry.url).pathname));
    });
  }

  function start() {
    wireTransition();
    wireBurger();
    var header = document.querySelector(".lx-header");
    if (header) try { autoHide(header); } catch (e) {}
    data("/data/menu.json").then(fill).catch(function () {});
    var hero = document.querySelector("[data-lx-hero]");
    if (hero) try { ridgelines(hero); } catch (e) {}
    var trailHost = document.querySelector("[data-lx-trail]");
    if (trailHost) try { trail(trailHost); } catch (e) {}
    var climbHost = document.querySelector("[data-lx-climb]");
    if (climbHost) try { climb(climbHost); } catch (e) {}
    // Parallax: CSS scroll-driven animations when supported (smooth on phones,
    // they run off the main thread); otherwise JS, but only with a mouse —
    // on touch screens JS lags one frame behind the finger, so no parallax.
    var band = document.querySelector(".lx-band--category, .lx-band--photo");
    var cssParallax = window.CSS && CSS.supports && CSS.supports("animation-timeline: view()");
    var touch = window.matchMedia && matchMedia("(pointer: coarse)").matches;
    if (band && !calm && !cssParallax && !touch) try { parallax(band); } catch (e) {}
    var tocNav = document.querySelector("[data-lx-toc]");
    if (tocNav) try { toc(tocNav); } catch (e) {}
    var relatedHost = document.querySelector("[data-lx-related]");
    if (relatedHost) related(relatedHost);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

/* Observatoire: hover/focus tooltips (progressive enhancement; charts read fine without it). */
(function () {
  /* Scroll reveal + KPI count-up. The class is set first so nothing is hidden when JS is off. */
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.querySelector(".lx-obs");
  if (!root) return;
  window.lxObsReady = true;
  var io = null;
  if ("IntersectionObserver" in window && !reduce) {
    document.documentElement.classList.add("lx-obs-anim");
    var countUp = function (el) {
      var txt = el.textContent, m = txt.match(/\\d[\\d\\u00a0\\u202f ]*(?:,\\d+)?/);
      if (!m) return;
      var raw = m[0], dec = (raw.split(",")[1] || "").length, target = parseFloat(raw.replace(/[\\s\\u00a0\\u202f]/g, "").replace(",", "."));
      var fmt = function (v) {
        var s = v.toFixed(dec).split("."), int = s[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, "\\u00a0");
        return txt.replace(raw, int + (dec ? "," + s[1] : ""));
      };
      var t0 = null, dur = 1100;
      var step = function (t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = k < 1 ? fmt(target * e) : txt;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        en.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .15 });
    root.querySelectorAll(".lx-obs__card, .lx-obs__kpis").forEach(function (el) { io.observe(el); });
  }

  /* Home teaser: copy the key figures and the update date from the published page, links pointing to its sections. */
  var home = document.querySelector("[data-lx-obs-home]");
  if (home && window.fetch && window.DOMParser) {
    var page = home.closest("section").querySelector(".lx-shelf__all").href.split("#")[0];
    var drop = function () { var s = home.querySelector(".lx-obs-home__skel"); if (s) s.remove(); };
    var load = function () {
      fetch(page, { credentials: "same-origin" }).then(function (r) { if (!r.ok) throw r.status; return r.text(); }).then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html"), kpis = doc.querySelector(".lx-obs__kpis");
        if (!kpis) return drop();
        kpis.querySelectorAll("a[href^='#']").forEach(function (a) { a.setAttribute("href", page + a.getAttribute("href")); });
        var ul = document.importNode(kpis, true), upd = doc.querySelector(".lx-obs__updated");
        home.replaceChildren(ul);
        if (upd) home.appendChild(document.importNode(upd, true));
        if (io) io.observe(ul);
      }).catch(drop);
    };
    if ("IntersectionObserver" in window) {
      var near = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { near.disconnect(); load(); } }, { rootMargin: "900px 0px" });
      near.observe(home);
    } else load();
  } else if (home) home.replaceChildren();

  function place(tip, plot, x) {
    tip.hidden = false;
    var w = plot.clientWidth, half = tip.offsetWidth / 2;
    tip.style.left = Math.max(half - 40, Math.min(w - half + 70, x)) + "px";
  }
  document.querySelectorAll("[data-lx-obs]").forEach(function (chart) {
    var series = JSON.parse(chart.getAttribute("data-lx-obs"));
    var plot = chart.querySelector(".lx-obs__plot"), tip = plot.querySelector(".lx-obs__hover");
    var cross = document.createElement("div");
    cross.className = "lx-obs__cross"; cross.hidden = true; plot.appendChild(cross);
    function show(px) {
      var rect = plot.getBoundingClientRect(), xp = (px - rect.left) / rect.width * 100, rows = [], at = null, label = "";
      series.forEach(function (s) {
        var best = null;
        s.p.forEach(function (p) { if (!best || Math.abs(p[0] - xp) < Math.abs(best[0] - xp)) best = p; });
        if (best && Math.abs(best[0] - xp) < 6) {
          if (at === null || Math.abs(best[0] - xp) < Math.abs(at - xp)) { at = best[0]; label = best[2]; }
          rows.push('<span class="' + s.c + '"><i></i>' + (series.length > 1 ? s.n + " : " : "") + best[3] + "</span>");
        }
      });
      if (at === null) return hide();
      tip.innerHTML = "<b>" + label + "</b>" + rows.join("<br>");
      cross.hidden = false; cross.style.left = at + "%";
      place(tip, plot, at / 100 * rect.width);
    }
    function hide() { tip.hidden = true; cross.hidden = true; }
    plot.addEventListener("pointermove", function (e) { show(e.clientX); });
    plot.addEventListener("pointerleave", hide);
  });
  document.querySelectorAll(".lx-obs__plot").forEach(function (plot) {
    var tip = plot.querySelector(".lx-obs__hover");
    plot.querySelectorAll("[data-tip]").forEach(function (el) {
      function on() {
        var r = el.getBoundingClientRect(), pr = plot.getBoundingClientRect();
        tip.textContent = el.getAttribute("data-tip");
        place(tip, plot, r.left - pr.left + r.width / 2);
        tip.style.top = Math.max(0, r.top - pr.top - 44) + "px";
      }
      function off() { tip.hidden = true; tip.style.top = ""; }
      el.addEventListener("pointerenter", on); el.addEventListener("focus", on);
      el.addEventListener("pointerleave", off); el.addEventListener("blur", off);
    });
  });
})();

/* 3D photos (Agent3D). The post body holds only <figure class="lx-3d" data-3d-src data-3d-runtime
   data-3d-aspect><img></figure> (AgentCMS sanitizes bodies and drops unknown elements such as
   <agent3d-scene>). When a figure comes within 600 px of the viewport, the player module is loaded
   (once) and an <agent3d-scene> is created around the image, which becomes its poster: a post with
   many 3D photos only downloads the ones the reader reaches. */
(function () {
  var figs = document.querySelectorAll("figure.lx-3d[data-3d-src]");
  if (!figs.length) return;
  var player = false;
  function start(fig) {
    var img = fig.querySelector("img"), runtime = fig.getAttribute("data-3d-runtime");
    if (!player && runtime) {
      player = true;
      var s = document.createElement("script");
      s.type = "module"; s.src = runtime;
      document.head.appendChild(s);
    }
    var el = document.createElement("agent3d-scene");
    el.setAttribute("aspect", fig.getAttribute("data-3d-aspect") || "16:9");
    el.setAttribute("role", "img");
    if (img) { el.setAttribute("aria-label", img.alt); img.setAttribute("slot", "poster"); }
    fig.insertBefore(el, img || null);
    if (img) el.appendChild(img);
    el.setAttribute("src", fig.getAttribute("data-3d-src"));
    fig.removeAttribute("data-3d-src");
  }
  /* iOS Safari only sends device tilt after DeviceOrientationEvent.requestPermission(), called from
     a tap (the player listens but never asks). A chip on each 3D photo asks once; once granted in this
     tab session, the first tap anywhere renews it silently on the next pages. */
  var DOE = window.DeviceOrientationEvent;
  // Desktop Chrome exposes requestPermission too: only touch screens get the chip.
  if (DOE && typeof DOE.requestPermission === "function" && window.matchMedia && matchMedia("(pointer: coarse)").matches) {
    var granted = false, KEY = "lx3dTilt";
    var done = function () { granted = true; try { sessionStorage.setItem(KEY, "1"); } catch (e) {} document.querySelectorAll(".lx-3d__tilt").forEach(function (b) { b.remove(); }); };
    var ask = function () { return DOE.requestPermission().then(function (st) { if (st === "granted") done(); }).catch(function () {}); };
    var remembered = false;
    try { remembered = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
    if (remembered) document.addEventListener("touchend", function once() { document.removeEventListener("touchend", once); ask(); }, { passive: true });
    figs.forEach(function (fig) {
      if (remembered) return;
      var b = document.createElement("button");
      b.type = "button"; b.className = "lx-3d__tilt";
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2" transform="rotate(-14 12 12)"/><path d="M3 9a9 9 0 0 0 0 6M21 9a9 9 0 0 1 0 6"/></svg>Bouger avec le téléphone';
      b.addEventListener("click", function (e) { e.stopPropagation(); if (!granted) ask(); });
      fig.appendChild(b);
    });
  }
  if (!("IntersectionObserver" in window)) { figs.forEach(start); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); start(en.target); } });
  }, { rootMargin: "600px 0px" });
  figs.forEach(function (f) { io.observe(f); });
})();

/* 3D post header ("header-3d" field): on landscape screens ≥ 768 px, once the page has loaded, the
   header photo becomes the poster of an Agent3D scene (scene-wide.json for very wide headers, where
   the photo is framed larger so no edge shows). Phones in portrait keep the photo. */
(function () {
  var box = document.querySelector(".lx-band__photo[data-3d-dir]");
  if (!box || !window.matchMedia || !matchMedia("(orientation: landscape) and (min-width: 768px)").matches) return;
  function start() {
    var img = box.querySelector("img"), r = box.getBoundingClientRect();
    var dir = box.getAttribute("data-3d-dir"), runtime = box.getAttribute("data-3d-runtime");
    if (runtime) { var s = document.createElement("script"); s.type = "module"; s.src = runtime; document.head.appendChild(s); }
    var el = document.createElement("agent3d-scene");
    el.setAttribute("role", "presentation");
    if (img) { img.setAttribute("slot", "poster"); }
    box.insertBefore(el, img || null);
    if (img) el.appendChild(img);
    el.setAttribute("src", dir + (r.width / Math.max(1, r.height) > 1.95 ? "scene-wide.json" : "scene.json"));
  }
  var later = function () { if (window.requestIdleCallback) requestIdleCallback(start, { timeout: 1500 }); else setTimeout(start, 200); };
  if (document.readyState === "complete") later(); else window.addEventListener("load", later, { once: true });
})();

/* Scroll story ("scroll-story" field, .lx-prose[data-story]). Each run of consecutive images
   (figure.lx-3d or a paragraph holding only an image) becomes a tall section with a sticky
   full-screen stage: while it is pinned, the image grows from the column width to full screen,
   the next images of the run slide over it one by one, then the last one shrinks back and the
   text goes on. Images whose shape is far from the screen's are shown whole on a blurred copy
   of themselves instead of being cropped. Off with reduced motion: the post stays as written. */
(function () {
  var prose = document.querySelector(".lx-prose[data-story]");
  if (!prose || !window.requestAnimationFrame) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function isMedia(n) {
    if (n.nodeType !== 1) return false;
    if (n.matches("figure.lx-3d")) return true;
    return n.tagName === "P" && n.children.length === 1 && n.firstElementChild.tagName === "IMG" && !n.textContent.trim();
  }
  var groups = [], cur = null;
  [].slice.call(prose.childNodes).forEach(function (n) {
    if (n.nodeType === 3 && !n.textContent.trim()) return;
    if (isMedia(n)) { if (!cur) { cur = []; groups.push(cur); } cur.push(n); } else cur = null;
  });
  if (!groups.length) return;
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var ease = function (v) { return v < .5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2; };
  var vw = 0, vh = 0, colW = 0;
  var stories = groups.map(function (group) {
    var sec = document.createElement("div"); sec.className = "lx-story";
    var stage = document.createElement("div"); stage.className = "lx-story__stage";
    sec.appendChild(stage);
    prose.insertBefore(sec, group[0]);
    var items = group.map(function (node) {
      var img = node.tagName === "P" ? node.firstElementChild : node.querySelector("img"), aspect = 0, live = null;
      if (node.tagName === "P") {
        aspect = (+img.getAttribute("width") / +img.getAttribute("height")) || (img.naturalWidth / img.naturalHeight) || 1.5;
        node.remove();
      } else {
        var m = /([\\d.]+)\\s*[:/]\\s*([\\d.]+)/.exec(node.getAttribute("data-3d-aspect") || node.style.aspectRatio || "");
        aspect = m ? +m[1] / +m[2] : 1.5;
        node.style.aspectRatio = "";
        live = node; live.classList.add("lx-story__live");
      }
      var item = document.createElement("div"); item.className = "lx-story__item";
      // The still image carries every zoom / slide transform. A 3D scene is never transformed
      // (the player sizes its canvas from its on-screen box): it fades in over the still once
      // the image is settled full screen.
      var still = document.createElement("div"); still.className = "lx-story__media lx-story__still";
      var copy = document.createElement("img"); copy.src = img.getAttribute("src"); copy.alt = img.alt; copy.decoding = "async";
      if (live) copy.setAttribute("aria-hidden", "true"), copy.alt = "";
      still.appendChild(live ? copy : img);
      item.style.setProperty("--bg", "url(\\"" + copy.src + "\\")");
      item.appendChild(still);
      if (live) item.appendChild(live);
      stage.appendChild(item);
      return { item: item, still: still, live: live, aspect: aspect, s0: 1 };
    });
    return { sec: sec, stage: stage, items: items, D: 0, E: 0, H: 0, X: 0 };
  });
  function layout() {
    vw = document.documentElement.clientWidth; vh = window.innerHeight;
    var cs = getComputedStyle(prose);
    colW = prose.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var A = vw / vh;
    stories.forEach(function (st) {
      st.items.forEach(function (it) {
        var a = it.aspect, contain = A / a > 1.7 || a / A > 1.7, w, h;
        if (contain) { if (a > A) { w = vw; h = vw / a; } else { h = vh; w = vh * a; } }
        else { if (a > A) { h = vh; w = vh * a; } else { w = vw; h = vw / a; } }
        it.item.setAttribute("data-fit", contain ? "contain" : "cover");
        [it.still, it.live].forEach(function (el) {
          if (!el) return;
          var ms = el.style;
          ms.width = w + "px"; ms.height = h + "px"; ms.left = (vw - w) / 2 + "px"; ms.top = (vh - h) / 2 + "px";
        });
        it.s0 = Math.min(colW / w, .86 * vh / h);
      });
      st.E = .9 * vh; st.H = 1.1 * vh; st.X = .9 * vh;
      st.D = st.E + st.items.length * st.H + st.X;
      st.sec.style.height = (vh + st.D) + "px";
    });
    update();
  }
  function update() {
    stories.forEach(function (st) {
      var r = st.sec.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) return;
      var t = Math.max(0, Math.min(st.D, -r.top)), n = st.items.length;
      var zoom = ease(clamp(t / st.E)) * (1 - ease(clamp((t - st.E - n * st.H) / st.X)));
      st.stage.style.setProperty("--z", zoom.toFixed(3));
      var u = t - st.E;
      st.items.forEach(function (it, i) {
        var sl = i === 0 ? 1 : clamp((u - (i - .45) * st.H) / (.45 * st.H));
        var next = i + 1 < n ? clamp((u - (i + .55) * st.H) / (.45 * st.H)) : 0;
        var s = it.s0 + (1 - it.s0) * zoom;
        it.item.style.visibility = sl <= 0 || next >= 1 ? "hidden" : "visible";
        it.item.style.transform = sl >= 1 ? "" : "translate3d(0," + ((1 - ease(sl)) * 100).toFixed(2) + "%,0)";
        it.item.style.setProperty("--z", zoom.toFixed(3));
        it.still.style.transform = "scale(" + (s * (1 - .06 * next)).toFixed(4) + ")";
        it.still.style.filter = next > 0 ? "brightness(" + (1 - .45 * next).toFixed(3) + ")" : "";
        if (it.live) it.live.classList.toggle("is-on", zoom > .995 && sl >= 1 && next <= 0);
      });
    });
  }
  var ticking = false;
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }, { passive: true });
  var lastW = 0, lastH = 0;
  window.addEventListener("resize", function () {
    // Mobile browsers resize the viewport height while their toolbars slide: ignore small height changes.
    if (document.documentElement.clientWidth === lastW && Math.abs(window.innerHeight - lastH) < 140) return;
    lastW = document.documentElement.clientWidth; lastH = window.innerHeight; layout();
  });
  lastW = document.documentElement.clientWidth; lastH = window.innerHeight;
  layout();
})();
`, ye = '# Leaux Altitude\n\nDedicated AgentCMS theme for leaux.ovh. Ridgelines pass in front of the home title, each section is a summit on an orientation table, each post gets a contour map generated from its slug, and a reading climb follows the scroll.\n\nSection slugs and colors live in `src/rubrics.ts` and `src/theme.css` (`[data-rubric]`). Hero texts are editable on the theme settings page.\n\n## Custom fields\n\n| Field | Type | Effect |\n|---|---|---|\n| `header-photo` | yes / no | On a post with a featured image, `true` puts the image behind the header, with a parallax on scroll, instead of the contour map. The image is then not repeated under the header. |\n| `toc` | yes / no | `true` adds a table of contents built from the body\'s `h2` (numbered) and `h3` (indented); the headings get ids. Wide screens (≥ 1200 px): the text moves left, aligned with the title, and the contents stay open in a sticky column on the right, current section highlighted and the rail filling as you read. Narrower: a sticky bar under the header that shows the current section and a reading progress line, and drops the list down on tap. Without JS: an open list above the text. Shown only with at least 2 headings. |\n\n## Article components (raw HTML in Markdown)\n\n- Video card (YouTube link with thumbnail, no embed): `<div class="lx-video"><a class="lx-video__thumb" href="https://www.youtube.com/watch?v=ID" aria-label="Regarder « Titre » sur YouTube"><img src="https://i.ytimg.com/vi/ID/hqdefault.jpg" alt="" loading="lazy"></a><div><p class="lx-video__meta">Chaîne · 18 min · en anglais</p><p class="lx-video__title"><a href="https://www.youtube.com/watch?v=ID">Titre</a></p><p>Résumé…</p></div></div>`.\n- En bref (key points, first block of a long post): `<aside class="lx-brief" aria-label="En bref"><p class="lx-brief__tag">En bref</p><ul><li>… <strong>…</strong></li></ul></aside>`.\n\n- Pull quote: `<figure class="lx-pullquote"><blockquote><p>…</p></blockquote></figure>` (optional `<figcaption>`).\n- Case box: `<aside class="lx-case"><p class="lx-case__tag">Cas réel · date</p><p class="lx-case__title">…</p><p>…</p><p class="lx-case__src">Source : <a href="…">…</a></p></aside>`.\n- Key figures: `<div class="lx-stats"><div><strong>48 %</strong><span>…</span></div>…</div>`, optionally followed by `<p class="lx-case__src">Source : …</p>`.\n- Bar chart: `<figure class="lx-chart"><p class="lx-chart__title">…</p><p class="lx-chart__sub">…</p><div class="lx-chart__cols" style="--n:9"><div class="lx-chart__col is-lab" style="--v:.4" title="2020 : 18 322"><div class="lx-chart__bar"></div><span class="lx-chart__val">18 322</span></div>…</div><div class="lx-chart__axis" style="--n:9"><span>2020</span>…</div><p class="lx-case__src">Source : …</p></figure>`. `--v` is the bar height (0–1). Column modifiers: `is-hi` (highlighted), `is-part` (hatched, partial period), `is-lab` (value always shown; others on hover). Axis labels with `is-minor` hide on phones.\n- Paired horizontal bars: `<div class="lx-chart__rows"><div class="lx-chart__row"><span>Label</span><div class="lx-chart__hb" style="--v:.3"><i></i>1 200 <em>2025</em></div><div class="lx-chart__hb is-hi" style="--v:.8"><i></i>3 400 <em>2026</em></div></div></div>` with a `<ul class="lx-chart__legend"><li><i></i>2025</li><li><i class="is-hi"></i>2026</li></ul>`.\n\n## Section pages (1.6.0)\n\nThe band of each section page features its latest post: image as background (rubric-tinted gradient), kicker « Rubrique — Dernier article », title, excerpt, « Lire l\'article » button, date and reading time, ridge edge kept. The other posts follow under « Articles précédents ». The h1 of the page is the logo, with the section name visually hidden; `<title>` and meta description still come from the category.\n\n## Home (1.7.0)\n\nNewest post in the band (same design as section pages), one block per section (newest post large, two more beside it, link « Toute la rubrique »), « Mes projets » as round logos, « Par où monter ? » at the bottom. Project fields on posts of « Mes projets »: `project` (name), `project-logo` (URL of the `square` image format), `project-tagline` (optional). New image format `square` (320×320).\n\n## Home data (1.7.1)\n\nThe manifest sets `homeCategoryPosts: 12`: AgentCMS ≥ 0.4.4 passes the newest 12 posts of every category to the home (`props.categories`), used for the section blocks and the projects. `postsPerPage` no longer has to be large. Older AgentCMS: fallback on `props.posts`.\n\n## Transitions and parallax (1.7.2)\n\nThe list → post transition starts from the feature band, the home cards and the project logos too (`lxVtPair` in BaseLayout\'s head script). The band parallax uses CSS scroll-driven animations (off the main thread, smooth on phones); the JS version is a fallback for mouse users on browsers without them.\n\n\n### 1.7.3\n\nThe bands\' view timeline uses `view-timeline-inset: 0`. With the default (`auto`) it took html\'s `scroll-padding-top` (88 px, 132 px on posts with a table of contents), so the parallax had already started at load and the header photo sat ~27 px below the site header.\n\n### 1.7.4\n\nPost and page titles (`.lx-band--article h1`) use the same size as the home\'s featured title (`.lx-feature__title`): `clamp(2.5rem, 5.2vw, 5rem)`, 18ch wide — 75 px instead of 104 px at 1440 px. The 2.5rem floor keeps phones at 40 px.\n\n### 1.8.10\n\n- Same fix as announced for 1.8.9, actually shipped (the 1.8.9 build missed the code change).\n\n### 1.8.9\n\n- The « Bouger avec le téléphone » chip only shows on touch screens (`pointer: coarse`): desktop Chrome also exposes `DeviceOrientationEvent.requestPermission`.\n\n### 1.8.8\n\n- « Récit au scroll » (field `scroll-story: true`): each run of consecutive images in the body (figure.lx-3d, or a paragraph holding only an image) becomes a tall section with a sticky full-screen stage. While it is pinned the image grows from the column width to full screen, the next images of the run slide over it, then the last one shrinks back and the text resumes. Images far from the screen\'s shape are shown whole on a blurred copy of themselves. A still copy carries the transforms; a 3D photo fades in over it once settled full screen (the Agent3D player must never be scaled). Off with reduced motion.\n\n### 1.8.7\n\n- 3D post header: field `header-3d` = folder of an Agent3D export on the site (`/agent3d/<name>/`, with `scene.json` and a `scene-wide.json` framed larger for headers wider than 1.95:1). On landscape screens ≥ 768 px, after the page load, the header photo becomes the poster of that scene under the readability veils; the text lets the pointer through. Phones in portrait keep the photo (the header there is much taller than the photo). Needs `header-photo: true`.\n\n### 1.8.6\n\n- 3D photos on iOS Safari: the device tilt needs `DeviceOrientationEvent.requestPermission()` from a tap, which the Agent3D player never calls. A « Bouger avec le téléphone » chip (iOS only) on each 3D photo asks once and disappears everywhere when granted; later pages of the same tab session renew the permission on the first tap.\n\n### 1.8.5\n\n- 3D photos (Agent3D) in post bodies, sanitizer-proof: the body holds `<figure class="lx-3d" data-3d-src="…/scene.json" data-3d-runtime="…/agent3d-photo.js" data-3d-aspect="4:3" style="aspect-ratio:4/3"><img src="…/poster.webp" alt="…" loading="lazy"></figure>` (AgentCMS drops unknown elements such as `<agent3d-scene>` when it sanitizes a body). `menu-loader.js` loads the player module with the first figure that comes within 600 px of the viewport and builds the `<agent3d-scene>` around the image (its poster) only then.\n\n### 1.8.4\n\n- First version of the lazy 3D photos (`<agent3d-scene data-src>` in the body; replaced by 1.8.5 because the sanitizer strips the element).\n\n### 1.8.3\n\n- Every photo band (post headers too) gets the home band\'s veil: dark on the text side (left on wide screens, bottom on phones), clear elsewhere. Images are uploaded untouched.\n\n### 1.8.2\n\n- Home `<title>`: « <site title> — IA, transformation et projets tech » (`homeTitle` in i18n.ts).\n- `data-nosnippet` on the featured-post labels, the header menu and the footer, so Google builds snippets from the meta description and the content; a space between the rubric chip and « Dernier article ».\n- Footer: optional portrait in a gradient ring next to the name (theme setting `footer.portrait`, a square image URL), the name on two lines beside it.\n- Field `photo-shade` (boolean): stronger veil over the hero, for light images or images with text.\n\n### 1.8.1\n\n- Home: an « Observatoire IA » block after « Mes projets », shown while the header menu links to `observatoire-ia.html`. Its 6 key figures and update date are copied at runtime from the published page (`.lx-obs__kpis`, `.lx-obs__updated`), each linking to its section, so the block follows every refresh of the page with no home regeneration.\n- Home: « Passions » moved to the last block.\n\n### 1.8.0\n\nObservatoire de l\'IA (page with the custom field `dashboard: true`): compact header (rubric chip « Observatoire », update date from the field `obs-updated`, title and lead side by side), full-width body outside the prose column, `.lx-obs` dashboard components (key figures with sparklines, per-section accents, line / column / bar / scatter charts in plain HTML + SVG, data tables), hover tooltips and a scroll reveal (lines draw, bars grow, figures count up; off with reduced motion, visible without JS). The section nav sticks under the header and follows it when it hides.\n\n### 1.7.5\n\nGoogle Tag Manager container replaced: `GTM-PJ68GND6` (was `GTM-KNDFD5GH`), same snippet after the footer.\n';
function j(n, t) {
  const a = xe.getFixedT(he(t || n.settings.language || "en"), "theme-leaux-altitude");
  return (r) => a(`public.${r}`);
}
const P = [
  { slug: "edito", name: "Édito", x: 90, height: 0.62 },
  { slug: "news-tech-ia", name: "News tech IA", x: 68, height: 0.8 },
  { slug: "mes-projets", name: "Mes projets", x: 29, height: 0.74 },
  { slug: "passions", name: "Passions", x: 49, height: 0.98 },
  { slug: "transition-ia", name: "Transition IA", x: 10, height: 0.66 }
];
function W(n) {
  var a;
  if (!n) return;
  const t = n.replace(/^\/+/, "");
  return (a = P.find((r) => t === r.slug || t.startsWith(r.slug + "/"))) == null ? void 0 : a.slug;
}
function L(n) {
  return n == null ? void 0 : n.replace(/(^|\/)index\.html(?=$|[?#])/, "$1");
}
function Y({ items: n, currentPath: t }) {
  return /* @__PURE__ */ e("ul", { children: n.map((a) => {
    const r = t !== void 0 && L(a.href) === L(`/${t}`);
    return /* @__PURE__ */ l("li", { children: [
      /* @__PURE__ */ e("a", { href: L(a.href), "aria-current": r ? "page" : void 0, children: a.label }),
      a.children && a.children.length > 0 && /* @__PURE__ */ e(Y, { items: a.children, currentPath: t })
    ] }, a.id);
  }) });
}
function ke({ site: n, currentPath: t, locale: a }) {
  var c;
  const r = j(n, a), i = ((c = n.settings.enabledPlugins) == null ? void 0 : c["agentcms-search"]) !== !1, o = P.find((p) => new RegExp(`^${p.slug}/(index\\.html|page/\\d+(/index)?\\.html)?$`).test(t ?? "")), s = t === "index.html" || `/${t}` === (n.homePath ?? "/index.html"), d = /* @__PURE__ */ l("a", { className: "lx-brand", href: L(n.homePath ?? "/index.html"), children: [
    /* @__PURE__ */ e("svg", { viewBox: "0 0 34 22", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M1 21 12 4l6 9 4-6 11 14z" }) }),
    o && /* @__PURE__ */ l("span", { className: "lx-sr", children: [
      o.name,
      " — "
    ] }),
    /* @__PURE__ */ e("span", { children: n.settings.title })
  ] });
  return /* @__PURE__ */ l("header", { className: "lx-header", children: [
    o || s ? /* @__PURE__ */ e("h1", { className: "lx-brand-h", children: d }) : d,
    /* @__PURE__ */ e("nav", { id: "lx-nav", className: "lx-nav", "aria-label": r("mainNav"), "data-cms-menu": "header", "data-nosnippet": "", children: /* @__PURE__ */ e(Y, { items: n.resolvedMenus.header, currentPath: t }) }),
    /* @__PURE__ */ l("div", { className: "lx-header__tools", children: [
      /* @__PURE__ */ e("div", { "data-cms-langswitch": "header" }),
      i && /* @__PURE__ */ e("button", { className: "lx-iconbtn", type: "button", "data-cms-search": !0, "aria-label": r("search"), children: /* @__PURE__ */ l("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
        /* @__PURE__ */ e("circle", { cx: "10.5", cy: "10.5", r: "6.5" }),
        /* @__PURE__ */ e("path", { d: "m15.5 15.5 5 5" })
      ] }) }),
      /* @__PURE__ */ e("button", { className: "lx-iconbtn lx-burger", type: "button", "aria-expanded": "false", "aria-controls": "lx-nav", "aria-label": r("menu"), "data-lx-burger": !0, children: /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M3 8h18M3 16h18" }) }) })
    ] })
  ] });
}
const re = {
  hero: {
    firstLine: "Frédéric",
    secondLine: "Leaux",
    tagline: "Ce que l'IA change au travail, ce que je construis, et ce que je vais chercher en montagne."
  }
}, Ne = {
  "hero.firstLine": { description: "First line of the giant home title." },
  "hero.secondLine": { description: "Second line of the giant home title." },
  "hero.tagline": { description: "Sentence shown above the home title." },
  "footer.portrait": { description: "URL of a square portrait (e.g. a media's /media/…/square.webp) shown in a ring next to the name in the footer. Empty: name only." }
};
function Se(n) {
  var a;
  const t = (a = n == null ? void 0 : n.footer) == null ? void 0 : a.portrait;
  return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
function ee(n) {
  return { ...re.hero, ...(n == null ? void 0 : n.hero) ?? {} };
}
function N(n) {
  let t = 2166136261;
  for (let a = 0; a < n.length; a++) t = Math.imul(t ^ n.charCodeAt(a), 16777619);
  return t >>> 0;
}
function J(n) {
  let t = n | 0;
  return () => {
    t = t + 1831565813 | 0;
    let a = Math.imul(t ^ t >>> 15, 1 | t);
    return a = a + Math.imul(a ^ a >>> 7, 61 | a) ^ a, ((a ^ a >>> 14) >>> 0) / 4294967296;
  };
}
function V(n) {
  const t = J(n), a = 64, r = Array.from({ length: a * a }, () => t()), i = (s, d) => r[(d % a + a) % a * a + (s % a + a) % a], o = (s) => s * s * (3 - 2 * s);
  return (s, d) => {
    const c = Math.floor(s), p = Math.floor(d), x = o(s - c), h = o(d - p), f = i(c, p) * (1 - x) + i(c + 1, p) * x, _ = i(c, p + 1) * (1 - x) + i(c + 1, p + 1) * x;
    return f * (1 - h) + _ * h;
  };
}
const M = (n) => Math.round(n * 10) / 10;
function ze(n, t, a, r, i = 14) {
  const o = V(n), s = J(n ^ 2654435769), d = Math.round(r * a / t), c = [0, 1, 2].map(() => ({ x: 0.15 + s() * 0.7, y: 0.15 + s() * 0.7, s: 0.03 + s() * 0.07, a: 0.5 + s() * 0.7 })), p = t / a, x = [];
  let h = 1 / 0, f = -1 / 0;
  for (let v = 0; v <= d; v++)
    for (let y = 0; y <= r; y++) {
      const E = y / r, b = v / d;
      let g = o(E * 3 * p, b * 3) * 0.6 + o(E * 7 * p, b * 7) * 0.18;
      for (const z of c) {
        const q = (E - z.x) * p, T = b - z.y;
        g += z.a * Math.exp(-(q * q + T * T) / (2 * z.s));
      }
      x.push(g), g < h && (h = g), g > f && (f = g);
    }
  const _ = t / r, S = a / d, u = (v, y) => x[y * (r + 1) + v], m = [], w = [];
  for (let v = 1; v < i; v++) {
    const y = h + (f - h) * v / i, E = v % 4 === 0 ? w : m;
    for (let b = 0; b < d; b++)
      for (let g = 0; g < r; g++) {
        const z = u(g, b), q = u(g + 1, b), T = u(g + 1, b + 1), F = u(g, b + 1), A = [], C = (k, H, X, K, ce, pe) => {
          if (k < y != H < y) {
            const Z = (y - k) / (H - k);
            A.push([(X + (ce - X) * Z) * _, (K + (pe - K) * Z) * S]);
          }
        };
        C(z, q, g, b, g + 1, b), C(q, T, g + 1, b, g + 1, b + 1), C(F, T, g, b + 1, g + 1, b + 1), C(z, F, g, b, g, b + 1);
        for (let k = 0; k + 1 < A.length; k += 2)
          E.push(`M${M(A[k][0])} ${M(A[k][1])}L${M(A[k + 1][0])} ${M(A[k + 1][1])}`);
      }
  }
  return { minor: m.join(""), major: w.join("") };
}
function te(n, t, a, r = 90) {
  const i = V(n);
  let o = "";
  for (let s = 0; s <= r; s++) {
    const d = s / r, c = a * (0.92 - 0.78 * Math.pow(d, 1.3) + (i(d * 7, 3) - 0.5) * 0.34 * Math.sin(Math.PI * d) + (i(d * 19, 8) - 0.5) * 0.1 * Math.sin(Math.PI * d));
    o += `${s ? "L" : "M"}${M(d * t)} ${M(Math.max(2, Math.min(a - 2, c)))}`;
  }
  return o;
}
function I(n, t, a, r = 70) {
  const i = V(n);
  let o = `M0 ${a}`;
  for (let s = 0; s <= r; s++) {
    const d = s / r, c = i(d * 5, 2) * 0.7 + i(d * 17, 5) * 0.3;
    o += `L${M(d * t)} ${M(a * (1 - c))}`;
  }
  return `${o}L${t} ${a}Z`;
}
function Me(n, t, a, r, i) {
  const o = J(n), s = (u) => {
    const m = [];
    for (let v = 1; v <= 9; v++) {
      const y = v / 9, E = v === 9 ? 0 : (o() - 0.5) * 0.09;
      m.push([t + u * i * (y + E * 1.2), a + (r - a) * Math.pow(y, 1.1) + (o() - 0.5) * 14 * (v === 9 ? 0 : 1)]);
    }
    return m;
  }, d = s(-1), c = s(1), p = [], x = 8;
  let h = t;
  for (let u = 1; u <= x; u++) {
    const m = u / x;
    h += (o() - 0.32) * i * 0.16, p.push([h, a + (r - a) * m]);
  }
  const f = (u) => u.map((m, w) => `${w ? "L" : "M"}${M(m[0])} ${M(m[1])}`).join(""), _ = [...d.slice().reverse(), [t, a], ...c], S = [[t, a], ...c, ...p.slice().reverse()];
  return { lit: `${f(_)}Z`, shade: `${f(S)}Z` };
}
function je({ site: n, locale: t }) {
  const a = j(n, t), r = Se(n.themeConfig);
  return /* @__PURE__ */ l("footer", { className: "lx-footer", "data-nosnippet": "", children: [
    /* @__PURE__ */ e("svg", { className: "lx-footer__ridge", viewBox: "0 0 1600 120", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: I(N("footer"), 1600, 120) }) }),
    /* @__PURE__ */ l("div", { className: "lx-footer__body", children: [
      /* @__PURE__ */ l("p", { className: "lx-footer__name", children: [
        r && /* @__PURE__ */ e("span", { className: "lx-footer__portrait", children: /* @__PURE__ */ e("img", { src: r, alt: "", loading: "lazy", width: 320, height: 320 }) }),
        /* @__PURE__ */ e("span", { children: n.settings.title })
      ] }),
      /* @__PURE__ */ e("nav", { "aria-label": a("footerNav"), "data-cms-menu": "footer", children: /* @__PURE__ */ e(Y, { items: n.resolvedMenus.footer }) }),
      /* @__PURE__ */ e("div", { "data-cms-langswitch": "footer" }),
      /* @__PURE__ */ e("p", { className: "lx-footer__note", children: /* @__PURE__ */ e("a", { href: "https://github.com/fleox/agentcms", rel: "noopener", children: a("publishedWith") }) })
    ] })
  ] });
}
const Ee = 'window.lxVtPair=function(p){var q=[[".lx-feature__title a",function(a){var b=a.closest(".lx-band");return[b&&b.querySelector(".lx-band__art"),a.closest("h2")]}],[".lx-way__art,.lx-card__art",function(a){return[a,a.parentNode.querySelector("h3")]}],[".lx-projects__list a",function(a){return[a.querySelector(".lx-projects__logo"),a.querySelector(".lx-projects__name")]}]];for(var k=0;k<q.length;k++){var l=document.querySelectorAll(q[k][0]);for(var i=0;i<l.length;i++)if(l[i].pathname===p)return q[k][1](l[i])}return null};window.lxVtName=function(r){if(!r)return function(){};if(r[0])r[0].style.viewTransitionName="lx-art";if(r[1])r[1].style.viewTransitionName="lx-title";return function(){if(r[0])r[0].style.viewTransitionName="";if(r[1])r[1].style.viewTransitionName=""}};addEventListener("pagereveal",function(e){var n=window.navigation,f=n&&n.activation&&n.activation.from;if(!e.viewTransition||!f||!f.url)return;var c=lxVtName(lxVtPair(new URL(f.url).pathname));e.viewTransition.finished.finally(c)});if(window.matchMedia&&matchMedia("(prefers-reduced-motion: no-preference)").matches&&"IntersectionObserver"in window){document.documentElement.classList.add("lx-obs-anim");setTimeout(function(){if(!window.lxObsReady)document.documentElement.classList.remove("lx-obs-anim")},3000)}', Ae = "GTM-PJ68GND6", Le = "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());";
function qe({ site: n, pageTitle: t, pageDescription: a, ogImage: r, currentPath: i, currentLocale: o, children: s }) {
  const d = o || n.settings.language || "en", c = n.settings.title || "", p = t ? t.includes(c) ? t : `${t} — ${c}` : `${c} — ${j(n, d)("homeTitle")}`, x = n.settings.baseUrl && i ? ae(n.settings.baseUrl, i) : void 0;
  return /* @__PURE__ */ l("html", { lang: d, children: [
    /* @__PURE__ */ l("head", { children: [
      /* @__PURE__ */ e("meta", { charSet: "utf-8" }),
      /* @__PURE__ */ e("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }),
      /* @__PURE__ */ e("meta", { name: "theme-color", content: "#10163f" }),
      /* @__PURE__ */ e("title", { children: p }),
      a && /* @__PURE__ */ e("meta", { name: "description", content: a }),
      x && /* @__PURE__ */ e("link", { rel: "canonical", href: x }),
      /* @__PURE__ */ e("meta", { property: "og:title", content: p }),
      a && /* @__PURE__ */ e("meta", { property: "og:description", content: a }),
      r && /* @__PURE__ */ e("meta", { property: "og:image", content: r }),
      x && /* @__PURE__ */ e("meta", { property: "og:url", content: x }),
      /* @__PURE__ */ e("link", { rel: "stylesheet", href: `/${n.themeCssPath}` }),
      /* @__PURE__ */ e("link", { rel: "expect", href: "#lx-end", blocking: "render" }),
      /* @__PURE__ */ e("script", { dangerouslySetInnerHTML: { __html: Ee } }),
      /* @__PURE__ */ e("script", { src: "/theme-assets/leaux-altitude-menu.js", defer: !0 }),
      /* @__PURE__ */ e("meta", { name: "x-cms-head-extra" })
    ] }),
    /* @__PURE__ */ l("body", { className: "lx", children: [
      /* @__PURE__ */ e(ke, { site: n, currentPath: i, locale: d }),
      /* @__PURE__ */ e("main", { children: s }),
      /* @__PURE__ */ e("span", { id: "lx-end" }),
      /* @__PURE__ */ e(je, { site: n, locale: d }),
      /* @__PURE__ */ e("script", { async: !0, src: `https://www.googletagmanager.com/gtm.js?id=${Ae}` }),
      /* @__PURE__ */ e("script", { dangerouslySetInnerHTML: { __html: Le } }),
      /* @__PURE__ */ e("script", { type: "application/x-cms-body-end" })
    ] })
  ] });
}
function B({ seed: n, width: t = 480, height: a = 300, cols: r = 44, className: i }) {
  const o = ze(N(n), t, a, r);
  return /* @__PURE__ */ l("svg", { className: `lx-topo ${i ?? ""}`, viewBox: `0 0 ${t} ${a}`, preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true", children: [
    /* @__PURE__ */ e("path", { className: "lx-topo__minor", d: o.minor }),
    /* @__PURE__ */ e("path", { className: "lx-topo__major", d: o.major })
  ] });
}
function Te(n) {
  return Math.max(1, Math.round(n.contentMarkdown.trim().split(/\s+/).length / 220));
}
function oe({ site: n, post: t, rubric: a, label: r, edgeSeed: i }) {
  var d;
  const o = j(n), s = t ? $(t.hero, "large") : void 0;
  return /* @__PURE__ */ l("header", { className: `lx-band lx-band--category lx-band--feature${s ? " lx-band--photo" : ""}`, "data-rubric": a, "data-shade": s && ((d = t == null ? void 0 : t.fields) == null ? void 0 : d["photo-shade"]) === !0 ? "" : void 0, children: [
    s ? /* @__PURE__ */ e("div", { className: "lx-band__art lx-band__photo", "aria-hidden": "true", children: /* @__PURE__ */ e("img", { src: s, alt: "", fetchPriority: "high" }) }) : /* @__PURE__ */ e(B, { seed: (t == null ? void 0 : t.slug) ?? i, width: 1600, height: 720, cols: 110, className: "lx-band__art" }),
    /* @__PURE__ */ e("div", { className: "lx-band__inner", children: t ? /* @__PURE__ */ l("article", { className: "lx-feature", children: [
      /* @__PURE__ */ l("p", { className: "lx-feature__kicker", "data-nosnippet": "", children: [
        r && /* @__PURE__ */ e("span", { className: "lx-feature__rubric", children: r }),
        " ",
        /* @__PURE__ */ e("span", { children: o("featured") })
      ] }),
      /* @__PURE__ */ e("h2", { className: "lx-feature__title", children: /* @__PURE__ */ e("a", { href: "/" + t.url, children: t.title }) }),
      t.excerpt && /* @__PURE__ */ e("p", { className: "lx-band__lead", children: t.excerpt }),
      /* @__PURE__ */ l("div", { className: "lx-feature__foot", children: [
        /* @__PURE__ */ l("a", { className: "lx-feature__cta", href: "/" + t.url, tabIndex: -1, "aria-hidden": "true", children: [
          o("readPost"),
          /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M4 12h15m-6-6 6 6-6 6" }) })
        ] }),
        /* @__PURE__ */ l("p", { className: "lx-band__count", children: [
          t.dateLabel && /* @__PURE__ */ e("span", { children: t.dateLabel }),
          /* @__PURE__ */ l("span", { children: [
            Te(t),
            " ",
            o("minutes")
          ] })
        ] })
      ] })
    ] }) : /* @__PURE__ */ e("p", { className: "lx-band__lead", children: o("empty") }) }),
    /* @__PURE__ */ e("svg", { className: "lx-band__edge", viewBox: "0 0 1600 90", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: I(N(i), 1600, 90) }) })
  ] });
}
function Ce({ site: n }) {
  const t = j(n), a = 1600, r = 620;
  return /* @__PURE__ */ l("section", { className: "lx-pano", "aria-labelledby": "lx-pano-title", children: [
    /* @__PURE__ */ e("svg", { className: "lx-pano__edge", viewBox: "0 0 1600 90", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: I(N("pano-top"), 1600, 90) }) }),
    /* @__PURE__ */ e("h2", { id: "lx-pano-title", className: "lx-pano__title", children: t("sections") }),
    /* @__PURE__ */ l("div", { className: "lx-pano__stage", children: [
      /* @__PURE__ */ e("svg", { viewBox: `0 0 ${a} ${r}`, preserveAspectRatio: "xMidYMax slice", "aria-hidden": "true", children: P.map((i) => {
        const o = Me(N(i.slug), i.x / 100 * a, r * (1 - i.height * 0.86), r + 10, 300 + i.height * 170);
        return /* @__PURE__ */ e("a", { href: `/${i.slug}/`, tabIndex: -1, children: /* @__PURE__ */ l("g", { className: "lx-peak", "data-rubric": i.slug, "data-peak": i.slug, children: [
          /* @__PURE__ */ e("path", { className: "lx-peak__lit", d: o.lit }),
          /* @__PURE__ */ e("path", { className: "lx-peak__shade", d: o.shade })
        ] }) }, i.slug);
      }) }),
      /* @__PURE__ */ e("ul", { className: "lx-pano__labels", children: [...P].sort((i, o) => i.x - o.x).map((i) => /* @__PURE__ */ e("li", { "data-rubric": i.slug, "data-label": i.slug, style: { left: `${i.x}%`, top: `${100 - i.height * 86}%` }, children: /* @__PURE__ */ l("a", { href: `/${i.slug}/`, children: [
        /* @__PURE__ */ e("strong", { children: i.name }),
        /* @__PURE__ */ e("span", { children: t(`r.${i.slug}`) })
      ] }) }, i.slug)) })
    ] })
  ] });
}
function U({ data: n }) {
  return /* @__PURE__ */ e("script", { type: "application/ld+json", dangerouslySetInnerHTML: { __html: JSON.stringify(n).replace(/</g, "\\u003c") } });
}
function D(n, t) {
  return n.settings.baseUrl ? ae(n.settings.baseUrl, t) : void 0;
}
function G(n, t) {
  const a = (t == null ? void 0 : t.displayName) || n.settings.title || "", r = ((t == null ? void 0 : t.socials) ?? []).map((i) => i.url).filter(Boolean);
  return {
    "@type": "Person",
    name: a,
    url: D(n, "qui-suis-je.html"),
    ...t != null && t.title ? { jobTitle: t.title } : {},
    ...r.length ? { sameAs: r } : {}
  };
}
function He({ site: n }) {
  const t = D(n, "");
  return /* @__PURE__ */ e(
    U,
    {
      data: {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: n.settings.title,
        description: n.settings.description,
        url: t,
        inLanguage: n.settings.language || "fr",
        author: G(n)
      }
    }
  );
}
function Pe({ site: n, post: t, author: a, hero: r, primaryTerm: i }) {
  var x;
  const o = D(n, me({ post: t, primaryTerm: i })), s = new Date(O(t)).toISOString(), d = t.updatedAt ? O({ updatedAt: t.updatedAt }) : 0, c = $(r, "large"), p = [
    { name: n.settings.title, item: D(n, "") },
    ...i ? [{ name: i.name, item: D(n, ie(i)) }] : [],
    { name: t.title, item: o }
  ];
  return /* @__PURE__ */ l(R, { children: [
    /* @__PURE__ */ e(
      U,
      {
        data: {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: t.title,
          description: ((x = t.seo) == null ? void 0 : x.description) || t.excerpt,
          url: o,
          mainEntityOfPage: o,
          inLanguage: n.settings.language || "fr",
          datePublished: s,
          dateModified: d > O(t) ? new Date(d).toISOString() : s,
          ...c ? { image: c } : {},
          ...i ? { articleSection: i.name } : {},
          author: G(n, a),
          publisher: G(n, a)
        }
      }
    ),
    /* @__PURE__ */ e(
      U,
      {
        data: {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: p.map((h, f) => ({ "@type": "ListItem", position: f + 1, name: h.name, item: h.item }))
        }
      }
    )
  ] });
}
const Ie = ["transition-ia", "mes-projets", "observatoire", "news-tech-ia", "edito", "passions"], Be = "observatoire-ia.html", $e = 3, Fe = 12;
function le({ rubric: n, t, id: a }) {
  return /* @__PURE__ */ l("div", { className: "lx-shelf__head", children: [
    /* @__PURE__ */ l("div", { children: [
      /* @__PURE__ */ l("h2", { id: a, className: "lx-shelf__title", children: [
        /* @__PURE__ */ e("svg", { viewBox: "0 0 34 22", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M1 21 12 4l6 9 4-6 11 14z" }) }),
        /* @__PURE__ */ e("a", { href: `/${n.slug}/`, children: n.name })
      ] }),
      /* @__PURE__ */ e("p", { className: "lx-shelf__tag", children: t(`r.${n.slug}`) })
    ] }),
    /* @__PURE__ */ l("a", { className: "lx-shelf__all", href: `/${n.slug}/`, children: [
      t("allSection"),
      /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M4 12h15m-6-6 6 6-6 6" }) })
    ] })
  ] });
}
function ne({ post: n, lead: t }) {
  const a = $(n.hero, t ? "large" : "small");
  return /* @__PURE__ */ l("article", { className: `lx-card${t ? " lx-card--lead" : ""}`, children: [
    /* @__PURE__ */ e("a", { className: "lx-card__art", href: "/" + n.url, tabIndex: -1, "aria-hidden": "true", children: a ? /* @__PURE__ */ e("img", { src: a, alt: "", loading: "lazy" }) : /* @__PURE__ */ e(B, { seed: n.slug, cols: t ? 60 : 30 }) }),
    /* @__PURE__ */ l("div", { className: "lx-card__text", children: [
      n.dateLabel && /* @__PURE__ */ e("p", { className: "lx-card__meta", children: n.dateLabel }),
      /* @__PURE__ */ e("h3", { children: /* @__PURE__ */ e("a", { href: "/" + n.url, children: n.title }) }),
      t && n.excerpt && /* @__PURE__ */ e("p", { className: "lx-card__excerpt", children: n.excerpt })
    ] })
  ] });
}
function De({ rubric: n, posts: t, t: a }) {
  const [r, ...i] = t, o = `lx-shelf-${n.slug}`;
  return /* @__PURE__ */ l("section", { className: "lx-shelf", "data-rubric": n.slug, "aria-labelledby": o, children: [
    /* @__PURE__ */ e(le, { rubric: n, t: a, id: o }),
    /* @__PURE__ */ l("div", { className: `lx-shelf__grid${i.length ? "" : " lx-shelf__grid--solo"}`, children: [
      /* @__PURE__ */ e(ne, { post: r, lead: !0 }),
      i.length > 0 && /* @__PURE__ */ e("div", { className: "lx-shelf__side", children: i.map((s) => /* @__PURE__ */ e(ne, { post: s }, s.id)) })
    ] })
  ] });
}
function Re(n) {
  var a, r, i;
  const t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const s = (a = o.fields) == null ? void 0 : a.project;
    if (typeof s != "string" || !s.trim() || t.has(s.trim())) continue;
    const d = (r = o.fields) == null ? void 0 : r["project-logo"], c = (i = o.fields) == null ? void 0 : i["project-tagline"];
    t.set(s.trim(), {
      name: s.trim(),
      logo: typeof d == "string" && d ? d : void 0,
      tagline: typeof c == "string" && c ? c : void 0,
      post: o
    });
  }
  return [...t.values()];
}
function Oe(n) {
  const t = n.replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter(Boolean);
  return (t.length > 1 ? t[0][0] + t[1][0] : (t[0] ?? "?").slice(0, 2)).toUpperCase();
}
function We({ rubric: n, projects: t, t: a }) {
  const r = `lx-shelf-${n.slug}`;
  return /* @__PURE__ */ l("section", { className: "lx-projects", "data-rubric": n.slug, "aria-labelledby": r, children: [
    /* @__PURE__ */ e("svg", { className: "lx-projects__edge lx-projects__edge--top", viewBox: "0 0 1600 90", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: I(N("projects-top"), 1600, 90) }) }),
    /* @__PURE__ */ e(B, { seed: "projects", width: 1600, height: 700, cols: 90, className: "lx-projects__art" }),
    /* @__PURE__ */ l("div", { className: "lx-projects__inner", children: [
      /* @__PURE__ */ e(le, { rubric: n, t: a, id: r }),
      /* @__PURE__ */ e("ul", { className: "lx-projects__list", children: t.map((i) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ l("a", { href: "/" + i.post.url, children: [
        /* @__PURE__ */ e("span", { className: "lx-projects__logo", children: i.logo ? /* @__PURE__ */ e("img", { src: i.logo, alt: "", loading: "lazy" }) : /* @__PURE__ */ e("span", { "aria-hidden": "true", children: Oe(i.name) }) }),
        /* @__PURE__ */ e("span", { className: "lx-projects__name", children: i.name }),
        i.tagline && /* @__PURE__ */ e("span", { className: "lx-projects__tag", children: i.tagline })
      ] }) }, i.name)) })
    ] }),
    /* @__PURE__ */ e("svg", { className: "lx-projects__edge", viewBox: "0 0 1600 90", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: I(N("projects-bottom"), 1600, 90) }) })
  ] });
}
function se(n, t) {
  for (const a of n) {
    if (a.href.split("#")[0].endsWith("/" + t)) return a;
    const r = a.children && se(a.children, t);
    if (r) return r;
  }
}
function Ue({ item: n, t }) {
  const a = "lx-shelf-observatoire";
  return /* @__PURE__ */ l("section", { className: "lx-shelf lx-obs-home", "data-rubric": "news-tech-ia", "aria-labelledby": a, children: [
    /* @__PURE__ */ l("div", { className: "lx-shelf__head", children: [
      /* @__PURE__ */ l("div", { children: [
        /* @__PURE__ */ l("h2", { id: a, className: "lx-shelf__title", children: [
          /* @__PURE__ */ e("svg", { viewBox: "0 0 34 22", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M1 21 12 4l6 9 4-6 11 14z" }) }),
          /* @__PURE__ */ e("a", { href: n.href, children: n.label })
        ] }),
        /* @__PURE__ */ e("p", { className: "lx-shelf__tag", children: t("obsTag") })
      ] }),
      /* @__PURE__ */ l("a", { className: "lx-shelf__all", href: n.href, children: [
        t("obsAll"),
        /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M4 12h15m-6-6 6 6-6 6" }) })
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: "lx-obs lx-obs--home", "data-lx-obs-home": n.href, children: [
      /* @__PURE__ */ e("ul", { className: "lx-obs__kpis lx-obs-home__skel", "aria-hidden": "true", children: [0, 1, 2, 3, 4, 5].map((r) => /* @__PURE__ */ e("li", {}, r)) }),
      /* @__PURE__ */ e("noscript", { dangerouslySetInnerHTML: { __html: "<style>.lx-obs-home__skel{display:none}</style>" } })
    ] })
  ] });
}
function Ge({ site: n, posts: t, staticPage: a, archivesLink: r, categories: i }) {
  var p, x;
  const o = j(n);
  if (a)
    return /* @__PURE__ */ e("div", { className: "lx-prose lx-prose--page", dangerouslySetInnerHTML: { __html: a.bodyHtml } });
  const [s, ...d] = t, c = W((p = s == null ? void 0 : s.category) == null ? void 0 : p.url);
  return /* @__PURE__ */ l(R, { children: [
    /* @__PURE__ */ e(He, { site: n }),
    /* @__PURE__ */ e(oe, { site: n, post: s, rubric: c, label: (x = s == null ? void 0 : s.category) == null ? void 0 : x.name, edgeSeed: "home" }),
    /* @__PURE__ */ l("div", { className: "lx-shelves", children: [
      Ie.map((h) => {
        var u;
        if (h === "observatoire") {
          const m = se(n.resolvedMenus.header, Be);
          return m ? /* @__PURE__ */ e(Ue, { item: m, t: o }, h) : null;
        }
        const f = P.find((m) => m.slug === h);
        if (!f) return null;
        const _ = ((u = i == null ? void 0 : i.find((m) => m.term.slug === h)) == null ? void 0 : u.posts) ?? t.filter((m) => {
          var w;
          return W((w = m.category) == null ? void 0 : w.url) === h;
        }), S = _.filter((m) => m.id !== (s == null ? void 0 : s.id));
        if (h === "mes-projets") {
          const m = Re(_);
          if (m.length) return /* @__PURE__ */ e(We, { rubric: f, projects: m, t: o }, h);
        }
        return S.length ? /* @__PURE__ */ e(De, { rubric: f, posts: S.slice(0, $e), t: o }, h) : null;
      }),
      r && /* @__PURE__ */ e("p", { className: "lx-more lx-shelves__more", children: /* @__PURE__ */ e("a", { href: L(r.href), children: r.label }) })
    ] }),
    /* @__PURE__ */ e(Ce, { site: n })
  ] });
}
function Ye({ entries: n, label: t, countLabel: a }) {
  const r = n.filter((o) => o.level === 2).length || n.length;
  let i = 0;
  return /* @__PURE__ */ e("nav", { className: "lx-toc", "aria-labelledby": "lx-toc-title", "data-lx-toc": !0, children: /* @__PURE__ */ l("details", { className: "lx-toc__box", open: !0, children: [
    /* @__PURE__ */ l("summary", { className: "lx-toc__bar", children: [
      /* @__PURE__ */ e("span", { className: "lx-toc__title", id: "lx-toc-title", children: t }),
      /* @__PURE__ */ l("span", { className: "lx-toc__now", "data-lx-toc-now": !0, children: [
        r,
        " ",
        a
      ] }),
      /* @__PURE__ */ e("svg", { className: "lx-toc__chev", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "M3 6l5 5 5-5" }) }),
      /* @__PURE__ */ e("span", { className: "lx-toc__progress", "aria-hidden": "true" })
    ] }),
    /* @__PURE__ */ e("ol", { className: "lx-toc__list", children: n.map((o) => /* @__PURE__ */ e("li", { className: o.level === 3 ? "is-sub" : void 0, children: /* @__PURE__ */ l("a", { href: `#${o.id}`, children: [
      o.level === 2 && /* @__PURE__ */ e("span", { className: "lx-toc__num", "aria-hidden": "true", children: String(++i).padStart(2, "0") }),
      /* @__PURE__ */ e("span", { children: o.text })
    ] }) }, o.id)) })
  ] }) });
}
const Je = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", laquo: "«", raquo: "»" };
function Ve(n) {
  return n.replace(/<[^>]*>/g, "").replace(/&#(\d+);/g, (t, a) => String.fromCodePoint(Number(a))).replace(/&#x([0-9a-f]+);/gi, (t, a) => String.fromCodePoint(parseInt(a, 16))).replace(/&([a-z]+);/gi, (t, a) => Je[a.toLowerCase()] ?? t).replace(/[ \t\r\n]+/g, " ").trim();
}
function Xe(n) {
  return n.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64).replace(/-+$/, "") || "section";
}
function Ke(n) {
  const t = [], a = /* @__PURE__ */ new Set();
  return { html: n.replace(/<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/gi, (i, o, s, d) => {
    var h;
    const c = Ve(d);
    if (!c) return i;
    const p = (h = s == null ? void 0 : s.match(/\sid\s*=\s*"([^"]+)"/i)) == null ? void 0 : h[1];
    let x = p ?? Xe(c);
    if (!p) {
      const f = x;
      for (let _ = 2; a.has(x); _++) x = `${f}-${_}`;
    }
    return a.add(x), t.push({ id: x, text: c, level: o === "2" ? 2 : 3 }), p ? i : `<h${o} id="${x}"${s ?? ""}>${d}</h${o}>`;
  }), entries: t };
}
function Ze({ site: n, post: t, bodyHtml: a, author: r, hero: i, primaryTerm: o, tags: s }) {
  var g, z, q, T, F, A, C, k;
  const d = j(n), c = $(i, "large"), p = t.type === "post", x = (g = P.find((H) => H.slug === (o == null ? void 0 : o.slug))) == null ? void 0 : g.slug, h = new Date(O(t));
  let f = "";
  try {
    f = new Intl.DateTimeFormat(n.settings.language || "fr", { dateStyle: "long" }).format(h);
  } catch {
    f = h.toDateString();
  }
  const _ = !!(p && c && ((z = t.fields) == null ? void 0 : z["header-photo"]) === !0), S = _ && typeof ((q = t.fields) == null ? void 0 : q["header-3d"]) == "string" ? t.fields["header-3d"].replace(/\/?$/, "/") : "", u = ((T = t.fields) == null ? void 0 : T.toc) === !0 ? Ke(a) : null, m = !!(u && u.entries.length >= 2), w = ((F = t.fields) == null ? void 0 : F.dashboard) === !0, v = ((A = t.fields) == null ? void 0 : A["scroll-story"]) === !0, y = typeof ((C = t.fields) == null ? void 0 : C["obs-updated"]) == "string" ? t.fields["obs-updated"] : "", E = t.contentMarkdown.trim().split(/\s+/).length, b = Math.max(1, Math.round(E / 220));
  return /* @__PURE__ */ l("article", { "data-rubric": w ? "news-tech-ia" : x, className: `lx-article${p ? "" : " lx-article--page"}${t.slug === "qui-suis-je" ? " lx-article--about" : ""}`, children: [
    /* @__PURE__ */ l("header", { className: `lx-band lx-band--article${_ ? " lx-band--photo" : ""}${S ? " lx-band--3d" : ""}${w ? " lx-band--obs" : ""}`, "data-shade": _ && ((k = t.fields) == null ? void 0 : k["photo-shade"]) === !0 ? "" : void 0, children: [
      _ ? /* @__PURE__ */ e("div", { className: "lx-band__art lx-band__photo", "aria-hidden": "true", "data-3d-dir": S || void 0, "data-3d-runtime": S ? "/agent3d/agent3d-runtime/agent3d-photo.js" : void 0, children: /* @__PURE__ */ e("img", { src: c, alt: "" }) }) : /* @__PURE__ */ e(B, { seed: t.slug, width: 1600, height: 720, cols: 110, className: "lx-band__art" }),
      /* @__PURE__ */ l("div", { className: "lx-band__inner", children: [
        p && o && /* @__PURE__ */ e("a", { className: "lx-band__rubric", href: L(`/${ie(o)}`), children: o.name }),
        w && /* @__PURE__ */ e("span", { className: "lx-band__rubric", children: "Observatoire" }),
        w && y && /* @__PURE__ */ l("div", { className: "lx-obs__updated", children: [
          /* @__PURE__ */ e("span", { className: "lx-obs__live" }),
          "Mis à jour le ",
          y,
          " · mise à jour hebdomadaire"
        ] }),
        /* @__PURE__ */ e("h1", { children: t.title }),
        t.excerpt && /* @__PURE__ */ e("p", { className: "lx-band__lead", children: t.excerpt }),
        p && /* @__PURE__ */ l("p", { className: "lx-band__count", children: [
          r && /* @__PURE__ */ e("span", { children: r.url ? /* @__PURE__ */ e("a", { href: r.url, children: r.displayName }) : r.displayName }),
          /* @__PURE__ */ e("time", { dateTime: h.toISOString(), children: f }),
          /* @__PURE__ */ l("span", { children: [
            b,
            " ",
            d("minutes")
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("svg", { className: "lx-band__edge", viewBox: "0 0 1600 90", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: I(N(t.slug), 1600, 90) }) })
    ] }),
    c && !_ && !w && /* @__PURE__ */ l("figure", { className: "lx-figure", children: [
      /* @__PURE__ */ e("img", { src: c, alt: (i == null ? void 0 : i.alt) ?? "" }),
      (i == null ? void 0 : i.caption) && /* @__PURE__ */ e("figcaption", { children: i.caption })
    ] }),
    w ? /* @__PURE__ */ e("div", { className: "lx-dash", dangerouslySetInnerHTML: { __html: a } }) : m && u ? /* @__PURE__ */ l("div", { className: "lx-body lx-body--toc", children: [
      /* @__PURE__ */ e(Ye, { entries: u.entries, label: d("toc"), countLabel: d("tocParts") }),
      /* @__PURE__ */ e("div", { className: "lx-prose", "data-lx-prose": !0, "data-story": v ? "" : void 0, dangerouslySetInnerHTML: { __html: u.html } })
    ] }) : /* @__PURE__ */ e("div", { className: "lx-prose", "data-lx-prose": !0, "data-story": v ? "" : void 0, dangerouslySetInnerHTML: { __html: a } }),
    p && s.length > 0 && /* @__PURE__ */ e("ul", { className: "lx-tags", "aria-label": d("tags"), children: s.map((H) => /* @__PURE__ */ e("li", { children: H.name }, H.id)) }),
    p && /* @__PURE__ */ l(R, { children: [
      /* @__PURE__ */ e(Pe, { site: n, post: t, author: r, hero: i, primaryTerm: o }),
      /* @__PURE__ */ l("section", { className: "lx-related", "data-lx-related": !0, "data-current": t.id, "data-term": t.primaryTermId, hidden: !0, children: [
        /* @__PURE__ */ e("h2", { children: d("continue") }),
        /* @__PURE__ */ e("div", { className: "lx-related__list" })
      ] }),
      /* @__PURE__ */ l("div", { className: "lx-climb", "data-lx-climb": !0, hidden: !0, "aria-hidden": "true", children: [
        /* @__PURE__ */ l("svg", { viewBox: "0 0 1600 60", preserveAspectRatio: "none", children: [
          /* @__PURE__ */ e("path", { className: "lx-climb__base", d: te(N(t.slug), 1600, 60) }),
          /* @__PURE__ */ e("path", { className: "lx-climb__done", d: te(N(t.slug), 1600, 60) })
        ] }),
        /* @__PURE__ */ e("span", { className: "lx-climb__dot" })
      ] })
    ] })
  ] });
}
function de({ posts: n, site: t, lead: a = !0 }) {
  const r = j(t);
  return n.length === 0 ? /* @__PURE__ */ e("p", { className: "lx-empty", children: r("empty") }) : /* @__PURE__ */ e("div", { className: "lx-trail", "data-lx-trail": !0, children: n.map((i, o) => {
    var p;
    const s = W((p = i.category) == null ? void 0 : p.url), d = a && o === 0, c = $(i.hero, d ? "large" : "medium");
    return /* @__PURE__ */ l("article", { className: `lx-way${d ? " lx-way--first" : ""}`, "data-rubric": s, children: [
      /* @__PURE__ */ e("span", { className: "lx-way__pin", "aria-hidden": "true" }),
      /* @__PURE__ */ e("a", { className: "lx-way__art", href: "/" + i.url, tabIndex: -1, "aria-hidden": "true", children: c ? /* @__PURE__ */ e("img", { src: c, alt: "", loading: "lazy" }) : /* @__PURE__ */ e(B, { seed: i.slug, cols: d ? 64 : 44 }) }),
      /* @__PURE__ */ l("div", { className: "lx-way__text", children: [
        /* @__PURE__ */ l("p", { className: "lx-way__meta", children: [
          i.dateLabel && /* @__PURE__ */ e("span", { children: i.dateLabel }),
          i.category && /* @__PURE__ */ e("a", { href: L(i.category.url), children: i.category.name })
        ] }),
        /* @__PURE__ */ e("h3", { children: /* @__PURE__ */ e("a", { href: "/" + i.url, children: i.title }) }),
        i.excerpt && /* @__PURE__ */ e("p", { className: "lx-way__excerpt", children: i.excerpt })
      ] })
    ] }, i.id);
  }) });
}
function Qe({ site: n, term: t, posts: a, archivesLink: r }) {
  var c;
  const i = j(n), o = (c = P.find((p) => p.slug === t.slug)) == null ? void 0 : c.slug, [s, ...d] = a;
  return /* @__PURE__ */ l(R, { children: [
    /* @__PURE__ */ e(oe, { site: n, post: s, rubric: o, label: t.name, edgeSeed: t.slug }),
    d.length > 0 && /* @__PURE__ */ l("section", { className: "lx-section lx-section--flush", "data-rubric": o, children: [
      /* @__PURE__ */ l("h2", { className: "lx-section__title lx-section__title--small", children: [
        i("earlier"),
        " ",
        /* @__PURE__ */ l("span", { children: [
          d.length,
          " ",
          i(d.length > 1 ? "articles" : "article")
        ] })
      ] }),
      /* @__PURE__ */ e(de, { posts: d, site: n, lead: !1 }),
      r && /* @__PURE__ */ e("p", { className: "lx-more", children: /* @__PURE__ */ e("a", { href: L(r.href), children: r.label }) })
    ] })
  ] });
}
function et({ site: n, author: t, posts: a }) {
  const r = $(t.avatar, "small");
  return /* @__PURE__ */ l(R, { children: [
    /* @__PURE__ */ l("header", { className: "lx-band lx-band--author", children: [
      /* @__PURE__ */ e(B, { seed: t.displayName, width: 1600, height: 620, cols: 110, className: "lx-band__art" }),
      /* @__PURE__ */ l("div", { className: "lx-band__inner", children: [
        r && /* @__PURE__ */ e("img", { className: "lx-avatar", src: r, alt: "", width: 120, height: 120 }),
        /* @__PURE__ */ e("h1", { children: t.displayName }),
        t.title && /* @__PURE__ */ e("p", { className: "lx-band__lead", children: t.title }),
        t.bio && /* @__PURE__ */ e("p", { className: "lx-band__bio", children: t.bio }),
        t.socials && t.socials.length > 0 && /* @__PURE__ */ e("ul", { className: "lx-socials", children: t.socials.map((i) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e("a", { href: i.url, rel: "me noopener", "aria-label": ue(i.network), children: /* @__PURE__ */ e(ge, { network: i.network }) }) }, i.network)) })
      ] }),
      /* @__PURE__ */ e("svg", { className: "lx-band__edge", viewBox: "0 0 1600 90", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: I(N(t.id), 1600, 90) }) })
    ] }),
    /* @__PURE__ */ e("section", { className: "lx-section lx-section--flush", children: /* @__PURE__ */ e(de, { posts: a, site: n }) })
  ] });
}
function tt({ site: n, message: t }) {
  const a = j(n);
  return /* @__PURE__ */ l("section", { className: "lx-lost", children: [
    /* @__PURE__ */ e(B, { seed: "hors-sentier", width: 1600, height: 900, cols: 120, className: "lx-lost__art" }),
    /* @__PURE__ */ l("div", { className: "lx-lost__copy", children: [
      /* @__PURE__ */ e("p", { className: "lx-lost__code", children: "404" }),
      /* @__PURE__ */ e("h1", { children: a("notFoundTitle") }),
      /* @__PURE__ */ e("p", { children: t ?? a("notFoundText") }),
      /* @__PURE__ */ e("a", { className: "lx-button", href: L(n.homePath ?? "/index.html"), children: a("backHome") })
    ] })
  ] });
}
function nt({ config: n, save: t }) {
  const { t: a } = ve("theme-leaux-altitude"), [r, i] = Q(ee(n)), [o, s] = Q(!1);
  be(() => i(ee(n)), [n]);
  async function d(c) {
    c.preventDefault(), s(!0);
    try {
      await t({ ...n, hero: r }), fe.success(a("settings.saved"));
    } finally {
      s(!1);
    }
  }
  return /* @__PURE__ */ l("form", { onSubmit: d, "data-form-type": "other", className: "max-w-xl space-y-4", children: [
    /* @__PURE__ */ e("h1", { className: "text-xl font-semibold", children: a("settings.title") }),
    ["firstLine", "secondLine", "tagline"].map((c) => /* @__PURE__ */ l("label", { className: "block space-y-1", children: [
      /* @__PURE__ */ e("span", { className: "label", children: a(`settings.${c}`) }),
      /* @__PURE__ */ e("input", { className: "input w-full", value: r[c], onChange: (p) => i({ ...r, [c]: p.target.value }) })
    ] }, c)),
    /* @__PURE__ */ e("button", { type: "submit", className: "btn btn-primary", disabled: o, children: /* @__PURE__ */ e("span", { children: a("settings.save") }) })
  ] });
}
const at = {
  en: {
    public: {
      menu: "Menu",
      close: "Close",
      search: "Search",
      mainNav: "Main",
      footerNav: "Footer",
      tags: "Tags",
      empty: "Nothing published here yet.",
      notFoundTitle: "Off trail",
      notFoundText: "This page does not exist or has moved.",
      backHome: "Back to the home page",
      by: "By",
      minutes: "min read",
      latest: "Latest posts",
      sections: "Where to climb next?",
      continue: "Keep reading",
      article: "post",
      articles: "posts",
      publishedWith: "Published with AgentCMS",
      toc: "Contents",
      tocParts: "sections",
      featured: "Latest post",
      readPost: "Read the post",
      earlier: "Earlier posts",
      allSection: "The whole section",
      projectsTitle: "My projects",
      obsTag: "The numbers behind the AI wave, updated every week",
      obsAll: "Open the observatory",
      homeTitle: "AI, transformation and tech projects",
      r: { "transition-ia": "What I did, and what I learned", "mes-projets": "Things I build on my own time", passions: "Treks, summits and the rest", "news-tech-ia": "AI development news", edito: "Work, management, moods" }
    },
    settings: { navLabel: "Leaux Altitude", title: "Leaux Altitude settings", firstLine: "Title, first line", secondLine: "Title, second line", tagline: "Tagline", save: "Save", saved: "Saved. Run Regenerate → Home to publish it." }
  },
  fr: {
    public: {
      menu: "Menu",
      close: "Fermer",
      search: "Rechercher",
      mainNav: "Principal",
      footerNav: "Pied de page",
      tags: "Étiquettes",
      empty: "Rien de publié ici pour l'instant.",
      notFoundTitle: "Hors sentier",
      notFoundText: "Cette page n'existe pas ou a été déplacée.",
      backHome: "Revenir à l'accueil",
      by: "Par",
      minutes: "min de lecture",
      latest: "Derniers articles",
      sections: "Par où monter ?",
      continue: "Continuer la lecture",
      article: "article",
      articles: "articles",
      publishedWith: "Publié avec AgentCMS",
      toc: "Sommaire",
      tocParts: "parties",
      featured: "Dernier article",
      readPost: "Lire l'article",
      earlier: "Articles précédents",
      allSection: "Toute la rubrique",
      projectsTitle: "Mes projets",
      obsTag: "Les chiffres qui mesurent la vague IA, mis à jour chaque semaine",
      obsAll: "Voir l'observatoire",
      homeTitle: "IA, transformation et projets tech",
      r: { "transition-ia": "Ce que j'ai fait, ce que j'en retiens", "mes-projets": "Ce que je construis à côté", passions: "Treks, sommets et le reste", "news-tech-ia": "L'actu du développement avec l'IA", edito: "Travail, management, humeurs" }
    },
    settings: { navLabel: "Leaux Altitude", title: "Réglages Leaux Altitude", firstLine: "Titre, première ligne", secondLine: "Titre, deuxième ligne", tagline: "Accroche", save: "Enregistrer", saved: "Enregistré. Lancez Régénérer → Accueil pour publier." }
  }
}, st = {
  id: "leaux-altitude",
  name: "Leaux Altitude",
  version: "1.8.11",
  description: "Dedicated theme for leaux.ovh: generative topographic art, one trail per section.",
  readme: ye,
  scssEntry: "theme.css",
  cssText: _e,
  // Uploaded as theme-assets/leaux-altitude-menu.js; fills the menus from
  // data/menu.json so menu edits don't require regenerating every page.
  jsText: we,
  // The home gets the newest posts of every category (props.categories).
  homeCategoryPosts: Fe,
  // Image variants generated for every upload while this theme is active.
  imageFormats: {
    inputFormats: [".jpg", ".jpeg", ".png", ".webp", ".gif"],
    outputFormat: "webp",
    quality: 80,
    defaultFormat: "medium",
    formats: {
      small: { width: 480, height: 320, fit: "cover" },
      medium: { width: 960, height: 640, fit: "cover" },
      large: { width: 1600, height: 900, fit: "cover" },
      // Round project logos on the home (field "project-logo").
      square: { width: 320, height: 320, fit: "cover" }
    }
  },
  templates: {
    base: qe,
    home: Ge,
    single: Ze,
    category: Qe,
    author: et,
    notFound: tt
  },
  // /theme-settings page: hero texts.
  settings: { navLabelKey: "settings.navLabel", defaultConfig: re, component: nt, schema: Ne },
  // Translations, namespace "theme-leaux-altitude" (admin UI + public labels).
  i18n: at
};
export {
  st as default
};
