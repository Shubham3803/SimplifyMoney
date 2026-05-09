const https = require('https');

https.get('https://www.youtube.com/shorts/7Dgu7NPH48w', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const match = data.match(/"shortDescription":"([^"]+)"/);
    if (match) console.log('Common:', match[1]);
    else console.log('Common not found. Looked at HTML size:', data.length);
  });
});
https.get('https://www.youtube.com/shorts/Nj8RCPbs9rQ', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const match = data.match(/"shortDescription":"([^"]+)"/);
    if (match) console.log('React Native:', match[1]);
    else console.log('React Native not found.');
  });
});
