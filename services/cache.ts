// Guarda no celular a ÚLTIMA lista que veio da API (Aula 18)
import * as SQLite from 'expo-sqlite';
import { Item } from '../types';

async function banco() {
  const db = await SQLite.openDatabaseAsync('foundit.db');
  await db.execAsync('CREATE TABLE IF NOT EXISTS itens (id TEXT PRIMARY KEY NOT NULL, dados TEXT NOT NULL);');
  return db;
}

export async function salvarMural(itens: Item[]): Promise<void> {
  const db = await banco();
  await db.withTransactionAsync(async () => {
    await db.runAsync('DELETE FROM itens'); // apaga a cópia antiga
    for (const item of itens) {
      await db.runAsync('INSERT INTO itens (id, dados) VALUES (?, ?)', item.id, JSON.stringify(item));
    }
  });
}

export async function lerMural(): Promise<Item[]> {
  const db = await banco();
  const linhas = await db.getAllAsync<{ dados: string }>('SELECT dados FROM itens');
  return linhas.map((linha) => JSON.parse(linha.dados) as Item);
}
