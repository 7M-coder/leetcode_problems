# LeetCode with TypeScript

Open this folder in VS Code. Edit `main.ts` and use Terminal → New Terminal.
No browser is needed; console.log output appears in the terminal.

- `npm start`: run main.ts once.
- `npm run dev`: rerun main.ts whenever you save. Stop with Ctrl+C.
- `npm run solve -- two-sum.ts`: run another problem file you created.
- `npm run typecheck`: check all TypeScript files for type errors.
- `npm ci`: reinstall dependencies when needed.

Each problem file is independent, so solution function names can be reused.
Running files does not automatically check types.

## VS Code debugging

Open a TypeScript file and press F5 (or fn+F5 on Mac).
Select “Run current TypeScript file” if prompted. Output appears in the
integrated terminal. Click next to a line number to set a breakpoint.
