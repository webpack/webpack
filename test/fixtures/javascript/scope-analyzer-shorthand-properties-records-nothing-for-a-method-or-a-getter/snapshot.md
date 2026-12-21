## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] ([4,5] )[5,6] {[7,8] }[8,9] ,[9,10] name[11,14] name[15,16] ([16,17] )[17,18] {[19,20] }[20,21] ,[21,22] name[23,26] name[27,28] ([28,29] name[29,30] )[30,31] {[32,33] }[33,34] }[35,36] )[36,37] ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: ObjectExpression[1,36]
      properties[0]: Property[3,9] method kind="init"
        key: Identifier[3,4] name="a"
        value: FunctionExpression[4,9]
          body: BlockStatement[7,9]
      properties[1]: Property[11,21] kind="get"
        key: Identifier[15,16] name="b"
        value: FunctionExpression[16,21]
          body: BlockStatement[19,21]
      properties[2]: Property[23,34] kind="set"
        key: Identifier[27,28] name="c"
        value: FunctionExpression[28,34]
          params: Identifier[29,30] name="v"
          body: BlockStatement[32,34]
```

## prints {"mode":"beautify"}: code

```
({ a() {}, get b() {}, set c(v) {} });
```

## prints {"mode":"minify"}: code

```
({a(){},get b(){},set c(v){}});
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@4
      arguments
    #3 function FunctionExpression@16
      arguments
    #4 function FunctionExpression@28
      arguments
      v [29,30]
```
