const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show all available Hearthstone bot commands'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle('Hearthstone Bot — Commands')
      .setColor(0xf4a742)
      .setDescription('All commands use the Blizzard Hearthstone API to fetch live data.')
      .addFields(
        {
          name: '/card <name>',
          value: 'Look up a Hearthstone card by name. Returns stats, card text, and artwork.',
        },
        {
          name: '/random',
          value: 'Get a completely random collectible Hearthstone card.',
        },
        {
          name: '/hero <class>',
          value: 'Browse the top collectible cards for a hero class (sorted by mana cost).',
        },
        {
          name: '/sets',
          value: 'List all Hearthstone card sets and expansions.',
        },
        {
          name: '/help',
          value: 'Show this message.',
        }
      )
      .setFooter({ text: 'Data provided by the Blizzard Battle.net Hearthstone API' });

    return interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
