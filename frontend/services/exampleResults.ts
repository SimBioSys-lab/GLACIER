import publishedResults from "@/data/publishedExampleResults.json"

export const EXAMPLE_RESULTS = {
  spikeD: { title: "Delta Spike", tool: "GlycoShield", toolPath: "/glycoshield" },
  bg505: { title: "BG505 SOSIP", tool: "GlycoShield", toolPath: "/glycoshield" },
  "2b4c": { title: "2B4C", tool: "VASCO", toolPath: "/vasco" },
} as const

export type ExampleResultId = keyof typeof EXAMPLE_RESULTS

export const RESULT_GROUPS = {
  structure: "Aligned structure",
  gef: "Glycan encounter factor (GEF)",
  network: "Network analysis",
  additional: "Additional analysis",
  predictions: "Interface predictions",
  logs: "Final log",
} as const

type ResultGroup = keyof typeof RESULT_GROUPS
type ResultArtifact = { file: string; label: string }
type ResultManifest = Partial<Record<ExampleResultId, Partial<Record<ResultGroup, ResultArtifact[]>>>>

export function getExampleResultGroups(id: ExampleResultId) {
  const manifest: ResultManifest = publishedResults
  const groups = manifest[id]
  return (Object.keys(RESULT_GROUPS) as ResultGroup[]).flatMap((group) => {
    const files = (groups?.[group] ?? []).flatMap(({ file, label }) => {
      // Public result files belong to this example and use a flat, curated inventory.
      if (!/^[a-z0-9][a-z0-9._-]*$/i.test(file)) return []
      return [{ file, label, url: `/example-results/${id}/${file}` }]
    })
    return files.length ? [{ id: group, title: RESULT_GROUPS[group], files }] : []
  })
}

export function exampleResultHref(id: ExampleResultId) {
  return getExampleResultGroups(id).length ? `/example-results/${id}` : null
}
