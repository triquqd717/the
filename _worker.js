export default {
  async fetch(request) {
    const url = new URL(request.url);

    const placeId = url.searchParams.get('placeId') || url.searchParams.get('PlaceId');
    const jobId = url.searchParams.get('jobId') || url.searchParams.get('JobId');

    if (!placeId || !jobId) {
      return new Response('Error: Both "placeId" and "jobId" URL parameters are required.', {
        status: 400,
        headers: { 'Content-Type': 'text/plain' },
      });
    }

    const deepLinkParams = new URLSearchParams();
    deepLinkParams.set('placeId', placeId);
    deepLinkParams.set('gameInstanceId', jobId);

    const deepLinkUrl = `roblox://experiences/start?${deepLinkParams.toString()}`;
    return Response.redirect(deepLinkUrl, 307);
  },
};
