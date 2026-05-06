import { Hono } from 'hono';
import { homePage } from '../pages/home';
import { citiesPage } from '../pages/cities';
import { cityPage } from '../pages/city';
import { toolsPage } from '../pages/tools';

export const pageRoutes = new Hono();

pageRoutes.get('/', homePage);
pageRoutes.get('/cities', citiesPage);
pageRoutes.get('/city/:slug', cityPage);
pageRoutes.get('/tools', toolsPage);
