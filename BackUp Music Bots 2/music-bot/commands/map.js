const { SlashCommandBuilder } = require("@discordjs/builders")

const configName = '../config.json'
const config = require(configName);

map = config.map

module.exports = {
	data: new SlashCommandBuilder()
        .setName("map")
        .setDescription("Sprawdź mapę"),
	execute: async ({ client, interaction }) => {
        if(interaction.member.roles.cache.some(r => r.id === "1012107275487432745")) {
            await interaction.reply({content: "*<@"+interaction.user.id+"> zerka na mapę:*\n"+map,
            ephemeral: true});
        }
        else{
            await interaction.reply("Nie")
        }
	},
}