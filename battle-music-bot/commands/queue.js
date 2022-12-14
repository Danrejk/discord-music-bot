const { SlashCommandBuilder } = require("@discordjs/builders")
const { EmbedBuilder } = require("discord.js")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("bqueue")
        .setDescription("shows first 10 songs in the queue"),

    execute: async ({ client, interaction }) => {
        const queue = client.player.getQueue(interaction.guildId)

        // check if there are songs in the queue
        if (!queue || !queue.playing)
        {
            await interaction.reply("There are no songs in the queue");
            return;
        }

        // Get the first 10 songs in the queue
        const queueString = queue.tracks.slice(0, 10).map((song, i) => {
            return `${i+1}) \`[${song.duration}]\` ${song.title} - <@${song.requestedBy.id}>`
        }).join("\n")
        
        // Get the current song
        const currentSong = queue.current

        let embedDescription = `**Currently Playing**\n` + 
        (currentSong ? `\`[${currentSong.duration}]\` ${currentSong.title} - <@${currentSong.requestedBy.id}>`+
        `\n${queue.createProgressBar({length:10, timecodes:true})}` : "None")
        
        if(queue.tracks.length>0){
            embedDescription += `\n\n**Queue**\n${queueString}`
        }

        if(queue.tracks.length>10){
            embedDescription += `\n\n+${queue.tracks.length-10} more...`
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