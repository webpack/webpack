## tokenizes: tokens

```
delete[0,6] `[6,7] template[7,8] ${[8,10] num[10,11] }[11,12] template[12,12] `[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: UnaryExpression[0,13] prefix operator="delete"
      argument: TemplateLiteral[6,13]
        quasis[0]: TemplateElement[7,8] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[12,12] value={"raw":"","cooked":""} tail
        expressions: Literal[10,11] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
delete `x${1}`;
```

## prints {"mode":"minify"}: code

```
delete`x${1}`;
```

## prints {"mode":"beautify"}: code

```
delete `x${1}`;
```
