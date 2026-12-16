// The two permissions Ongaku asks for (LibraryGrant): reading the music library on this device and
// sending sound to the device's audio output. Both stay on the device and can be taken back.
import { deleteLibraryGrant, grantLibraryAccess, revokeLibraryGrant } from "@ongaku/osdk";
import { newId, nowIso, useAction, useAwai } from "../awai-osdk/osdk.js";
import { formatDate } from "../awai-osdk/ui.js";
import { CAPABILITY_JA } from "../lib.js";
import type { OngakuData } from "../App.js";

type Capability = keyof typeof CAPABILITY_JA;
const WHY: Record<Capability, string> = {
  "library-read": "この端末の曲、アルバム、アーティストを一覧にするために使います。",
  "audio-output": "曲を再生するときに、この端末から音を出すために使います。",
};

function GrantRows(props: { data: OngakuData }) {
  const { me } = useAwai();
  const grant = useAction(grantLibraryAccess);
  const revoke = useAction(revokeLibraryGrant);
  return (
    <ul className="kit-list">
      {(Object.keys(CAPABILITY_JA) as Capability[]).map((c) => {
        const active = props.data.grants.find((g) => g.ownerHandle === me && g.capability === c && g.state === "active");
        return (
          <li key={c} className="kit-item">
            <div className="kit-row">
              <span className="kit-item-main kit-grow">
                <span>{CAPABILITY_JA[c]}</span>
                <span className="awai-caption awai-muted">{WHY[c]}</span>
                <span className="awai-caption">{active ? `許可しています（${formatDate(active.grantedAt as string)}から）` : "許可していません"}</span>
              </span>
              {active ? (
                <button type="button" className="awai-button awai-button--text" onClick={() => void revoke.run({ objectToModifyParameter: active.grantId, state: "revoked", actorKind: "human", revokedAt: nowIso() }, `「${CAPABILITY_JA[c]}」の許可を取り消しました。`)}>
                  取り消す
                </button>
              ) : (
                <button
                  type="button"
                  className="awai-button awai-button--primary"
                  onClick={() => void grant.run({ grantId: newId("grant"), ownerHandle: me, capability: c, state: "active", actorKind: "human", grantedAt: nowIso() }, `「${CAPABILITY_JA[c]}」を許可しました。`)}
                >
                  許可する
                </button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** First run: nothing is listed until the person allows reading the library. */
export function Permissions(props: { data: OngakuData }) {
  return (
    <section aria-labelledby="ongaku-permissions">
      <h2 id="ongaku-permissions">はじめに許可してください</h2>
      <p>音楽アプリは、次の2つを許可すると使えます。どちらもこの端末の中だけで使い、設定からいつでも取り消せます。</p>
      <GrantRows data={props.data} />
    </section>
  );
}

export function SettingsScreen(props: { data: OngakuData }) {
  const { me } = useAwai();
  const del = useAction(deleteLibraryGrant);
  const revoked = props.data.grants.filter((g) => g.ownerHandle === me && g.state === "revoked");
  return (
    <>
      <section aria-labelledby="ongaku-settings-perm">
        <h2 className="kit-section-title" id="ongaku-settings-perm">
          許可
        </h2>
        <GrantRows data={props.data} />
      </section>
      {revoked.length > 0 ? (
        <section aria-labelledby="ongaku-settings-past">
          <h2 className="kit-section-title" id="ongaku-settings-past">
            取り消した許可の記録
          </h2>
          <ul className="kit-list">
            {revoked.map((g) => (
              <li key={g.grantId} className="kit-row">
                <span className="kit-grow">
                  {CAPABILITY_JA[g.capability as Capability]}
                  <span className="awai-caption awai-muted">　{g.revokedAt ? `${formatDate(g.revokedAt as string)}に取り消し` : ""}</span>
                </span>
                <button type="button" className="awai-button awai-button--text" aria-label={`${CAPABILITY_JA[g.capability as Capability]}の取り消しの記録を削除`} onClick={() => void del.run({ objectToDeleteParameter: g.grantId }, "記録を削除しました。")}>
                  記録を削除
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <p className="awai-caption awai-muted">音楽アプリはネットワークを使いません。記録はこの端末の中にだけあります。</p>
    </>
  );
}
