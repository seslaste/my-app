import { ObjectId } from 'mongodb';
import { getDb } from './db';

const collection = 'cards';

const normalize = (doc) => {
	if (!doc) return null;
	const { _id, ...rest } = doc;
	return { id: _id.toString(), ...rest };
};

const preparePayload = (data) => {
	const rating = Number(data.rating);

	return {
		name: data.name?.trim() || 'Unbekannter Spieler',
		club: data.club?.trim() || 'Verein offen',
		position: data.position?.trim() || 'Flex',
		rarity: data.rarity || 'standard',
		rating: Number.isNaN(rating) ? 0 : Math.max(0, Math.min(100, rating)),
		notes: data.notes?.trim() || ''
	};
};

const toObjectId = (id) => {
	try {
		return new ObjectId(id);
	} catch (error) {
		return null;
	}
};

export const listCards = async () => {
	const db = await getDb();
	const docs = await db.collection(collection).find().sort({ createdAt: -1 }).toArray();
	return docs.map(normalize);
};

export const getCard = async (id) => {
	const _id = toObjectId(id);
	if (!_id) return null;

	const db = await getDb();
	const doc = await db.collection(collection).findOne({ _id });
	return normalize(doc);
};

export const createCard = async (data) => {
	const payload = { ...preparePayload(data), createdAt: new Date() };
	const db = await getDb();
	const { insertedId } = await db.collection(collection).insertOne(payload);
	return { id: insertedId.toString(), ...payload };
};

export const updateCard = async (id, data) => {
	const _id = toObjectId(id);
	if (!_id) return null;

	const payload = { ...preparePayload(data), updatedAt: new Date() };
	const db = await getDb();

	const result = await db.collection(collection).findOneAndUpdate(
		{ _id },
		{ $set: payload },
		{ returnDocument: 'after' }
	);

	return normalize(result?.value);
};

export const deleteCard = async (id) => {
	const _id = toObjectId(id);
	if (!_id) return false;

	const db = await getDb();
	const { deletedCount } = await db.collection(collection).deleteOne({ _id });
	return deletedCount === 1;
};
