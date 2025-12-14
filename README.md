# Strava Activity Chart API

Generate embeddable activity charts for Strava athletes, showing the last 52 weeks of workouts.

## Example

Make this:

![Strava Activity Chart](https://strava-chart.your-subdomain.workers.dev/12345678)

with this:

```html
<img src="https://strava-chart.your-subdomain.workers.dev/12345678" alt="Strava Activity Chart" />
```

Replace `12345678` with any Strava athlete ID.

## How It Works

The chart displays a week-by-week view of the most frequent activity type:
- **R** = Run (orange)
- **B** = Bike (blue)
- **S** = Swim (cyan)
- **X** = Cross-Country Ski (purple)

## Setup

### Get a Strava Access Token

1. Go to https://www.strava.com/settings/api
2. Create an application
3. Note your Client ID and Client Secret
4. Get an access token using OAuth or the Strava API playground

### Running Locally

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.dev.vars` file with your Strava access token:
   ```
   STRAVA_ACCESS_TOKEN=your_token_here
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Visit `http://localhost:8787/{athlete_id}` in your browser

### Deploy to Cloudflare Workers

1. Install Wrangler (Cloudflare CLI):
   ```bash
   npm install -g wrangler
   ```

2. Login to Cloudflare:
   ```bash
   wrangler login
   ```

3. Set your Strava access token as a secret:
   ```bash
   wrangler secret put STRAVA_ACCESS_TOKEN
   # Paste your token when prompted
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Visit `https://strava-chart-api.{your-subdomain}.workers.dev/{athlete_id}`

## Finding Your Athlete ID

Your Strava athlete ID is the number in your profile URL:
```
https://www.strava.com/athletes/12345678
                                 ^^^^^^^^
```

## Privacy

This service can only display activities for:
- Your own account (if using your access token)
- Public profiles of other athletes

Private activities and private profiles will not be accessible.

## Tech Stack

- TypeScript
- Cloudflare Workers
- SVG generation
- Strava API v3
