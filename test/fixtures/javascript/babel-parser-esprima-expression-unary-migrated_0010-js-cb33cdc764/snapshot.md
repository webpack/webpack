## tokenizes: tokens

```
void[0,4] name[5,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: UnaryExpression[0,6] prefix operator="void"
      argument: Identifier[5,6] name="x"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
void x;
```
