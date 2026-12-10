## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] with[16,20] ([20,21] name[21,22] )[22,23] return[23,29] name[30,31] ?[31,32] name[32,33] :[33,34] name[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="script"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,36]
      body: WithStatement[16,35]
        object: Identifier[21,22] name="b"
        body: ReturnStatement[23,35]
          argument: ConditionalExpression[30,35]
            test: Identifier[30,31] name="a"
            consequent: Identifier[32,33] name="a"
            alternate: Identifier[34,35] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:16)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,b){with(b)return a?a:b}
```
