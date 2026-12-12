## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] name[25,26] ==/!=/===/!==[26,29] name[29,30] ?[30,31] !/~[31,32] num[32,33] :[33,34] comment[34,42|36,40|34,36]/* ([42,43] name[43,44] ([44,45] )[45,46] ,[46,47] !/~[47,48] num[48,49] )[49,50] ][50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,52]
      body: ReturnStatement[18,51]
        argument: ArrayExpression[24,51]
          elements: ConditionalExpression[25,50]
            test: BinaryExpression[25,30] operator="==="
              left: Identifier[25,26] name="x"
              right: Identifier[29,30] name="y"
            consequent: UnaryExpression[31,33] prefix operator="!"
              argument: Literal[32,33] value=0 raw="0"
            alternate: SequenceExpression[43,49]
              expressions[0]: CallExpression[43,46]
                callee: Identifier[43,44] name="g"
              expressions[1]: UnaryExpression[47,49] prefix operator="!"
                argument: Literal[48,49] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [x === y ? !0 : (g(), !0)];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[x===y?!0:(g(),!0)]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[x===y?!0:(/*! c */g(),!0)]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[x===y?!0:/*! c */(g(),!0)]}
```
