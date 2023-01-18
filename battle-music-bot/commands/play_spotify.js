const { SlashCommandBuilder, EmbedBuilder } = require("@discordjs/builders")
// const { MessageEmbed } = require("discord.js")
const { QueryType } = require("discord-player")
const configName = '../config.json'
const config = require(configName);

module.exports = {
	data: new SlashCommandBuilder()
		.setName("bplayspotify")
		.setDescription("Plays a playlist/search from YT")
        .addSubcommand(subcommand =>
			subcommand
				.setName("playlist")
				.setDescription("Puść Playlistę ze Spotify")
                .addStringOption(option => option.setName("url").setDescription("link do playlisty (Spotify)").setRequired(true)),
				)
        .addSubcommand(subcommand =>
            subcommand
                .setName("song")
                .setDescription("Puść Piosenkę ze Spotify")
                .addStringOption(option => option.setName("url").setDescription("link do pojedynczej piosenki (Spotify)").setRequired(true)),
                )
        .addSubcommand(subcommand =>
            subcommand
                .setName("album")
                .setDescription("Puść Album ze Spotify")
                .addStringOption(option => option.setName("url").setDescription("link do albumu (Spotify)").setRequired(true)
                )),
        
	execute: async ({ client, interaction }) => {
        // Make sure the user is inside a voice channel
		if (!interaction.member.voice.channel){
            return interaction.reply("You need to be in a Voice Channel to play a song.");
        }

        // Create a play queue for the server
		const queue = await client.player.createQueue(interaction.guild);
		if (!queue.connection){
            await queue.connect(interaction.member.voice.channel)
            queue.setVolume(config.volume)
        }

		let embed = new EmbedBuilder()

        if (interaction.options.getSubcommand() === "playlist") {
            let url = interaction.options.getString("url")
            const result = await client.player.search(url, {
                requestedBy: interaction.user,
                searchEngine: QueryType.SPOTIFY_PLAYLIST
            })

            if (result.tracks.length === 0)
                return interaction.reply(`Sorry mały, ale nie ma nic w ${url}`)
            
            // Add the tracks to the queue
            const playlist = result.playlist
            await queue.addTracks(result.tracks)
            embed
                .setDescription(`**${result.tracks.length} songs from [${playlist.title}](${playlist.url})** have been added to the Queue`)
                .setThumbnail(playlist.thumbnail.url)
        }

        else if (interaction.options.getSubcommand() === "song") {
            let url = interaction.options.getString("url")
            
            // Search for the song using the discord-player
            const result = await client.player.search(url, {
                requestedBy: interaction.user,
                searchEngine: QueryType.SPOTIFY_SONG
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

		}
        
        else if (interaction.options.getSubcommand() === "album") {
            // Search for the playlist using the discord-player
            let url = interaction.options.getString("url")
            const result = await client.player.search(url, {
                requestedBy: interaction.user,
                searchEngine: QueryType.SPOTIFY_ALBUM
            })

            if (result.tracks.length === 0)
                return interaction.reply(`Sorry mały, ale nie ma nic w ${url}`)
            
            // Add the tracks to the queue
            const playlist = result.playlist
            await queue.addTracks(result.tracks)
            embed
                .setDescription(`**${result.tracks.length} songs from [${playlist.title}](${playlist.url})** have been added to the Queue`)
                .setThumbnail(playlist.thumbnail.url)
        }

        // Play the song
        if (!queue.playing) await queue.play()
        
        // Respond with the embed containing information about the player
        await interaction.reply({ embeds: [embed] })
	},
}