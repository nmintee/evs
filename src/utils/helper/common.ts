/**
 * Replaces placeholders in a path string with provided values.
 * Example: bindPath('/users/${0}', ['john']) => '/users/john'
 *
 * @param path The path string with placeholders (e.g. ${0}, ${1})
 * @param params An array of values to replace the placeholders
 * @returns The resulting path string
 */
export const bindPath = (path: string, params: (string | number)[]): string => {
  let result = path;
  params.forEach((param, index) => {
    result = result.replace(`\${${index}}`, String(param));
  });
  return result;
};
