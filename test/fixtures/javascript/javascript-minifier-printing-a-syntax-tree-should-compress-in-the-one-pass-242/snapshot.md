## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] !/~[13,14] function[14,22] ([22,23] )[23,24] {[24,25] name[25,26] ([26,27] )[27,28] }[28,29] ([29,30] )[30,31] ?[31,32] name[32,33] ([33,34] )[34,35] :[35,36] name[36,37] ([37,38] )[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,40]
      body: ExpressionStatement[13,39]
        expression: ConditionalExpression[13,39]
          test: UnaryExpression[13,31] prefix operator="!"
            argument: CallExpression[14,31]
              callee: FunctionExpression[14,29]
                body: BlockStatement[24,29]
                  body: ExpressionStatement[25,28]
                    expression: CallExpression[25,28]
                      callee: Identifier[25,26] name="g"
          consequent: CallExpression[32,35]
            callee: Identifier[32,33] name="a"
          alternate: CallExpression[36,39]
            callee: Identifier[36,37] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  !function () {
    g();
  }() ? a() : b();
}
```

## prints {"mode":"minify"}: code

```
function f(){!function(){g()}()?a():b()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){(function(){g()})()?b():a()}
```

## prints {"mode":"copy"}: code

```
function f(){!function(){g()}()?a():b()}
```
