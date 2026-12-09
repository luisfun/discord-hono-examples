import {
  $channels$_$messages,
  type GatewayContext,
  GatewayDO,
  gatewayIntents,
} from 'discord-hono'
import * as alpha from './alpha'
import * as handlers from './handlers'
import { factory } from './init'

export class DiscordGateway extends GatewayDO {
  intents() {
    return gatewayIntents('GUILDS', 'GUILD_MESSAGES', 'MESSAGE_CONTENT')
  }
  async on(c: GatewayContext) {
    switch (c.gateway.t) {
      case 'MESSAGE_CREATE':
        if (c.gateway.d.author.bot) return
        console.log('Message created:', c.gateway.d)
        await c.rest(
          'POST',
          $channels$_$messages,
          [c.gateway.d.channel_id],
          `> ${c.gateway.d.content}\nHello!`,
        )
        break
    }
  }
}

export default factory
  .discord()
  .loader(Object.values({ ...alpha, ...handlers }))
