## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] name[4,5] }[5,6] template[6,7] `[7,8] ,[8,9] `[10,11] template[11,12] `[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: SequenceExpression[0,13]
      expressions[0]: TemplateLiteral[0,8]
        quasis[0]: TemplateElement[1,2] value={"raw":"{","cooked":"{"}
        quasis[1]: TemplateElement[6,7] value={"raw":"}","cooked":"}"} tail
        expressions: Identifier[4,5] name="x"
      expressions[1]: TemplateLiteral[10,13]
        quasis: TemplateElement[11,12] value={"raw":"}","cooked":"}"} tail
```

## prints {"mode":"beautify"}: code

```
`{${x}}`, `}`;
```

## prints {"mode":"minify"}: code

```
`{${x}}`,`}`;
```

## prints {"mode":"copy"}: code

```
`{${x}}`, `}`
```
