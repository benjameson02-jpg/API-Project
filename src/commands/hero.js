const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getCardsByClass, getClasses } = require('../api/blizzard');

const CLASS_COLORS = {
  druid: 0x805500,
  hunter: 0x337700,
  mage: 0x3366cc,
  paladin: 0xddaa00,
  priest: 0xdddddd,
  rogue: 0x333333,
  shaman: 0x0077aa,
  warlock: 0x6600aa,
  warrior: 0xaa2200,
  demonhunter: 0x1a6622,
  deathknight: 0x550011,
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('hero')
    .setDescription('Browse cards for a Hearthstone class')
    .addStringOption((option) =>
      option
        .setName('class')
        .setDescription('The hero class (e.g. mage, warrior, rogue)')
        .setRequired(true)
        .addChoices(
          { name: 'Death Knight', value: 'deathknight' },
          { name: 'Demon Hunter', value: 'demonhunter' },
          { name: 'Druid', value: 'druid' },
          { name: 'Hunter', value: 'hunter' },
          { name: 'Mage', value: 'mage' },
          { name: 'Paladin', value: 'paladin' },
          { name: 'Priest', value: 'priest' },
          { name: 'Rogue', value: 'rogue' },
          { name: 'Shaman', value: 'shaman' },
          { name: 'Warlock', value: 'warlock' },
          { name: 'Warrior', value: 'warrior' }
        )
    ),

  async execute(interaction) {
    await interaction.deferReply();

    const className = interaction.options.getString('class');

    let data;
    try {
      data = await getCardsByClass(className);
    } catch (err) {
      console.error('Blizzard API error:', err.message);
      return interaction.editReply('Could not reach the Hearthstone API. Please try again later.');
    }

    const cards = data.cards || [];
    if (cards.length === 0) {
      return interaction.editReply(`No cards found for class **${className}**.`);
    }

    const displayName = className.charAt(0).toUpperCase() + className.slice(1);
    const color = CLASS_COLORS[className] || 0x36393f;

    const cardList = cards
      .slice(0, 10)
      .map((c) => {
        const cost = c.manaCost !== undefined ? `[${c.manaCost} mana]` : '';
        return `• **${c.name}** ${cost}`;
      })
      .join('\n');

    const embed = new EmbedBuilder()
      .setTitle(`${displayName} Cards`)
      .setColor(color)
      .setDescription(cardList)
      .setFooter({
        text: `Showing top ${Math.min(cards.length, 10)} collectible cards sorted by mana cost | Blizzard Hearthstone API`,
      });

    return interaction.editReply({ embeds: [embed] });
  },
};
