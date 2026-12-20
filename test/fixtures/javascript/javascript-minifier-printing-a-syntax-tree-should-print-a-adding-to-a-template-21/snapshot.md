## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,27] ${[27,29] name[29,30] }[30,31] template[31,33]="\u0000" `[33,34] +/-[34,35] string[35,38|36,37]="1" ][38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,40]
      body: ReturnStatement[18,39]
        argument: ArrayExpression[24,39]
          elements: BinaryExpression[25,38] operator="+"
            left: TemplateLiteral[25,34]
              quasis[0]: TemplateElement[26,27] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[31,33] value={"raw":"\\0","cooked":"\u0000"} tail
              expressions: Identifier[29,30] name="x"
            right: Literal[35,38] value="1" raw="'1'"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`a${x}\0` + "1"];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`a${x}\0`+"1"]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`a${x}\0`+"1"]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`a${x}\0`+'1']}
```
