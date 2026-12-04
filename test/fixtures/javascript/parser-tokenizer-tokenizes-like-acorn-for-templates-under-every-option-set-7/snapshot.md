## tokenizes: tokens

```
`[0,1] template[1,3]="\u0000" `[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: TemplateLiteral[0,4]
      quasis: TemplateElement[1,3] value={"raw":"\\0","cooked":"\u0000"} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
`\0`;
```
