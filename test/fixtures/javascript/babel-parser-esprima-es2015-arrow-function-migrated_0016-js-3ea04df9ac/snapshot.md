## tokenizes: tokens

```
name[0,1] =>[2,4] name[5,6] =>[7,9] num[10,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ArrowFunctionExpression[0,12] expression
      params: Identifier[0,1] name="x"
      body: ArrowFunctionExpression[5,12] expression
        params: Identifier[5,6] name="y"
        body: Literal[10,12] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
(x) => (y) => 42;
```

## prints {"mode":"minify"}: code

```
x=>y=>42;
```

## prints {"mode":"copy"}: code

```
x => y => 42

```
