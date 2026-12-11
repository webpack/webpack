## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] name[25,26] ?[26,27] !/~[27,28] num[28,29] :[29,30] name[30,31] ?[31,32] name[32,33] ||[33,35] name[35,36] :[36,37] !/~[37,38] num[38,39] ][39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,41]
      body: ReturnStatement[18,40]
        argument: ArrayExpression[24,40]
          elements: ConditionalExpression[25,39]
            test: Identifier[25,26] name="x"
            consequent: UnaryExpression[27,29] prefix operator="!"
              argument: Literal[28,29] value=1 raw="1"
            alternate: ConditionalExpression[30,39]
              test: Identifier[30,31] name="y"
              consequent: LogicalExpression[32,36] operator="||"
                left: Identifier[32,33] name="y"
                right: Identifier[35,36] name="g"
              alternate: UnaryExpression[37,39] prefix operator="!"
                argument: Literal[38,39] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(x, y, g) {
  return [x ? !1 : y ? y || g : !0];
}
```

## prints {"mode":"minify"}: code

```
function f(x,y,g){return[x?!1:y?y||g:!0]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(x,y,g){return[x?!1:!y||y||g]}
```

## prints {"mode":"copy"}: code

```
function f(x,y,g){return[x?!1:y?y||g:!0]}
```
