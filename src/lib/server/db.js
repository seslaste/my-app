import { env } from '$env/dynamic/private';
import { MongoClient } from 'mongodb';

const uri = env.MONGODB_URI;
const dbName = env.MONGODB_DB || 'topkicks';

const globalMongo = globalThis.__mongo ?? (globalThis.__mongo = {});

const getClient = async () => {
	if (!uri) {
		throw new Error('MONGODB_URI is not set. Add it to your environment.');
	}

	if (!globalMongo.client) {
		globalMongo.client = new MongoClient(uri);
	}

	if (!globalMongo.clientPromise) {
		globalMongo.clientPromise = globalMongo.client.connect();
	}

	return globalMongo.clientPromise;
};

export const getDb = async () => {
	const connectedClient = await getClient();
	return connectedClient.db(dbName);
};
