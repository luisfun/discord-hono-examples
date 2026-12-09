import { makeSlashCommand } from 'discord-hono'
import { factory } from '../init'

export const command_do_login = factory.command(
  makeSlashCommand('do-login', 'Login command'),
  async c => {
    await c.env.DISCORD_GATEWAY.getByName('discord-bot').ensureConnected()
    return c.res('Login successful')
  },
)

export const command_do_logout = factory.command(
  makeSlashCommand('do-logout', 'Logout command'),
  async c => {
    await c.env.DISCORD_GATEWAY.getByName('discord-bot').stop()
    return c.res('Logout successful')
  },
)
