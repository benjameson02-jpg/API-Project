const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getRandomCard } = require('../api/blizzard');

const RARITY_COLORS = {
  1: 0xffffff, // Common
  2: 0x9d9d9d, // Free
  3: 0x0044cc, // Rare
  4: 0x9900cc, // Epic
  5: 0xff8800, // Legendary
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('random')
    .setDescription('Get a random collectible Hearthstone card'),

  async execute(interaction) {
    await interaction.deferReply();

    let card;
    try {
      card = await getRandomCard();
    } catch (err) {
      console.error('Blizzard API error:', err.message);
      return interaction.editReply('Could not reach the Hearthstone API. Please try again later.');
    }

    if (!card) {
      return interaction.editReply('Could not retrieve a random card. Please try again.');
    }

    const rarityNames = { 1: 'Common', 2: 'Free', 3: 'Rare', 4: 'Epic', 5: 'Legendary' };

    const embed = new EmbedBuilder()
      .setTitle(card.name || 'Unknown Card')
      .setColor(RARITY_COLORS[card.rarityId] || 0x36393f)
      .setDescription(stripHtml(card.text || '_No card text._'))
      .setFooter({ text: 'Powered by Blizzard Hearthstone API' });

    if (card.image) embed.setImage(card.image);
    if (card.cropImage) embed.setThumbnail(card.cropImage);

    const fields = [];
    if (card.manaCost !== undefined) fields.push({ name: 'Mana', value: String(card.manaCost), inline: true });
    if (card.attack !== undefined) fields.push({ name: 'Attack', value: String(card.attack), inline: true });
    if (card.health !== undefined) fields.push({ name: 'Health', value: String(card.health), inline: true });
    if (card.durability !== undefined) fields.push({ name: 'Durability', value: String(card.durability), inline: true });
    if (rarityNames[card.rarityId]) fields.push({ name: 'Rarity', value: rarityNames[card.rarityId], inline: true });

    if (fields.length > 0) embed.addFields(fields);

    return interaction.editReply({ embeds: [embed] });
  },
};

function stripHtml(str) {
  return str.replace(/<[^>]*>/g, '');
}
