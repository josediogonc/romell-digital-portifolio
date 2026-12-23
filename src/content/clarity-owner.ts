export const clarityProjectId = "zev8bhu0pr";

// Only the site owner's IDs belong in this client-side mapping.
// Future visitor identities need a private lookup and their consent.
export const clarityOwner = {
  clarityUserIds: ["wiwlf0", "7z0de"],
  customUserId: "romell-tabosa",
  friendlyName: "Romell Tabosa",
} as const;

export function getClarityOwner(userId: string | null | undefined) {
  return clarityOwner.clarityUserIds.some((id) => id === userId)
    ? clarityOwner
    : null;
}
