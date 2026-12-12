## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] name[25,26] ==/!=/===/!==[26,29] name[29,30] ?[30,31] !/~[31,32] num[32,33] :[33,34] name[34,35] ?[35,36] name[36,37] .[37,38] name[38,39] ([39,40] )[40,41] :[41,42] !/~[42,43] num[43,44] ][44,45] }[45,46] end=46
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
          elements: ConditionalExpression[25,44]
            test: BinaryExpression[25,30] operator="==="
              left: Identifier[25,26] name="x"
              right: Identifier[29,30] name="y"
            consequent: UnaryExpression[31,33] prefix operator="!"
              argument: Literal[32,33] value=0 raw="0"
            alternate: ConditionalExpression[34,44]
              test: Identifier[34,35] name="y"
              consequent: CallExpression[36,41]
                callee: MemberExpression[36,39]
                  object: Identifier[36,37] name="y"
                  property: Identifier[38,39] name="a"
              alternate: UnaryExpression[42,44] prefix operator="!"
                argument: Literal[43,44] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [x === y ? !0 : y ? y.a() : !1];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[x===y?!0:y?y.a():!1]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[x===y?!0:y?y.a():!1]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[x===y?!0:y?y.a():!1]}
```
