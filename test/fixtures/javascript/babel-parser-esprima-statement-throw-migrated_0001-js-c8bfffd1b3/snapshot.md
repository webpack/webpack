## tokenizes: tokens

```
throw[0,5] name[6,7] *[8,9] name[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ThrowStatement[0,11]
    argument: BinaryExpression[6,11] operator="*"
      left: Identifier[6,7] name="x"
      right: Identifier[10,11] name="y"
```

## prints {"mode":"beautify"}: code

```
throw x * y;
```

## prints {"mode":"minify"}: code

```
throw x*y;
```

## prints {"mode":"copy"}: code

```
throw x * y

```
