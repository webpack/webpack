## tokenizes: tokens

```
([0,1] name[1,2] =>[3,5] name[6,7] )[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ArrowFunctionExpression[1,7] expression
      params: Identifier[1,2] name="x"
      body: Identifier[6,7] name="x"
```

## prints {"mode":"beautify"}: code

```
(x) => x;
```

## prints {"mode":"minify"}: code

```
x=>x;
```

## prints {"mode":"copy"}: code

```
(x => x)

```
