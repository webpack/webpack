## tokenizes: tokens

```
([0,1] {[1,2] }[2,3] </>/<=/>=[3,4] name[4,5] )[5,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: BinaryExpression[1,5] operator="<"
      left: ObjectExpression[1,3]
      right: Identifier[4,5] name="x"
```

## prints {"mode":"beautify"}: code

```
({}) < x;
```

## prints {"mode":"minify"}: code

```
({})<x;
```

## prints {"mode":"copy"}: code

```
({}<x)

```
