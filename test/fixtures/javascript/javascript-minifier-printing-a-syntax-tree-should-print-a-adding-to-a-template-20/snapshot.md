## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,26] ${[26,28] `[28,29] template[29,29] ${[29,31] name[31,32] }[32,33] template[33,34] `[34,35] }[35,36] template[36,39] `[39,40] ][40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,42]
      body: ReturnStatement[18,41]
        argument: ArrayExpression[24,41]
          elements: TemplateLiteral[25,40]
            quasis[0]: TemplateElement[26,26] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[36,39] value={"raw":"{y}","cooked":"{y}"} tail
            expressions: TemplateLiteral[28,35]
              quasis[0]: TemplateElement[29,29] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[33,34] value={"raw":"$","cooked":"$"} tail
              expressions: Identifier[31,32] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`${`${x}$`}{y}`];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`${`${x}$`}{y}`]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`${`${x}$`}{y}`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`${`${x}$`}{y}`]}
```
