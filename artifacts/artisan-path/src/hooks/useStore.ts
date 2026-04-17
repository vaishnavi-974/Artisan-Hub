
import { useState, useEffect, useCallback } from "react";
import { getState, subscribe, type AppState } from "@/lib/store";
import { t } from "@/lib/translations";
import type { Language } from "@/lib/store";

export function useStore(): AppState {
  const [state, setLocalState] = useState<AppState>(getState);

  useEffect(() => {
    const unsub = subscribe(() => {
      setLocalState({ ...getState() });
    });
    return unsub;
  }, []);

  return state;
}

export function useTranslation(language: Language) {
  const translate = useCallback(
    (key: Parameters<typeof t>[0]) => t(key, language),
    [language]
  );
  return translate;
}
