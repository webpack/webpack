## tokenizes: tokens

```
name[0,1] ==/!=/===/!==[2,5] name[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,7] operator="==="
      left: Identifier[0,1] name="x"
      right: Identifier[6,7] name="y"
```

## prints {"mode":"beautify"}: code

```
x === y;
```

## prints {"mode":"minify"}: code

```
x===y;
```

## prints {"mode":"copy"}: code

```
x === y

```
