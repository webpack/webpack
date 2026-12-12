## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] num[25,26] +/-[26,27] `[27,28] template[28,29] ${[29,31] name[31,32] }[32,33] template[33,33] `[33,34] ][34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,36]
      body: ReturnStatement[18,35]
        argument: ArrayExpression[24,35]
          elements: BinaryExpression[25,34] operator="+"
            left: Literal[25,26] value=1 raw="1"
            right: TemplateLiteral[27,34]
              quasis[0]: TemplateElement[28,29] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[33,33] value={"raw":"","cooked":""} tail
              expressions: Identifier[31,32] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [1 + `a${x}`];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[1+`a${x}`]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[`1a${x}`]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[1+`a${x}`]}
```
