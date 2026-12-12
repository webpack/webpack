## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] [[6,7] ][7,8] in[9,11] name[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ArrowFunctionExpression[0,13] expression
      body: BinaryExpression[6,13] operator="in"
        left: ArrayExpression[6,8]
        right: Identifier[12,13] name="x"
```

## prints {"mode":"beautify"}: code

```
() => [] in x;
```

## prints {"mode":"minify"}: code

```
()=>[]in x;
```

## prints {"mode":"copy"}: code

```
() => [] in x

```
