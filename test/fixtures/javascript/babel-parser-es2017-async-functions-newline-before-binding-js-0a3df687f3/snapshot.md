## tokenizes: tokens

```
name[0,5] name[6,7] =>[8,10] name[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: Identifier[0,5] name="async"
  body[1]: ExpressionStatement[6,12]
    expression: ArrowFunctionExpression[6,12] expression
      params: Identifier[6,7] name="x"
      body: Identifier[11,12] name="x"
```

## prints {"mode":"beautify"}: code

```
async;
(x) => x;
```

## prints {"mode":"minify"}: code

```
async;x=>x;
```

## prints {"mode":"copy"}: code

```
async
x => x

```
