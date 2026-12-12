## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] !/~[20,21] ([21,22] name[22,23] ([23,24] )[24,25] ,[25,26] num[26,27] )[27,28] ?[28,29] name[29,30] :[30,31] name[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,33]
      body: ReturnStatement[14,32]
        argument: ConditionalExpression[20,32]
          test: UnaryExpression[20,28] prefix operator="!"
            argument: SequenceExpression[22,27]
              expressions[0]: CallExpression[22,25]
                callee: Identifier[22,23] name="g"
              expressions[1]: Literal[26,27] value=0 raw="0"
          consequent: Identifier[29,30] name="c"
          alternate: Identifier[31,32] name="d"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return !(g(), 0) ? c : d;
}
```

## prints {"mode":"minify"}: code

```
function f(a){return!(g(),0)?c:d}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return g(),c}
```

## prints {"mode":"copy"}: code

```
function f(a){return!(g(),0)?c:d}
```
