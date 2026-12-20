## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] .[24,25] name[25,26] ?[26,27] name[27,28] .[28,29] name[29,30] :[30,31] name[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,33]
      body: ReturnStatement[16,32]
        argument: ConditionalExpression[23,32]
          test: MemberExpression[23,26]
            object: Identifier[23,24] name="o"
            property: Identifier[25,26] name="a"
          consequent: MemberExpression[27,30]
            object: Identifier[27,28] name="o"
            property: Identifier[29,30] name="a"
          alternate: Identifier[31,32] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(o, b) {
  return o.a ? o.a : b;
}
```

## prints {"mode":"minify"}: code

```
function f(o,b){return o.a?o.a:b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o,n){return o.a||n}
```

## prints {"mode":"copy"}: code

```
function f(o,b){return o.a?o.a:b}
```
