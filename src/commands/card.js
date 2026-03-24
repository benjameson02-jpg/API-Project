const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { searchCards } = require('../api/blizzard');

const RARITY_COLORS = {
  FREE: 0x9d9d9d,
  COMMON: 0xffffff,
  RARE: 0x0044cc,
  EPIC: 0x9900cc,
  LEGENDARY: 0xff8800,
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('card')
    .setDescription('Look up a Hearthstone card by name')
    .addStringOption((option) =>
      option
        .setName('name')
        .setDescription('The name of the card to search for')
        .setRequired(true)
    ),

  async execute(interaction) {
    await interaction.deferReply();

    const name = interaction.options.getString('name');

    let data;
    try {
      data = await searchCards(name);
    } catch (err) {
      console.error('Blizzard API error:', err.message);
      return interaction.editReply('Could not reach the Hearthstone API. Please try again later.');
    }

    const cards = data.cards || [];
    if (cards.length === 0) {
      return interaction.editReply(`No cards found matching **${name}**.`);
    }

    const card = cards[0];
    const rarityKey = card.rarityId ? String(card.rarityId) : null;
    const rarityNames = { 1: 'Common', 2: 'Free', 3: 'Rare', 4: 'Epic', 5: 'Legendary' };
    const rarityColorKeys = { 1: 'COMMON', 2: 'FREE', 3: 'RARE', 4: 'EPIC', 5: 'LEGENDARY' };

    const embed = new EmbedBuilder()
      .setTitle(card.name || 'Unknown Card')
      .setColor(RARITY_COLORS[rarityColorKeys[card.rarityId]] || 0x36393f)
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
    if (card.cardSetId) fields.push({ name: 'Set ID', value: String(card.cardSetId), inline: true });

    if (fields.length > 0) embed.addFields(fields);

    if (cards.length > 1) {
      const others = cards
        .slice(1)
        .map((c) => c.name)
        .join(', ');
      embed.setFooter({ text: `Also matched: ${others} | Powered by Blizzard Hearthstone API` });
    }

    return interaction.editReply({ embeds: [embed] });
  },
};

function stripHtml(str) {
  return str.replace(/<[^>]*>/g, '');
}
