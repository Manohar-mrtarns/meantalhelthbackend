const axios = require('axios');

const callAI = async ({ provider, model, messages, prompt }) => {
  if (provider === 'openai') {
    const url = 'https://api.openai.com/v1/chat/completions';
    const apiKey = process.env.HF_API_KEY; // reuse env name
    const resp = await axios.post(url, {
      model: model || process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
      messages
    }, { headers: { Authorization: `Bearer ${apiKey}` } });
    return resp.data?.choices?.[0]?.message?.content;
  } else if (provider === 'huggingface') {
    // Example for text-generation, may need adjustments based on exact HF endpoint & model
    const url = `https://api-inference.huggingface.co/models/${model}`;
    const apiKey = process.env.HF_API_KEY;
    const resp = await axios.post(url, { inputs: prompt }, {
      headers: { Authorization: `Bearer ${apiKey}` }
    });
    // response shape depends on model; handle flexibly
    if (Array.isArray(resp.data)) return resp.data[0]?.generated_text || JSON.stringify(resp.data);
    return resp.data?.generated_text || JSON.stringify(resp.data);
  } else {
    throw new Error('Unknown AI provider');
  }
};

module.exports = { callAI };
