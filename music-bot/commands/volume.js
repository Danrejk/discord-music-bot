const { SlashCommandBuilder } = require("@discordjs/builders")
const { EmbedBuilder } = require("discord.js")

const fs=require("fs");
const configName = '../config.json'
const config = require(configName);

module.exports = {
	data: new SlashCommandBuilder()
        .setName("volume")
        .setDescription("Ustawia głośność muzyki(%) dla danego queue.")
        .addStringOption(option => option.setName("volume").setDescription("Poziom głośności").setRequired(true))
        .addNumberOption(option => option.setName("bitrate").setDescription("1=AMOGUS MODE, 100k=GOOD SHIT").setRequired(false))
        .addNumberOption(option => option.setName("gain").setDescription("Jak dasz gain to musisz dać BAND").setRequired(false))
        .addNumberOption(option => option.setName("band").setDescription("Jak dasz band to musisz dać GAIN").setRequired(false)),

	execute: async ({ client, interaction }) => {

        let volumeinput = interaction.options.getString("volume")
        let bitrate = interaction.options.getNumber("bitrate")
        let gain = interaction.options.getNumber("gain")
        let band = interaction.options.getNumber("band")

		const queue = client.player.getQueue(interaction.guildId)
		if (!queue){
            await interaction.reply("Nic nie gra kolego.");
            return;
        }
        
        if(volumeinput == "check"){
            await interaction.reply(`Poziom głośności wynosi ${config.volume}% [${queue.connection.volume}]`);
        }else{
            queue.setVolume(volumeinput)
            config.volume = parseInt(volumeinput);
            fs.writeFileSync('config.json',JSON.stringify(config,null, "\t"))

            if(band !== null && gain !== null){
                queue.setEqualizerBand(band ?? 0 , gain ?? 0);
            }
            
            if(bitrate !== null){
                queue.setBitrate(bitrate)
                bitrate = bitrate >= 1000 ? (bitrate - (bitrate%1000))/1000+"k" : bitrate
            }
            
            let content = `Ustawiono poziom głośności na ${config.volume}%`
            content += (bitrate ?? false != false) ? `\n Bitrate = ${bitrate}bps` : ``
            content += (gain ?? false != false) ? `\n Gain = ${gain}` : ``
            content += (band ?? false != false) ? `\n Bandwidth = ${band}` : ``
            await interaction.reply(content)
        }
	},
}