## tokenizes: tokens

```
([0,1] name[1,6] )[6,7] ;[7,8] ([9,10] name[10,16] )[16,17] =>[18,20] ([21,22] name[22,27] )[27,28] ;[28,29] ([30,31] name[31,37] ,[37,38] name[39,44] )[44,45] ;[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: Identifier[1,6] name="first"
  body[1]: ExpressionStatement[9,29]
    expression: ArrowFunctionExpression[9,28] expression
      params: Identifier[10,16] name="second"
      body: Identifier[22,27] name="third"
  body[2]: ExpressionStatement[30,46]
    expression: SequenceExpression[31,44]
      expressions[0]: Identifier[31,37] name="fourth"
      expressions[1]: Identifier[39,44] name="fifth"
```

## prints {"mode":"beautify"}: code

```
first;
(second) => third;
fourth, fifth;
```

## prints {"mode":"minify"}: code

```
first;second=>third;fourth,fifth;
```

## prints {"mode":"copy"}: code

```
(first); (second) => (third); (fourth, fifth);
```
