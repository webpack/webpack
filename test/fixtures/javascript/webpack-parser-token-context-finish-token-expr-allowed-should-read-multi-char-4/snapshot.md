## tokenizes: tokens

```
([0,1] name[1,2] )[2,3] =>[4,6] name[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ArrowFunctionExpression[0,8] expression
      params: Identifier[1,2] name="x"
      body: Identifier[7,8] name="x"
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
(x) => x
```
