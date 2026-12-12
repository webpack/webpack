## tokenizes: tokens

```
name[0,1] ;[1,2] comment[3,7|5,7|3,5]// name[8,9] ;[9,10] comment[11,18|13,16|11,13]/* `[19,20] template[20,23] ${[23,25] name[25,26] }[26,27] template[27,28] `[28,29] ;[29,30] name[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[8,10]
    expression: Identifier[8,9] name="b"
  body[2]: ExpressionStatement[19,30]
    expression: TemplateLiteral[19,29]
      quasis[0]: TemplateElement[20,23] value={"raw":"x\ny","cooked":"x\ny"}
      quasis[1]: TemplateElement[27,28] value={"raw":"z","cooked":"z"} tail
      expressions: Identifier[25,26] name="e"
  body[3]: ExpressionStatement[31,32]
    expression: Identifier[31,32] name="f"
```

## prints {"mode":"beautify"}: code

```
a;
b;
`x\ny${e}z`;
f;
```

## prints {"mode":"minify"}: code

```
a;b;`x\ny${e}z`;f;
```

## prints {"mode":"copy"}: code

```
a;
// c
b; /* d
*/ `x
y${e}z`;
f

```
