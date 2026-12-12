## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] name[21,22] ?[22,23] name[23,24] :[24,25] !/~[25,26] num[26,27] ,[27,28] name[28,29] ?[29,30] name[30,31] :[31,32] !/~[32,33] num[33,34] ][34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,36]
      body: ReturnStatement[14,35]
        argument: ArrayExpression[20,35]
          elements[0]: ConditionalExpression[21,27]
            test: Identifier[21,22] name="a"
            consequent: Identifier[23,24] name="x"
            alternate: UnaryExpression[25,27] prefix operator="!"
              argument: Literal[26,27] value=0 raw="0"
          elements[1]: ConditionalExpression[28,34]
            test: Identifier[28,29] name="a"
            consequent: Identifier[30,31] name="x"
            alternate: UnaryExpression[32,34] prefix operator="!"
              argument: Literal[33,34] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [a ? x : !0, a ? x : !1];
}
```

## prints {"mode":"minify"}: code

```
function f(a){return[a?x:!0,a?x:!1]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){return[!a||x,a?x:!1]}
```

## prints {"mode":"copy"}: code

```
function f(a){return[a?x:!0,a?x:!1]}
```
