import {createClient} from '@sanity/client';

const client = createClient({
  projectId: 'pgkebyck',
  dataset: 'production',
  apiVersion: '2024-07-08',
  useCdn: false
});

const globals = await client.fetch('*[_type == "global"]');
console.log(JSON.stringify(globals, null, 2));