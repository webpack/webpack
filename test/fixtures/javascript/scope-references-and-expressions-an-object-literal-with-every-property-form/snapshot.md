## tokenizes: tokens

```
name[0,3] =[4,5] {[6,7] name[8,9] ,[9,10] name[11,12] :[12,13] name[14,15] ,[15,16] [[17,18] name[18,19] ][19,20] :[20,21] name[22,23] ,[23,24] name[25,26] ([26,27] )[27,28] {[29,30] }[30,31] ,[31,32] name[33,36] name[37,38] ([38,39] )[39,40] {[41,42] }[42,43] ,[43,44] name[45,48] name[49,50] ([50,51] name[51,52] )[52,53] {[54,55] }[55,56] ,[56,57] ...[58,61] name[61,62] }[63,64] ;[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: ExpressionStatement[0,65]
    expression: AssignmentExpression[0,64] operator="="
      left: Identifier[0,3] name="obj"
      right: ObjectExpression[6,64]
        properties[0]: Property[8,9] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: Identifier[8,9] name="a"
        properties[1]: Property[11,15] kind="init"
          key: Identifier[11,12] name="b"
          value: Identifier[14,15] name="c"
        properties[2]: Property[17,23] computed kind="init"
          key: Identifier[18,19] name="d"
          value: Identifier[22,23] name="e"
        properties[3]: Property[25,31] method kind="init"
          key: Identifier[25,26] name="f"
          value: FunctionExpression[26,31]
            body: BlockStatement[29,31]
        properties[4]: Property[33,43] kind="get"
          key: Identifier[37,38] name="g"
          value: FunctionExpression[38,43]
            body: BlockStatement[41,43]
        properties[5]: Property[45,56] kind="set"
          key: Identifier[49,50] name="h"
          value: FunctionExpression[50,56]
            params: Identifier[51,52] name="i"
            body: BlockStatement[54,56]
        properties[6]: SpreadElement[58,62]
          argument: Identifier[61,62] name="j"
```

## prints {"mode":"beautify"}: code

```
obj = { a: a, b: c, [d]: e, f() {}, get g() {}, set h(i) {}, ...j };
```

## prints {"mode":"minify"}: code

```
obj={a:a,b:c,[d]:e,f(){},get g(){},set h(i){},...j};
```

## prints {"mode":"copy"}: code

```
obj = { a, b: c, [d]: e, f() {}, get g() {}, set h(i) {}, ...j };
```
