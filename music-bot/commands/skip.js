const { SlashCommandBuilder } = require("@discordjs/builders")
const { EmbedBuilder } = require("discord.js")
const configName = '../config.json'
const config = require(configName);

module.exports = {
	data: new SlashCommandBuilder()
        .setName("skip")
        .setDescription("Skips the current song")
        .addStringOption(option => option.setName("smooth").setDescription("usunąc dotychczasową kolejkę?").setRequired(false)
            .addChoices(
                { name: 'true', value: "true"})),

	execute: async ({ client, interaction }) => {

        let smooth = interaction.options.getString("smooth") == "true" ? true : interaction.options.getString("smooth")
		let embed = new EmbedBuilder()

        function sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }

		const queue = client.player.getQueue(interaction.guildId)
		if (!queue){
            await interaction.reply("Nie ma czego pominąć.");
            return;
        }
        const currentSong = queue.current

        await interaction.deferReply()


        if(smooth == true){
            if(queue.connection.paused == false){
                while(queue.connection.volume > 1){
                    queue.setVolume(queue.connection.volume - ((queue.connection.volume/40) > 1 ? (queue.connection.volume/40) : 1))
                    await sleep(100)
                }
                queue.setVolume(0)
                queue.skip()
                footer = '[Smoothly Skipped]'
                embed.setFooter({ text: footer })
            }
            else{
			    queue.setPaused(false)
                queue.setVolume(0)
                queue.skip()
            }
            async function wait() {
                if(queue.playing != false) { setTimeout(wait, 100) }
                else {
                    await sleep(5000)
                    while(queue.connection.volume <= config.setvolume){
                        queue.setVolume(queue.connection.volume + ((queue.connection.volume/40) > 1 ? (queue.connection.volume/40) : 1))
                        await sleep(100)
                    }
                    queue.setVolume(config.setvolume)
                }
            }
            wait()
        }
        else{
		    queue.skip()
        }

        await interaction.editReply({
            embeds: [
                embed
                    .setDescription(`Pominięto "${currentSong.title}".`)
            ]
        })
	},
}