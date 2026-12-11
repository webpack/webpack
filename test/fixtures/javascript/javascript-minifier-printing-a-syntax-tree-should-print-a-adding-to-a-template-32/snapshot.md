## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] comment[25,33|27,31|25,27]/* `[33,34] template[34,35] ${[35,37] name[37,38] }[38,39] template[39,39] `[39,40] +/-[40,41] string[41,44|42,43]="b" +/-[44,45] string[45,48|46,47]="c" ][48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,50]
      body: ReturnStatement[18,49]
        argument: ArrayExpression[24,49]
          elements: BinaryExpression[33,48] operator="+"
            left: BinaryExpression[33,44] operator="+"
              left: TemplateLiteral[33,40]
                quasis[0]: TemplateElement[34,35] value={"raw":"a","cooked":"a"}
                quasis[1]: TemplateElement[39,39] value={"raw":"","cooked":""} tail
                expressions: Identifier[37,38] name="x"
              right: Literal[41,44] value="b" raw="'b'"
            right: Literal[45,48] value="c" raw="'c'"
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
function f(x,y,g){return[/*! c */`a${x}`+"bc"]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[/*! c */`a${x}`+'b'+'c']}
```
