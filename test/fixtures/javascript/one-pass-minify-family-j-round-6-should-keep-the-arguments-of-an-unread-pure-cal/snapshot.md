## tokenizes: tokens

```
for[0,3] ([3,4] comment[4,17|6,15|4,6]/* name[17,18] ([18,19] name[19,20] ([20,21] )[21,22] ,[22,23] name[23,24] ([24,25] )[25,26] )[26,27] ;[27,28] name[28,29] ;[29,30] )[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ForStatement[0,32]
    init: CallExpression[17,27]
      callee: Identifier[17,18] name="f"
      arguments[0]: CallExpression[19,22]
        callee: Identifier[19,20] name="g"
      arguments[1]: CallExpression[23,26]
        callee: Identifier[23,24] name="h"
    test: Identifier[28,29] name="a"
    body: EmptyStatement[31,32]
```

## prints {"mode":"beautify"}: code

```
for (f(g(), h()); a;) ;
```

## prints {"mode":"minify"}: code

```
for(f(g(),h());a;);
```

## prints {"mode":"copy"}: code

```
for(/*#__PURE__*/f(g(),h());a;);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(g(),h();a;);
```
