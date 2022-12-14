const { SlashCommandBuilder, EmbedBuilder } = require("@discordjs/builders")
// const { MessageEmbed } = require("discord.js")
const { QueryType } = require("discord-player")
const configName = '../config.json'
const config = require(configName);

module.exports = {
	data: new SlashCommandBuilder()
		.setName("bplay")
		.setDescription("play a song from YouTube.")
		.addStringOption(option => option.setName("url").setDescription("the song's url").setRequired(true)),

	execute: async ({ client, interaction }) => {
		if (!interaction.member.voice.channel){// Make sure the user is inside a voice channel
            return interaction.reply("You need to be in a Voice Channel to play a song.");
        }

        // Create a play queue for the server
		const queue = await client.player.createQueue(interaction.guild);

		if (!queue.connection){
            await queue.connect(interaction.member.voice.channel)
            queue.setVolume(config.volume)
        }

		let embed = new EmbedBuilder()
        let url = interaction.options.getString("url")
        
        // Search for the song using the discord-player
        const result = await client.player.search(url, {
            requestedBy: interaction.user,
            searchEngine: QueryType.YOUTUBE_VIDEO
        })

        if (result.tracks.length === 0)
            return interaction.reply("Bredzisz.")

        // Add the track to the queue
        const song = result.tracks[0]
        await queue.addTrack(song)
        
        embed
            .setDescription(`Prosze kochany: **[${song.title}](${song.url})**`) // WIADOMOŚĆ TYTUŁU PIOSENKI
            .setThumbnail(song.thumbnail)
            .setFooter({ text: `Długość: ${song.duration}`})

        // Play the song
        if (!queue.playing) await queue.play()
        
        // Respond with the embed containing information about the player
        await interaction.reply({
            embeds: [embed]
        })
	},
}