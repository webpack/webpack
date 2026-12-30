## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] ?[24,25] name[25,26] :[26,27] name[27,28] ??[28,30] num[30,31] }[31,32] end=32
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
          test: Identifier[23,24] name="a"
          consequent: Identifier[25,26] name="a"
          alternate: LogicalExpression[27,31] operator="??"
            left: Identifier[27,28] name="b"
            right: Literal[30,31] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a ? a : b ?? 1;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a?a:b??1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,n){return a?a:n??1}
```

## prints {"mode":"copy"}: code

```
function f(a,b){return a?a:b??1}
```
