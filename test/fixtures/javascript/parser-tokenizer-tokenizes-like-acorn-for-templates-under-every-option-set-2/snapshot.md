## tokenizes: tokens

```
`[0,1] template[1,21]="\nABC\u0000" `[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: TemplateLiteral[0,22]
      quasis: TemplateElement[1,21] value={"raw":"\\n\\x41\\u{42}\\u0043\\0","cooked":"\nABC\u0000"} tail
```

## prints {"mode":"beautify"}: code

```
`\n\x41\u{42}\u0043\0`;
```

## prints {"mode":"copy"}: code

```
`\n\x41\u{42}\u0043\0`
```

## prints {"mode":"minify"}: code

```
`\nABC\0`;
```
