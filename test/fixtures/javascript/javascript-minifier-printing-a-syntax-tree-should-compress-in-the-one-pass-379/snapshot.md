## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] ?[24,25] name[25,26] :[26,27] name[27,28] ?[28,29] num[29,30] :[30,31] num[31,32] }[32,33] end=33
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
          alternate: ConditionalExpression[27,32]
            test: Identifier[27,28] name="b"
            consequent: Literal[29,30] value=1 raw="1"
            alternate: Literal[31,32] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a ? a : b ? 1 : 2;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a?a:b?1:2}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,n){return a?a:n?1:2}
```

## prints {"mode":"copy"}: code

```
function f(a,b){return a?a:b?1:2}
```
