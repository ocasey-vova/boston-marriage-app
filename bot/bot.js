
const { Telegraf } = require('telegraf');

const bot = new Telegraf('8269605027:AAH9gN7V3IHCJLSJYL5mK3Mae0NRxt8eHt8');

bot.start((ctx) => {
  console.log('Команда /start от:', {
    id: ctx.from.id,
    username: ctx.from.username,
    first_name: ctx.from.first_name,
  });
  ctx.reply('Привет! Я бот для Бостонского брака. ✨');
});

bot.on('text', (ctx) => {
  console.log('Текстовое сообщение:', ctx.message.text);
});

bot.launch();

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
