const BASE_URL = 'https://31.javascript.htmlacademy.pro/kekstagram';

const Route = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};

const Method = {
  GET: 'GET',
  POST: 'POST',
};

const load = async (route, method = Method.GET, body = null) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(`${BASE_URL}${route}`, {
      method, body, signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error();
    }
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
};

const getPhotos = () => load(Route.GET_DATA);

const uploadNewPhoto = (body) => load(Route.SEND_DATA, Method.POST, body);

export { getPhotos, uploadNewPhoto };
