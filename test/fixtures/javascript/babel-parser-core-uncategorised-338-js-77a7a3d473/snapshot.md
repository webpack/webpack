## tokenizes: tokens

```
([0,1] {[1,2] num[2,3] :[3,4] {[5,6] }[6,7] /[8,9] num[10,11] }[11,12] )[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ObjectExpression[1,12]
      properties: Property[2,11] kind="init"
        key: Literal[2,3] value=1 raw="1"
        value: BinaryExpression[5,11] operator="/"
          left: ObjectExpression[5,7]
          right: Literal[10,11] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
({ 1: {} / 2 });
```

## prints {"mode":"minify"}: code

```
({1:{}/2});
```

## prints {"mode":"copy"}: code

```
({1: {} / 2})
```
