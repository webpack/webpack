## tokenizes: tokens

```
`[0,1] template[1,71] ${[71,73] num[73,74] ??[75,77] num[78,79] }[79,80] template[80,80] `[80,81] ;[81,82] `[83,84] template[84,154] ${[154,156] num[156,157] &&[158,160] num[161,162] }[162,163] template[163,163] `[163,164] ;[164,165] `[166,167] template[167,237] ${[237,239] num[239,240] ||[241,243] num[244,245] }[245,246] template[246,246] `[246,247] ;[247,248] end=249
```

## parses: tree

```
Program[0,249] sourceType="module"
  body[0]: ExpressionStatement[0,82]
    expression: TemplateLiteral[0,81]
      quasis[0]: TemplateElement[1,71] value={"raw":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 ","cooked":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 "}
      quasis[1]: TemplateElement[80,80] value={"raw":"","cooked":""} tail
      expressions: LogicalExpression[73,79] operator="??"
        left: Literal[73,74] value=1 raw="1"
        right: Literal[78,79] value=2 raw="2"
  body[1]: ExpressionStatement[83,165]
    expression: TemplateLiteral[83,164]
      quasis[0]: TemplateElement[84,154] value={"raw":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 ","cooked":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 "}
      quasis[1]: TemplateElement[163,163] value={"raw":"","cooked":""} tail
      expressions: LogicalExpression[156,162] operator="&&"
        left: Literal[156,157] value=1 raw="1"
        right: Literal[161,162] value=2 raw="2"
  body[2]: ExpressionStatement[166,248]
    expression: TemplateLiteral[166,247]
      quasis[0]: TemplateElement[167,237] value={"raw":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 ","cooked":"111111111 222222222 333333333 444444444 555555555 666666666 777777777 "}
      quasis[1]: TemplateElement[246,246] value={"raw":"","cooked":""} tail
      expressions: LogicalExpression[239,245] operator="||"
        left: Literal[239,240] value=1 raw="1"
        right: Literal[244,245] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 ??
  2}`;
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 &&
  2}`;
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 ||
  2}`;
```

## prints {"mode":"minify"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1??2}`;`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1&&2}`;`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1||2}`;
```

## prints {"mode":"copy"}: code

```
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 ??
2}`;
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 &&
2}`;
`111111111 222222222 333333333 444444444 555555555 666666666 777777777 ${1 ||
2}`;

```
