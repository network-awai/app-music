import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { ONTOLOGY_RID } from "./constants.mts";
import { getSchemaSummary, readIr } from "./runtime.mts";
import * as sdk from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
const USER_TYPES = ["Album", "Artist", "LibraryGrant", "Like", "PlayHistoryEntry", "PlaybackSession", "Playlist", "PlaylistEntry", "QueueItem", "Track"];
const REPO_TYPES = ["McpComponent", "MigrationPlan", "MigrationEvent", "PublicationRecord", "WasmArtifact", "TestSuite", "ModelProvenance", "DependencyFloor", "CatalogEntry"];

describe("network-awai/app-ongaku ontology", () => {
  it("generated SDK manifest matches the compiled user ontology", () => {
    const manifest = JSON.parse(readFileSync(join(osdkDir, "sdk-manifest.json"), "utf8"));
    assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
    assert.match(manifest.ontologySha256, /^[0-9a-f]{64}$/);
    assert.ok(sdk.$Objects.Track && sdk.$Objects.QueueItem && sdk.$Actions.startPlaybackSession);
  });

  it("user ontology holds only user data, with create / delete for every type", () => {
    const summary = getSchemaSummary();
    assert.deepEqual([...summary.objectTypes].sort(), USER_TYPES);
    for (const t of REPO_TYPES) assert.ok(!summary.objectTypes.includes(t), t);
    const ir = readIr("ontology.json");
    const kinds = new Map<string, Set<string>>();
    for (const { actionType } of Object.values<any>(ir.ontology.actionTypes)) {
      const rule = actionType.actionTypeLogic.logic.rules[0];
      const t = rule.addObjectRule?.objectTypeId ?? Object.values<any>(actionType.metadata.parameters).find((p) => p.type.type === "objectReference")?.type.objectReference.objectTypeId;
      if (!kinds.has(t)) kinds.set(t, new Set());
      kinds.get(t)!.add(rule.type);
    }
    for (const t of USER_TYPES) {
      assert.ok(kinds.get(t)?.has("addObjectRule"), `${t} create`);
      assert.ok(kinds.get(t)?.has("deleteObjectRule"), `${t} delete`);
    }
  });

  it("Kotoba OaC companion lists the same classes", () => {
    const user = readFileSync(join(osdkDir, "ontology.oac.kotoba"), "utf8");
    assert.match(user, /\(:schema-version "kotoba\/oac\/v1"\)/);
    assert.deepEqual([...user.matchAll(/\(class :[\w-]+\/(\w+)/g)].map((m) => m[1]).sort(), USER_TYPES);
  });
});
