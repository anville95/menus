import type { MouseEventHandler, PropsWithoutRef, ReactNode } from "react";

/**
 * A translucent element for tinting the background when menus (except contextual) are visible.
 * @param onClick - A click event listener for the background tint component
*/
export default function BackgroundTint({onClick}: PropsWithoutRef<{onClick?: MouseEventHandler}>): Promise<ReactNode> | ReactNode {
  return (
    <div id="anville-menus-bg-tint" onClick={onClick}></div>
  )
}