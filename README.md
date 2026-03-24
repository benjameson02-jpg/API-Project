# Hearthstone Bot

A Discord bot that uses the [Blizzard Battle.net Hearthstone API](https://develop.battle.net/documentation/hearthstone) to look up cards, browse class decks, and more.

## Commands

| Command | Description |
|---------|-------------|
| `/card <name>` | Look up a Hearthstone card by name |
| `/random` | Get a random collectible card |
| `/hero <class>` | Browse top cards for a hero class |
| `/sets` | List all card sets and expansions |
| `/help` | Show all commands |

## Setup

### 1. Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A [Discord application](https://discord.com/developers/applications) with a bot token
- A [Blizzard Battle.net API](https://develop.battle.net/) client ID and secret

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

Copy the example env file and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```
DISCORD_TOKEN=your_discord_bot_token
DISCORD_CLIENT_ID=your_discord_app_client_id
DISCORD_GUILD_ID=your_server_id          # optional, speeds up command deployment
BLIZZARD_CLIENT_ID=your_blizzard_client_id
BLIZZARD_CLIENT_SECRET=your_blizzard_client_secret
BLIZZARD_REGION=us
```

### 4. Deploy slash commands

Run this once (or whenever you add/change commands):

```bash
npm run deploy-commands
```

### 5. Start the bot

```bash
npm start
```

For development with auto-restart:

```bash
npm run dev
```

## Getting API Keys

### Discord
1. Go to [discord.com/developers/applications](https://discord.com/developers/applications)
2. Create a new application → add a Bot
3. Copy the **Token** and **Application ID**
4. Under OAuth2 → URL Generator, select `bot` + `applications.commands` scopes
5. Invite the bot to your server using the generated URL

### Blizzard
1. Go to [develop.battle.net](https://develop.battle.net)
2. Create a client → copy the **Client ID** and **Client Secret**
3. The API uses OAuth2 client credentials (handled automatically by the bot)

## Project Structure

```
src/
├── index.js              # Bot entry point
├── deploy-commands.js    # Slash command registration script
├── api/
│   └── blizzard.js       # Blizzard Hearthstone API client
└── commands/
    ├── card.js           # /card command
    ├── random.js         # /random command
    ├── hero.js           # /hero command
    ├── sets.js           # /sets command
    └── help.js           # /help command
```
