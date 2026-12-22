"use client";

import { ErrorState } from "@/components/ui/error-state";
import { siteTitle } from "@/lib/metadata";
import "../styles/globals.css";

export default function GlobalError({
  unstable_retry,
}: {
  unstable_retry: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-canvas font-body text-ink antialiased">
        <main className="flex flex-1 items-center">
          <ErrorState
            actions={[{ href: "/", label: "Return home" }]}
            code="500 / Error"
            description="The site could not be displayed right now. Try again, or return to the homepage."
            heading="Something went wrong."
            onRetry={() => unstable_retry()}
            title={`Something Went Wrong | ${siteTitle}`}
          />
        </main>
      </body>
    </html>
  );
}
