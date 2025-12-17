import { deleteCard, listCards } from '$lib/server/cards';
import { fail } from '@sveltejs/kit';

export const load = async () => {
	const cards = await listCards();
	const ratings = cards.map((c) => c.rating ?? 0);

	const stats = {
		total: cards.length,
		legendary: cards.filter((c) => c.rarity === 'legendary').length,
		topRating: ratings.length ? Math.max(...ratings) : 0,
		avgRating:
			ratings.length > 0
				? Math.round(ratings.reduce((sum, value) => sum + value, 0) / ratings.length)
				: 0
	};

	return { cards, stats };
};

export const actions = {
	delete: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id');

		if (!id) {
			return fail(400, { message: 'Keine Karte ausgewählt.' });
		}

		const removed = await deleteCard(id.toString());
		if (!removed) {
			return fail(404, { message: 'Karte wurde nicht gefunden.' });
		}

		return { success: true, message: 'Karte gelöscht.' };
	}
};
