import Link from "next/link"
import { exampleResultHref, EXAMPLE_RESULTS, type ExampleResultId } from "@/services/exampleResults"

export default function ExampleResultsLink({ example }: { example: ExampleResultId }) {
  const href = exampleResultHref(example)
  return href ? (
    <Link
      href={href}
      aria-label={`View precomputed results for ${EXAMPLE_RESULTS[example].title}`}
      className="font-semibold text-[#523b8e] underline underline-offset-4 hover:text-[#3b266f]"
    >
      View precomputed results
    </Link>
  ) : (
    <span className="text-black/65">Precomputed results not yet published</span>
  )
}
