## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] !/~[23,24] !/~[24,25] name[25,26] ?[26,27] !/~[27,28] num[28,29] :[29,30] name[30,31] ,[31,32] !/~[32,33] !/~[33,34] name[34,35] ?[35,36] name[36,37] :[37,38] !/~[38,39] num[39,40] ,[40,41] !/~[41,42] !/~[42,43] name[43,44] ?[44,45] !/~[45,46] num[46,47] :[47,48] !/~[48,49] num[49,50] ][50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    body: BlockStatement[15,52]
      body: ReturnStatement[16,51]
        argument: ArrayExpression[22,51]
          elements[0]: ConditionalExpression[23,31]
            test: UnaryExpression[23,26] prefix operator="!"
              argument: UnaryExpression[24,26] prefix operator="!"
                argument: Identifier[25,26] name="x"
            consequent: UnaryExpression[27,29] prefix operator="!"
              argument: Literal[28,29] value=0 raw="0"
            alternate: Identifier[30,31] name="y"
          elements[1]: ConditionalExpression[32,40]
            test: UnaryExpression[32,35] prefix operator="!"
              argument: UnaryExpression[33,35] prefix operator="!"
                argument: Identifier[34,35] name="x"
            consequent: Identifier[36,37] name="y"
            alternate: UnaryExpression[38,40] prefix operator="!"
              argument: Literal[39,40] value=1 raw="1"
          elements[2]: ConditionalExpression[41,50]
            test: UnaryExpression[41,44] prefix operator="!"
              argument: UnaryExpression[42,44] prefix operator="!"
                argument: Identifier[43,44] name="x"
            consequent: UnaryExpression[45,47] prefix operator="!"
              argument: Literal[46,47] value=0 raw="0"
            alternate: UnaryExpression[48,50] prefix operator="!"
              argument: Literal[49,50] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, y) {
  return [!!x ? !0 : y, !!x ? y : !1, !!x ? !0 : !1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y){return[!!x?!0:y,!!x?y:!1,!!x?!0:!1]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x,n){return[x?!0:n,x?n:!1,!!x]}
```

## prints {"mode":"copy"}: code

```
function f(x,y){return[!!x?!0:y,!!x?y:!1,!!x?!0:!1]}
```
