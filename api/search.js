
export default async function handler(req, res) {
  const q = req.query.q;

  if (!q) {
    return res.status(400).json({
      error: "Parameter q wajib diisi"
    });
  }

  const key = process.env.YOUTUBE_API_KEY;

  if (!key) {
    return res.status(500).json({
      error: "API Key belum dipasang"
    });
  }

  try {
    const params = new URLSearchParams({
      part: "snippet",
      q,
      type: "video",
      maxResults: "15",
      key
    });

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?${params}`
    );

    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      error: "Gagal mengambil data YouTube"
    });
  }
}
