import type { APIRoute } from 'astro';
import { apiResponses, endpoints, type Endpoint } from '../../lib/api';
import { formatJson } from '../../lib/json';

export function getStaticPaths() {
  return endpoints.map((endpoint) => ({ params: { endpoint } }));
}

/** Real, static JSON files so "Copy as curl" in the hero works on the deployed site. */
export const GET: APIRoute = async ({ params }) => {
  const data = await apiResponses('en');
  return new Response(formatJson(data[params.endpoint as Endpoint]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
