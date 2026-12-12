## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,26] ${[26,28] name[28,29] }[29,30] template[30,32] `[32,33] +/-[33,34] string[34,39|35,38]="{b}" ][39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,41]
      body: ReturnStatement[18,40]
        argument: ArrayExpression[24,40]
          elements: BinaryExpression[25,39] operator="+"
            left: TemplateLiteral[25,33]
              quasis[0]: TemplateElement[26,26] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[30,32] value={"raw":"a$","cooked":"a$"} tail
              expressions: Identifier[28,29] name="x"
            right: Literal[34,39] value="{b}" raw="'{b}'"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`${x}a$` + "{b}"];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`${x}a$`+"{b}"]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`${x}a\${b}`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`${x}a$`+'{b}']}
```
