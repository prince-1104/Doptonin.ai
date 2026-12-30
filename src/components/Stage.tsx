/** A reserved space in the layout. The 3D device sits in whichever one is closest to mid-screen. */
export function Stage({ className = "" }: { className?: string }) {
  return <div data-stage aria-hidden="true" className={`cursor-pointer ${className}`} />;
}
