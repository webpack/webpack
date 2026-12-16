## tokenizes: tokens

```
([0,1] name[1,4] )[4,5] =>[6,8] name[9,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,14] expression
      params: Identifier[1,4] name="sun"
      body: Identifier[9,14] name="earth"
```

## prints {"mode":"beautify"}: code

```
(sun) => earth;
```

## prints {"mode":"minify"}: code

```
sun=>earth;
```

## prints {"mode":"copy"}: code

```
(sun) => earth

```
