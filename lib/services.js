export const serviceGroups = [
  {
    name: "FreemedTube",
    services: [
      {
        id: "freemedtube-main",
        name: "FreemedTube",
        description: "Main website",
        url: "https://freemedtube.net",
      },
      {
        id: "freemedtube-app",
        name: "App",
        description: "React frontend",
        url: "https://app.freemedtube.net",
      },
      {
        id: "freemedtube-api",
        name: "API",
        description: "PHP REST API",
        url: "https://api.freemedtube.net",
      },
      {
        id: "freemedtube-chat",
        name: "Chatwoot",
        description: "Support chat",
        url: "https://chat.freemedtube.net",
      },
      {
        id: "freemedtube-stream",
        name: "Stream CDN",
        description: "Bunny Stream",
        url: "https://stream.freemedtube.net",
      },
      {
        id: "freemedtube-mautic",
        name: "Mautic",
        description: "Marketing automation",
        url: "https://mautic.freemedtube.net",
      },
    ],
  },
  {
    name: "CDN Servers",
    services: [
      {
        id: "cdn-1",
        name: "CDN 1",
        description: "cdn.freemedtube.net (45.14.225.107)",
        url: "https://cdn.freemedtube.net",
      },
      {
        id: "cdn-3",
        name: "CDN 3",
        description: "cdn3.freemedtube.net (185.216.177.114)",
        url: "https://cdn3.freemedtube.net",
      },
      {
        id: "cdn-4",
        name: "CDN 4",
        description: "cdn4.freemedtube.net (5.182.209.111)",
        url: "https://cdn4.freemedtube.net",
      },
      {
        id: "cdn-nc2",
        name: "NC2-NL",
        description: "nc2-nl.freemedtube.net (main server)",
        url: "https://nc2-nl.freemedtube.net",
      },
      {
        id: "cdn-hls",
        name: "HLS",
        description: "hls-nc2hls-nl.freemedtube.net",
        url: "https://hls-nc2hls-nl.freemedtube.net",
      },
    ],
  },
  {
    name: "MyQBank",
    services: [
      {
        id: "myqbank-main",
        name: "MyQBank",
        description: "Main website",
        url: "https://myqbanks.com",
      },
      {
        id: "myqbank-supabase",
        name: "Supabase",
        description: "Database & Auth",
        url: "https://db.myqbanks.com",
      },
      {
        id: "myqbank-pipeline",
        name: "Pipeline",
        description: "Data sync",
        url: "https://pipeline.myqbanks.com",
      },
    ],
  },
  {
    name: "MyMedBooks",
    services: [
      {
        id: "mymedbooks-main",
        name: "MyMedBooks",
        description: "Main website",
        url: "https://mymedbooks.com",
      },
      {
        id: "mymedbooks-api",
        name: "API",
        description: "Backend API",
        url: "https://api.mymedbooks.com",
      },
    ],
  },
  {
    name: "Infrastructure",
    services: [
      {
        id: "infra-mushihost",
        name: "MushiHost",
        description: "Payment gateway",
        url: "https://mushihost.com",
      },
      {
        id: "infra-n8n",
        name: "n8n",
        description: "Workflow automation",
        url: "https://avid.docsuleman.com",
      },
      {
        id: "infra-coolify",
        name: "Coolify",
        description: "Deployment platform",
        url: "http://152.53.37.87:8888",
      },
      {
        id: "infra-sentry",
        name: "Sentry",
        description: "Error monitoring",
        url: "https://sentry.quantavi.ai",
      },
    ],
  },
];

export function getAllServices() {
  return serviceGroups.flatMap((group) =>
    group.services.map((service) => ({
      ...service,
      group: group.name,
    }))
  );
}
