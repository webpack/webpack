## tokenizes: tokens

```
delete[0,6] `[6,7] template[7,8] ${[8,10] name[10,11] }[11,12] template[12,12] `[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: UnaryExpression[0,13] prefix operator="delete"
      argument: TemplateLiteral[6,13]
        quasis[0]: TemplateElement[7,8] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[12,12] value={"raw":"","cooked":""} tail
        expressions: Identifier[10,11] name="a"
```

## prints {"mode":"beautify"}: code

```
delete `x${a}`;
```

## prints {"mode":"minify"}: code

```
delete`x${a}`;
```

## prints {"mode":"copy"}: code

```
delete`x${a}`

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
`${a}`;
```
