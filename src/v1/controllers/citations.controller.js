import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../../../generated/prisma/client.js';
const connectionString = `${process.env.DATABASE_URL}`
console.log('Connection String:', connectionString);

const maria = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  port: process.env.DATABASE_PORT,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME
});

const prisma = new PrismaClient({ adapter: maria });

export const all = async (req, res) => {
  req.log?.info('all citations endpoint');
  try {
    const allCitations = await main();

    res.status(200);
    res.json(allCitations);
  } catch (error) {
    req.log?.error('Error fetching citations:', error);
    return res.status(500).json({ msg: 'Internal Server Error' });
  }

};


async function main() {
  // Example: Fetch all records from a table
  // Replace 'user' with your actual model name
  const allCitations = await prisma.citations.findMany()
  console.log('All citations:', JSON.stringify(allCitations, null, 2))
  return allCitations;
}