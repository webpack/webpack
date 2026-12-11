## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] ?[24,25] name[25,26] :[26,27] name[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,29]
      body: ReturnStatement[16,28]
        argument: ConditionalExpression[23,28]
          test: Identifier[23,24] name="a"
          consequent: Identifier[25,26] name="a"
          alternate: Identifier[27,28] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a ? a : b;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a?a:b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,n){return a||n}
```

## prints {"mode":"copy"}: code

```
function f(a,b){return a?a:b}
```
