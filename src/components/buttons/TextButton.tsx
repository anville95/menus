import type { MouseEventHandler, PropsWithoutRef, ReactNode } from "react";

/**
 * A component for making a simple text button
 * @param value - The value attribute of the input button
 * @param onClick - The click event listener for the input button
*/
export default function TextButton({ value, onClick }: PropsWithoutRef<{ value: string, onClick?: MouseEventHandler }>): Promise<ReactNode> | ReactNode {
  return (
    <input className="anville-text-button" type="button" value={value} onClick={onClick} />
  )
}