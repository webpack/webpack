## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ([7,8] name[8,9] ([9,10] )[10,11] ,[11,12] num[13,14] )[14,15] ?[16,17] num[18,19] :[20,21] num[22,23] ;[23,24] )[25,26] name[27,28] ([28,29] )[29,30] ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ForStatement[0,31]
    test: ConditionalExpression[7,23]
      test: SequenceExpression[8,14]
        expressions[0]: CallExpression[8,11]
          callee: Identifier[8,9] name="g"
        expressions[1]: Literal[13,14] value=0 raw="0"
      consequent: Literal[18,19] value=0 raw="0"
      alternate: Literal[22,23] value=1 raw="1"
    body: ExpressionStatement[27,31]
      expression: CallExpression[27,30]
        callee: Identifier[27,28] name="x"
```

## prints {"mode":"beautify"}: code

```
for (;(g(), 0) ? 0 : 1;) x();
```

## prints {"mode":"minify"}: code

```
for(;(g(),0)?0:1;)x();
```

## prints {"mode":"copy"}: code

```
for (; (g(), 0) ? 0 : 1; ) x();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
for(;g(),1;)x();
```
