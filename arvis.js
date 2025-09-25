const { Client, GatewayIntentBits, Partials } = require("discord.js");
const ayarlar = require('./ayarlar.json');
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

const client = global.client = new Client({
    intents: Object.keys(GatewayIntentBits),
    partials: Object.keys(Partials)
});

const { EventEmitter } = require('events');
EventEmitter.defaultMaxListeners = 120;

const prefix = "-";

const videosDir = path.join(__dirname, "İndirilen Videolar");
if (!fs.existsSync(videosDir)) {
    fs.mkdirSync(videosDir);
}

client.once("clientReady", () => {
    console.log(`[AKTİF] ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === "indir") {
        const url = args[0];
        if (!url) {
            return message.reply("❌ Geçerli bir URL gir.");
        }

        try {
            const startTime = Date.now();
            const fileName = `video_${Date.now()}.mp4`;
            const outputPath = path.join(videosDir, fileName);

            exec(`yt-dlp -f mp4 -o "${outputPath}" ${url}`, async (error, stdout, stderr) => {
                if (error) {
                    console.error(`yt-dlp hata: ${error.message}`);
                    return message.reply("⚠️ Video indirilemedi.");
                }

                try {
                    const stats = fs.statSync(outputPath);
                    const fileSizeMB = stats.size / (1024 * 1024);
                    const endTime = ((Date.now() - startTime) / 1000).toFixed(2);

                    if (fileSizeMB > 8) {
                        await message.reply(
                            `❌ Video **${fileSizeMB.toFixed(2)}** MB olduğu için Discord’a yüklenemiyor ama klasöre kaydedildi. \n-# LİMİT: **8** MB \n\n⏰ SÜRE: **${endTime}**s`
                        );
                    } else {
                        await message.reply({
                            content: `✅ Video indirildi. \n\n-# ⏰ SÜRE: **${endTime}**s \n`,
                            files: [outputPath]
                        });
                    }
                } catch (fsErr) {
                    console.error("Dosya hatası:", fsErr);
                    message.reply("⚠️ Dosya işlenirken hata oluştu.");
                }
            });

        } catch (err) {
            console.error(err);
            message.reply("⚠️ Hata oluştu, linki kontrol et.");
        }
    }
});

client.login(ayarlar.token).catch((err) => {
    console.error("[HATA] Bot giriş yaparken hata oluştu:", err);
    process.exit(1);
});

module.exports = client;