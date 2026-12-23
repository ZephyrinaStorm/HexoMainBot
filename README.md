# Website branding update
New dedicated six-page website. Replace only the public folder on the existing Bot-Hosting.net deployment to update the website; keep .env and stored bot data. No command or playback code changed. The logo.png file can also be uploaded as the Discord application icon in the Developer Portal. Set public/site-config.js inviteUrl for a different invite; Music can discover CLIENT_ID via the existing /api/info runtime endpoint.

# Hexo Community 2.0.1 beta
75 original global slash command definitions, excluding music and filters. Node.js 22+. Copy .env.example to .env or keep existing credentials. Back up data.json. Run npm install, npm run register:global, npm start separately. Global registration replaces the application command list. If old guild commands remain, set GUILD_ID and run npm run clear:guild for that server. Enable Server Members intent in the Discord Developer Portal.

This is a command-list restoration, not a production release. Giveaways, stream alerts, starboard, reaction roles, AI imagine and other automation remain incomplete. Prefix and language save preferences only; no prefix dispatch or localization. Local JSON storage retained. Live Discord testing pending. Website policies are drafts.
