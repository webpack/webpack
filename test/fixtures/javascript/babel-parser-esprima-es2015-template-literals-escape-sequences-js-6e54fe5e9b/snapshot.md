## tokenizes: tokens

```
`[0,1] template[1,29]="\\n\\r\\b\\v\\t\\f\\\n\\\r\n" `[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: TemplateLiteral[0,30]
      quasis: TemplateElement[1,29] value={"raw":"\\\\n\\\\r\\\\b\\\\v\\\\t\\\\f\\\\\\n\\\\\\r\\n","cooked":"\\n\\r\\b\\v\\t\\f\\\n\\\r\n"} tail
```

## prints {"mode":"beautify"}: code

```
`\\n\\r\\b\\v\\t\\f\\\n\\\r\n`;
```

## prints {"mode":"copy"}: code

```
`\\n\\r\\b\\v\\t\\f\\\n\\\r\n`

```
