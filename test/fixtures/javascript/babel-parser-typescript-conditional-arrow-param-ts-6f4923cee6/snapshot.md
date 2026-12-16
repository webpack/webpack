## tokenizes: tokens

```
name[0,1] ?[2,3] ([4,5] name[5,6] =[7,8] ([9,10] name[10,11] )[11,12] =>[13,15] name[16,17] )[17,18] :[19,20] name[21,22] =>[23,25] name[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: ConditionalExpression[0,27]
      test: Identifier[0,1] name="a"
      consequent: AssignmentExpression[5,17] operator="="
        left: Identifier[5,6] name="b"
        right: ArrowFunctionExpression[9,17] expression
          params: Identifier[10,11] name="c"
          body: Identifier[16,17] name="d"
      alternate: ArrowFunctionExpression[21,27] expression
        params: Identifier[21,22] name="e"
        body: Identifier[26,27] name="f"
```

## prints {"mode":"beautify"}: code

```
a ? b = (c) => d : (e) => f;
```

## prints {"mode":"minify"}: code

```
a?b=c=>d:e=>f;
```

## prints {"mode":"copy"}: code

```
a ? (b = (c) => d) : e => f;

```
