## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] ([17,18] name[18,19] ?[19,20] name[20,21] :[21,22] name[22,23] )[23,24] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,25]
      body: ExpressionStatement[16,24]
        expression: CallExpression[16,24]
          callee: Identifier[16,17] name="x"
          arguments: ConditionalExpression[18,23]
            test: Identifier[18,19] name="a"
            consequent: Identifier[20,21] name="a"
            alternate: Identifier[22,23] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  x(a ? a : b);
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){x(a?a:b)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,b){x(a||b)}
```

## prints {"mode":"copy"}: code

```
function f(a,b){x(a?a:b)}
```
