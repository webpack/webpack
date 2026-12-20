## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] num[25,26] +/-[26,27] num[27,28] +/-[28,29] `[29,30] template[30,31] ${[31,33] name[33,34] }[34,35] template[35,35] `[35,36] ][36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,38]
      body: ReturnStatement[18,37]
        argument: ArrayExpression[24,37]
          elements: BinaryExpression[25,36] operator="+"
            left: BinaryExpression[25,28] operator="+"
              left: Literal[25,26] value=1 raw="1"
              right: Literal[27,28] value=2 raw="2"
            right: TemplateLiteral[29,36]
              quasis[0]: TemplateElement[30,31] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[35,35] value={"raw":"","cooked":""} tail
              expressions: Identifier[33,34] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [1 + 2 + `a${x}`];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[1+2+`a${x}`]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`3a${x}`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[1+2+`a${x}`]}
```
