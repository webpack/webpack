## tokenizes: tokens

```
([0,1] ...[1,4] name[4,5] )[5,6] =>[7,9] num[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ArrowFunctionExpression[0,11] expression
      params: RestElement[1,5]
        argument: Identifier[4,5] name="a"
      body: Literal[10,11] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(...a) => 0;
```

## prints {"mode":"minify"}: code

```
(...a)=>0;
```

## prints {"mode":"copy"}: code

```
(...a) => 0

```
