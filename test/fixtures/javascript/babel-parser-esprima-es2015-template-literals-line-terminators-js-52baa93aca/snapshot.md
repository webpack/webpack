## tokenizes: tokens

```
`[0,1] template[1,7]="\n\r\n" `[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: TemplateLiteral[0,8]
      quasis: TemplateElement[1,7] value={"raw":"\\n\\r\\n","cooked":"\n\r\n"} tail
```

## prints {"mode":"beautify"}: code

```
`\n\r\n`;
```

## prints {"mode":"copy"}: code

```
`\n\r\n`

```
