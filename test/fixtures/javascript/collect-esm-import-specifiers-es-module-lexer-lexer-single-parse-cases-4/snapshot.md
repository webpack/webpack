## tokenizes: tokens

```
`[0,1] template[1,5] `[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: TemplateLiteral[0,6]
      quasis: TemplateElement[1,5] value={"raw":"asdf","cooked":"asdf"} tail
```

## prints {"mode":"beautify"}: code

```
`asdf`;
```

## prints {"mode":"copy"}: code

```
`asdf`
```
