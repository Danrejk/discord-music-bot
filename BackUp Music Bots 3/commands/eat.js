const { SlashCommandBuilder } = require("@discordjs/builders")
const fs=require("fs");
const configName = '../config.json'
const config = require(configName);

module.exports = {
	data: new SlashCommandBuilder()
        .setName("eat")
        .setDescription("Szarpnij bułę.")
        .addStringOption(option => option.setName("check").setDescription("Status twojego poziomu głodu i zmęczenia.").setRequired(false)
            .addChoices(
                { name: 'Status', value: "nigger"})),
                
	execute: async ({ client, interaction }) => {
        let status = interaction.options.getString("check") ?? false
    // EAT ----------------
    if (status == false){
        if (interaction.user.id === '480856537888456734'){
        // if (interaction.user.id === '512664079496642575'){ // do testowania
            config.mhyrielle -= 1;
            switch (config.mhyrielle+1){
                case 5: // z Constitution +2
                case 4: // z Constitution +1
                case 3:
                case 2:
                    if (config.mhyrielleLastEat >= 2){
                        await interaction.reply("*Po `"+config.mhyrielleLastEat+"` dniach niejedzenia, <@"+interaction.user.id+"> w końcu coś zjadła, ale nadal jest głodna.*\n(Poziom Głodu:`"+config.mhyrielle+"`)");
                        await interaction.followUp({content: "Dbaj o siebie. Musisz więcej jeść, dobrze złotko?", ephemeral: true});}
                    else if (config.mhyrielleLastEat < 2){
                        await interaction.reply("*<@"+interaction.user.id+"> coś zjadła, ale nadal jest głodna.*\n(Poziom Głodu:`"+config.mhyrielle+"`)")
                        await interaction.followUp({content: "Dbaj o siebie. Musisz więcej jeść, dobrze złotko?", ephemeral: true});}
                    break;
                case 1: 
                    await interaction.reply("*<@"+interaction.user.id+"> coś zjadła i nie jest już głodna.*\n(Poziom Głodu:`"+config.mhyrielle+"`)")
                    switch (Math.floor(Math.random()*8)){
                        // MHYRIELLE
                        case 0: await interaction.followUp({content: "Smacznego.", ephemeral: true}); break;
                        case 1: await interaction.followUp({content: "Smakowało?", ephemeral: true}); break;
                        case 2: await interaction.followUp({content: "Jak oceniasz jedzenie?", ephemeral: true}); break;
                        case 3: await interaction.followUp({content: "Znowu to samo co inni?", ephemeral: true}); break;
                        case 4: await interaction.followUp({content: "A nie poczęstujesz się ze swoim bratem?", ephemeral: true}); break;
                        case 5: await interaction.followUp({content: "Nawet twój niewidziany sługa by to chciał spróbować.", ephemeral: true}); break;
                        case 6: await interaction.followUp({content: "Milanowi, by smakowało.", ephemeral: true}); break;
                        case 7: await interaction.followUp({content: "Masz już siłę orać pole tą twoją kosą?", ephemeral: true}); break;
                    }
                    break;
                case 0:
                    await interaction.reply("*<@"+interaction.user.id+"> coś zjadła, mimo że niby nie musiała. Teraz jest najedzona. *\n(Poziom Głodu:`"+config.mhyrielle+"`)");
                    await interaction.followUp({content: "Trzymaj tak dalej Królowo.", ephemeral: true});
                    break;
                case -1:
                    await interaction.reply("*<@"+interaction.user.id+"> znowu coś zjadła... Czuje sie napchana.*\n(Poziom Głodu:`"+config.mhyrielle+"`)");
                    await interaction.followUp({content: "Pamiętaj: Body Positivity", ephemeral: true});
                    break;
                case -2:
                    config.mhyrielle += 1;
                    await interaction.reply("*<@"+interaction.user.id+"> znowu coś zjadła... zaczyna się jej robić niedobrze.*\n(Poziom Głodu:`"+config.mhyrielle+"`)");
                    await interaction.followUp({content: "Mandzio moment.", ephemeral: true});
                    break;
                default:
                    if (config.mhyrielleLastEat >= 2){
                        await interaction.reply("*Po `"+config.mhyrielleLastEat+"` dniach niejedzenia, <@"+interaction.user.id+"> w końcu coś zjadła. Pomimo tego - nadal **__głoduje__**.*\n(Poziom Głodu:`"+config.mhyrielle+"`)");
                        await interaction.followUp({content: "Muszisz jeszcze coś zjeść. Wyglądasz marnie...", ephemeral: true});}
                    else if (config.mhyrielleLastEat < 2){
                        await interaction.reply("*Pomimo, że coś zjadła, <@"+interaction.user.id+"> nadal **__głoduje__**.*\n(Poziom Głodu:`"+config.mhyrielle+"`)");
                        await interaction.followUp({content: "Muszisz jeszcze coś zjeść. Wyglądasz marnie...", ephemeral: true});}
                    break;
            }
            config.mhyrielleLastEat = 0;
        }
		else if (interaction.user.id === '339121896719384577'){
        // else if (interaction.user.id === '512664079496642575'){ // do testowania
            config.nyrok -= 1;
            switch (config.nyrok+1){
                case 5: // z Constitution +2
                case 4: // z Constitution +1
                case 3:
                case 2:
                    if (config.nyrokLastEat >= 2){
                        await interaction.reply("*Po `"+config.nyrokLastEat+"` dniach niejedzenia, <@"+interaction.user.id+"> w końcu coś zjadł, ale nadal jest głodny.*\n(Poziom Głodu:`"+config.nyrok+"`)");
                        await interaction.followUp({content: "Dbaj o siebie. Musisz więcej jeść, dobrze mój drogi?", ephemeral: true});}
                    else if (config.nyrokLastEat < 2){
                        await interaction.reply("*<@"+interaction.user.id+"> coś zjadł, ale nadal jest głodny.*\n(Poziom Głodu:`"+config.nyrok+"`)")
                        await interaction.followUp({content: "Dbaj o siebie. Musisz więcej jeść, dobrze mój drogi?", ephemeral: true});}
                    break;
                case 1: 
                    await interaction.reply("*<@"+interaction.user.id+"> coś zjadł i nie jest już głodny.*\n(Poziom Głodu:`"+config.nyrok+"`)")
                    switch (Math.floor(Math.random()*7)){
                        // NYROK
                        case 0: await interaction.followUp({content: "Smacznego.", ephemeral: true}); break;
                        case 1: await interaction.followUp({content: "Smakowało?", ephemeral: true}); break;
                        case 2: await interaction.followUp({content: "Jak oceniasz jedzenie?", ephemeral: true}); break;
                        case 3: await interaction.followUp({content: "A nie chciałbyś może trochę piwa do tego?", ephemeral: true}); break;
                        case 4: await interaction.followUp({content: "Prawie tak dobre jak mięso małpy. Szkoda, że nie miałeś okazji spróbować.", ephemeral: true}); break;
                        case 5: await interaction.followUp({content: "Chyba jesz same warzywa, bo aż cały zielony się zrobiłeś.", ephemeral: true}); break;
                        case 6: await interaction.followUp({content: "Mam nadzieję, że bez mięsa. W końcu jesteś Weganem.", ephemeral: true}); break;
                    }
                    break;
                case 0:
                    await interaction.reply("*<@"+interaction.user.id+"> coś zjadł, mimo że niby nie musiał. Teraz jest najedzony.*\n(Poziom Głodu:`"+config.nyrok+"`)");
                    await interaction.followUp({content: "Trzymaj tak dalej Bohaterze.", ephemeral: true});
                    break;
                case -1:
                    await interaction.reply("*<@"+interaction.user.id+"> znowu coś zjadł... Czuje sie napchana.*\n(Poziom Głodu:`"+config.nyrok+"`)");
                    await interaction.followUp({content: "Widzę, że robimy zapasy?", ephemeral: true});
                    break;
                case -2:
                    config.nyrok += 1;
                    await interaction.reply("*<@"+interaction.user.id+"> znowu coś zjadł, zaczyna się mu robić niedobrze.*\n(Poziom Głodu:`"+config.nyrok+"`)");
                    await interaction.followUp({content: "A biedne dzieci, co uciekły z Gedunii to co?", ephemeral: true});
                    break;
                default:
                    if (config.nyrokLastEat >= 2){
                        await interaction.reply("*Po `"+config.nyrokLastEat+"` dniach niejedzenia, <@"+interaction.user.id+"> w końcu coś zjadł. Pomimo tego - nadal **__głoduje__**.*\n(Poziom Głodu:`"+config.nyrok+"`)");
                        await interaction.followUp({content: "Muszisz jeszcze coś zjeść. Wyglądasz marnie...", ephemeral: true});}
                    else if (config.nyrokLastEat < 2){
                        await interaction.reply("*Pomimo, że coś zjadł, <@"+interaction.user.id+"> nadal **__głoduje__**.*\n(Poziom Głodu:`"+config.nyrok+"`)");
                        await interaction.followUp({content: "Muszisz jeszcze coś zjeść. Wyglądasz marnie...", ephemeral: true});}
                    break;
            }
            config.nyrokLastEat = 0;
        }
        else if (interaction.user.id === '304859436466569217'){
        // else if (interaction.user.id === '512664079496642575'){ // do testowania
            config.grzegorz -= 1;
            switch (config.grzegorz+1){
                case 3:
                case 2:
                    if (config.grzegorzLastEat >= 2){
                        await interaction.reply("*Po `"+config.grzegorzLastEat+"` dniach niejedzenia, <@"+interaction.user.id+"> w końcu coś zjadł, ale nadal jest głodny.*\n(Poziom Głodu:`"+config.grzegorz+"`)");
                        await interaction.followUp({content: "Dbaj o siebie. Musisz więcej jeść, dobrze mały?", ephemeral: true});}
                    else if (config.grzegorzLastEat < 2){
                        await interaction.reply("*<@"+interaction.user.id+"> coś zjadł, ale nadal jest głodny.*\n(Poziom Głodu:`"+config.grzegorz+"`)")
                        await interaction.followUp({content: "Dbaj o siebie. Musisz więcej jeść, dobrze mały?", ephemeral: true});}
                    break;
                case 1: 
                    await interaction.reply("*<@"+interaction.user.id+"> coś zjadł i nie jest już głodny.*\n(Poziom Głodu:`"+config.grzegorz+"`)")
                    switch (Math.floor(Math.random()*9)){
                        // GRZEGORZ
                        case 0: await interaction.followUp({content: "Smacznego.", ephemeral: true}); break;
                        case 1: await interaction.followUp({content: "Smakowało?", ephemeral: true}); break;
                        case 2: await interaction.followUp({content: "Jak oceniasz jedzenie?", ephemeral: true}); break;
                        case 3: await interaction.followUp({content: "Jajka 1miedziak/szt. - dobry deal, co nie?", ephemeral: true}); break;
                        case 4: await interaction.followUp({content: "Pij mleko będziesz wielki.", ephemeral: true}); break;
                        case 5: await interaction.followUp({content: '"Kto chce małym być siłaczem, zjada wszystko i nie płacze!" Jak to mawiają tutejsi pisarze.', ephemeral: true}); break;
                        case 6: await interaction.followUp({content: "Dobry był ten twój HappyMeal, mały?", ephemeral: true}); break;
                        case 7: await interaction.followUp({content: "Podziel się z Bartoszem.", ephemeral: true}); break;
                        case 8: await interaction.followUp({content: "Zjedzone? To teraz czas na modlitwę.", ephemeral: true}); break;
                    }
                    break;
                case 0:
                    await interaction.reply("*<@"+interaction.user.id+"> coś zjadł, mimo że niby nie musiał. Teraz jest najedzony.*\n(Poziom Głodu:`"+config.grzegorz+"`)");
                    await interaction.followUp({content: "Trzymaj tak dalej mały Wariacie.", ephemeral: true});
                    break;
                case -1:
                    await interaction.reply("*<@"+interaction.user.id+"> znowu coś zjadł... Czuje sie napchana.*\n(Poziom Głodu:`"+config.grzegorz+"`)");
                    await interaction.followUp({content: "Większego brzucha niż ten już nie potrzebujesz.", ephemeral: true});
                    break;
                case -2:
                    config.grzegorz += 1;
                    await interaction.reply("*<@"+interaction.user.id+"> znowu coś zjadł, zaczyna się mu robić niedobrze.*\n(Poziom Głodu:`"+config.grzegorz+"`)");
                    await interaction.followUp({content: "Nie masz psychy zjeść więcej... Dosłownie.", ephemeral: true});
                    break;
                default:
                    if (config.grzegorzLastEat >= 2){
                        await interaction.reply("*Po `"+config.grzegorzLastEat+"` dniach niejedzenia, <@"+interaction.user.id+"> w końcu coś zjadł. Pomimo tego - nadal **__głoduje__**.*\n(Poziom Głodu:`"+config.grzegorz+"`)");
                        await interaction.followUp({content: "Muszisz jeszcze coś zjeść. Wyglądasz marnie...", ephemeral: true});}
                    else if (config.grzegorzLastEat < 2){
                        await interaction.reply("*Pomimo, że coś zjadł, <@"+interaction.user.id+"> nadal **__głoduje__**.*\n(Poziom Głodu:`"+config.grzegorz+"`)");
                        await interaction.followUp({content: "Muszisz jeszcze coś zjeść. Wyglądasz marnie...", ephemeral: true});}
                    break;
            }
            config.grzegorzLastEat = 0;
        }

        else{
            await interaction.reply("Ty nie musisz jeść.");
        }
        fs.writeFileSync('config.json',JSON.stringify(config,null, "\t"))
    }
    // STATUS -------------
    else{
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
                await interaction.reply("Nie chcemy cię w naszym składzie.");
            }
        }
	},
}