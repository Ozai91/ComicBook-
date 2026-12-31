import { mkdirSync, appendFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const dataDir = process.env.COMIC_DATA_DIR || join(homedir(), '.comic-central');

function save(collection, record) {
  mkdirSync(dataDir, { recursive: true });
  appendFileSync(join(dataDir, collection + '.jsonl'), JSON.stringify(record) + '\n', 'utf8');
}

function reply(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

const clean = value => typeof value === 'string' ? value.trim() : '';
const emailValid = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

async function handle(req, res, catalog) {
  if (req.method !== 'POST') return reply(res, 405, { error: 'Use POST for this action.' });
  const route = (req.url || '').split('?')[0];
  let body;
  try {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    body = JSON.parse(raw);
    if (!body || typeof body !== 'object') throw new Error('Invalid input');
  } catch {
    return reply(res, 400, { error: 'Please provide valid form details.' });
  }
  const createdAt = new Date().toISOString();
  try {
    if (route === '/newsletter') {
      const email = clean(body.email).toLowerCase();
      if (!emailValid(email)) return reply(res, 400, { error: 'Enter a valid email address.' });
      save('newsletter', { email, createdAt });
    } else if (route === '/contact') {
      const name = clean(body.name), email = clean(body.email), subject = clean(body.subject), message = clean(body.message);
      if (!name || !emailValid(email) || !subject || !message) return reply(res, 400, { error: 'Complete all contact fields.' });
      save('messages', { name, email, subject, message, createdAt });
    } else if (route === '/orders') {
      const name = clean(body.name), email = clean(body.email), address = clean(body.address);
      const city = clean(body.city), region = clean(body.region), postal = clean(body.postal);
      if (!name || !emailValid(email) || !address || !city || !region || !postal || !Array.isArray(body.items) || !body.items.length)
        return reply(res, 400, { error: 'Complete the shipping details and cart.' });
      const items = [];
      for (const entry of body.items) {
        const comic = catalog.find(c => c.id === entry?.id);
        if (!comic || !Number.isInteger(entry.quantity) || entry.quantity < 1 || entry.quantity > 99 || items.some(i => i.id === comic.id))
          return reply(res, 400, { error: 'The cart contains an invalid item.' });
        items.push({ id: comic.id, title: comic.title, price: comic.price, quantity: entry.quantity });
      }
      const subtotal = Math.round(items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100;
      const shipping = subtotal >= 50 ? 0 : 5.99;
      const tax = Math.round(subtotal * 0.08 * 100) / 100;
      const total = Math.round((subtotal + shipping + tax) * 100) / 100;
      const reference = Date.now().toString(36).toUpperCase();
      save('orders', { reference, name, email, address, city, region, postal, items, subtotal, shipping, tax, total, createdAt, status: 'pending' });
      return reply(res, 201, { reference, total });
    } else {
      return reply(res, 404, { error: 'Unknown action.' });
    }
    return reply(res, 201, { ok: true });
  } catch {
    return reply(res, 500, { error: 'Unable to save right now. Please try again.' });
  }
}

export function storePlugin(catalog) {
  const install = server => {
    server.middlewares.use('/api', (req, res) => { void handle(req, res, catalog); });
  };
  return { name: 'comic-central-store', configureServer: install, configurePreviewServer: install };
}
