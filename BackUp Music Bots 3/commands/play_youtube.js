const { SlashCommandBuilder, EmbedBuilder } = require("@discordjs/builders")
// const { MessageEmbed } = require("discord.js")
const { QueryType } = require("discord-player")
const configName = '../config.json'
const config = require(configName);

module.exports = {
	data: new SlashCommandBuilder()
		.setName("playyt")
		.setDescription("Gra muzykę z YouTube")
        .addStringOption(option => option.setName("type").setDescription("typ rzeczy, którą puścić").setRequired(true)
            .addChoices(
                { name: 'Playlist', value: 'playlist'},
                { name: 'Search', value: 'search'},
                { name: 'Song', value: 'song'}))
        .addStringOption(option => option.setName("url").setDescription("link do piosenki/playlisty/albumu (Spotify)").setRequired(true))
        .addStringOption(option => option.setName("shuffle").setDescription("pomiemieszać utwory?").setRequired(false)
            .addChoices(
                { name: 'tak', value: "true"})),
        
	execute: async ({ client, interaction }) => {
        // Make sure the user is inside a voice channel
		if (!interaction.member.voice.channel){
            return interaction.reply("Musisz być na kanale głosowym, żebym coś ci zagrał.");
        }

        // Create a play queue for the server
		const queue = await client.player.createQueue(interaction.guild);
		if (!queue.connection){
            await queue.connect(interaction.member.voice.channel)
            queue.setVolume(config.volume)
        }

		let embed = new EmbedBuilder()

        let type = interaction.options.getString("type")
        let url = interaction.options.getString("url")
        let shuffle = interaction.options.getString("shuffle")

        switch(type){
            case "playlist":{
                const result = await client.player.search(url, {
                    requestedBy: interaction.user,
                    searchEngine: QueryType.YOUTUBE_PLAYLIST
                })

                if (result.tracks.length === 0)
                    return interaction.reply(`Sorry mały, ale nie ma nic w ${url}`)
                
                const playlist = result.playlist
                await queue.addTracks(result.tracks)
                embed
                    .setDescription(`**${result.tracks.length} piosenek z [${playlist.title}](${playlist.url})** zostało dodanych do Queue`)
                    .setThumbnail(playlist.thumbnail.url)
                break;}

            case "search":{
                const result = await client.player.search(url, {
                    requestedBy: interaction.user,
                    searchEngine: QueryType.AUTO
                })
    
                if (result.tracks.length === 0)
                    return interaction.editReply("Jakimś cudem nic nie znalazłem.")
                
                // Add the track to the queue
                const song = result.tracks[0]
                await queue.addTrack(song)
                embed
                    .setDescription(`**[${song.title}](${song.url})** został dodany do kolejki.`)
                    .setThumbnail(song.thumbnail)
                    .setFooter({ text: `Długość: ${song.duration}`})
                break;}
            
            case "song":{
                const result = await client.player.search(url, {
                    requestedBy: interaction.user,
                    searchEngine: QueryType.YOUTUBE_VIDEO
                })
                if (result.tracks.length === 0)
                    return interaction.reply("Bredzisz.")
        
                const song = result.tracks[0]
                await queue.addTrack(song)
                embed
                    .setDescription(`Prosze kochany: **[${song.title}](${song.url})**`) // WIADOMOŚĆ TYTUŁU PIOSENKI
                    .setThumbnail(song.thumbnail)
                    .setFooter({ text: `Długość: ${song.duration}`})
                break;}
        }
        
        // Play the song
        if (!queue.playing) await queue.play()
        
        // Respond with the embed containing information about the player
        if(shuffle == "true"){
            queue.shuffle()
            embed.addFields(
                { name: '[Shuffled]' })
            await interaction.reply({ embeds: [embed] })
        }
        else{
            await interaction.reply({ embeds: [embed] })
        }
	},
}