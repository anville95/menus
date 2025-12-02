import { useState, type PropsWithChildren, type ReactNode } from "react";
import BackgroundTint from "../BackgroundTint";
import useMenusStyle from "../../hooks/useMenusStyle";

/**
 * A Component for spwaning an options menu at the top left of the page.
 * @param style? - An object for styling the menu
*/
export default function OptionsMenu({ children, style }: PropsWithChildren<{style?: { backgroundColor?: string, border?: string, borderRadius?: string, padding?: string }}>): Promise<ReactNode> | ReactNode {
  const [isVisible, setVisible] = useState(false);
  useMenusStyle();
  return (
    isVisible ?
      (
        <>
          <BackgroundTint onClick={() => setVisible(false)} />
          <div id="anville-options-menu" style={style}>
            {children}
          </div>
        </>
      ) :
      (
        <div id="anville-toggle-options-menu" onClick={() => setVisible(true)}>
          <div />
          <div />
          <div />
        </div>
      )
  )
}