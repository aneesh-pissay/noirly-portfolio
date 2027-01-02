/** The Projects flag. While this is false, the projects (the Noirly products, their case studies and every link
 *  to them) are hidden, and /projects and /work redirect to the home page (next.config.ts). Their data stays in
 *  data/projects. Setting it to true shows the Projects section above Experience on the home page, and brings
 *  back the Work menu in the nav, the footer's product columns, /work, /work/[slug] and their sitemap entries.
 *  It is read at build time, so rebuild or redeploy after changing it.
 *  The Noirly Messenger privacy policy stays reachable at its own address either way, but nothing links to it.
 *  The two builds in data/independent-projects.ts have their own section and flag, below. */
export const SHOW_PROJECTS: boolean = false;

/** While this is false, the home page's Projects section (data/independent-projects.ts) and the links to it in the
 *  header and footer are hidden. Read at build time, like SHOW_PROJECTS. */
export const SHOW_INDEPENDENT_PROJECTS: boolean = false;

/** While this is false, the home page's "Currently building" section and the links to it are hidden. Its content
 *  stays in data/building.ts. Read at build time, like SHOW_PROJECTS. */
export const SHOW_BUILDING: boolean = false;
