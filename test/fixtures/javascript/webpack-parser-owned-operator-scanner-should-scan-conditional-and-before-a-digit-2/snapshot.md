## tokenizes: tokens

```
name[0,1] ?[2,3] num[3,5]=0.5 :[5,6] name[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ConditionalExpression[0,7]
      test: Identifier[0,1] name="a"
      consequent: Literal[3,5] value=0.5 raw=".5"
      alternate: Identifier[6,7] name="b"
```

## prints {"mode":"beautify"}: code

```
a ? .5 : b;
```

## prints {"mode":"minify"}: code

```
a?.5:b;
```

## prints {"mode":"copy"}: code

```
a ?.5:b;
```
