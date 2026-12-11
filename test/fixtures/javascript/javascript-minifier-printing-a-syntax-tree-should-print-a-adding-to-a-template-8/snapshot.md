## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] ([25,26] `[26,27] template[27,28] ${[28,30] name[30,31] }[31,32] template[32,32] `[32,33] +/-[33,34] num[34,35] )[35,36] +/-[36,37] string[37,40|38,39]="b" +/-[40,41] string[41,44|42,43]="c" ][44,45] }[45,46] end=46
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
          elements: BinaryExpression[25,44] operator="+"
            left: BinaryExpression[25,40] operator="+"
              left: BinaryExpression[26,35] operator="+"
                left: TemplateLiteral[26,33]
                  quasis[0]: TemplateElement[27,28] value={"raw":"a","cooked":"a"}
                  quasis[1]: TemplateElement[32,32] value={"raw":"","cooked":""} tail
                  expressions: Identifier[30,31] name="x"
                right: Literal[34,35] value=1 raw="1"
              right: Literal[37,40] value="b" raw="'b'"
            right: Literal[41,44] value="c" raw="'c'"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [`a${x}` + 1 + "b" + "c"];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[`a${x}`+1+"b"+"c"]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`a${x}1bc`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[(`a${x}`+1)+'b'+'c']}
```
