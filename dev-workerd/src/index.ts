import { createGatewayDO } from 'discord-hono'
import * as alpha from './alpha'
import * as handlers from './handlers'
import { factory } from './init'

export const DiscordGateway = createGatewayDO([
  'GUILDS',
  'GUILD_MESSAGES',
  'MESSAGE_CONTENT',
])
  .on('MESSAGE_CREATE', async c => {
    if (c.gateway.d.author.bot) return
    await c.res(`> ${c.gateway.d.content}\nHello!`)
  })
  .toDO()

export default factory
  .discord()
  .loader(Object.values({ ...alpha, ...handlers }))
