let feedbacks = [];

export async function POST(request) {
  const { name, email, feedback } = await request.json();
  const entry = { name, email, feedback, created: new Date().toISOString() };
  feedbacks.unshift(entry);
  return new Response(JSON.stringify({ message: "Feedback submitted!" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function GET() {
  return new Response(JSON.stringify(feedbacks), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
