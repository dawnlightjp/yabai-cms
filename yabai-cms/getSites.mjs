import {createClient} from '@sanity/client';

const client = createClient({
  projectId: 'pgkebyck',
  dataset: 'production',
  apiVersion: '2024-07-08',
  useCdn: false
});

const sites = await client.fetch('*[_type == "site"]');
console.log(JSON.stringify(sites, null, 2));