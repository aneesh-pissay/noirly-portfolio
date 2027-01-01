import type { Metadata } from "next";
import { KitScripts } from "@/components/site/KitScripts";

export const metadata: Metadata = { title: "Page not found" };

/** Every address that doesn't exist, in the home page's hero layout, between the same header and footer. */
export default function NotFound() {
  return (
    <>
      <section className="hero hero--centred" aria-labelledby="missing-h">
        <div className="wrap">
          <div className="hero-text">
            <div className="hero__c">
              <p className="pill">
                <span>404</span>
              </p>
              <h1 id="missing-h">Page not found</h1>
              <p className="hero__lead">This page doesn&apos;t exist, or it has moved.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="/">Back to home</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <KitScripts />
    </>
  );
}
