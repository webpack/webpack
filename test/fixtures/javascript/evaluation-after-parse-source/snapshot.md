## tokenizes: tokens

```
name[0,3] ([3,4] name[4,5] .[5,6] name[6,7] .[7,8] name[8,9] ,[9,10] `[11,12] template[12,13] ${[13,15] name[15,16] }[16,17] template[17,18] `[18,19] ,[19,20] name[21,22] ([22,23] num[23,24] ,[24,25] [[26,27] num[27,28] ][28,29] )[29,30] ,[30,31] name[32,33] ?[34,35] name[36,37] :[38,39] name[40,41] )[41,42] ;[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExpressionStatement[0,43]
    expression: CallExpression[0,42]
      callee: Identifier[0,3] name="use"
      arguments[0]: MemberExpression[4,9]
        object: MemberExpression[4,7]
          object: Identifier[4,5] name="a"
          property: Identifier[6,7] name="b"
        property: Identifier[8,9] name="c"
      arguments[1]: TemplateLiteral[11,19]
        quasis[0]: TemplateElement[12,13] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[17,18] value={"raw":"y","cooked":"y"} tail
        expressions: Identifier[15,16] name="a"
      arguments[2]: CallExpression[21,30]
        callee: Identifier[21,22] name="f"
        arguments[0]: Literal[23,24] value=1 raw="1"
        arguments[1]: ArrayExpression[26,29]
          elements: Literal[27,28] value=2 raw="2"
      arguments[3]: ConditionalExpression[32,41]
        test: Identifier[32,33] name="a"
        consequent: Identifier[36,37] name="b"
        alternate: Identifier[40,41] name="c"
```

## prints {"mode":"beautify"}: code

```
use(a.b.c, `x${a}y`, f(1, [ 2 ]), a ? b : c);
```

## prints {"mode":"minify"}: code

```
use(a.b.c,`x${a}y`,f(1,[2]),a?b:c);
```
