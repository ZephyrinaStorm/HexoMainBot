# Website branding update
New dedicated six-page website. Replace the project files on your existing Bot-Hosting.net deployment, preserving .env and stored bot data. Existing branding and command definitions are retained. The logo.png file can also be uploaded as the Discord application icon in the Developer Portal. Set public/site-config.js inviteUrl for a different invite; Music can discover CLIENT_ID via the existing /api/info runtime endpoint.

# Hexo Main Bot 2.0.2 beta
75 original global slash command definitions, excluding music and filters. Node.js 22+. Copy .env.example to .env or keep existing credentials. Back up data.json. Run npm install and npm start separately. Global slash commands sync on startup. Global registration replaces the application command list. Enable Server Members intent in the Discord Developer Portal.

This is a command-list restoration, not a production release. Giveaways, stream alerts, starboard, reaction roles, AI imagine and other automation remain incomplete. Prefix and language save preferences only; no prefix dispatch or localization. Local JSON storage retained. Live Discord testing pending. Website policies are drafts.

## Global slash commands

All commands are registered at **application/global scope**. No GUILD_ID is required for normal operation. These commands are usable in Discord servers where the bot is installed (subject to server permissions); direct messages remain disabled because the handlers require a server.

The bot syncs the global command catalog automatically when Discord reports the client ready, whether the startup command is `npm start` or `node index.js`. It checks whether the catalog matches before writing. You can also force registration with `npm run register:global`. Registration replaces this application's global command list only; use separate bot tokens/applications for Main, Music and Security. Discord may take time to display updated slash commands.

Old server-specific commands can shadow global commands. After global registration succeeds, remove historical commands from **each old test server** with:
```sh
npm run clear:guild -- YOUR_OLD_SERVER_ID
```
This explicitly deletes only this application's old guild commands for that server, not global commands, settings or messages. You can also use the old GUILD_ID variable as a cleanup-only fallback. There is no guild registration mode. Never put credentials in the repository.
