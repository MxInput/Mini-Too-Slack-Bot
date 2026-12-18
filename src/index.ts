import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel == process.env.CHANNEL_ID) {
            await say(`Welcome <@${event.user}> :>`)
        }
    });

    app.message(':yay:', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Yay!!!`);
        }
    });

    app.command('/hi', async ({ command, ack, say }) => {
        await ack();

        await say(':wave:');
    });

    app.event('member_joined_channel', async ({ event, say, client }) => {{
            await client.reactions.add({
                name: 'yippee',
                timestamp: message.ts,
                channel: message.channel
            });
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();