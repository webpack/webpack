## tokenizes: tokens

```
`[0,1] template[1,71] ${[71,73] ([73,74] num[74,75] ,[75,76] num[77,78] )[78,79] }[79,80] template[80,80] `[80,81] ;[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body: ExpressionStatement[0,82]
    expression: TemplateLiteral[0,81]
      quasis[0]: TemplateElement[1,71] value={"raw":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 ","cooked":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 "}
      quasis[1]: TemplateElement[80,80] value={"raw":"","cooked":""} tail
      expressions: SequenceExpression[74,78]
        expressions[0]: Literal[74,75] value=1 raw="1"
        expressions[1]: Literal[77,78] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1, 2}`;
```

## prints {"mode":"minify"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1,2}`;
```

## prints {"mode":"copy"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${(1, 2)}`;

```
