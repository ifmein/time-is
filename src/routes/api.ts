import { Hono } from 'hono';
import { timeHandler } from '../api/time';
import { citiesHandler } from '../api/cities';
import { sunHandler } from '../api/sun';

export const apiRoutes = new Hono();

apiRoutes.get('/time', timeHandler);
apiRoutes.get('/cities', citiesHandler);
apiRoutes.get('/sun', sunHandler);
