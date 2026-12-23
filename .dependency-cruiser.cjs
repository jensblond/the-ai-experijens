module.exports = {
  forbidden: [
    { name: "runtime-cycle", severity: "error", from: {}, to: { circular: true } },
    {
      name: "stay-in-checkout",
      severity: "error",
      from: {},
      to: { dependencyTypes: ["local"], path: "^\\.\\./" },
    },
    { name: "resolve-imports", severity: "error", from: {}, to: { couldNotResolve: true } },
    {
      name: "game-is-independent",
      severity: "error",
      from: { path: "^(src|examples)/", pathNot: "\\.(?:test|spec)\\.ts$" },
      to: { path: "^(tests|unit|studio|scripts)/" },
    },
    {
      name: "game-knows-only-itself",
      severity: "error",
      from: { path: "^examples/([^/]+)/" },
      to: { path: "^(?:src|examples)/", pathNot: "^examples/$1/" },
    },
    {
      name: "starter-is-independent",
      severity: "error",
      from: { path: "^src/" },
      to: { path: "^examples/" },
    },
  ],
  options: {
    tsPreCompilationDeps: true,
    doNotFollow: { path: "(^|/)node_modules/" },
    tsConfig: { fileName: "tsconfig.json" },
    enhancedResolveOptions: { exportsFields: ["exports"], conditionNames: ["import", "node", "default"] },
  },
};
