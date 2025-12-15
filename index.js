import TelegramBot from "node-telegram-bot-api";

const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "🫘 Welcome to Beanut Coin!\nTap, earn & upgrade coming soon 🚀"
  );
});

console.log("Beanut Coin bot is running...");
