# Change Me
Install: download ChangeMe.apk on your phone and open it.
Sync: make a fine-grained GitHub token (only change-me-data, Contents read/write) and paste it under Sync.
AI access: add to your AI app's MCP config:
`{"mcpServers":{"change-me":{"command":"node","args":["/full/path/mcp/server.mjs"],"env":{"GH_TOKEN":"your token"}}}}`
