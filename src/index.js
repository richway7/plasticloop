// PlasticLoop — early-stage starter code.
// No stable API yet; this file will evolve as scope is defined in public.

export const project = {
  name: 'PlasticLoop',
  version: '0.1.0',
  status: 'early-stage',
};

export function hello() {
  return `${project.name} ${project.version} (${project.status})`;
}

if (typeof process !== 'undefined' && import.meta.url === `file://${process.argv[1]}`) {
  console.log(hello());
}
