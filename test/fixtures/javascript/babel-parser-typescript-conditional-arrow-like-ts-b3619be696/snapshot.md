## tokenizes: tokens

```
name[0,1] ?[2,3] ([4,5] name[5,6] )[6,7] :[8,9] name[10,11] =>[12,14] num[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ConditionalExpression[0,16]
      test: Identifier[0,1] name="a"
      consequent: Identifier[5,6] name="b"
      alternate: ArrowFunctionExpression[10,16] expression
        params: Identifier[10,11] name="a"
        body: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a ? b : (a) => 1;
```

## prints {"mode":"minify"}: code

```
a?b:a=>1;
```

## prints {"mode":"copy"}: code

```
a ? (b) : a => 1

```
