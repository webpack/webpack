## tokenizes: tokens

```
if[0,2] ([2,3] comment[3,16|5,14|3,5]/* name[16,17] ([17,18] name[18,19] ([19,20] )[20,21] ,[21,22] name[22,23] ([23,24] )[24,25] )[25,26] )[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: IfStatement[0,28]
    test: CallExpression[16,26]
      callee: Identifier[16,17] name="f"
      arguments[0]: CallExpression[18,21]
        callee: Identifier[18,19] name="g"
      arguments[1]: CallExpression[22,25]
        callee: Identifier[22,23] name="h"
    consequent: EmptyStatement[27,28]
```

## prints {"mode":"beautify"}: code

```
if (f(g(), h())) ;
```

## prints {"mode":"minify"}: code

```
if(f(g(),h()));
```

## prints {"mode":"copy"}: code

```
if(/*#__PURE__*/f(g(),h()));
```
