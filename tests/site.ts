import { ids, pageOf } from '../src/data/site';

/** Every page of the site, as its address begins after the domain. */
export const pages = ['/', ...ids.map(pageOf), '/404.html'];
