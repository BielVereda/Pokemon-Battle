import TCGdex from '@tcgdex/sdk';

const tcgdex = new TCGdex('pt');

export async function buscarCarta(nome: string) {
    try {
        const carta = await tcgdex.fetch('cards', nome);
        return carta;
    } catch (error) {
        console.error("Erro ao buscar carta:", error);
        return null;
    }
}