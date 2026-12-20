## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] :[14,15] {[15,16] name[16,17] ([17,18] )[18,19] ;[19,20] break[20,25] name[26,27] }[27,28] name[28,29] ([29,30] )[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,32]
      body[0]: LabeledStatement[13,28]
        label: Identifier[13,14] name="a"
        body: BlockStatement[15,28]
          body[0]: ExpressionStatement[16,20]
            expression: CallExpression[16,19]
              callee: Identifier[16,17] name="g"
          body[1]: BreakStatement[20,27]
            label: Identifier[26,27] name="a"
      body[1]: ExpressionStatement[28,31]
        expression: CallExpression[28,31]
          callee: Identifier[28,29] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  a: {
    g();
    break a;
  }
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){a:{g();break a}h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g(),h()}
```

## prints {"mode":"copy"}: code

```
function f(){a:{g();break a}h()}
```
