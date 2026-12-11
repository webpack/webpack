## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] :[14,15] for[15,18] ([18,19] ;[19,20] ;[20,21] )[21,22] break[22,27] ;[27,28] for[28,31] ([31,32] ;[32,33] ;[33,34] )[34,35] comment[35,43|37,41|35,37]/* break[43,48] ;[48,49] for[49,52] ([52,53] ;[53,54] ;[54,55] comment[55,63|57,61|55,57]/* name[63,64] ([64,65] )[65,66] )[66,67] break[67,72] ;[72,73] name[73,74] ([74,75] )[75,76] }[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body: FunctionDeclaration[0,77]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,77]
      body[0]: LabeledStatement[13,28]
        label: Identifier[13,14] name="L"
        body: ForStatement[15,28]
          body: BreakStatement[22,28]
      body[1]: ForStatement[28,49]
        body: BreakStatement[43,49]
      body[2]: ForStatement[49,73]
        update: CallExpression[63,66]
          callee: Identifier[63,64] name="g"
        body: BreakStatement[67,73]
      body[3]: ExpressionStatement[73,76]
        expression: CallExpression[73,76]
          callee: Identifier[73,74] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  L: for (;;) break;
  for (;;) break;
  for (;;g()) break;
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){L:for(;;)break;for(;;)break;for(;;g())break;h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;;)/*! c */break;for(;;/*! c */g())break;h()}
```

## prints {"mode":"copy"}: code

```
function f(){L:for(;;)break;for(;;)/*! c */break;for(;;/*! c */g())break;h()}
```
