/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/task", destination: "/tasks", permanent: true },
      { source: "/task/create", destination: "/tasks/create", permanent: true },
      { source: "/task/:id", destination: "/tasks/:id", permanent: true },
    ];
  },
};

export default nextConfig;
