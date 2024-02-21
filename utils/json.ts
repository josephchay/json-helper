export const stringifyJSON = (obj: any, tabs: number = 2, minified: boolean = false) => {
  return JSON.stringify(obj, null, minified ? 0 : tabs);
}
