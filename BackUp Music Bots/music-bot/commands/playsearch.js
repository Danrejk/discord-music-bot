const { SlashCommandBuilder, EmbedBuilder } = require("@discordjs/builders")
// const { MessageEmbed } = require("discord.js")
const { QueryType } = require("discord-player")

module.exports = {
	data: new SlashCommandBuilder()
		.setName("play_search")
		.setDescription("play a song from YouTube.")
		.addStringOption(option => option.setName("searchterms").setDescription("search keywords").setRequired(true)),
	execute: async ({ client, interaction }) => {
        // Make sure the user is inside a voice channel
		if (!interaction.member.voice.channel){
            return interaction.reply("You need to be in a Voice Channel to play a song.");
        }

        // Create a play queue for the server
		const queue = await client.player.createQueue(interaction.guild);

		if (!queue.connection) await queue.connect(interaction.member.voice.channel)

		let embed = new EmbedBuilder()
		// Search for the song using the discord-player
        let url = interaction.options.getString("searchterms")
        
        const result = await client.player.search(url, {
            requestedBy: interaction.user,
            searchEngine: QueryType.AUTO
        })

        if (result.tracks.length === 0)
            return interaction.editReply("Sorry mały, ale bredzisz.")
        
        // Add the track to the queue
        const song = result.tracks[0]
        await queue.addTrack(song)
        embed
            .setDescription(`**[${song.title}](${song.url})** has been added to the Queue`)
            .setThumbnail(song.thumbnail)
            .setFooter({ text: `Duration: ${song.duration}`})

        // Play the song
        if (!queue.playing) await queue.play()
        
        // Respond with the embed containing information about the player
        await interaction.reply({
            embeds: [embed]
        })
	},
}