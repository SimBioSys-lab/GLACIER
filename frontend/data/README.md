# Publishing completed examples

Copy the reviewed, public final files from a completed run into the matching
directory under `frontend/public/example-results`: `spikeD`, `bg505`, or `2b4c`. Keep this directory
flat and publish only the files intended for public release. Strip personal
information and credentials from any log before publishing it.

In `frontend/data/publishedExampleResults.json`, add an object keyed by the
example ID. Within that object, use the applicable group keys: `structure`,
`gef`, `network`, `additional` (Jason's analysis), `predictions`, and `logs`.
Each group is an array of entries with a `file` (the exact basename) and a
human readable `label`. For example, the aligned structure entry uses
`{"file":"aligned_combined.pdb","label":"Aligned structure"}` once that file is present.

The manifest is the allowlist for the example results page and enables the
corresponding link in the upload form. It does not control files served by
the separate Azure viewer for submitted jobs. Check downloads and previews
after adding a bundle. Do not list input files as completed results.
