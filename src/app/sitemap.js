export const dynamic = "force-static";

import { getBlogPosts } from "@/lib/mdx";

const BASE_URL = "https://argo.tech";

const staticRoutes = [
  "",
  "/about",
  "/contacts",
  "/storage",
  "/storage/iscrastorage",
  "/storage/s3storage",
  "/partners",
  "/partners/graviton",
  "/partners/graviton/skh424a24bm",
  "/partners/graviton/skh424i24bm-ar",
  "/partners/norsitrans",
  "/partners/utinet",
  "/partners/amur",
  "/partners/utinet/prostor-4000",
  "/partners/utinet/prostor-6000",
  "/partners/norsitrans/tiara-a4",
  "/partners/norsitrans/pantera-128",
  "/partners/norsitrans/paladin-212",
  "/partners/norsitrans/paladin-14",
  "/partners/norsitrans/jbod-12",
  "/partners/norsitrans/jbod-25",
  "/partners/norsitrans/jbod-120",
  "/docs",
  "/reestr",
  "/storage/iscrastorage/certification",
  "/storage/iscrastorage/hcl",
  "/technology/nativezfs",
  "/technology/uberblock",
  "/technology/dataset",
  "/technology/vdev",
  "/technology/pool",
  "/technology/raid-z",
  "/technology/raid-z1",
  "/technology/raid-z2",
  "/technology/raid-z3",
  "/technology/error",
  "/calculator",
  "/technology/nfs",
  "/technology/dittoblocks",
  "/technology/fma",
  "/technology/crow",
  "/technology/writableclone",
  "/technology/atomicsnapshot",
  "/technology/arc",
  "/technology/slog",
  "/technology/mrumfu",
  "/blog",
];

export default async function sitemap() {
  const buildDate = new Date();
  const staticEntries = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}/`,
    lastModified: buildDate,
  }));

  const posts = await getBlogPosts();

  const blogEntries = posts.map((post) => ({
     url: `${BASE_URL}/blog/${post.slug}/`,
     lastModified: post.date,
   }));

  return [...staticEntries, ...blogEntries];
}
