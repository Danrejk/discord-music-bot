const { SlashCommandBuilder, EmbedBuilder } = require("@discordjs/builders")
// const { MessageEmbed } = require("discord.js")
const { QueryType } = require("discord-player")
const configName = '../config.json'
const config = require(configName);

module.exports = {
	data: new SlashCommandBuilder()
		.setName("playsp")
		.setDescription("Gra muzykę ze Spotify")
        .addStringOption(option => option.setName("type").setDescription("typ rzeczy, którą puścić").setRequired(true)
            .addChoices(
                { name: 'song', value: 'song'},
                { name: 'playlist', value: 'playlist'},
                { name: 'album', value: 'album'}))
        .addStringOption(option => option.setName("url").setDescription("link do piosenki/playlisty/albumu (Spotify)").setRequired(true))
        .addStringOption(option => option.setName("shuffle").setDescription("pomiemieszać utwory?").setRequired(false)
            .addChoices(
                { name: 'true', value: "true"}))
        .addStringOption(option => option.setName("clear").setDescription("usunąc dotychczasową kolejkę?").setRequired(false)
            .addChoices(
                { name: 'clear', value: "1"},
                { name: 'smooth clear', value: "2"})),
        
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
        let clear = interaction.options.getString("clear")

        let footer;

        function sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }

        switch(clear){
            case "1":
            if(queue.playing != false){
                queue.clear()
                queue.skip()
                footer = '[Cleared Queue]'
                embed.setFooter({ text: footer })
            }
                break;

            case "2":
                embed.setDescription("Poczekaj...")
                await interaction.reply({ embeds: [embed] })
            if(queue.playing != false){
                while(queue.connection.volume > 1){
                    queue.setVolume(queue.connection.volume - (1 + (queue.connection.volume/20)))
                    await sleep(50)
                }
                queue.setVolume(0)
                queue.clear()
                queue.skip()
                footer = '[Smoothly Cleared Queue]'
                embed.setFooter({ text: footer })
            }
                break;
        }

        switch(type){
            case "playlist":{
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
                    .setDescription(`**${result.tracks.length} piosenek z [${playlist.title}](${playlist.url})** zostało dodanych do Queue`)
                    .setThumbnail(playlist.thumbnail.url)
                break;}

            case "song":{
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
                break;}

            case "album":{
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
                    .setDescription(`**${result.tracks.length} piosenek z [${playlist.title}](${playlist.url})** zostało dodanych do Queue`)
                    .setThumbnail(playlist.thumbnail.url)
                break;}
        }

        // Play the song
        if (!queue.playing) await queue.play()

        if(shuffle == "true"){
            queue.shuffle()
            footer = '[Shuffled] '+(footer ? footer : " ")
            embed.setFooter({ text: footer })
            if(queue.playing != true){
                function wait() {
                    if(queue.playing != true) { setTimeout(wait, 100) }
                    else { queue.skip() }
                }
                wait()
            }
        }

        clear == "2" ? 
            await interaction.editReply({ embeds: [embed] }) : 
            await interaction.reply({ embeds: [embed] })
        
        if(clear == "2"){
            await sleep(5000)
            while(queue.connection.volume < config.setvolume){
                queue.setVolume(queue.connection.volume + (1 + (queue.connection.volume/20)))
                await sleep(50)
            }
            queue.setVolume(config.setVolume)
        }        
	},
}