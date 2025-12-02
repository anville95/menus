import type { PropsWithChildren, ReactNode } from "react";
import useMenusStyle from "../../hooks/useMenusStyle";

/**
 * A Component for spawning a popup menu
 * @param closeMenu - A function passed to the menu to be ran when closing it. use it to change is Visible.
 * @param isVisible - A boolean to show whether the menu is visible or not.
 * @param style? - An object for styling the menu.
*/
export default function PopupMenu({closeMenu, isVisible, style, children}: PropsWithChildren<{isVisible: boolean, closeMenu: () => void, style?: { backgroundColor?: string, border?: string, borderRadius?: string, padding?: string }}>): Promise<ReactNode>|ReactNode {
  useMenusStyle()
  return (
    isVisible?
    (
    <div id="anville-popup-menu-container" onClick={closeMenu}>
      <div id="anville-popup-menu-container-child" onClick={closeMenu}>
        <div id="anville-popup-menu" style={style} onClick={e => e.stopPropagation()}>{children}</div>
      </div>
    </div>
    ):
    (<></>)
  )
}