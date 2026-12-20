## tokenizes: tokens

```
`[0,1] template[1,2] `[2,3] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: TemplateLiteral[0,3]
      quasis: TemplateElement[1,2] value={"raw":"$","cooked":"$"} tail
```

## prints {"mode":"beautify"}: code

```
`$`;
```

## prints {"mode":"copy"}: code

```
`$`

```
