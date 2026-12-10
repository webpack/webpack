## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] name[14,15] :[15,16] function[16,24] name[25,26] ([26,27] )[27,28] {[28,29] }[29,30] }[30,31] name[31,32] ([32,33] typeof[33,39] name[40,41] )[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="script"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,43]
      body[0]: BlockStatement[13,31]
        body: LabeledStatement[14,30]
          label: Identifier[14,15] name="l"
          body: FunctionDeclaration[16,30]
            id: Identifier[25,26] name="q"
            body: BlockStatement[28,30]
      body[1]: ExpressionStatement[31,42]
        expression: CallExpression[31,42]
          callee: Identifier[31,32] name="g"
          arguments: UnaryExpression[33,41] prefix operator="typeof"
            argument: Identifier[40,41] name="q"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:16)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){{f:function f(){}}g(typeof f)}
```
