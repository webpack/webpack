## tokenizes: tokens

```
`[0,1] template[1,7] ${[7,9] name[9,10] ?[10,11] num[11,12] :[12,13] num[13,14] }[14,15] template[15,16] ${[16,18] name[18,19] }[19,20] template[20,20] `[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: TemplateLiteral[0,21]
      quasis[0]: TemplateElement[1,7] value={"raw":"stuff ","cooked":"stuff "}
      quasis[1]: TemplateElement[15,16] value={"raw":" ","cooked":" "}
      quasis[2]: TemplateElement[20,20] value={"raw":"","cooked":""} tail
      expressions[0]: ConditionalExpression[9,14]
        test: Identifier[9,10] name="x"
        consequent: Literal[11,12] value=1 raw="1"
        alternate: Literal[13,14] value=2 raw="2"
      expressions[1]: Identifier[18,19] name="y"
```

## prints {"mode":"beautify"}: code

```
`stuff ${x ? 1 : 2} ${y}`;
```

## prints {"mode":"minify"}: code

```
`stuff ${x?1:2} ${y}`;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x,`${y}`;
```

## prints {"mode":"copy"}: code

```
`stuff ${x?1:2} ${y}`
```
