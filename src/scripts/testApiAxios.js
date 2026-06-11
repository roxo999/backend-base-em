const axios = require('axios');
async function test() {
  const url = 'http://localhost:3000/api/health';
  try {
    const r = await axios.get(url);
    console.log('Axios Health check status:', r.data);
  } catch(e) { console.error(e.message); }
}
test();
