## tokenizes: tokens

```
`[0,1] template[1,71] ${[71,73] num[76,77] ?[78,79] num[80,81] :[82,83] num[84,85] }[86,87] template[87,87] `[87,88] ;[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body: ExpressionStatement[0,89]
    expression: TemplateLiteral[0,88]
      quasis[0]: TemplateElement[1,71] value={"raw":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 ","cooked":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 "}
      quasis[1]: TemplateElement[87,87] value={"raw":"","cooked":""} tail
      expressions: ConditionalExpression[76,85]
        test: Literal[76,77] value=1 raw="1"
        consequent: Literal[80,81] value=1 raw="1"
        alternate: Literal[84,85] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 ? 1 : 2}`;
```

## prints {"mode":"minify"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1?1:2}`;
```

## prints {"mode":"copy"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${
  1 ? 1 : 2
}`;

```
