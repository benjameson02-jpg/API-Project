const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getCardSets } = require('../api/blizzard');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('sets')
    .setDescription('List all Hearthstone card sets/expansions'),

  async execute(interaction) {
    await interaction.deferReply();

    let sets;
    try {
      sets = await getCardSets();
    } catch (err) {
      console.error('Blizzard API error:', err.message);
      return interaction.editReply('Could not reach the Hearthstone API. Please try again later.');
    }

    if (!Array.isArray(sets) || sets.length === 0) {
      return interaction.editReply('No card sets found.');
    }

    // Show the most recent 15 sets (they're usually ordered newest first)
    const recent = sets.slice(0, 15);
    const setList = recent
      .map((s) => {
        const year = s.releaseDate ? ` (${s.releaseDate.split('-')[0]})` : '';
        return `• **${s.name}**${year}`;
      })
      .join('\n');

    const embed = new EmbedBuilder()
      .setTitle('Hearthstone Card Sets')
      .setColor(0xf4a742)
      .setDescription(setList)
      .setFooter({
        text: `Showing ${recent.length} of ${sets.length} sets | Blizzard Hearthstone API`,
      });

    return interaction.editReply({ embeds: [embed] });
  },
};
