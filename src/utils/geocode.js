const https = require('https');

const geocode = (address, callback) => {
    const url = new URL('https://nominatim.openstreetmap.org/search');
    url.search = new URLSearchParams({ q: address, format: 'json', limit: '1' }).toString();

    https.get(url, { headers: { 'User-Agent': 'AhmChoWeather/1.0' } }, (res) => {
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => { body += chunk; });
        res.on('end', () => {
            try {
                const [place] = JSON.parse(body);
                if (!place) {
                    return callback('Unable to find location', undefined);
                }
                callback(undefined, {
                    latitude: Number(place.lat),
                    longitude: Number(place.lon),
                    location: place.display_name
                });
            } catch (error) {
                callback('Unable to connect to location services');
            }
        });
    }).on('error', () => callback('Unable to connect to location services'));
};

module.exports = geocode;
