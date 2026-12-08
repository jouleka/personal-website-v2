import type { ReactNode } from "react";
import Header from "@/components/sketch/header";
import { SketchDefs } from "@/components/sketch/sketch-defs";
import "./folio.css";

export default function FolioLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SketchDefs />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header home={false} />
      <main id="main-content" className="folio page-width">{children}</main>
    </>
  );
}
