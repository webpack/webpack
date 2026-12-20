## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,27] ${[27,29] `[29,30] template[30,31] ${[31,33] name[33,34] }[34,35] template[35,35] `[35,36] +/-[36,37] num[37,38] }[38,39] template[39,40] `[40,41] ][41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,43]
      body: ReturnStatement[18,42]
        argument: ArrayExpression[24,42]
          elements: TemplateLiteral[25,41]
            quasis[0]: TemplateElement[26,27] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[39,40] value={"raw":"c","cooked":"c"} tail
            expressions: BinaryExpression[29,38] operator="+"
              left: TemplateLiteral[29,36]
                quasis[0]: TemplateElement[30,31] value={"raw":"b","cooked":"b"}
                quasis[1]: TemplateElement[35,35] value={"raw":"","cooked":""} tail
                expressions: Identifier[33,34] name="x"
              right: Literal[37,38] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`a${`b${x}` + 1}c`];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`a${`b${x}`+1}c`]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`ab${x}1c`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`a${`b${x}`+1}c`]}
```
