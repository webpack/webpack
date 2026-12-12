## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,27] ${[27,29] name[29,30] }[30,31] template[31,31] `[31,32] +/-[32,33] string[33,36|34,35]="b" ][36,37] }[37,38] end=38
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
            left: TemplateLiteral[25,32]
              quasis[0]: TemplateElement[26,27] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[31,31] value={"raw":"","cooked":""} tail
              expressions: Identifier[29,30] name="x"
            right: Literal[33,36] value="b" raw="'b'"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`a${x}` + "b"];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`a${x}`+"b"]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`a${x}b`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`a${x}`+'b']}
```
