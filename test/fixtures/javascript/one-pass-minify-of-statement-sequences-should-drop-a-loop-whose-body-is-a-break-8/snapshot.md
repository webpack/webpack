## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] ;[17,18] ;[18,19] )[19,20] break[20,25] ;[25,26] name[26,27] ([27,28] )[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,30]
      body[0]: ForStatement[13,26]
        body: BreakStatement[20,26]
      body[1]: ExpressionStatement[26,29]
        expression: CallExpression[26,29]
          callee: Identifier[26,27] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (;;) break;
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){for(;;)break;h()}
```

## prints {"mode":"minify","compress":{"toplevel":false,"dead_code":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;;)break;h()}
```

## prints {"mode":"copy"}: code

```
function f(){for(;;)break;h()}
```
