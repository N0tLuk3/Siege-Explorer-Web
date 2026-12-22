// Where the operator viewer finds its models: a GitHub repo, like the weapons (weapons-config.js). It
// is made by operators-convert.ts and operators-export.ts. The page first reads operators.json (made by
// weapons-list.ts: the repo pinned to one commit); without it the repo's main branch is used.
export const OPERATORS_REPO = "N0tLuk3/Siege-Operator";
export const OPERATOR_ASSETS = `https://raw.githubusercontent.com/${OPERATORS_REPO}/main/`;
