const { SlashCommandBuilder } = require("@discordjs/builders")

module.exports = {
	data: new SlashCommandBuilder()
        .setName("xsay")
        .setDescription("Nie dla psa kiełbasa")
        .addStringOption(option =>
            option.setName("tresc").setDescription("co mam wówić złotko").setRequired(true)
        ),
	execute: async ({ client, interaction }) => {
        if (interaction.user.id === '512664079496642575'){
                let tresc = interaction.options.getString("tresc")
                await interaction.reply(tresc);
                switch(true){
                        case (Number(tresc) == 1): 
                                await interaction.channel.send({content: "1.", ephemeral: true});
                                break;
                        case (Number(tresc) < 10):
                                await interaction.channel.send({content: "Spaślak.", ephemeral: true});
                                break;
                }
                // await interaction.channel.send({content: "Spaślak.", ephemeral: true})
        }
        else{
                await interaction.reply({content:"Bredzisz głupoty. Nie powiem tego.", ephemeral: true});
        }
	},
}