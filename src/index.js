// PlasticLoop — early-stage starter code.
// No stable API yet; this file will evolve as scope is defined in public.

export const project = {
  name: 'PlasticLoop',
  version: '0.1.0',
  status: 'early-stage',
  repository: 'https://github.com/richway7/plasticloop',
  website: 'https://richway7.github.io/plasticloop/',
};

export function hello() {
  return `${project.name} ${project.version} (${project.status})`;
}

export function status() {
  return {
    ...project,
    stable: false,
    message: 'Early-stage pre-release; no stable API or verified adoption metrics yet.',
  };
}

export function help() {
  return [
    hello(),
    '',
    'Usage: node src/index.js [--help|--version|--status]',
    '',
    'Options:',
    '  --help     Show this help',
    '  --version  Show version',
    '  --status   Show project status as JSON',
  ].join('\n');
}

export function run(argv = []) {
  if (argv.includes('--help') || argv.includes('-h')) return help();
  if (argv.includes('--version') || argv.includes('-v')) return project.version;
  if (argv.includes('--status')) return JSON.stringify(status(), null, 2);
  return hello();
}

if (typeof process !== 'undefined' && import.meta.url === `file://${process.argv[1]}`) {
  console.log(run(process.argv.slice(2)));
}
