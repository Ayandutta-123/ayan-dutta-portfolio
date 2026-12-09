"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config";
import { hasSanityConfig } from "../../../sanity/env";

export default function StudioPage() {
  if (!hasSanityConfig) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#0E1016",
          color: "#e4ded7",
          fontFamily: "system-ui, sans-serif",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: 560, lineHeight: 1.6 }}>
          <h1 style={{ fontSize: "1.75rem", marginBottom: "1rem" }}>
            Connect Sanity (free)
          </h1>
          <ol style={{ paddingLeft: "1.25rem", marginBottom: "1.5rem" }}>
            <li>
              Create a free project at{" "}
              <a
                href="https://www.sanity.io/manage"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#fff" }}
              >
                sanity.io/manage
              </a>
            </li>
            <li>
              Copy your <strong>Project ID</strong>
            </li>
            <li>
              Put it in <code>.env.local</code>:
              <pre
                style={{
                  background: "#212531",
                  padding: "1rem",
                  borderRadius: 8,
                  marginTop: 8,
                  overflow: "auto",
                }}
              >{`NEXT_PUBLIC_SANITY_PROJECT_ID=yourActualId
NEXT_PUBLIC_SANITY_DATASET=production`}</pre>
            </li>
            <li>
              Restart <code>npm run dev</code> and refresh this page
            </li>
          </ol>
          <p style={{ opacity: 0.8 }}>
            Studio will open here at <code>/studio</code> after that.
          </p>
        </div>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
