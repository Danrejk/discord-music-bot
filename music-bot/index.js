require("dotenv").config();

const {REST} = require('@discordjs/rest');
const { Routes } = require('discord-api-types/v9');
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const { Player } = require("discord-player")

const fs = require('fs');
const path = require('path');

const configName = './config.json'
const config = require(configName);

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.GuildVoiceStates]
});

// List of all commands
const commands = [];
client.commands = new Collection();

const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
for(const file of commandFiles)
{
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);

    client.commands.set(command.data.name, command);
    commands.push(command.data.toJSON());
}

config.volume = config.setvolume;
fs.writeFileSync('config.json',JSON.stringify(config,null, "\t"))

// Add the player on the client
client.player = new Player(client, {
    ytdlOptions: {
        quality: "highestaudio",
        highWaterMark: 1 << 25
    },
    initialVolume: config.setvolume,
    smoothVolume: false
})

client.on("ready", () => {
    const guild_ids = client.guilds.cache.map(guild => guild.id);

    const rest = new REST({version: '9'}).setToken(process.env.TOKEN);
    for (const guildId of guild_ids)
    {
        // rest.put(Routes.applicationGuildCommands(process.env.CLIENT_ID, guildId), { body: [] })
	    // .then(() => console.log('Successfully deleted all guild commands.'))
	    // .catch(console.error);
        
        // rest.put(Routes.applicationGuildCommands(process.env.CLIENT_ID, guildId), 
        //     {body: commands})
        // .then(() => console.log('\x1b[1m\x1b[33m'+'Połączono się z '+'\x1b[0m\x1b[2m' + (guildId == "1012102076597276782" ? `${guildId} \x1b[1m(D&G)` : guildId)+'\x1b[0m'))
        // .catch(console.error);
    }
    try{
    //     rest.put(Routes.applicationCommands(process.env.CLIENT_ID), { body: [] })
	//     .then(() => console.log('Usunięto Stare Komendy'))
	//     .catch(console.error);

        rest.put(Routes.applicationCommands(process.env.CLIENT_ID), 
            {body: commands})
        .then(() => console.log('\x1b[1m\x1b[33m'+'Połączono się'+'\x1b[0m'))
    } catch(error){ console.error(error); }
});

client.on("interactionCreate", async interaction => {
    const rest = new REST({version: '9'}).setToken(process.env.TOKEN); // idk czy to potrzebne/dobre
    if(!interaction.isCommand()){ 
        return;
    }
    const command = client.commands.get(interaction.commandName);
    if(!command){
        return;
    }

    try{
        await command.execute({client, interaction});
    }
    catch(error){
        console.error(error);rest.put
        await interaction.reply({content: "Sorry mały. Coś się zesrało."});
    }
});

client.login(process.env.TOKEN);

// Reset = \x1b[0m
// Bright = \x1b[1m
// Dim = \x1b[2m
// Underscore = \x1b[4m
// Blink = \x1b[5m
// Reverse = \x1b[7m
// Hidden = \x1b[8m

// FgBlack = \x1b[30m
// FgRed = \x1b[31m
// FgGreen = \x1b[32m
// FgYellow = \x1b[33m
// FgBlue = \x1b[34m
// FgMagenta = \x1b[35m
// FgCyan = \x1b[36m
// FgWhite = \x1b[37m
// FgGray = \x1b[90m

// BgBlack = \x1b[40m
// BgRed = \x1b[41m
// BgGreen = \x1b[42m
// BgYellow = \x1b[43m
// BgBlue = \x1b[44m
// BgMagenta = \x1b[45m
// BgCyan = \x1b[46m
// BgWhite = \x1b[47m
// BgGray = \x1b[100m