const { SlashCommandBuilder, EmbedBuilder } = require("@discordjs/builders")
// const { MessageEmbed } = require("discord.js")
const { QueryType } = require("discord-player")
const configName = '../config.json'
const config = require(configName);

module.exports = {
	data: new SlashCommandBuilder()
		.setName("play")
		.setDescription("play a song from YouTube.")
		.addStringOption(option => option.setName("url").setDescription("the song's url").setRequired(true))
        ,

	execute: async ({ client, interaction }) => {
		if (!interaction.member.voice.channel){
            return interaction.reply("Musisz być na kanale głosowym, żebym coś ci zagrał.");
        }
		const queue = await client.player.createQueue(interaction.guild);
		if (!queue.connection){
            await queue.connect(interaction.member.voice.channel)
            queue.setVolume(config.volume)
        }

		let embed = new EmbedBuilder()
        let url = interaction.options.getString("url")
        
        const result = await client.player.search(url, {
            requestedBy: interaction.user,
            searchEngine: QueryType.YOUTUBE_VIDEO
        })
        console.log(result)
        if (result.tracks.length === 0)
            return interaction.reply("Bredzisz.")

        const song = result.tracks[0]
        await queue.addTrack(song)

        if (!queue.playing) await queue.play()
        
        embed
            .setDescription(`Prosze kochany: **[${song.title}](${song.url})**`) // WIADOMOŚĆ TYTUŁU PIOSENKI
            .setThumbnail(song.thumbnail)
            .setFooter({ text: `Długość: ${song.duration}`})
        await interaction.reply({embeds: [embed]})
	},
}