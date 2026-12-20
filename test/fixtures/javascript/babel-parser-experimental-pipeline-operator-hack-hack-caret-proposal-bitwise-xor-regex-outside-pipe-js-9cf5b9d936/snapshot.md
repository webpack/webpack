## tokenizes: tokens

```
num[0,1] ^[2,3] regexp[4,8|5,6|7,8]=/3/g ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: BinaryExpression[0,8] operator="^"
      left: Literal[0,1] value=5 raw="5"
      right: Literal[4,8] raw="/3/g"
```

## prints {"mode":"beautify"}: code

```
5 ^ /3/g;
```

## prints {"mode":"minify"}: code

```
5^/3/g;
```

## prints {"mode":"copy"}: code

```
5 ^ /3/g;

```
