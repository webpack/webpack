## tokenizes: tokens

```
name[0,1] ([1,2] `[2,3] template[3,4] ${[4,6] name[6,7] }[7,8] template[8,8] `[8,9] +/-[9,10] `[10,11] template[11,12] ${[12,14] name[14,15] }[15,16] template[16,16] `[16,17] ,[17,18] `[19,20] template[20,21] ${[21,23] `[23,24] template[24,25] ${[25,27] name[27,28] }[28,29] template[29,29] `[29,30] }[30,31] template[31,32] `[32,33] )[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: CallExpression[0,34]
      callee: Identifier[0,1] name="f"
      arguments[0]: BinaryExpression[2,17] operator="+"
        left: TemplateLiteral[2,9]
          quasis[0]: TemplateElement[3,4] value={"raw":"a","cooked":"a"}
          quasis[1]: TemplateElement[8,8] value={"raw":"","cooked":""} tail
          expressions: Identifier[6,7] name="x"
        right: TemplateLiteral[10,17]
          quasis[0]: TemplateElement[11,12] value={"raw":"b","cooked":"b"}
          quasis[1]: TemplateElement[16,16] value={"raw":"","cooked":""} tail
          expressions: Identifier[14,15] name="y"
      arguments[1]: TemplateLiteral[19,33]
        quasis[0]: TemplateElement[20,21] value={"raw":"c","cooked":"c"}
        quasis[1]: TemplateElement[31,32] value={"raw":"e","cooked":"e"} tail
        expressions: TemplateLiteral[23,30]
          quasis[0]: TemplateElement[24,25] value={"raw":"d","cooked":"d"}
          quasis[1]: TemplateElement[29,29] value={"raw":"","cooked":""} tail
          expressions: Identifier[27,28] name="z"
```

## prints {"mode":"beautify"}: code

```
f(`a${x}` + `b${y}`, `c${`d${z}`}e`);
```

## prints {"mode":"minify"}: code

```
f(`a${x}`+`b${y}`,`c${`d${z}`}e`);
```

## prints {"mode":"minify","compress":{},"mangle":false,"source":"in.js"}: code

```
f(`a${x}b${y}`,`cd${z}e`);
```

## prints {"mode":"copy"}: code

```
f(`a${x}`+`b${y}`, `c${`d${z}`}e`)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f(`a${x}b${y}`,`cd${z}e`);
```
