## tokenizes: tokens

```
([0,1] name[1,2] =>[3,5] num[6,7] )[7,8] **[9,11] num[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: BinaryExpression[0,13] operator="**"
      left: ArrowFunctionExpression[1,7] expression
        params: Identifier[1,2] name="x"
        body: Literal[6,7] value=1 raw="1"
      right: Literal[12,13] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
((x) => 1) ** 2;
```

## prints {"mode":"minify"}: code

```
(x=>1)**2;
```

## prints {"mode":"copy"}: code

```
(x => 1) ** 2;
```
