## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] `[25,26] template[26,27] ${[27,29] name[29,30] }[30,31] template[31,31] `[31,32] +/-[32,33] comment[33,41|35,39|33,35]/* string[41,44|42,43]="b" ][44,45] }[45,46] end=46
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
            left: TemplateLiteral[25,32]
              quasis[0]: TemplateElement[26,27] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[31,31] value={"raw":"","cooked":""} tail
              expressions: Identifier[29,30] name="x"
            right: Literal[41,44] value="b" raw="'b'"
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
function f(x,y,g){return[`a${x}`+/*! c */"b"]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[`a${x}`+/*! c */'b']}
```
