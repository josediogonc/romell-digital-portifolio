"use client";

import Script from "next/script";
import { clarityProjectId, getClarityOwner } from "@/content/clarity-owner";

type ClarityMetadata = {
  projectId?: string;
  userId?: string;
};

type ClarityConsent = {
  analytics_Storage?: string;
  analytics_storage?: string;
};

type ClarityApi = {
  (
    action: "metadata",
    callback: (
      metadata: ClarityMetadata | null,
      playback: boolean,
      consent?: ClarityConsent,
    ) => void,
    wait: boolean,
    recall: boolean,
    consentInfo: boolean,
  ): void;
  (
    action: "identify",
    customUserId: string,
    sessionId?: string,
    pageId?: string,
    friendlyName?: string,
  ): void;
};

type ClarityWindow = Window & { clarity?: ClarityApi };

let identificationRegistered = false;

function registerOwnerIdentification() {
  const clarity = (window as ClarityWindow).clarity;
  if (identificationRegistered || typeof clarity !== "function") return;

  identificationRegistered = true;
  // Clarity queues this call until its SDK has initialized and can provide
  // the same userId it uses in its own analytics metadata.
  clarity(
    "metadata",
    (metadata, _playback, consent) => {
      const analyticsConsent =
        consent?.analytics_Storage ?? consent?.analytics_storage;
      if (
        metadata?.projectId !== clarityProjectId ||
        analyticsConsent?.toLowerCase() !== "granted"
      ) {
        return;
      }

      const owner = getClarityOwner(metadata.userId);
      if (!owner) return;

      (window as ClarityWindow).clarity?.(
        "identify",
        owner.customUserId,
        undefined,
        undefined,
        owner.friendlyName,
      );
    },
    false,
    true,
    true,
  );
}

export function ClarityAnalytics() {
  return (
    <Script
      id="microsoft-clarity"
      strategy="afterInteractive"
      onReady={() => queueMicrotask(registerOwnerIdentification)}
    >
      {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${clarityProjectId}");`}
    </Script>
  );
}
