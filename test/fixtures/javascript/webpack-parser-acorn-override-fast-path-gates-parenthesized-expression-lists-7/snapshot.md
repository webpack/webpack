## tokenizes: tokens

```
([0,1] ...[1,4] name[4,10] )[10,11] =>[12,14] ([15,16] name[16,22] )[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: ArrowFunctionExpression[0,23] expression
      params: RestElement[1,10]
        argument: Identifier[4,10] name="values"
      body: Identifier[16,22] name="values"
```

## prints {"mode":"beautify"}: code

```
(...values) => values;
```

## prints {"mode":"minify"}: code

```
(...values)=>values;
```

## prints {"mode":"copy"}: code

```
(...values) => (values);
```
