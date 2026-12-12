## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] ([25,26] `[26,27] template[27,28] ${[28,30] name[30,31] }[31,32] template[32,32] `[32,33] +/-[33,34] num[34,35] )[35,36] .[36,37] name[37,43] ][43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,45]
      body: ReturnStatement[18,44]
        argument: ArrayExpression[24,44]
          elements: MemberExpression[25,43]
            object: BinaryExpression[26,35] operator="+"
              left: TemplateLiteral[26,33]
                quasis[0]: TemplateElement[27,28] value={"raw":"a","cooked":"a"}
                quasis[1]: TemplateElement[32,32] value={"raw":"","cooked":""} tail
                expressions: Identifier[30,31] name="x"
              right: Literal[34,35] value=1 raw="1"
            property: Identifier[37,43] name="length"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [(`a${x}` + 1).length];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[(`a${x}`+1).length]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`a${x}1`.length]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[(`a${x}`+1).length]}
```
