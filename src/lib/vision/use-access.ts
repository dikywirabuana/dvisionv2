import { useEffect, useState } from "react";
import type { AppUser } from "@/lib/auth/use-current-user";
import { ensureAccount } from "@/lib/vision/account-api";
import {
  TRIAL_MS,
  trialRemainingMs,
  type AccountAccess,
} from "@/lib/vision/access";

export function useTrialRemaining() {
  const [left, setLeft] = useState(TRIAL_MS);
  useEffect(() => {
    const tick = () => setLeft(trialRemainingMs());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return left;
}

export function useAccountAccess(user: AppUser | null, pollMs = 0) {
  const [access, setAccess] = useState<AccountAccess | null>(null);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  useEffect(() => {
    if (!user) {
      setAccess(null);
      setLoadedId(null);
      return;
    }
    let cancelled = false;
    const load = () =>
      void ensureAccount()
        .then((row) => {
          if (cancelled) return;
          setAccess(row);
          setLoadedId(user.id);
        })
        .catch(() => {
          if (cancelled) return;
          setAccess(null);
          setLoadedId(user.id);
        });
    load();
    if (pollMs > 0) {
      const id = window.setInterval(load, pollMs);
      return () => {
        cancelled = true;
        window.clearInterval(id);
      };
    }
    return () => {
      cancelled = true;
    };
  }, [user?.id, pollMs]);
  const loading = Boolean(user) && loadedId !== user?.id;
  return { access, loading };
}
