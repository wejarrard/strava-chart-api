export interface Activity {
  id: number;
  start_date: string;
  sport_type: string;
  type: string;
}

export async function fetchActivities(
  athleteId: string,
  token: string
): Promise<Activity[]> {
  // Calculate timestamp for 52 weeks ago
  const fiftyTwoWeeksAgo = new Date();
  fiftyTwoWeeksAgo.setDate(fiftyTwoWeeksAgo.getDate() - 7 * 52);
  const afterTimestamp = Math.floor(fiftyTwoWeeksAgo.getTime() / 1000);

  // Build API URL
  const url = `https://www.strava.com/api/v3/athletes/${athleteId}/activities?after=${afterTimestamp}&per_page=200`;

  // Make request
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Strava API returned status ${response.status}: ${error}`);
  }

  const activities: Activity[] = await response.json();

  // Filter for relevant sport types
  return activities.filter(
    (activity) =>
      activity.sport_type === "Run" ||
      activity.sport_type === "Ride" ||
      activity.sport_type === "VirtualRide" ||
      activity.sport_type === "MountainBikeRide" ||
      activity.sport_type === "GravelRide" ||
      activity.sport_type === "Swim" ||
      activity.sport_type === "NordicSki"
  );
}
