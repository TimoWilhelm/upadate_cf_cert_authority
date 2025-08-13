import Cloudflare from 'cloudflare';

const apiToken = process.env.CF_API_TOKEN;

if (!apiToken) {
	throw new Error('Missing CF_API_TOKEN');
}

const client = new Cloudflare({ apiToken });

const zoneId = process.env.CF_ZONE_ID;

if (!zoneId) {
	throw new Error('Missing CF_ZONE_ID');
}

for await (const customHostnameListResponse of client.customHostnames.list({ zone_id: zoneId })) {
	if (customHostnameListResponse.status === 'pending' && customHostnameListResponse.ssl?.certificate_authority === 'lets_encrypt') {
		console.log('Updating', customHostnameListResponse.hostname);

		await client.customHostnames.edit(customHostnameListResponse.id, {
			zone_id: zoneId,
			ssl: { ...customHostnameListResponse.ssl, certificate_authority: 'google' },
		});
	}
}
