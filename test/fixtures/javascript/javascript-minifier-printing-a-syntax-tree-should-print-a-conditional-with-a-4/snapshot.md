## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] name[25,26] ==/!=/===/!==[26,29] name[29,30] ?[30,31] !/~[31,32] num[32,33] :[33,34] name[34,35] ==/!=/===/!==[35,38] name[38,39] ?[39,40] !/~[40,41] num[41,42] :[42,43] !/~[43,44] num[44,45] ][45,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,47]
      body: ReturnStatement[18,46]
        argument: ArrayExpression[24,46]
          elements: ConditionalExpression[25,45]
            test: BinaryExpression[25,30] operator="==="
              left: Identifier[25,26] name="x"
              right: Identifier[29,30] name="y"
            consequent: UnaryExpression[31,33] prefix operator="!"
              argument: Literal[32,33] value=1 raw="1"
            alternate: ConditionalExpression[34,45]
              test: BinaryExpression[34,39] operator="==="
                left: Identifier[34,35] name="y"
                right: Identifier[38,39] name="g"
              consequent: UnaryExpression[40,42] prefix operator="!"
                argument: Literal[41,42] value=0 raw="0"
              alternate: UnaryExpression[43,45] prefix operator="!"
                argument: Literal[44,45] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [x === y ? !1 : y === g ? !0 : !1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[x===y?!1:y===g?!0:!1]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[x!==y&&y===g]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[x===y?!1:y===g?!0:!1]}
```
