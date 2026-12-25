/** "Better.Schedule" becomes "better-schedule", the id of that project on /projects */
export const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/** [group, projects] pairs in the order of groups, without the empty ones. Groups that are not on the list come last, so a typo never hides a project */
export const shelve = (projects, groups) => [...new Set([...groups, ...projects.map(({ group }) => group)])]
  .map(name => [name, projects.filter(({ group }) => group === name)])
  .filter(([, { length }]) => length)
