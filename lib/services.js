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
        id: "freemedtube-cdn4",
        name: "CDN4",
        description: "Courses CDN",
        url: "https://cdn4.freemedtube.net",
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
