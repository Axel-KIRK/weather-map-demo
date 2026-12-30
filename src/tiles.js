const GOOGLE_API_KEY = 'AIzaSyCI-zsRP85UVOi0DjtiCwWBwQ1djDy741g'
const BUCKET = 'weather-map-demo-tiles'

export const getTileUrl = (name) =>
  `https://storage.googleapis.com/storage/v1/b/${BUCKET}/o/${encodeURIComponent(name)}?alt=media&key=${GOOGLE_API_KEY}`
