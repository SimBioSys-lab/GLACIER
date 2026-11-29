import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import ResultFile from "@/components/example-results/ResultFile"
import { EXAMPLE_RESULTS, getExampleResultGroups, type ExampleResultId } from "@/services/exampleResults"

export function generateStaticParams() {
  return Object.keys(EXAMPLE_RESULTS).map((example) => ({ example }))
}

export default async function ExampleResultsPage({ params }: { params: Promise<{ example: string }> }) {
  const { example } = await params
  if (!Object.hasOwn(EXAMPLE_RESULTS, example)) notFound()
  const id = example as ExampleResultId
  const { title, tool, toolPath } = EXAMPLE_RESULTS[id]
  const groups = getExampleResultGroups(id)

  return (
    <div className="min-h-screen bg-[#f5f2fa]">
      <Header />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-8">
        <Link href={toolPath} className="inline-flex items-center gap-2 text-sm font-semibold text-[#523b8e] hover:underline">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to {tool}
        </Link>
        <h1 className="mt-6 text-3xl font-semibold text-black/85 sm:text-4xl">{title} example results</h1>
        {groups.length ? (
          <p className="mt-3 text-black/70">Browse final files from a completed {tool} run. No submission is needed.</p>
        ) : (
          <p className="mt-3 text-black/70">Precomputed results for this example have not been published yet.</p>
        )}
        <Link href="/documentation#results" className="mt-4 inline-block font-semibold text-[#523b8e] underline underline-offset-4">
          How to read your results
        </Link>
        <div className="mt-8 space-y-4">
          {groups.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`} className="rounded-2xl border border-black/10 bg-white px-4 py-5 sm:px-6">
              <h2 id={`group-${group.id}`} className="text-xl font-semibold text-black/80">{group.title}</h2>
              <ul className="mt-3 divide-y divide-black/10">
                {group.files.map((artifact) => <ResultFile key={artifact.file} {...artifact} />)}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
