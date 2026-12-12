export default async function handler(request, response) {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader(
    'Cache-Control',
    's-maxage=300, stale-while-revalidate=3600',
  );

  if (!token) {
    return response.status(503).json({
      error: 'Instagram access token is not configured.',
    });
  }

  try {
    const fields =
      'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,username';
    const url = `https://graph.instagram.com/me/media?fields=${encodeURIComponent(fields)}&access_token=${encodeURIComponent(token)}&limit=12`;
    const instagramResponse = await fetch(url);

    if (!instagramResponse.ok) {
      throw new Error(`Instagram API returned ${instagramResponse.status}`);
    }

    const payload = await instagramResponse.json();
    const posts = (payload.data || [])
      .filter((post) => post.media_type !== 'VIDEO' || post.thumbnail_url)
      .map((post) => ({
        src: post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url,
        alt: post.caption || 'Instagram artwork by Claudia aranda',
        url: post.permalink,
        title: post.caption?.split('\n')[0] || 'Untitled work',
        date: post.timestamp,
      }));

    return response.status(200).json({ posts });
  } catch (error) {
    return response.status(502).json({ error: error.message });
  }
}
