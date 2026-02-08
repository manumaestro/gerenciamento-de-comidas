import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.createMany({
        data: [
 { name: 'Pizza', description: 'Pizza de queijo', price: 40, category: 'prato principal' },
    { name: 'Hambúrguer', description: 'Artesanal', price: 25, category: 'prato principal' },
    { name: 'Suco', description: 'Natural', price: 8, category: 'bebida' },
    { name: 'Bolo', description: 'Chocolate', price: 12, category: 'sobremesa' },
    { name: 'Batata Frita', description: 'Crocante', price: 15, category: 'entrada' }
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });