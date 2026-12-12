## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] name[4,5] }[5,6] template[6,7] ${[7,9] name[9,10] }[10,11] template[11,12] `[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: TemplateLiteral[0,13]
      quasis[0]: TemplateElement[1,2] value={"raw":"a","cooked":"a"}
      quasis[1]: TemplateElement[6,7] value={"raw":"c","cooked":"c"}
      quasis[2]: TemplateElement[11,12] value={"raw":"e","cooked":"e"} tail
      expressions[0]: Identifier[4,5] name="b"
      expressions[1]: Identifier[9,10] name="d"
```

## prints {"mode":"beautify"}: code

```
`a${b}c${d}e`;
```

## prints {"mode":"copy"}: code

```
`a${b}c${d}e`
```
