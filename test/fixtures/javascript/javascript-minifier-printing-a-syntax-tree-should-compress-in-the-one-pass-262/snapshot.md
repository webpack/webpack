## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] num[13,14] ,[14,15] {[15,16] }[16,17] .[17,18] name[18,19] .[19,20] name[20,21] ;[21,22] num[22,23] ,[23,24] name[24,25] ([25,26] )[26,27] ,[27,28] {[28,29] }[29,30] .[30,31] name[31,32] .[32,33] name[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,35]
      body[0]: ExpressionStatement[13,22]
        expression: SequenceExpression[13,21]
          expressions[0]: Literal[13,14] value=0 raw="0"
          expressions[1]: MemberExpression[15,21]
            object: MemberExpression[15,19]
              object: ObjectExpression[15,17]
              property: Identifier[18,19] name="a"
            property: Identifier[20,21] name="b"
      body[1]: ExpressionStatement[22,34]
        expression: SequenceExpression[22,34]
          expressions[0]: Literal[22,23] value=0 raw="0"
          expressions[1]: CallExpression[24,27]
            callee: Identifier[24,25] name="a"
          expressions[2]: MemberExpression[28,34]
            object: MemberExpression[28,32]
              object: ObjectExpression[28,30]
              property: Identifier[31,32] name="a"
            property: Identifier[33,34] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  0, {}.a.b;
  0, a(), {}.a.b;
}
```

## prints {"mode":"minify"}: code

```
function f(){0,{}.a.b;0,a(),{}.a.b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){({}).a.b;a();({}).a.b}
```

## prints {"mode":"copy"}: code

```
function f(){0,{}.a.b;0,a(),{}.a.b}
```
