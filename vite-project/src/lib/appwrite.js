import { Client, Databases, Functions, ID } from 'appwrite';

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1';
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const collectionId = import.meta.env.VITE_APPWRITE_COLLECTION_ID;
const functionId = import.meta.env.VITE_APPWRITE_FUNCTION_ID;

const client = new Client().setEndpoint(endpoint);

if (projectId) {
  client.setProject(projectId);
}

const databases = new Databases(client);
const functions = new Functions(client);

export function isAppwriteConfigured() {
  const hasTarget = Boolean((databaseId && collectionId) || functionId);
  return Boolean(projectId && hasTarget);
}

/**
 * Submits a portfolio contact message to Appwrite (Database and/or Email Function).
 *
 * @param {{ name: string, email: string, message: string }} payload
 */
export async function sendContactMessage({ name, email, message }) {
  if (!isAppwriteConfigured()) {
    throw new Error(
      'Appwrite is not configured yet. Add your VITE_APPWRITE_PROJECT_ID and Function/Database IDs in .env.'
    );
  }

  const trimmed = {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
  };

  if (databaseId && collectionId) {
    await databases.createDocument({
      databaseId,
      collectionId,
      documentId: ID.unique(),
      data: trimmed,
    });
  }

  if (functionId) {
    const execution = await functions.createExecution({
      functionId,
      body: JSON.stringify(trimmed),
      async: false,
    });

    if (execution.status === 'failed') {
      throw new Error('Failed to deliver email notification via Appwrite Function.');
    }
  }
}
