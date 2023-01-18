const { SlashCommandBuilder } = require("@discordjs/builders")

module.exports = {
	data: new SlashCommandBuilder()
        .setName("loop")
        .setDescription("Zapętla piosenkę/i z Queue")
        .addStringOption(option => option.setName('mode').setDescription('Tryb Zapętlenia').setRequired(true)
        .addChoices(
            { name: 'Off', value: '0'},
            { name: 'Track', value: '1' },
            { name: 'Queue', value: '2' },
            { name: 'AutoPlay', value: '3' })
        ),
	execute: async ({ client, interaction }) => {
		const queue = client.player.getQueue(interaction.guildId);
        let mode = interaction.options.getString("mode")

		if (!queue){ // Check if the queue is empty
			await interaction.reply("Nic nie gra towarzyszu");
			return;
		}

		else{
            switch(parseInt(mode)){
                case 0:
                    queue.setRepeatMode(0)
                    await interaction.reply("Odpętlono")
                    break
                case 1:
                    queue.setRepeatMode(1)
                    await interaction.reply("Zapętlono obecną piosenkę")
                    break
                case 2:
                    queue.setRepeatMode(2)
                    await interaction.reply("Zapętlono całą kolejkę piosenek")
                    break
                case 3:
                    queue.setRepeatMode(3)
                    await interaction.reply(`Wsm to nie wiem co to robi... "AutoPlay" ¯\\_(ツ)_/¯`)
                    break
            }
        }
	},
}

//     QueueRepeatMode2[QueueRepeatMode2["OFF"] = 0] = "OFF";
//     QueueRepeatMode2[QueueRepeatMode2["TRACK"] = 1] = "TRACK";
//     QueueRepeatMode2[QueueRepeatMode2["QUEUE"] = 2] = "QUEUE";
//     QueueRepeatMode2[QueueRepeatMode2["AUTOPLAY"] = 3] = "AUTOPLAY";