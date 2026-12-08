import { useCallback, useState } from "react";
import { toast } from "sonner";

export function useCopy(onCopied?: () => void) {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onCopied?.();
      setCopied(true);
      toast.success("Copied!");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Couldn't copy â€” your browser blocked clipboard access.");
    }
  }, [onCopied]);
  return { copied, copy };
}
