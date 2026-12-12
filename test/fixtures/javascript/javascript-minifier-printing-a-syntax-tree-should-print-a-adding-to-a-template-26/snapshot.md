## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,26] ${[26,28] `[28,29] template[29,31]="\u0000" `[31,32] }[32,33] template[33,33] ${[33,35] `[35,36] template[36,37] ${[37,39] name[39,40] }[40,41] template[41,41] `[41,42] }[42,43] template[43,43] `[43,44] ][44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,46]
      body: ReturnStatement[18,45]
        argument: ArrayExpression[24,45]
          elements: TemplateLiteral[25,44]
            quasis[0]: TemplateElement[26,26] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[33,33] value={"raw":"","cooked":""}
            quasis[2]: TemplateElement[43,43] value={"raw":"","cooked":""} tail
            expressions[0]: TemplateLiteral[28,32]
              quasis: TemplateElement[29,31] value={"raw":"\\0","cooked":"\u0000"} tail
            expressions[1]: TemplateLiteral[35,42]
              quasis[0]: TemplateElement[36,37] value={"raw":"1","cooked":"1"}
              quasis[1]: TemplateElement[41,41] value={"raw":"","cooked":""} tail
              expressions: Identifier[39,40] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`${`\0`}${`1${x}`}`];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`${`\0`}${`1${x}`}`]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`\0${`1${x}`}`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`${`\0`}${`1${x}`}`]}
```
