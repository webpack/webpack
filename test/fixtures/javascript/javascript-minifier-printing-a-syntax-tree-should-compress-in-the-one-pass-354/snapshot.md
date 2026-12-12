## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] [[13,14] num[14,15] ,[15,16] name[16,17] ([17,18] )[18,19] ][19,20] .[20,21] name[21,25] ([25,26] )[26,27] ;[27,28] name[28,29] ([29,30] )[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,32]
      body[0]: ExpressionStatement[13,28]
        expression: CallExpression[13,27]
          callee: MemberExpression[13,25]
            object: ArrayExpression[13,20]
              elements[0]: Literal[14,15] value=1 raw="1"
              elements[1]: CallExpression[16,19]
                callee: Identifier[16,17] name="g"
            property: Identifier[21,25] name="join"
      body[1]: ExpressionStatement[28,31]
        expression: CallExpression[28,31]
          callee: Identifier[28,29] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  [1, g()].join();
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){[1,g()].join();h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){[1,g()].join(),h()}
```

## prints {"mode":"copy"}: code

```
function f(){[1,g()].join();h()}
```
