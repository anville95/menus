import type { PropsWithoutRef, ReactNode } from "react";

/**
 * A sample image button
 * @param value - The value attribute fot the input button
 * @param src - The src attribute for the image tag
*/
export default function ImageButton({ value, src }: PropsWithoutRef<{ value: string, src: string }>): Promise<ReactNode> | ReactNode {
  return (
    <div className="anville-image-button">
      <img src={src} />
      <i>{value}</i>
    </div>
  )
}