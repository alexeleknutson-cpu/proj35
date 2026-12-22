export default {
  fetch(request) {
    const url = new URL(request.url)

    if (url.pathname === '/api/hello') {
      const name = url.searchParams.get('name')?.trim() || 'world'
      return Response.json({ message: `Hello, ${name}! This came from a Cloudflare Worker.` })
    }

    return Response.json({ error: 'Not found' }, { status: 404 })
  },
} satisfies ExportedHandler
