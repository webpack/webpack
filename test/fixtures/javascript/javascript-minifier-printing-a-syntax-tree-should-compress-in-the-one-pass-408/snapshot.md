## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] ;[17,18] ;[18,19] )[19,20] {[20,21] {[21,22] name[22,23] ([23,24] )[24,25] }[25,26] name[26,27] ([27,28] )[28,29] }[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,31]
      body: ForStatement[13,30]
        body: BlockStatement[20,30]
          body[0]: BlockStatement[21,26]
            body: ExpressionStatement[22,25]
              expression: CallExpression[22,25]
                callee: Identifier[22,23] name="g"
          body[1]: ExpressionStatement[26,29]
            expression: CallExpression[26,29]
              callee: Identifier[26,27] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (;;) {
    {
      g();
    }
    h();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){for(;;){{g()}h()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;;)g(),h()}
```

## prints {"mode":"copy"}: code

```
function f(){for(;;){{g()}h()}}
```
