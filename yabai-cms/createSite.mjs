import {createClient} from '@sanity/client';
import fs from 'fs';

const client = createClient({
  projectId: 'pgkebyck',
  dataset: 'production',
  apiVersion: '2024-07-08',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN
});

const site = JSON.parse(fs.readFileSync('./site.json', 'utf-8'));

client.create(site).then(createdSite => {
  console.log('Successfully created site:');
  console.log(JSON.stringify(createdSite, null, 2));
}).catch(err => {
  console.error('Error creating site:', err);
});