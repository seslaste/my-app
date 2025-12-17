import { createCard, listCards } from '$lib/server/cards';
import { json } from '@sveltejs/kit';

export const GET = async () => {
	const cards = await listCards();
	return json({ cards });
};

export const POST = async ({ request }) => {
	let payload = null;

	try {
		payload = await request.json();
	} catch (error) {
		return json({ message: 'Ungültiger JSON-Body' }, { status: 400 });
	}

	const card = await createCard(payload);
	return json({ card }, { status: 201 });
};
