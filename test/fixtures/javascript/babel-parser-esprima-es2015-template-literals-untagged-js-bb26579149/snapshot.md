## tokenizes: tokens

```
`[0,1] template[1,3] `[3,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: TemplateLiteral[0,4]
      quasis: TemplateElement[1,3] value={"raw":"42","cooked":"42"} tail
```

## prints {"mode":"beautify"}: code

```
`42`;
```

## prints {"mode":"copy"}: code

```
`42`

```
