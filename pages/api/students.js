import axios from 'axios';

const REMOTE = 'https://course.summitglobal.id/students';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const response = await axios.get(REMOTE, {
        headers: { 'Content-Type': 'application/json' },
        validateStatus: () => true, // Prevent throwing on non-2xx status
      });
      if (response.status >= 200 && response.status < 300) {
        return res.status(200).json(response.data.body ? response.data.body.data : response.data);
      } else {
        // Attempt to get error text; fallback if not string
        const errorText = typeof response.data === 'string' ? response.data : JSON.stringify(response.data) || 'Failed to fetch';
        return res.status(response.status).json({ error: errorText });
      }
    }
    if (req.method === 'POST') {
      const response = await axios.post(REMOTE, req.body, {
        headers: { 'Content-Type': 'application/json' },
        validateStatus: () => true, // Prevent throwing on non-2xx status
      });
      const status = response.status >= 200 && response.status < 300 ? 201 : response.status;
      return res.status(status).json(response.data);
    }
    if (req.method === 'PUT') {
      // expects ?id=123 in query
      const id = req.query.id || '';
      const response = await axios.put(`${REMOTE}?id=${encodeURIComponent(id)}`, req.body, {
        headers: { 'Content-Type': 'application/json' },
        validateStatus: () => true, // Prevent throwing on non-2xx status
      });
      const status = response.status >= 200 && response.status < 300 ? 200 : response.status;
      return res.status(status).json(response.data);
    }
    res.setHeader('Allow', ['GET', 'POST', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  } catch (error) {
    console.error('API proxy error', error);
    res.status(500).json({ error: 'Server proxy error' });
  }
}
