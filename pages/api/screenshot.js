import { getScreenshot } from '../../lib/getScreenshot';

export default async function handler(req, res) {
  const { url } = req.query;

  if (!url) return res.status(400).json({ error: 'No URL provided.' });

  try {
    const screenshotUrl = await getScreenshot(url);
    res.status(200).json({ screenshotUrl });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch screenshot.' });
  }
}
