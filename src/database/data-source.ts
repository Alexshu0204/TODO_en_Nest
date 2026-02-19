import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Task } from '../tasks/entities/task.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? '127.0.0.1', // Hôte de la base de données, par défaut localhost
  port: Number(process.env.DB_PORT ?? '5432'),
  username: process.env.DB_USER ?? 'postgres',
  password: process.env.DB_PASSWORD ?? 'postgres',
  database: process.env.DB_NAME ?? 'decouverte_nest',
  entities: [Task],
  migrations: ['src/database/migrations/*.ts'], // c'est quoi l'astérisque ? ça veut dire tous les fichiers .ts dans ce dossier
  synchronize: false, // Ne pas utiliser synchronize en production, préférer les migrations
});
