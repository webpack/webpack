## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,26] ${[26,28] `[28,29] template[29,30] ${[30,32] name[32,33] }[33,34] template[34,35] `[35,36] }[36,37] template[37,37] ${[37,39] `[39,40] template[40,42] ${[42,44] name[44,45] }[45,46] template[46,47] `[47,48] }[48,49] template[49,49] `[49,50] ][50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,52]
      body: ReturnStatement[18,51]
        argument: ArrayExpression[24,51]
          elements: TemplateLiteral[25,50]
            quasis[0]: TemplateElement[26,26] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[37,37] value={"raw":"","cooked":""}
            quasis[2]: TemplateElement[49,49] value={"raw":"","cooked":""} tail
            expressions[0]: TemplateLiteral[28,36]
              quasis[0]: TemplateElement[29,30] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[34,35] value={"raw":"$","cooked":"$"} tail
              expressions: Identifier[32,33] name="x"
            expressions[1]: TemplateLiteral[39,48]
              quasis[0]: TemplateElement[40,42] value={"raw":"{b","cooked":"{b"}
              quasis[1]: TemplateElement[46,47] value={"raw":"}","cooked":"}"} tail
              expressions: Identifier[44,45] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`${`a${x}$`}${`{b${x}}`}`];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`${`a${x}$`}${`{b${x}}`}`]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`a${x}$${`{b${x}}`}`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`${`a${x}$`}${`{b${x}}`}`]}
```
