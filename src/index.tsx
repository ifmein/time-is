import { Hono } from 'hono';
import { renderer } from './renderer';
import { apiRoutes } from './routes/api';
import { pageRoutes } from './routes/pages';

const app = new Hono();

app.use(renderer);

app.route('/api', apiRoutes);
app.route('/', pageRoutes);

export default app;
