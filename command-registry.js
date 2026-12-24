import {SlashCommandBuilder,PermissionFlagsBits} from 'discord.js';
import fs from 'node:fs';
const cats=JSON.parse(fs.readFileSync(new URL('./commands.json',import.meta.url)));
const admin=['Config','Moderation','Auto Roles','Reaction Roles','Starboard','Stream Alerts','Giveaways'];
const commands=Object.entries(cats).flatMap(([category,names])=>names.map(name=>{let b=new SlashCommandBuilder().setName(name).setDescription(`${category}: ${name}`).setIntegrationTypes(0).setContexts(0);if(admin.includes(category)||['setxp','resetxp','levelchannel','leveltoggle','invitechannel','invitebonus','resetinvites','birthdaychannel'].includes(name))b.setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);return b.addStringOption(o=>o.setName('input').setDescription('Value, text, URL or ID (see /help)').setRequired(false)).addUserOption(o=>o.setName('user').setDescription('Target member')).addChannelOption(o=>o.setName('channel').setDescription('Target channel')).addRoleOption(o=>o.setName('role').setDescription('Target role')).toJSON()}));

export const registration = () => JSON.parse(JSON.stringify(commands));
