// The todo API request. The HTTP client, URL and token are passed in,
// so this can be tested with no network and no browser.
export async function getTodos(http, baseUrl, token) {
  const response = await http.get(baseUrl, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "*/*",
    },
  });
  return response.data;
}
