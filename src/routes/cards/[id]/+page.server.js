import { deleteCard, getCard, updateCard } from '$lib/server/cards';
import { error, fail, redirect } from '@sveltejs/kit';

const validate = (values) => {
	const errors = [];
	if (!values.name?.trim()) errors.push('Name ist Pflicht.');
	if (!values.position?.trim()) errors.push('Position angeben.');

	const rating = Number(values.rating);
	if (Number.isNaN(rating) || rating < 0 || rating > 100) {
		errors.push('Rating muss zwischen 0 und 100 liegen.');
	}

	return errors;
};

export const load = async ({ params }) => {
	const card = await getCard(params.id);

	if (!card) {
		throw error(404, 'Karte wurde nicht gefunden');
	}

	return { card };
};

export const actions = {
	update: async ({ request, params }) => {
		const formData = await request.formData();
		const values = {
			name: formData.get('name')?.toString(),
			club: formData.get('club')?.toString(),
			position: formData.get('position')?.toString(),
			rarity: formData.get('rarity')?.toString(),
			rating: Number(formData.get('rating')),
			notes: formData.get('notes')?.toString()
		};

		const errors = validate(values);
		if (errors.length) {
			return fail(400, { errors, values });
		}

		const updated = await updateCard(params.id, values);
		if (!updated) {
			throw error(404, 'Karte wurde nicht gefunden');
		}

		throw redirect(303, '/');
	},

	delete: async ({ params }) => {
		const removed = await deleteCard(params.id);
		if (!removed) {
			throw error(404, 'Karte wurde nicht gefunden');
		}

		throw redirect(303, '/');
	}
};
