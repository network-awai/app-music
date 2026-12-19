// React glue between the generated OSDK client and the on-device engine.
// Screens use @osdk/react hooks directly. The wrapper below only enforces
// VALIDATE_ONLY -> VALIDATE_AND_EXECUTE for every generated Action definition.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Client } from "@osdk/client";
import { OsdkProvider, useOsdkAction } from "@osdk/react";
import type { AwaiHost, ObjectRef, OpenRequest } from "./host.js";
import { openFailureText } from "./host.js";
import type { LocalOntologyEngine } from "./engine.js";

export interface AwaiContextValue {
  engine: LocalOntologyEngine;
  host: AwaiHost;
  objectTypes: readonly string[];
  me: string;
  notify: (text: string) => void;
}
const AwaiContext = createContext<AwaiContextValue | null>(null);

export function useAwai(): AwaiContextValue {
  const value = useContext(AwaiContext);
  if (!value) throw new Error("AwaiProvider missing");
  return value;
}

export function AwaiProvider(props: { client: Client; engine: LocalOntologyEngine; host: AwaiHost; me: string; children: ReactNode }) {
  const [notice, setNotice] = useState("");
  const objectTypes = useMemo(() => Object.keys(props.engine.config.metadata.objectTypes), [props.engine]);
  const value = useMemo<AwaiContextValue>(
    () => ({ engine: props.engine, host: props.host, objectTypes, me: props.me, notify: setNotice }),
    [props.engine, props.host, objectTypes, props.me],
  );
  return (
    <OsdkProvider client={props.client}>
      <AwaiContext.Provider value={value}>
        {props.children}
        <p className="awai-status kit-toast" role="status" aria-live="polite">{notice}</p>
      </AwaiContext.Provider>
    </OsdkProvider>
  );
}

export function actionErrorText(err: unknown): string {
  const validation = (err as { validation?: { submissionCriteria?: Array<{ configuredFailureMessage?: string }> } })?.validation;
  const message = validation?.submissionCriteria?.find((item) => item.configuredFailureMessage)?.configuredFailureMessage;
  return message ?? "保存できませんでした。もう一度お試しください。";
}

/** Validate every Action first and only then execute it, returning true when applied. */
export function useAction(def: Parameters<typeof useOsdkAction>[0]) {
  const { notify } = useAwai();
  const action = useOsdkAction(def);
  const run = useCallback(
    async (params: Record<string, unknown>, done?: string): Promise<boolean> => {
      try {
        const validation = await action.validateAction(params as never);
        if (!validation || (validation as { result?: string }).result !== "VALID") throw new Error("VALIDATE_ONLY did not return VALID");
        await action.applyAction({ ...params, executionMode: "VALIDATE_AND_EXECUTE" } as never);
        if (done) notify(done);
        return true;
      } catch (err) {
        notify(actionErrorText(err));
        return false;
      }
    },
    [action, notify],
  );
  return { run, isPending: action.isPending };
}

export function useOpenApp() {
  const { host, notify } = useAwai();
  return useCallback(
    async (req: OpenRequest) => {
      const result = await host.open(req);
      if (!result.ok) notify(openFailureText(req.app, result.reason));
      return result.ok;
    },
    [host, notify],
  );
}

const LETTERS = "abcdefghijklmnopqrstuvwxyz";
export function newId(prefix: string): string {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return `${prefix}-${Array.from(bytes, (byte) => LETTERS[byte % 26]).join("")}`;
}
export const nowIso = () => new Date().toISOString();

export function useIncoming(onIncoming: (ref: ObjectRef) => void) {
  const { host } = useAwai();
  const handler = useRef(onIncoming);
  handler.current = onIncoming;
  useEffect(() => {
    const take = () => {
      if (document.visibilityState === "hidden") return;
      void host.takeIncoming().then((ref) => ref && handler.current(ref));
    };
    take();
    document.addEventListener("visibilitychange", take);
    return () => document.removeEventListener("visibilitychange", take);
  }, [host]);
}
