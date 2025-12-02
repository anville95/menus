import { useLayoutEffect, useRef, useState, type PropsWithChildren, type ReactNode, type RefObject } from "react";
import useMenusStyle from "../../hooks/useMenusStyle";

type Style = {
  border?: string,
  backgroundColor?: string,
  padding?: string
}
type ContextualMenuProps = PropsWithChildren<
  {isVisible: boolean} & ({
    style: Style & { top: string | number, left: string | number },
    anchorRef?: RefObject<HTMLElement | null>
  } | {
    anchorRef: RefObject<HTMLElement | null>,
    style?: Style
  })
>

/**
 * A Component for spwaning a contextual menu.
 * @param isVisible - A boolean value indicating whether the menu is supposed to be visible. Use this instead of conditionally rendering the menu.
 * @param anchorRef - A reference to the Component unto which this menu will be positionally anchored to. One must either provide this or the coordinates in style.
 * @param children - The children components of the menu; usually buttons, titles etc.
 * @param style? - An object for styling the menu
*/
function ContextualMenu({ isVisible, anchorRef, children, style }: ContextualMenuProps): Promise<ReactNode> | ReactNode {
  const [position, setPosition] = useState<{
    top?: number,
    left?: number,
    right?: number,
    bottom?: number
  }>({}),
    [borderRadius, setBorderRadius] = useState("0.4rem"),
  contextualMenuRef = useRef<HTMLDivElement | null>(null);
  useMenusStyle();
  useLayoutEffect(() => {
    if (anchorRef && anchorRef.current) {
      const clientRect = anchorRef.current.getBoundingClientRect(),
        newPosition = {} as { top?: number, left?: number, right?: number, bottom?: number };
        let anchorVerticeHorizontal = "" as "left" | "right",
        anchorVerticeVertical = "" as "top" | "bottom";
      if (contextualMenuRef.current) {
        if (clientRect.right + contextualMenuRef.current.offsetWidth < window.innerWidth) {
          newPosition.left = clientRect.right;
          anchorVerticeHorizontal = "left";
        } else {
          newPosition.left = clientRect.left - contextualMenuRef.current.offsetWidth;
          anchorVerticeHorizontal = "right";
        }
        if (clientRect.top - contextualMenuRef.current.offsetHeight > 0) {
          newPosition.top = clientRect.top - contextualMenuRef.current.offsetHeight;
          anchorVerticeVertical = "bottom";
        } else {
          newPosition.top = clientRect.bottom;
          anchorVerticeVertical = "top";
        }
      } else {
        newPosition.left = clientRect.left;
        newPosition.top = clientRect.top;
      }
      setPosition(newPosition);
      setBorderRadius(
        anchorVerticeHorizontal === "left"? (
          anchorVerticeVertical === "bottom"?
          "0.4rem 0.4rem 0.4rem 0":
          "0 0.4rem 0.4rem 0.4rem"
        ): (
          anchorVerticeVertical === "bottom"?
          "0.4rem 0.4rem 0 0.4rem":
          "0.4rem 0 0.4rem 0.4rem"
        )
      )
    } else {
      setPosition({
        top: (!anchorRef)? (style as { top: number }).top: 0,
        left: (!anchorRef)? (style as { left: number }).left: 0
      })
    }
  }, [anchorRef?.current, style, isVisible])

  return (
    <div
      ref={contextualMenuRef}
      style={{ ...style, ...position, borderRadius, display: isVisible? "table": "none" }}
      className="anville-contextual-menu">
      {children}
    </div>
  )
}

export default ContextualMenu;