const {createClient} = require('sanity');

const client = createClient({
  projectId: 'pgkebyck',
  dataset: 'production',
  apiVersion: '2024-07-08',
  useCdn: false
});

client.fetch('*[_type == "global"]').then(globals => {
  console.log(JSON.stringify(globals, null, 2));
});