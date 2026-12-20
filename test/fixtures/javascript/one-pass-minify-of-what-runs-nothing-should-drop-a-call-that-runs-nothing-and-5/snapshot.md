## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] !/~[20,21] ([21,22] name[22,23] ,[23,24] num[24,25] )[25,26] ?[26,27] name[27,28] :[28,29] name[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,31]
      body: ReturnStatement[14,30]
        argument: ConditionalExpression[20,30]
          test: UnaryExpression[20,26] prefix operator="!"
            argument: SequenceExpression[22,25]
              expressions[0]: Identifier[22,23] name="a"
              expressions[1]: Literal[24,25] value=0 raw="0"
          consequent: Identifier[27,28] name="c"
          alternate: Identifier[29,30] name="d"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return !(a, 0) ? c : d;
}
```

## prints {"mode":"minify"}: code

```
function f(a){return!(a,0)?c:d}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return c}
```

## prints {"mode":"copy"}: code

```
function f(a){return!(a,0)?c:d}
```
