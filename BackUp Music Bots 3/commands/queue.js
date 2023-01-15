const { SlashCommandBuilder } = require("@discordjs/builders")
const { EmbedBuilder } = require("discord.js")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("queue")
        .setDescription("Pokazuje kolejkę utworów."),

    execute: async ({ client, interaction }) => {
        const queue = client.player.getQueue(interaction.guildId)

        // sprawdź czy coś gra
        if (!queue || !queue.playing)
        {
            await interaction.reply("Nic nie gra kolego.");
            return;
        }

        // Get the current song
        const currentSong = queue.current

        // Get the first 10 songs in the queue
        const queueString = queue.tracks.slice(0, 10).map((song, i) => {
            return `${i+1}) \`[${song.duration}]\` ${song.title} - <@${song.requestedBy.id}>`
        }).join("\n")
        
        let embedDescription = `**Currently Playing**\n` + 
        (currentSong ? `\`[${currentSong.duration}]\` ${currentSong.title} - <@${currentSong.requestedBy.id}>`+
        `\n${queue.createProgressBar({length:10, timecodes:true})}` : "None")
        
        if(queue.tracks.length>0){
            embedDescription += `\n\n**Queue**\n${queueString}`
        }
        else{
            embedDescription += `\n\n**Queue**\n*brak piosenek w kolejce*`
        }

        if(queue.tracks.length>10){
            embedDescription += `\n\n+${queue.tracks.length-10} innych...`
        }

        await interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setDescription(embedDescription)
                    .setThumbnail(currentSong.thumbnail)
            ]
        })
    }
}