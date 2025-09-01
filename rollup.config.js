import terser from '@rollup/plugin-terser';
import nodeResolve from '@rollup/plugin-node-resolve';

export default {
  input: 'src/toaster.js',
  plugins: [
    nodeResolve({ browser: true })
  ],
  output: [
    {
      file: 'dist/toaster.min.js',
      format: 'iife',
      name: 'WcToasterGlobal',
      sourcemap: false,
      plugins: [terser()],
    },
    {
      file: 'dist/toaster.esm.js',
      format: 'es',
      sourcemap: false,
      plugins: [terser()],
    },
  ],
};
