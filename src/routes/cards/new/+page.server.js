import { createCard } from '$lib/server/cards';
import { fail, redirect } from '@sveltejs/kit';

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

export const load = () => {
	return {
		defaults: {
			rarity: 'rare',
			rating: 84,
			position: 'Sturm'
		}
	};
};

export const actions = {
	default: async ({ request }) => {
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

		const card = await createCard(values);
		throw redirect(303, `/?created=${card.id}`);
	}
};
