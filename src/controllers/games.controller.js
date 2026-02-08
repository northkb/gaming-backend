const GAMES_API_BASE = 'https://api.rawg.io/api/';

const fetchFromRAWG = async (path, params = {}) => {
  const key = process.env.RAWG_API_KEY;
  if (!key) {
    throw Object.assign(new Error('RAWG API key not configured.'), { statusCode: 503 });
  }
  const url = new URL(path, GAMES_API_BASE);
  url.searchParams.set('key', key);
  Object.entries(params).forEach(([k, v]) => {
    if (v != null && v !== '') url.searchParams.set(k, String(v));
  });
  const response = await fetch(url.toString());
  if (!response.ok) {
    throw Object.assign(
      new Error(`RAWG API error: ${response.status}`),
      { statusCode: response.status }
    );
  }
  return response.json();
};

/**
 * GET /api/games?search=...&page=...
 * Fetches games from RAWG API (external). Public endpoint.
 */
const searchGames = async (req, res, next) => {
  try {
    const { search = '', page = 1, page_size = 10 } = req.query;
    const data = await fetchFromRAWG('games', {
      search: search.trim() || undefined,
      page: Math.max(1, parseInt(page, 10) || 1),
      page_size: Math.min(20, Math.max(1, parseInt(page_size, 10) || 10)),
    });
    const results = (data.results || []).map((game) => ({
      id: game.id,
      name: game.name,
      released: game.released,
      background_image: game.background_image,
      rating: game.rating,
      rating_top: game.rating_top,
      metacritic: game.metacritic,
    }));
    res.status(200).json({
      count: data.count,
      next: data.next,
      previous: data.previous,
      results,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { searchGames };
