## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,27] ${[27,29] name[29,30] }[30,31] template[31,31] `[31,32] +/-[32,33] string[33,36|34,35]="b" +/-[36,37] string[37,40|38,39]="c" ][40,41] }[41,42] end=42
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
          elements: BinaryExpression[25,40] operator="+"
            left: BinaryExpression[25,36] operator="+"
              left: TemplateLiteral[25,32]
                quasis[0]: TemplateElement[26,27] value={"raw":"a","cooked":"a"}
                quasis[1]: TemplateElement[31,31] value={"raw":"","cooked":""} tail
                expressions: Identifier[29,30] name="x"
              right: Literal[33,36] value="b" raw="'b'"
            right: Literal[37,40] value="c" raw="'c'"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`a${x}` + "b" + "c"];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`a${x}`+"b"+"c"]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`a${x}bc`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`a${x}`+'b'+'c']}
```
