

const API_KEY = 'uZ2KQLU4YDrNB3gKQ9abjcXV1b6X-PMhw8ca6rw4h0E';
const url = `https://api.unsplash.com/search/photos`;

export async function getDownloadUrl(downloadLocation) {
    const endpoint = new URL(downloadLocation);
    endpoint.searchParams.set("client_id", API_KEY);

    const response = await fetch(endpoint);
    if(!response.ok) {
        throw new Error(`Unsplash respondio con el estado ${response.status}`);
    }

    const data = await response.json();
    return data.url;

}

export default async function fetchApi(query) {
    const queries = query
        ? [query]
        : ["viajes", "comida", "animales", "arquitectura", "naturaleza"];

    const responses = await Promise.all(
        queries.map(async (term) => {
            const response = await fetch(
                `${url}?query=${encodeURIComponent(term)}&per_page=30&client_id=${API_KEY}`
            );

            if (!response.ok) {
                throw new Error(`Unsplash respondió con el estado ${response.status}`);
            }

            const data = await response.json();
            return data.results;
        })
    );

    return responses.flat();
}

