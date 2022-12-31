const { SlashCommandBuilder } = require("@discordjs/builders")
const fs=require("fs");
const configName = '../config.json'
const config = require(configName);

module.exports = {
	data: new SlashCommandBuilder()
        .setName("xnextday")
        .setDescription("Nastał nowy dzień. A bohaterowie stali się głodniejsi"),
	execute: async ({ client, interaction }) => {
        if (interaction.user.id === '512664079496642575'){

                config.mhyrielle += 1;
                config.nyrok += 1;
                config.grzegorz += 1;

                config.mhyrielleLastEat += 1;
                config.nyrokLastEat += 1;
                config.grzegorzLastEat += 1;

                let moc = Math.floor(Math.random()*200)-100;

                await interaction.reply({content: "Nastał nowy dzień... A nasi bohaterowie stali się głodniejsi...\nMoc Mephistophelesa: "+moc+"%", ephemeral: true});

                if (config.mhyrielle > config.mhyrielleDayCap){
                        config.mhyrielleExhaustion += 1
                        await interaction.channel.send("***<@"+480856537888456734n+"> __głoduje!__*** (Poziom Głodu: `"+config.mhyrielle+"`)"+
                        "\n`Poziom Zmęczenia("+config.mhyrielleExhaustion+") wzrósł.`");}
                else{
                        if(config.mhyrielleExhaustion > 0){
                                config.mhyrielleExhaustion -= 1
                                await interaction.channel.send("*<@"+480856537888456734n+"> już nie głoduje!*"+
                                "\n`Poziom Zmęczenia("+config.mhyrielleExhaustion+") zmalał!`");}}


                if (config.nyrok > config.nyrokDayCap){
                        config.nyrokExhaustion += 1
                        await interaction.channel.send("***<@"+339121896719384577n+"> __głoduje!__*** (Poziom Głodu:`"+config.nyrok+"`)"+
                        "\n`Poziom Zmęczenia("+config.nyrokExhaustion+") wzrósł.`");}
                else{
                        if(config.nyrokExhaustion > 0){
                                config.nyrokExhaustion -= 1
                                await interaction.channel.send("*<@"+339121896719384577n+"> już nie głoduje!*"+
                                "\n`Poziom Zmęczenia("+config.nyrokExhaustion+") zmalał!`");}}


                if (config.grzegorz > config.grzegorzDayCap){
                        config.grzegorzExhaustion += 1
                        await interaction.channel.send("***<@"+304859436466569217n+"> __głoduje!__*** (Poziom Głodu:`"+config.grzegorz+"`)"+
                        "\n`Poziom Zmęczenia("+config.grzegorzExhaustion+") wzrósł.`");}
                else{
                        if(config.grzegorzExhaustion > 0){
                                config.grzegorzExhaustion -= 1
                                await interaction.channel.send("*<@"+339121896719384577n+"> już nie głoduje!*"+
                                "\n`Poziom Zmęczenia("+config.grzegorzExhaustion+") zmalał!`");}}

                fs.writeFileSync('config.json',JSON.stringify(config,null, "\t"))
        }
        else{
                await interaction.reply({content:"Jak chcesz głodować to nie jedz.\nChociaż to by mi sprawiło przykrość, więc pamiętaj: Jedz zdrowo i odrzywaj się dobrze, młody.", ephemeral: true});
        }
	},
}