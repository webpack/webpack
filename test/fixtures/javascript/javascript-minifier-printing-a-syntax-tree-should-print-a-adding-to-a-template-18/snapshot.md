## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,26] ${[26,28] name[28,29] }[29,30] template[30,31] `[31,32] +/-[32,33] string[33,38|34,37]="{b}" +/-[38,39] string[39,42|40,41]="c" ][42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,44]
      body: ReturnStatement[18,43]
        argument: ArrayExpression[24,43]
          elements: BinaryExpression[25,42] operator="+"
            left: BinaryExpression[25,38] operator="+"
              left: TemplateLiteral[25,32]
                quasis[0]: TemplateElement[26,26] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[30,31] value={"raw":"$","cooked":"$"} tail
                expressions: Identifier[28,29] name="x"
              right: Literal[33,38] value="{b}" raw="'{b}'"
            right: Literal[39,42] value="c" raw="'c'"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`${x}$` + "{b}" + "c"];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`${x}$`+"{b}"+"c"]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`${x}$`+"{b}c"]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`${x}$`+'{b}'+'c']}
```
