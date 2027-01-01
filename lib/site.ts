/** The Projects flag. While this is false, the projects (the Noirly products, their case studies and every link
 *  to them) are hidden, and /projects and /work redirect to the home page (next.config.ts). Their data stays in
 *  data/projects. Setting it to true shows the Projects section above Experience on the home page, and brings
 *  back the Work menu in the nav, the footer's product columns, /work, /work/[slug] and their sitemap entries.
 *  It is read at build time, so rebuild or redeploy after changing it.
 *  The Noirly Messenger privacy policy stays reachable either way. */
export const SHOW_PROJECTS: boolean = false;
