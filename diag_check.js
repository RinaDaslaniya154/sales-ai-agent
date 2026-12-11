const axios = require('axios');
const dynamicsService = require('./dynamicsService');

async function diag() {
  try {
    const r = await axios.get('https://webtual-sales-ai-agent-aec0fjdjezhphqh5.centralindia-01.azurewebsites.net/api/invoice-by-id?id=64872d4e-e4cd-f111-a05a-7ced8daf56bf');
    console.log('1. Render /api/invoice-by-id:', JSON.stringify(r.data));
  } catch (e) {
    console.log('1. Render /api/invoice-by-id ERROR:', e.response ? e.response.status + ' ' + JSON.stringify(e.response.data) : e.message);
  }

  const token = await dynamicsService.getAccessToken();
  const headers = { Authorization: 'Bearer ' + token };
  const wr = await axios.get(process.env.CRM_URL + "/api/data/v9.2/webresourceset?$filter=name eq 'cre18_d365invoicefab'&$select=content,modifiedon", { headers });
  const decoded = Buffer.from(wr.data.value[0].content, 'base64').toString('utf-8');
  console.log('2. cre18_d365invoicefab modifiedon:', wr.data.value[0].modifiedon);
  console.log('   Has Priority 0:', decoded.includes('Priority 0:'));
  console.log('   Has refreshActiveContext:', decoded.includes('InvoiceAIAgent.refreshActiveContext'));

  const w = await axios.get('https://webtual-sales-ai-agent-aec0fjdjezhphqh5.centralindia-01.azurewebsites.net/invoice');
  console.log('3. Render /invoice has /api/invoice-by-id:', w.data.includes('/api/invoice-by-id'));
}
diag().catch(e => console.error(e.message));
