import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development", // Dev mode mein band rakhenge taaki refresh fast ho
  register: true,
  skipWaiting: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Teri baki Next.js configurations yahan aayengi (images, etc.)
};

export default withPWA(nextConfig);