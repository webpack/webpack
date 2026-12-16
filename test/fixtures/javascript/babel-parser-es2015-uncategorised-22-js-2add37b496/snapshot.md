## tokenizes: tokens

```
`[0,1] template[1,21]="\n\r\b\u000b\t\f" `[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: TemplateLiteral[0,22]
      quasis: TemplateElement[1,21] value={"raw":"\\n\\r\\b\\v\\t\\f\\\n\\\n\\ \\ ","cooked":"\n\r\b\u000b\t\f"} tail
```

## prints {"mode":"beautify"}: code

```
`\n\r\b\v\t\f\
\
\ \ `;
```

## prints {"mode":"copy"}: code

```
`\n\r\b\v\t\f\
\
\ \ `
```

## prints {"mode":"minify"}: code

```
`\n\r\b\v\t\f`;
```
