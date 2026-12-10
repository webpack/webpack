## tokenizes: tokens

```
[[0,1] ...[1,4] `[4,5] template[5,6] ${[6,8] num[8,9] }[9,10] template[10,10] `[10,11] ][11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ArrayExpression[0,12]
      elements: SpreadElement[1,11]
        argument: TemplateLiteral[4,11]
          quasis[0]: TemplateElement[5,6] value={"raw":"t","cooked":"t"}
          quasis[1]: TemplateElement[10,10] value={"raw":"","cooked":""} tail
          expressions: Literal[8,9] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
[ ...`t${1}` ];
```

## prints {"mode":"minify"}: code

```
[...`t${1}`];
```
