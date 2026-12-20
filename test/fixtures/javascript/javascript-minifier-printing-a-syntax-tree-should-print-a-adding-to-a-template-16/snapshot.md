## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,26] ${[26,28] name[28,29] }[29,30] template[30,31] `[31,32] +/-[32,33] `[33,34] template[34,35] ${[35,37] name[37,38] }[38,39] template[39,40] `[40,41] ][41,42] }[42,43] end=43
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
          elements: BinaryExpression[25,41] operator="+"
            left: TemplateLiteral[25,32]
              quasis[0]: TemplateElement[26,26] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[30,31] value={"raw":"$","cooked":"$"} tail
              expressions: Identifier[28,29] name="x"
            right: TemplateLiteral[33,41]
              quasis[0]: TemplateElement[34,35] value={"raw":"{","cooked":"{"}
              quasis[1]: TemplateElement[39,40] value={"raw":"}","cooked":"}"} tail
              expressions: Identifier[37,38] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`${x}$` + `{${y}}`];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`${x}$`+`{${y}}`]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`${x}\${${y}}`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`${x}$`+`{${y}}`]}
```
