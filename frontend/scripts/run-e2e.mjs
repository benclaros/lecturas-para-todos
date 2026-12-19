import { execSync, spawn } from 'node:child_process';
import { setTimeout as esperar } from 'node:timers/promises';

const hijos = [];

function lanzar(comando, argumentos, opciones = {}) {
  const hijo = spawn(comando, argumentos, {
    stdio: 'inherit',
    shell: true,
    ...opciones,
  });
  hijos.push(hijo);
  return hijo;
}

async function esperarUrl(url, intentos = 40) {
  for (let i = 0; i < intentos; i += 1) {
    try {
      const respuesta = await fetch(url);
      if (respuesta.ok) return;
    } catch {
      // El servicio todavía no responde.
    }
    await esperar(500);
  }
  throw new Error(`No respondió ${url}`);
}

function cerrarTodo() {
  for (const hijo of hijos) {
    if (process.platform === 'win32' && hijo.pid) {
      try {
        execSync(`taskkill /pid ${hijo.pid} /T /F`, { stdio: 'ignore' });
      } catch {
        // El proceso ya había terminado.
      }
    } else if (!hijo.killed) {
      hijo.kill('SIGTERM');
    }
  }

  if (process.platform === 'win32') {
    for (const puerto of [4000, 5173]) {
      try {
        const salida = execSync(`netstat -ano | findstr LISTENING | findstr :${puerto}`, { encoding: 'utf8' });
        const pids = [...new Set(salida.split(/\s+/).filter((valor) => /^\d+$/.test(valor) && valor !== '0'))];
        for (const pid of pids) {
          try {
            execSync(`taskkill /pid ${pid} /T /F`, { stdio: 'ignore' });
          } catch {
            // El proceso ya había terminado.
          }
        }
      } catch {
        // El puerto ya estaba libre.
      }
    }
  }
}

async function main() {
  lanzar('npm', ['run', 'start'], { cwd: '../backend' });
  lanzar('npm', ['run', 'dev:coverage']);

  await esperarUrl('http://localhost:4000/api/health');
  await esperarUrl('http://localhost:5173');

  const cypress = lanzar('npx', ['cypress', 'run']);
  const codigo = await new Promise((resolve) => {
    cypress.on('exit', resolve);
  });

  cerrarTodo();
  process.exit(codigo ?? 1);
}

main().catch((error) => {
  console.error(error.message);
  cerrarTodo();
  process.exit(1);
});
