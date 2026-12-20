## tokenizes: tokens

```
name[0,8] `[8,9] template[9,84]="\n  const cssString = css`\n    background-color: ${color('base')}\n  `;\n" `[84,85] name[87,95] `[95,96] template[96,149]="\n  - `\n  - \\`\n  - \\ a\n  - \\\\\n  - $\n  - ሴ\n" `[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: ExpressionStatement[0,85]
    expression: TaggedTemplateExpression[0,85]
      tag: Identifier[0,8] name="markdown"
      quasi: TemplateLiteral[8,85]
        quasis: TemplateElement[9,84] value={"raw":"\n  const cssString = css\\`\n    background-color: \\$\\{color('base')\\}\n  \\`;\n","cooked":"\n  const cssString = css`\n    background-color: ${color('base')}\n  `;\n"} tail
  body[1]: ExpressionStatement[87,150]
    expression: TaggedTemplateExpression[87,150]
      tag: Identifier[87,95] name="markdown"
      quasi: TemplateLiteral[95,150]
        quasis: TemplateElement[96,149] value={"raw":"\n  - \\`\n  - \\\\\\`\n  - \\\\ a\n  - \\\\\\\\\n  - \\$\n  - \\u1234\n","cooked":"\n  - `\n  - \\`\n  - \\ a\n  - \\\\\n  - $\n  - ሴ\n"} tail
```

## prints {"mode":"beautify"}: code

```
markdown`
  const cssString = css\`
    background-color: \$\{color('base')\}
  \`;
`;

markdown`
  - \`
  - \\\`
  - \\ a
  - \\\\
  - \$
  - \u1234
`;
```

## prints {"mode":"minify"}: code

```
markdown`
  const cssString = css\`
    background-color: \$\{color('base')\}
  \`;
`;markdown`
  - \`
  - \\\`
  - \\ a
  - \\\\
  - \$
  - \u1234
`;
```

## prints {"mode":"copy"}: code

```
markdown`
  const cssString = css\`
    background-color: \$\{color('base')\}
  \`;
`

markdown`
  - \`
  - \\\`
  - \\ a
  - \\\\
  - \$
  - \u1234
`

```
