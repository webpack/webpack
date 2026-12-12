## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] +/-[24,25] name[25,26] ?[26,27] name[27,28] :[28,29] !/~[29,30] num[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,32]
      body: ReturnStatement[16,31]
        argument: ConditionalExpression[23,31]
          test: BinaryExpression[23,26] operator="+"
            left: Identifier[23,24] name="a"
            right: Identifier[25,26] name="b"
          consequent: Identifier[27,28] name="x"
          alternate: UnaryExpression[29,31] prefix operator="!"
            argument: Literal[30,31] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a + b ? x : !1;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a+b?x:!1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n,a){return n+a?x:!1}
```

## prints {"mode":"copy"}: code

```
function f(a,b){return a+b?x:!1}
```
