## tokenizes: tokens

```
`[0,1] template[1,71] ${[71,73] num[73,74] |[75,76] num[77,78] }[78,79] template[79,79] `[79,80] ;[80,81] `[82,83] template[83,153] ${[153,155] num[155,156] &[157,158] num[159,160] }[160,161] template[161,161] `[161,162] ;[162,163] end=164
```

## parses: tree

```
Program[0,164] sourceType="module"
  body[0]: ExpressionStatement[0,81]
    expression: TemplateLiteral[0,80]
      quasis[0]: TemplateElement[1,71] value={"raw":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 ","cooked":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 "}
      quasis[1]: TemplateElement[79,79] value={"raw":"","cooked":""} tail
      expressions: BinaryExpression[73,78] operator="|"
        left: Literal[73,74] value=1 raw="1"
        right: Literal[77,78] value=2 raw="2"
  body[1]: ExpressionStatement[82,163]
    expression: TemplateLiteral[82,162]
      quasis[0]: TemplateElement[83,153] value={"raw":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 ","cooked":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 "}
      quasis[1]: TemplateElement[161,161] value={"raw":"","cooked":""} tail
      expressions: BinaryExpression[155,160] operator="&"
        left: Literal[155,156] value=1 raw="1"
        right: Literal[159,160] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 |
  2}`;
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 &
  2}`;
```

## prints {"mode":"minify"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1|2}`;`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1&2}`;
```

## prints {"mode":"copy"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 |
2}`;
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 &
2}`;

```
