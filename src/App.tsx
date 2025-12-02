import { useRef, useState, type ReactNode, type RefObject } from "react"
import OptionsMenu from "./components/menus/OptionsMenu";
import TextButton from "./components/buttons/TextButton";
import ImageButton from "./components/buttons/ImageButton";
import PopupMenu from "./components/menus/PopupMenu";
import ContextualMenu from "./components/menus/ContextualMenu";

export default function MenusDemo(): Promise<ReactNode> | ReactNode {
  const [isPopupMenuVisible, setPopupMenuVisible] = useState(false),
    [isContextualMenuVisible, setContextualMenuVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null)
  return (
    <>
      <OptionsMenu>
        <TextButton value="ClickMe" />
        <TextButton value="ClickMe" />
        <ImageButton value="ClickMe2" src="vite.svg" />
      </OptionsMenu>

      <PopupMenu isVisible={isPopupMenuVisible} closeMenu={() => setPopupMenuVisible(false)}>
        <TextButton value="ClickMe" />
        <TextButton value="ClickMe" />
        <ImageButton value="ClickMe2" src="vite.svg" />
      </PopupMenu>

        <ContextualMenu isVisible={isContextualMenuVisible} anchorRef={ref as RefObject<HTMLDivElement>}>
          <TextButton value="ClickMe" />
          <TextButton value="ClickMe" />
          <ImageButton value="ClickMe2" src="vite.svg" />
        </ContextualMenu>

      <div onClick={() => setPopupMenuVisible(true)} style={{ userSelect: "none", display: "table", position: "fixed", top: 150, left: 50, backgroundColor: "orange", color: "red", padding: "0.4rem", borderRadius: "0.3rem" }}>ShowPopupMenu</div>
      <div ref={ref} onClick={() => setContextualMenuVisible(c => !c)} style={{ userSelect: "none", display: "table", border: "solid 1px red", position: "fixed", bottom: 50, left: 250, padding: "0.2rem", borderRadius: "0.3rem", backgroundColor: "#dd5" }}>{isContextualMenuVisible? "HIDE CONTEXTUAL MENU": "SHOW CONTEXTUAL MENU"}</div>
    </>
  )
}