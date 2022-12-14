const { SlashCommandBuilder } = require("@discordjs/builders")

module.exports = {
	data: new SlashCommandBuilder()
        .setName("bpause")
        .setDescription("Pauzuje / Odpauzowuje odtwarzacz dźwiękowo-doznaniowy"),
	execute: async ({ client, interaction }) => {
		const queue = client.player.getQueue(interaction.guildId);

		if (!queue){ // Check if the queue is empty
			await interaction.reply("Nic nie gra towarzyszu");
			return;
		}

		else if (queue.connection.paused == true){
			queue.setPaused(false);
			await interaction.reply("\*Holy Music Resumes\*")
		}

		else if (queue.connection.paused == false){
			queue.setPaused(true);
			await interaction.reply("\*Holy Music Stops\*")
		}
	},
}