/**
 * INSTAGRAM POSTS (optional)
 * ---------------------------------------------------------------
 * The homepage Instagram section links to the real profile and uses
 * the site's own photography as a visual frame. It never invents posts.
 *
 * To show real posts, add them below (image saved to /public/instagram,
 * plus the post's own permalink), or replace this with a feed from the
 * Instagram Graph API. When this list has entries, the section shows
 * them as posts, each linking to Instagram.
 */

export type InstagramPost = {
  permalink: string;
  image: string;
  alt: string;
};

export const instagramPosts: InstagramPost[] = [];
