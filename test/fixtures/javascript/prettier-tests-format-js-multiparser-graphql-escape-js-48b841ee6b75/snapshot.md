## tokenizes: tokens

```
name[0,3] `[3,4] template[4,87]="\n  \"`foo` mutation payload.\"\n  type      FooPayload       {\n    \tbar: String\n  }\n" `[87,88] name[90,93] `[93,94] template[94,423]="\ntype Project {\n    \"Pattern: `${project}`\"\n    pattern: String\n    \"\"\"\n    Pattern: `${project}`\n    \"\"\"\n    pattern: String\n\n\t# Also: Escaping the first parentheses...\n\t\"Pattern: `${project}`\"\n    pattern: String\n    # Or escaping the first and second parentheses...\n\t\"Pattern: `${project}`\"\n    pattern: String\n}\n" `[423,424] name[426,429] `[429,430] template[430,540]="\n  \"\"\"\n  - `\n  - \\`\n  - \\ a\n  - \\\\\n  - $\n  - $\n  - ${\n  - \\${\n  - ሴ\n  \"\"\"\n  type A {\n    a\n  }\n" `[540,541] end=542
```

## parses: tree

```
Program[0,542] sourceType="module"
  body[0]: ExpressionStatement[0,88]
    expression: TaggedTemplateExpression[0,88]
      tag: Identifier[0,3] name="gql"
      quasi: TemplateLiteral[3,88]
        quasis: TemplateElement[4,87] value={"raw":"\n  \"\\`foo\\` mutation payload.\"\n  type      FooPayload       {\n    \tbar: String\n  }\n","cooked":"\n  \"`foo` mutation payload.\"\n  type      FooPayload       {\n    \tbar: String\n  }\n"} tail
  body[1]: ExpressionStatement[90,424]
    expression: TaggedTemplateExpression[90,424]
      tag: Identifier[90,93] name="gql"
      quasi: TemplateLiteral[93,424]
        quasis: TemplateElement[94,423] value={"raw":"\ntype Project {\n    \"Pattern: \\`\\${project}\\`\"\n    pattern: String\n    \"\"\"\n    Pattern: \\`\\${project}\\`\n    \"\"\"\n    pattern: String\n\n\t# Also: Escaping the first parentheses...\n\t\"Pattern: \\`$\\{project}\\`\"\n    pattern: String\n    # Or escaping the first and second parentheses...\n\t\"Pattern: \\`$\\{project\\}\\`\"\n    pattern: String\n}\n","cooked":"\ntype Project {\n    \"Pattern: `${project}`\"\n    pattern: String\n    \"\"\"\n    Pattern: `${project}`\n    \"\"\"\n    pattern: String\n\n\t# Also: Escaping the first parentheses...\n\t\"Pattern: `${project}`\"\n    pattern: String\n    # Or escaping the first and second parentheses...\n\t\"Pattern: `${project}`\"\n    pattern: String\n}\n"} tail
  body[2]: ExpressionStatement[426,541]
    expression: TaggedTemplateExpression[426,541]
      tag: Identifier[426,429] name="gql"
      quasi: TemplateLiteral[429,541]
        quasis: TemplateElement[430,540] value={"raw":"\n  \"\"\"\n  - \\`\n  - \\\\\\`\n  - \\\\ a\n  - \\\\\\\\\n  - $\n  - \\$\n  - \\${\n  - \\\\\\${\n  - \\u1234\n  \"\"\"\n  type A {\n    a\n  }\n","cooked":"\n  \"\"\"\n  - `\n  - \\`\n  - \\ a\n  - \\\\\n  - $\n  - $\n  - ${\n  - \\${\n  - ሴ\n  \"\"\"\n  type A {\n    a\n  }\n"} tail
```

## prints {"mode":"beautify"}: code

```
gql`
  "\`foo\` mutation payload."
  type      FooPayload       {
    	bar: String
  }
`;

gql`
type Project {
    "Pattern: \`\${project}\`"
    pattern: String
    """
    Pattern: \`\${project}\`
    """
    pattern: String

	# Also: Escaping the first parentheses...
	"Pattern: \`$\{project}\`"
    pattern: String
    # Or escaping the first and second parentheses...
	"Pattern: \`$\{project\}\`"
    pattern: String
}
`;

gql`
  """
  - \`
  - \\\`
  - \\ a
  - \\\\
  - $
  - \$
  - \${
  - \\\${
  - \u1234
  """
  type A {
    a
  }
`;
```

## prints {"mode":"minify"}: code

```
gql`
  "\`foo\` mutation payload."
  type      FooPayload       {
    	bar: String
  }
`;gql`
type Project {
    "Pattern: \`\${project}\`"
    pattern: String
    """
    Pattern: \`\${project}\`
    """
    pattern: String

	# Also: Escaping the first parentheses...
	"Pattern: \`$\{project}\`"
    pattern: String
    # Or escaping the first and second parentheses...
	"Pattern: \`$\{project\}\`"
    pattern: String
}
`;gql`
  """
  - \`
  - \\\`
  - \\ a
  - \\\\
  - $
  - \$
  - \${
  - \\\${
  - \u1234
  """
  type A {
    a
  }
`;
```

## prints {"mode":"copy"}: code

```
gql`
  "\`foo\` mutation payload."
  type      FooPayload       {
    	bar: String
  }
`

gql`
type Project {
    "Pattern: \`\${project}\`"
    pattern: String
    """
    Pattern: \`\${project}\`
    """
    pattern: String

	# Also: Escaping the first parentheses...
	"Pattern: \`$\{project}\`"
    pattern: String
    # Or escaping the first and second parentheses...
	"Pattern: \`$\{project\}\`"
    pattern: String
}
`

gql`
  """
  - \`
  - \\\`
  - \\ a
  - \\\\
  - $
  - \$
  - \${
  - \\\${
  - \u1234
  """
  type A {
    a
  }
`

```
