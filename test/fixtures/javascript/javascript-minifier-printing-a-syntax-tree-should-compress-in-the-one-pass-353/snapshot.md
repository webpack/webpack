## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] [[13,14] num[14,15] ,[15,16] num[16,17] ][17,18] .[18,19] name[19,23] ([23,24] )[24,25] ;[25,26] name[26,27] ([27,28] )[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,30]
      body[0]: ExpressionStatement[13,26]
        expression: CallExpression[13,25]
          callee: MemberExpression[13,23]
            object: ArrayExpression[13,18]
              elements[0]: Literal[14,15] value=1 raw="1"
              elements[1]: Literal[16,17] value=2 raw="2"
            property: Identifier[19,23] name="join"
      body[1]: ExpressionStatement[26,29]
        expression: CallExpression[26,29]
          callee: Identifier[26,27] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  [1, 2].join();
  g();
}
```

## prints {"mode":"minify"}: code

```
function f(){[1,2].join();g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g()}
```

## prints {"mode":"copy"}: code

```
function f(){[1,2].join();g()}
```
