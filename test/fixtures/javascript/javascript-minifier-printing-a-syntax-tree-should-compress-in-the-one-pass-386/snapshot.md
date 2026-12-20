## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] ?[24,25] name[25,26] :[26,27] ([27,28] name[28,29] ,[29,30] num[30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,33]
      body: ReturnStatement[16,32]
        argument: ConditionalExpression[23,32]
          test: Identifier[23,24] name="a"
          consequent: Identifier[25,26] name="a"
          alternate: SequenceExpression[28,31]
            expressions[0]: Identifier[28,29] name="b"
            expressions[1]: Literal[30,31] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a ? a : (b, 1);
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a?a:(b,1)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,n){return a?a:1}
```

## prints {"mode":"copy"}: code

```
function f(a,b){return a?a:(b,1)}
```
