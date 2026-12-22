## tokenizes: tokens

```
delete[0,6] `[6,7] template[7,8] ${[8,10] name[10,11] ([11,12] )[12,13] }[13,14] template[14,14] `[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: UnaryExpression[0,15] prefix operator="delete"
      argument: TemplateLiteral[6,15]
        quasis[0]: TemplateElement[7,8] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[14,14] value={"raw":"","cooked":""} tail
        expressions: CallExpression[10,13]
          callee: Identifier[10,11] name="f"
```

## prints {"mode":"beautify"}: code

```
delete `x${f()}`;
```

## prints {"mode":"minify"}: code

```
delete`x${f()}`;
```

## prints {"mode":"copy"}: code

```
delete`x${f()}`

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
`${f()}`;
```
