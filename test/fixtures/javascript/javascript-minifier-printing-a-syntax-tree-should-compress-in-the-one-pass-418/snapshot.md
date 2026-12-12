## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] {[17,18] name[18,19] ([19,20] )[20,21] ;[21,22] comment[22,33|24,31|22,24]/* }[33,34] name[34,35] ([35,36] )[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,38]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: BlockStatement[17,34]
        body: ExpressionStatement[18,22]
          expression: CallExpression[18,21]
            callee: Identifier[18,19] name="a"
      body[2]: ExpressionStatement[34,37]
        expression: CallExpression[34,37]
          callee: Identifier[34,35] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  {
    a();
  }
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){g();{a()}h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g();a();/*! keep */h()}
```

## prints {"mode":"copy"}: code

```
function f(){g();{a();/*! keep */}h()}
```
