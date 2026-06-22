import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '56343212-41744bdbe6b5267ac6c037485';

export async function getImagesByQuery(query, page) {
  const response = await axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      per_page: 15,
      page: page,
    },
  });

  return response.data;
}