# Change Me
Install: download ChangeMe.apk on your phone and open it.
Sync: make a fine-grained GitHub token (only change-me-data, Contents read/write) and paste it under Sync.
AI access: add to your AI app's MCP config:
`{"mcpServers":{"change-me":{"command":"node","args":["/full/path/mcp/server.mjs"],"env":{"GH_TOKEN":"your token"}}}}`

## What the app tracks
- **Clean-day streak** (NoFap commitment) + year heatmap; a slip logs the trigger (Bored / Stressed / Lonely / Late at night) and restarts the count.
- **Atomic Habits levels** from the clean-day count: L1 Foundation (1–6) · L2 Show up (7–13, meditation + movement) · L3 Strengthen (14–20, revision 2, skincare, water) · L4 Build (21+, exercise, skill learning, video batching).
- **Timetable modes**: Free day (Sat–Tue/holidays), College day (Wed–Fri, out 07:00–17:00, live plan 17:30–23:00), Exam day (Marketing Unit 9, Tue 6 Jan 2027). Each block has a time label and level; locked blocks stay greyed until the level unlocks.
- **Evening health log**: bed/wake time, water, phone minutes (120 budget), exercise, meditation, mood; sleep target 23:00.
- **Missed-day check**: a gap day shows a catch-up card — "No, kept going" continues the streak; "Yes, slipped" opens the slip log.
- Notes to yourself; urge 10-minute breathing timer.

## Data schema (MCP compatible)
`data.json` keeps the original keys `start, habits, days, slips, notes`. Extensions live inside `days[date]`: `b:<blockId>` timetable ticks, habit names as keys, and `_bed, _wake, _water, _phone, _ex, _med, _mood, _mode, _gapKept` metadata. `set_data` still requires `habits, days, slips, notes`.
