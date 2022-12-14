const { SlashCommandBuilder } = require("@discordjs/builders")
const { EmbedBuilder } = require("discord.js")

module.exports = {
	data: new SlashCommandBuilder()
        .setName("bvolume")
        .setDescription("Ustawia głośność muzyki(%) dla danego queue.")
        .addStringOption(option => option.setName("volume").setDescription("Poziom głośności").setRequired(true)),

	execute: async ({ client, interaction }) => {

        let volume = interaction.options.getString("volume")
        // Get the queue for the server
		const queue = client.player.getQueue(interaction.guildId)

        // If there is no queue, return
		if (!queue)
        {
            await interaction.reply("There are no songs in the queue");
            return;
        }

        // Skip the current song
		queue.setVolume(volume)

        // Return an embed to the user saying the song has been skipped
        await interaction.reply(`Ustawiono poziom głośności na ${volume}%`);
	},
}