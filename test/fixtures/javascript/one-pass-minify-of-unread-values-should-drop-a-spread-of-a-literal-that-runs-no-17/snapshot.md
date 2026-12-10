## tokenizes: tokens

```
[[0,1] ...[1,4] `[4,5] template[5,6] ${[6,8] name[8,9] }[9,10] template[10,10] `[10,11] ][11,12] end=12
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
          expressions: Identifier[8,9] name="a"
```

## prints {"mode":"beautify"}: code

```
[ ...`t${a}` ];
```

## prints {"mode":"minify"}: code

```
[...`t${a}`];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
[...`t${a}`];
```
