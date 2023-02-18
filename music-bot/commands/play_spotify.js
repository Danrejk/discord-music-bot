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
		if (!interaction.member.voice.channel){
            return interaction.reply("Musisz być na kanale głosowym, żebym coś ci zagrał.");
        }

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
        let smooth = false
        let shuskip = false

        function sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }

        await interaction.deferReply()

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
            smooth = true
            if(queue.playing != false){
                while(queue.connection.volume > 1){
                    queue.setVolume(queue.connection.volume - ((queue.connection.volume/40) > 1 ? (queue.connection.volume/40) : 1))
                    await sleep(100)
                }
                queue.setVolume(0)
                queue.clear()
                queue.skip()
                footer = '[Smoothly Cleared Queue]'
                embed.setFooter({ text: footer })
            }
            else{
                queue.setVolume(0)
                footer = '[Smoothly Added to Queue]'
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
                    return interaction.editReply(`Sorry mały, ale nie ma nic w ${url}`)
                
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

        if (!queue.playing) await queue.play()

        if(shuffle == "true"){
            shuskip = true
            queue.shuffle()
            footer = '[Shuffled] '+(footer ? footer : " ")
            embed.setFooter({ text: footer })
            if(queue.playing != true){
                async function wait() {
                    if(queue.playing != true) { setTimeout(wait, 100) }
                    else {
                        queue.skip() 
                        shuskip = false
                        console.log(shuskip)
                    }
                }
                wait()
            }
        }

        await interaction.editReply({ embeds: [embed] })

        if(smooth == true){
            async function wait2() {
                if(shuskip != false) { setTimeout(wait2, 100) }
                else {
                    while(queue.connection.volume <= config.setvolume){
                        queue.setVolume(queue.connection.volume + ((queue.connection.volume/40) > 1 ? (queue.connection.volume/40) : 1))
                        await sleep(100)
                    }
                    queue.setVolume(config.setvolume)
                }
            }
            wait2()           
        }        
	},
}