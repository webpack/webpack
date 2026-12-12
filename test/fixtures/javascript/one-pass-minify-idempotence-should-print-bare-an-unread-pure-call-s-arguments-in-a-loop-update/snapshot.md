## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] name[5,6] ;[6,7] comment[7,20|9,18|7,9]/* name[20,21] ([21,22] name[22,23] ([23,24] )[24,25] ,[25,26] name[26,27] ([27,28] )[28,29] )[29,30] )[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ForStatement[0,32]
    test: Identifier[5,6] name="a"
    update: CallExpression[20,30]
      callee: Identifier[20,21] name="f"
      arguments[0]: CallExpression[22,25]
        callee: Identifier[22,23] name="g"
      arguments[1]: CallExpression[26,29]
        callee: Identifier[26,27] name="h"
    body: EmptyStatement[31,32]
```

## prints {"mode":"beautify"}: code

```
for (;a; f(g(), h())) ;
```

## prints {"mode":"minify"}: code

```
for(;a;f(g(),h()));
```

## prints {"mode":"copy"}: code

```
for(;a;/*#__PURE__*/f(g(),h()));
```
