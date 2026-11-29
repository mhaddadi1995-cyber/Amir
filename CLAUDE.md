# Project notes for Claude

## Documents: convert with MarkItDown first
For PDF, DOCX, PPTX, XLSX, HTML, EPUB or similar files, convert them to Markdown before reading:
`markitdown <file> -o <file>.md` (or the `markitdown` MCP tool `convert_to_markdown`).
Read the Markdown instead of the binary file. It is smaller, so it costs fewer tokens and keeps headings and tables.

## Video toolkit
The installed skills, agents and tools are listed in `.claude/HYPERFRAMES-TOOLKIT.md`.
After a fresh container, run `bash scripts/setup-hyperframes-toolkit.sh`.
For any short-form script (reel, short, explainer voiceover), use the `script-framework` skill.
