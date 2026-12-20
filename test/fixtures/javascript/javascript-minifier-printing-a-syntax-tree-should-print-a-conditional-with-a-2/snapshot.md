## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] name[25,26] ==/!=/===/!==[26,29] name[29,30] ?[30,31] !/~[31,32] num[32,33] :[33,34] ([34,35] name[35,36] ([36,37] )[37,38] ,[38,39] !/~[39,40] num[40,41] )[41,42] ][42,43] }[43,44] end=44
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
          elements: ConditionalExpression[25,42]
            test: BinaryExpression[25,30] operator="==="
              left: Identifier[25,26] name="x"
              right: Identifier[29,30] name="y"
            consequent: UnaryExpression[31,33] prefix operator="!"
              argument: Literal[32,33] value=0 raw="0"
            alternate: SequenceExpression[35,41]
              expressions[0]: CallExpression[35,38]
                callee: Identifier[35,36] name="g"
              expressions[1]: UnaryExpression[39,41] prefix operator="!"
                argument: Literal[40,41] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [x === y ? !0 : (g(), !1)];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[x===y?!0:(g(),!1)]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[x===y||(g(),!1)]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[x===y?!0:(g(),!1)]}
```
