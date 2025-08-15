# @thenekros/discord-xp-plus

Clon modular de **@thenekros/discord-xp** que incluye **Niveles (XP)** y **Economía**. Puedes usar ambos juntos o por separado.

## Instalación
```bash
npm install @thenekros/discord-xp-plus
```

## Conexión a Mongo
```ts
import Levels from "@thenekros/discord-xp-plus";
await Levels.setURL(process.env.MONGO_URI!);
```

## Uso estilo clase (compatibilidad)
```ts
// XP
await Levels.appendXp(userId, guildId, 25);
const need = Levels.xpFor(5);

// Economía
await Levels.Economy.add(guildId, userId, 200);
const bal = await Levels.Economy.balance(guildId, userId);
```

## Uso modular
```ts
import { connectMongo } from "@thenekros/discord-xp-plus";
import * as Economy from "@thenekros/discord-xp-plus/economy";
import * as LevelsAPI from "@thenekros/discord-xp-plus/levels";

await connectMongo(process.env.MONGO_URI!);
await LevelsAPI.appendXp(userId, guildId, 10);
await Economy.Economy.add(guildId, userId, 50);
```

## Comandos sugeridos
- `/balance`, `/work`, `/deposit`, `/withdraw`, `/transfer`, `/shop`, `/buy`
- `/rank`, `/leaderboard`

## Notas
- Requiere **mongoose** y **discord.js** como peerDependencies.
- Dinero en **enteros**. Usa centavos si necesitas decimales (multiplica x100).
- Operaciones de dinero son atómicas con `$inc` + filtros (`$gte`). Para transacciones, usa réplica set.
