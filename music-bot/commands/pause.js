const { SlashCommandBuilder } = require("@discordjs/builders")
const configName = '../config.json'
const config = require(configName);

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = {
	data: new SlashCommandBuilder()
        .setName("pause")
        .setDescription("Pauzuje / Odpauzowuje odtwarzacz dźwiękowo-doznaniowy"),
	execute: async ({ client, interaction }) => {
		const queue = client.player.getQueue(interaction.guildId);

		if (!queue){ // Check if the queue is empty
			await interaction.reply("Nic nie gra towarzyszu");
			return;
		}

		else if (queue.connection.paused == true){
			queue.setPaused(false)
			await interaction.reply("\*Holy Music begins to resume\*")
			while(queue.connection.volume < config.setvolume){
				queue.setVolume(queue.connection.volume + ((queue.connection.volume/50) > 1 ? (queue.connection.volume/50) : 1))
				await sleep(100)
			}
			queue.setVolume(config.setvolume)
			await interaction.editReply("\*Holy Music resumed\*")
		}

		else if (queue.connection.paused == false){
			await interaction.reply("\*Holy Music begins to stop\*")
			while(queue.connection.volume > 1){
				queue.setVolume(queue.connection.volume - ((queue.connection.volume/50) > 1 ? (queue.connection.volume/50) : 1))
				await sleep(100)
			}
			queue.setVolume(0)
			queue.setPaused(true);
			await interaction.editReply("\*Holy Music stoped\*")
		}
	},
}