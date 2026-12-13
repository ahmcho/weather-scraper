# Weather

A small weather site. Enter a place name and get the current conditions for it.

**Demo:** https://weather.481314.xyz

## Features

- Look up current weather by address or place name
- Place names are resolved with OpenStreetMap Nominatim
- Current conditions come from the weatherstack API

## Tech

- [Node.js](https://nodejs.org/) and [Express](https://expressjs.com/)
- [Handlebars (hbs)](https://www.npmjs.com/package/hbs) views
- [postman-request](https://www.npmjs.com/package/postman-request) for HTTP calls
- [weatherstack](https://weatherstack.com/) and [OpenStreetMap Nominatim](https://nominatim.org/)

## Running locally

Requires Node 16 or newer and a weatherstack API key.

```sh
npm ci
WEATHERSTACK_KEY=your-key npm start    # http://localhost:3000
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `WEATHERSTACK_KEY` | weatherstack API access key (required for forecasts) |
| `PORT` | HTTP port (default `3000`) |

Nominatim requires an identifying User-Agent and a limit of one request per second. Keep lookups light.
