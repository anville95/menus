import { useInsertionEffect } from "react";

const STYLE_BLOCKS: string[] = [
  `:root {
    --border: solid 1px #770;
    --root-bg-color: #ff9;
    --button-bg-color: #dd9;
    --button-hover-bg-color: #bb7;
    --button-active-bg-color: #995;
  }`,
  `div#anville-menus-bg-tint {
    position: fixed;
    top: 0;
    left: 0;
    display: table;
    width: 100vw;
    height: 100vh;
    background-color: #0008;
    z-index: 9;
  }`,
  `div#anville-toggle-options-menu {
    display: table;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 12;
    background-color: var(--button-bg-color);
    border: var(--border);
    border-radius: 0.3rem;
    padding: 0 0.2rem;
  }`,
  `div#anville-toggle-options-menu div {
    display: table;
    width: 0.8rem;
    height: 0.1rem;
    margin: 0.2rem 0;
    background-color: #330;
  }`,
  `div#anville-options-menu {
    display: table;
    position: fixed;
    top: 0;
    left: 0;
    min-height: 1rem;
    min-width: 1rem;
    background-color: #ff9;
    border: var(--border);
    border-radius: 0 0.4rem 0.4rem 0;
    padding: 0.2rem;
    z-index: 12;
  }`,
  `input.anville-text-button {
    display: table;
    font-size: 0.8rem;
    color: #770;
    background-color: var(--button-bg-color);
    border: solid 1px #770;
    border-radius: 0.3rem;
    padding: 0.2rem 0.4rem;
    margin: 0.2rem 0;
  }`,
  `div.anville-image-button {
    display: table;
    border: var(--border);
    background-color: var(--button-bg-color);
    padding: 0.2rem;
    border-radius: 0.3rem;
    margin: 0.2rem 0;
  }`,
  `div.anville-image-button img {
    display: inline-table;
    vertical-align: middle;
    height: 1rem;
    margin-right: 0.1rem;
    user-select: none;
  }`,
  `div.anville-image-button i {
    display: inline-table;
    vertical-align: middle;
    font-style: normal;
    font-size: 0.8rem;
    color: #770;
    user-select: none;
  }`,
  `input.anville-text-button,
    div.anville-image-button,
    div#anville-toggle-options-menu {
    user-select: none;
    cursor: pointer;
  }`,
  `input.anville-text-button:hover,
    div.anville-image-button:hover,
    div#anville-toggle-options-menu:hover {
    background-color: var(--button-hover-bg-color);
  }`,
  `input.anville-text-button:active,
    div.anville-image-button:active,
    div#anville-toggle-options-menu:active {
    background-color: var(--button-active-bg-color);
  }`,
  `div#anville-popup-menu-container {
    display: table;
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: #0008;
    z-index: 12;
  }`,
  `div#anville-popup-menu-container-child {
    display: table-cell;
    vertical-align: middle;
  }`,
  `div#anville-popup-menu {
    display: table;
    margin: 0 auto;
    background-color: #ff9;
    border: var(--border);
    border-radius: 0.4rem;
    padding: 0.2rem 0.4rem;
  }`,
  `div.anville-contextual-menu {
    position: fixed;
    display: table;
    background-color: #ff9;
    border: var(--border);
    padding: 0.2rem 0.4rem;
    z-index: 12;
  }`
]

/**
 * A custom hook for injecting the menus' style
*/
function useMenusStyle() {
  useInsertionEffect(() => {
    let styleElement = document.getElementById("anville-virtualization-style") as HTMLStyleElement;
    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.setAttribute("id", "anville-virtualization-style");
      document.head.appendChild(styleElement);
    }
    STYLE_BLOCKS.map(styleBlock => styleElement.sheet?.insertRule(styleBlock));
    return () => { console.log({styleElement}); document.head.removeChild(styleElement); };
  }, []);
}

export default useMenusStyle;