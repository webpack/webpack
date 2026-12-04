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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
`\n\r\n`;
```
