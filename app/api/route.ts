"use server";

const baseUrl = "http://localhost:3000/tracks/";
const searchPath = "search";

export async function getTracksHandler() {
  return await fetch(baseUrl, {
    method: "GET",
  })
    .then(async (response) => await response.json())
    .catch((err) => {
      throw new Error("Failed to get tracks" + err);
    });
}

export async function searchTracksHandler(term: string) {
  const params = {
    term: term,
    media: "podcast", // hardcode search podcast
  };
  const searchUrl = new URL(searchPath, baseUrl);
  Object.entries(params).forEach(([key, value]) =>
    searchUrl.searchParams.append(key, value)
  );
  return await fetch(searchUrl.toString(), {
    method: "GET",
  })
    .then(async (response) => await response.json())
    .catch((err) => {
      throw new Error("Failed to search tracks" + err);
    });
}
