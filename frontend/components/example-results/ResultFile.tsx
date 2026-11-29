"use client"

import { useEffect, useState } from "react"
import MolstarViewer from "@/components/protein-viewer/MolstarViewer"

const MAX_PREVIEW_BYTES = 64 * 1024
const MAX_TABLE_ROWS = 26

function parseCsv(text: string, complete: boolean) {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ""
  let quoted = false

  for (let i = 0; i < text.length && rows.length < MAX_TABLE_ROWS; i++) {
    const char = text[i]
    if (char === '"') {
      if (quoted && text[i + 1] === '"') {
        cell += '"'
        i++
      } else {
        quoted = !quoted
      }
    } else if (!quoted && char === ",") {
      row.push(cell)
      cell = ""
    } else if (!quoted && (char === "\r" || char === "\n")) {
      if (char === "\r" && text[i + 1] === "\n") i++
      row.push(cell)
      rows.push(row)
      row = []
      cell = ""
    } else {
      cell += char
    }
  }

  if (complete && !quoted && rows.length < MAX_TABLE_ROWS && (row.length || cell)) {
    rows.push([...row, cell])
  }
  return rows
}

function TextPreview({ url, table }: { url: string; table: boolean }) {
  const [preview, setPreview] = useState<{ text: string; complete: boolean } | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      const response = await fetch(url, { signal: controller.signal })
      if (!response.ok || !response.body) throw new Error("Preview unavailable")
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let text = ""
      let bytes = 0
      while (bytes < MAX_PREVIEW_BYTES) {
        const { done, value } = await reader.read()
        if (done) {
          setPreview({ text: text + decoder.decode(), complete: true })
          return
        }
        const chunk = value.subarray(0, MAX_PREVIEW_BYTES - bytes)
        bytes += chunk.length
        text += decoder.decode(chunk, { stream: true })
      }
      await reader.cancel()
      setPreview({ text, complete: false })
    }
    load().catch(() => {
      if (!controller.signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [url])

  if (failed) return <p role="status">Couldn’t load the preview. Try downloading the file.</p>
  if (!preview) return <p role="status">Loading preview…</p>
  if (!table) return <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-words text-xs">{preview.text || "(Empty file)"}</pre>

  const [headers, ...rows] = parseCsv(preview.text, preview.complete)
  if (!headers?.length) return <p>No complete rows to preview. Download the CSV to inspect it.</p>
  const columns = headers.slice(0, 20)
  return (
    <>
      <p className="mb-2 text-xs text-black/65">Preview: up to 25 rows and 20 columns. Download the CSV for the full table.</p>
      <div className="max-h-80 overflow-auto">
        <table className="w-full text-left text-xs">
          <thead className="sticky top-0 bg-[#ede6f8]">
            <tr>{columns.map((header, index) => <th key={index} scope="col" className="whitespace-nowrap p-2">{header || `Column ${index + 1}`}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t border-black/10">
                {columns.map((_, col) => <td key={col} className="p-2">{row[col]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default function ResultFile({ file, label, url }: { file: string; label: string; url: string }) {
  const [open, setOpen] = useState(false)
  const ext = file.split(".").at(-1)?.toLowerCase()
  const kind = ext === "pdb" ? "model" : ext === "csv" ? "table" :
    ["png", "jpeg", "jpg", "webp", "gif", "svg"].includes(ext ?? "") ? "image" :
    ext === "txt" || ext === "log" ? "log" : null
  const action = kind === "model" ? "View model" : kind === "table" ? "View table" : kind === "image" ? "Preview image" : "Read log"

  return (
    <li className="py-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="min-w-0 break-words">
          <p className="font-medium text-black/80">{label}</p>
          <p className="text-xs text-black/60">{file}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-[#523b8e]">
          {kind && (
            <button type="button" aria-expanded={open} aria-label={`${open ? "Hide preview" : action}: ${label}`} onClick={() => setOpen(!open)} className="underline underline-offset-4">
              {open ? "Hide preview" : action}
            </button>
          )}
          <a href={url} download={file} aria-label={`Download ${label}`} className="underline underline-offset-4">Download</a>
        </div>
      </div>
      {open && (
        <div className="mt-3 rounded-xl bg-[#f7f3fa] p-3 text-sm text-black/75">
          {kind === "model" && <MolstarViewer pdbUrl={url} showControls />}
          {kind === "image" && <img src={url} alt={label} className="mx-auto max-h-[32rem] max-w-full object-contain" />}
          {(kind === "table" || kind === "log") && <TextPreview url={url} table={kind === "table"} />}
        </div>
      )}
    </li>
  )
}
