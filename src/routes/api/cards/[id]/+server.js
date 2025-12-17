import { deleteCard, getCard, updateCard } from '$lib/server/cards';
import { json } from '@sveltejs/kit';

export const GET = async ({ params }) => {
	const card = await getCard(params.id);
	if (!card) {
		return json({ message: 'Nicht gefunden' }, { status: 404 });
	}

	return json({ card });
};

export const PUT = async ({ request, params }) => {
	let payload = null;
	try {
		payload = await request.json();
	} catch (error) {
		return json({ message: 'Ungültiger JSON-Body' }, { status: 400 });
	}

	const card = await updateCard(params.id, payload);
	if (!card) {
		return json({ message: 'Nicht gefunden' }, { status: 404 });
	}

	return json({ card });
};

export const DELETE = async ({ params }) => {
	const removed = await deleteCard(params.id);
	if (!removed) {
		return json({ message: 'Nicht gefunden' }, { status: 404 });
	}

	return json({ ok: true });
};
