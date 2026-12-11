## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] name[25,26] ==/!=/===/!==[26,29] name[29,30] ?[30,31] !/~[31,32] num[32,33] :[33,34] num[34,35] ?[35,36] name[36,37] ?[37,38] !/~[38,39] num[39,40] :[40,41] name[41,42] :[42,43] !/~[43,44] num[44,45] ][45,46] }[46,47] end=47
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
              argument: Literal[32,33] value=0 raw="0"
            alternate: ConditionalExpression[34,45]
              test: Literal[34,35] value=1 raw="1"
              consequent: ConditionalExpression[36,42]
                test: Identifier[36,37] name="y"
                consequent: UnaryExpression[38,40] prefix operator="!"
                  argument: Literal[39,40] value=0 raw="0"
                alternate: Identifier[41,42] name="g"
              alternate: UnaryExpression[43,45] prefix operator="!"
                argument: Literal[44,45] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [x === y ? !0 : 1 ? y ? !0 : g : !1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[x===y?!0:1?y?!0:g:!1]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[x===y?!0:y?!0:g]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[x===y?!0:1?y?!0:g:!1]}
```
