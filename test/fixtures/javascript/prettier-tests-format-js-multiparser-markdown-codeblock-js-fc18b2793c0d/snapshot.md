## tokenizes: tokens

````
name[0,2] `[2,3] template[3,93]="\n```js\nmarkdown`\n    \\`\\`\\`js\n    console.log('hi');\n    \\`\\`\\`\n`\n```\n" `[93,94] ;[94,95] name[97,99] `[99,100] template[100,198]="\n```js\nmarkdown`\n    \\`\\`\\`\\`js\n    console.log('hi');\n    \\`\\`\\`\\`\n`\n```\n" `[198,199] ;[199,200] end=201
````

## parses: tree

````
Program[0,201] sourceType="module"
  body[0]: ExpressionStatement[0,95]
    expression: TaggedTemplateExpression[0,94]
      tag: Identifier[0,2] name="md"
      quasi: TemplateLiteral[2,94]
        quasis: TemplateElement[3,93] value={"raw":"\n\\`\\`\\`js\nmarkdown\\`\n    \\\\\\`\\\\\\`\\\\\\`js\n    console.log('hi');\n    \\\\\\`\\\\\\`\\\\\\`\n\\`\n\\`\\`\\`\n","cooked":"\n```js\nmarkdown`\n    \\`\\`\\`js\n    console.log('hi');\n    \\`\\`\\`\n`\n```\n"} tail
  body[1]: ExpressionStatement[97,200]
    expression: TaggedTemplateExpression[97,199]
      tag: Identifier[97,99] name="md"
      quasi: TemplateLiteral[99,199]
        quasis: TemplateElement[100,198] value={"raw":"\n\\`\\`\\`js\nmarkdown\\`\n    \\\\\\`\\\\\\`\\\\\\`\\\\\\`js\n    console.log('hi');\n    \\\\\\`\\\\\\`\\\\\\`\\\\\\`\n\\`\n\\`\\`\\`\n","cooked":"\n```js\nmarkdown`\n    \\`\\`\\`\\`js\n    console.log('hi');\n    \\`\\`\\`\\`\n`\n```\n"} tail
````

## prints {"mode":"beautify"}: code

```
md`
\`\`\`js
markdown\`
    \\\`\\\`\\\`js
    console.log('hi');
    \\\`\\\`\\\`
\`
\`\`\`
`;

md`
\`\`\`js
markdown\`
    \\\`\\\`\\\`\\\`js
    console.log('hi');
    \\\`\\\`\\\`\\\`
\`
\`\`\`
`;
```

## prints {"mode":"minify"}: code

```
md`
\`\`\`js
markdown\`
    \\\`\\\`\\\`js
    console.log('hi');
    \\\`\\\`\\\`
\`
\`\`\`
`;md`
\`\`\`js
markdown\`
    \\\`\\\`\\\`\\\`js
    console.log('hi');
    \\\`\\\`\\\`\\\`
\`
\`\`\`
`;
```

## prints {"mode":"copy"}: code

```
md`
\`\`\`js
markdown\`
    \\\`\\\`\\\`js
    console.log('hi');
    \\\`\\\`\\\`
\`
\`\`\`
`;

md`
\`\`\`js
markdown\`
    \\\`\\\`\\\`\\\`js
    console.log('hi');
    \\\`\\\`\\\`\\\`
\`
\`\`\`
`;

```
