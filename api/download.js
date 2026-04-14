export default async function handler(req, res) {
  const { file } = req.query;

  if (!file) {
    return res.status(400).send('Missing file parameter');
  }

  const allowed = 'templated-assets.s3.amazonaws.com';
  try {
    const parsedUrl = new URL(file);
    if (!parsedUrl.hostname.endsWith(allowed)) {
      return res.status(403).send('Domain not allowed');
    }
  } catch {
    return res.status(400).send('Invalid URL');
  }

  const filename = file.split('/').pop().split('?')[0] || 'invoice.pdf';

  const response = await fetch(file);
  const buffer = await response.arrayBuffer();

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(Buffer.from(buffer));
}
