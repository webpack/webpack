## tokenizes: tokens

```
`[0,1] template[1,4]="\n\n\n" `[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: TemplateLiteral[0,5]
      quasis: TemplateElement[1,4] value={"raw":"\n\n\n","cooked":"\n\n\n"} tail
```

## prints {"mode":"beautify"}: code

```
`\n\n\n`;
```

## prints {"mode":"copy"}: code

```
"`\n\n\r`"
```
