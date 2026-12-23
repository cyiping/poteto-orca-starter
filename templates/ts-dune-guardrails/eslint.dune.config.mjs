const dunePlugin = {
  rules: {
    "no-comments-except-urls": {
      meta: {
        type: "suggestion",
        docs: {
          description:
            "Disallow code comments unless they contain an http:// or https:// reference URL.",
        },
        schema: [],
        messages: {
          banComment:
            "Dune Comment Ban: Remove explanatory/excuse comments. Express intent via clear naming and types, or include an http(s):// reference URL if linking external docs/issues.",
        },
      },
      create(context) {
        const sourceCode = context.sourceCode ?? context.getSourceCode();
        return {
          Program() {
            for (const comment of sourceCode.getAllComments()) {
              if (!/https?:\/\/\S+/i.test(comment.value)) {
                context.report({
                  loc: comment.loc,
                  messageId: "banComment",
                });
              }
            }
          },
        };
      },
    },
  },
};

export default [
  {
    name: "dune/global-comment-ban",
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    ignores: ["node_modules/**", "dist/**", "build/**", ".next/**", "coverage/**"],
    plugins: {
      dune: dunePlugin,
    },
    rules: {
      "dune/no-comments-except-urls": "error",
    },
  },
  {
    name: "dune/client-server-boundary-client",
    files: ["client/**/*.{js,ts,jsx,tsx}", "src/client/**/*.{js,ts,jsx,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/server/**", "@/server/**", "../server/**"],
              message:
                "Boundary Violation: client/ cannot import from server/. Move shared contracts/types to shared/ and call server endpoints via an API client.",
            },
          ],
        },
      ],
    },
  },
  {
    name: "dune/client-server-boundary-server",
    files: ["server/**/*.{js,ts,jsx,tsx}", "src/server/**/*.{js,ts,jsx,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/client/**", "@/client/**", "../client/**"],
              message:
                "Boundary Violation: server/ cannot import from client/. Move shared schemas or types to shared/.",
            },
          ],
        },
      ],
    },
  },
  {
    name: "dune/feature-isolation-and-footguns",
    files: ["features/**/*.{js,ts,jsx,tsx}", "src/features/**/*.{js,ts,jsx,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "**/features/*/internal/**",
                "@/features/*/internal/**",
                "../**/features/**",
              ],
              message:
                "Feature Boundary Violation: Do not import across feature internals. Expose public APIs through shared/ or a feature's top-level index.",
            },
          ],
          paths: [
            {
              name: "react",
              importNames: ["useEffect"],
              message:
                "Foot-gun Ban (useEffect in features/): Derive state during render, handle side effects in event handlers, or use a dedicated data-fetching/subscription primitive in lib/.",
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "CallExpression[callee.name='useEffect'], CallExpression[callee.object.name='React'][callee.property.name='useEffect']",
          message:
            "Foot-gun Ban (useEffect in features/): Avoid raw useEffect in feature code. Compute derived values inline during render, trigger actions in event handlers, or encapsulate external sync in lib/.",
        },
      ],
    },
  },
];
