import { useState } from "react";
import { useObservableClient } from "@osdk/react";
import { actionErrorText, useAwai } from "../awai-osdk/osdk.js";
import { SAMPLE_ARTIST_ID, sampleSteps } from "../seed.js";
import type { OngakuData } from "../App.js";

/** Fill Ongaku with synthetic sample data, through the same OSDK actions as the screens. */
export function SampleDataButton(props: { data: OngakuData }) {
  const client = useObservableClient();
  const { me, notify } = useAwai();
  const [busy, setBusy] = useState(false);
  if (props.data.artistById.has(SAMPLE_ARTIST_ID) || props.data.tracks.length > 0) return null;
  return (
    <button
      type="button"
      className="awai-button awai-button--tonal"
      disabled={busy}
      aria-busy={busy}
      onClick={async () => {
        setBusy(true);
        try {
          for (const [def, params] of sampleSteps(me)) await client.applyAction(def as never, params as never);
          notify("例の曲を入れました。");
        } catch (err) {
          notify(actionErrorText(err));
        } finally {
          setBusy(false);
        }
      }}
    >
      例の曲を入れて試す
    </button>
  );
}
