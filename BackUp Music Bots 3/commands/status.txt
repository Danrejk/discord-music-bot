const { SlashCommandBuilder } = require("@discordjs/builders")

const configName = '../config.json'
const config = require(configName);

module.exports = {
	data: new SlashCommandBuilder()
        .setName("status")
        .setDescription("Sprawdź swój poziom głodu i zmęczenia"),
	execute: async ({ client, interaction }) => {
        if (interaction.user.id === '480856537888456734'){
        // if (interaction.user.id === '512664079496642575'){ // do testowania
            await interaction.reply("<@"+interaction.user.id+">:"+
            "\nPoziom głodu: `"+config.mhyrielle+"`"+
            "\nPoziom Zmęczenia: `"+config.mhyrielleExhaustion+"`"+
            "\n\n(Ostatnio jadłaś `"+config.mhyrielleLastEat+"` dni temu.)");
        }
		else if (interaction.user.id === '339121896719384577'){
            await interaction.reply("<@"+interaction.user.id+">:"+
            "\nPoziom głodu: `"+config.nyrok+"`"+
            "\nPoziom Zmęczenia: `"+config.nyrokExhaustion+"`"+
            "\n\n(Ostatnio jadłeś `"+config.nyrokLastEat+"` dni temu.)");
        }
        else if (interaction.user.id === '304859436466569217'){
            await interaction.reply("<@"+interaction.user.id+">:"+
            "\nPoziom głodu: `"+config.grzegorz+"`"+
            "\nPoziom Zmęczenia: `"+config.grzegorzExhaustion+"`"+
            "\n\n(Ostatnio jadłeś `"+config.grzegorzLastEat+"` dni temu.)");
        }

        else if (interaction.user.id === '512664079496642575'){
            await interaction.reply("Status bohaterów:"+
            "\n**Mhyrielle**: `"+config.mhyrielle+"`  ("+config.mhyrielleLastEat+" dni temu)\n[Zmęczenie: `"+config.mhyrielleExhaustion+"`]\n"+
            "\n**Nyrok**: `"+config.nyrok+"`  ("+config.nyrokLastEat+" dni temu)\n[Zmęczenie: `"+config.nyrokExhaustion+"`]\n"+
            "\n**Grzegorz**: `"+config.grzegorz+"`  ("+config.grzegorzLastEat+" dni temu)\n[Zmęczenie: `"+config.grzegorzExhaustion+"`]");
        }

        else{
            await interaction.reply("Nie.");
        }
	},
}