import 'dotenv/config';
import {REST,Routes,SlashCommandBuilder,PermissionFlagsBits} from 'discord.js';
import fs from 'node:fs';
const cats=JSON.parse(fs.readFileSync('commands.json'));
const admin=['Config','Moderation','Auto Roles','Reaction Roles','Starboard','Stream Alerts','Giveaways'];
const commands=Object.entries(cats).flatMap(([category,names])=>names.map(name=>{let b=new SlashCommandBuilder().setName(name).setDescription(`${category}: ${name}`).setDMPermission(false);if(admin.includes(category)||['setxp','resetxp','levelchannel','leveltoggle','invitechannel','invitebonus','resetinvites','birthdaychannel'].includes(name))b.setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);return b.addStringOption(o=>o.setName('input').setDescription('Value, text, URL or ID (see /help)').setRequired(false)).addUserOption(o=>o.setName('user').setDescription('Target member')).addChannelOption(o=>o.setName('channel').setDescription('Target channel')).addRoleOption(o=>o.setName('role').setDescription('Target role')).toJSON()}));
const {DISCORD_TOKEN, CLIENT_ID, GUILD_ID} = process.env;
if (!DISCORD_TOKEN || !CLIENT_ID) throw new Error('Set DISCORD_TOKEN and CLIENT_ID.');
const rest = new REST({version:'10'}).setToken(DISCORD_TOKEN);
if (process.argv.includes('--clear-guild')) {
  if (!GUILD_ID) throw new Error('Set GUILD_ID to the old test server ID.');
  await rest.put(Routes.applicationGuildCommands(CLIENT_ID,GUILD_ID),{body:[]});
  console.log('Removed all guild-specific commands for the selected server. Global commands remain.');
} else {
  await rest.put(Routes.applicationCommands(CLIENT_ID),{body:commands});
  console.log(`Registered ${commands.length} global commands.`);
}
