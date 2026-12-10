## tokenizes: tokens

```
void[0,4] num[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: UnaryExpression[0,6] prefix operator="void"
      argument: Literal[5,6] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
void 0;
```
