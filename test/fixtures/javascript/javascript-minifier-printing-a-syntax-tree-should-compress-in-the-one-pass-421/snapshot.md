## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] {[18,19] {[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] name[24,25] ([25,26] )[26,27] }[27,28] }[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,30]
      body: IfStatement[13,29]
        test: Identifier[16,17] name="a"
        consequent: BlockStatement[18,29]
          body: BlockStatement[19,28]
            body[0]: ExpressionStatement[20,24]
              expression: CallExpression[20,23]
                callee: Identifier[20,21] name="g"
            body[1]: ExpressionStatement[24,27]
              expression: CallExpression[24,27]
                callee: Identifier[24,25] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (a) {
    {
      g();
      h();
    }
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){if(a){{g();h()}}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(a)g(),h()}
```

## prints {"mode":"copy"}: code

```
function f(){if(a){{g();h()}}}
```
