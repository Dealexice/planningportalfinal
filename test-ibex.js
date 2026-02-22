const https = require('https');

async function testIbexAPI() {
  try {
    const rawData = JSON.stringify({
      input: {
        srid: 4326,
        coordinates: [-0.1278, 51.5074],
        radius: 100,
        page_size: 2
      },
      extensions: {
        heading: true,
        centre_point: true
      }
    });

    const options = {
      hostname: 'ibex.seractech.co.uk',
      port: 443,
      path: '/search',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoidGVhbV80IiwiZXhwIjoxNzcxODA5NzE0LCJwZXJtaXNzaW9ucyI6eyJzZWFyY2giOnsibWV0aG9kcyI6WyJQT1NUIl0sImNsYWltcyI6eyJleHRlbnNpb25zIjpbImFwcGVhbHMiLCJjZW50cmVfcG9pbnQiLCJoZWFkaW5nIiwicHJvamVjdF90eXBlIiwibnVtX25ld19ob3VzZXMiLCJkb2N1bWVudF9tZXRhZGF0YSIsInByb3Bvc2VkX3VuaXRfbWl4IiwicHJvcG9zZWRfZmxvb3JfYXJlYSIsIm51bV9jb21tZW50c19yZWNlaXZlZCJdLCJmaWx0ZXJzIjpbIm5vcm1hbGlzZWRfYXBwbGljYXRpb25fdHlwZSIsInByb2plY3RfdHlwZSIsIm5vcm1hbGlzZWRfZGVjaXNpb24iLCJudW1fbmV3X2hvdXNlcyJdfX0sImFwcGxpY2F0aW9ucyI6eyJtZXRob2RzIjpbIlBPU1QiXSwiY2xhaW1zIjp7ImV4dGVuc2lvbnMiOlsicHJvamVjdF90eXBlIiwiaGVhZGluZyIsImFwcGVhbHMiLCJudW1fbmV3X2hvdXNlcyIsImRvY3VtZW50X21ldGFkYXRhIiwicHJvcG9zZWRfdW5pdF9taXgiLCJwcm9wb3NlZF9mbG9vcl9hcmVhIiwibnVtX2NvbW1lbnRzX3JlY2VpdmVkIl0sImZpbHRlcnMiOlsibm9ybWFsaXNlZF9hcHBsaWNhdGlvbl90eXBlIiwia2V5d29yZHMiLCJub3JtYWxpc2VkX2RlY2lzaW9uIiwibnVtX25ld19ob3VzZXMiXX19LCJhcHBsaWNhdGlvbnMtYnktaWQiOnsibWV0aG9kcyI6WyJQT1NUIl0sImNsYWltcyI6eyJleHRlbnNpb25zIjpbInBkZl90ZXh0IiwiY2VudHJlX3BvaW50IiwiYXBwZWFscyIsInByb2plY3RfdHlwZSIsImhlYWRpbmciLCJkb2N1bWVudHMiXSwiZmlsdGVycyI6W119fSwic3RhdHMiOnsibWV0aG9kcyI6WyJQT1NUIl0sImNsYWltcyI6eyJleHRlbnNpb25zIjpbIm5hdGlvbmFsX2F2ZXJhZ2UiLCJiZW5jaG1hcmtzIiwibW9udGhseV9vdmVydmlldyIsInBsYW5uaW5nX292ZXJ2aWV3IiwiY291bmNpbF9zdGF0cyJdLCJmaWx0ZXJzIjpbXX19fX0.RQ9nOW1YKVhTFPtNb1rJYO5PHvgF5q6k53otYBemm_a1jNLCPFK1i1U_Y9ZvaF4dmjTXj0fr0qznnNIw3W8cxxq6UYDsLicCwQUM07Eo-iEL50C2g3vtTPRoW55Qo6XZn8EA8BLzhBCFecKVQclBsGR8VVorJfO75GJa5LgBDlv9P2Sw-9pIppNTdPHWGsmaosytwLCpgchsf1VYOhtmhSLOZQtLyhpQPpfEt-Asoi_PNQ1SdT7fngSYkkDWF5LR8NkbSbPt6-EhbgAzWhG6if_L684_bZHp8yPIT6tAPfha5RsrCq1CRASXR_dKYIB4X25dJFDYhrJI-mN1QSabIA`,
        'Content-Length': Buffer.byteLength(rawData)
      }
    };

    console.log("Sending request to https://ibex.seractech.co.uk/search...");

    const req = https.request(options, (res) => {
      let dataChunks = '';

      console.log(`STATUS: ${res.statusCode}`);

      res.on('data', (chunk) => {
        dataChunks += chunk;
      });

      res.on('end', () => {
        try {
          const parsed = JSON.parse(dataChunks);
          console.log(JSON.stringify(parsed, null, 2));
        } catch (e) {
          console.log("Raw Response:");
          console.log(dataChunks);
        }
      });
    });

    req.on('error', (e) => {
      console.error(`Problem with request: ${e.message}`);
    });

    req.write(rawData);
    req.end();
  } catch (error) {
    console.error("Error:", error);
  }
}

testIbexAPI();
