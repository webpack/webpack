## tokenizes: tokens

```
void[0,4] name[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: UnaryExpression[0,6] prefix operator="void"
      argument: Identifier[5,6] name="x"
```

## prints {"mode":"beautify"}: code

```
void x;
```

## prints {"mode":"copy"}: code

```
void x
```
