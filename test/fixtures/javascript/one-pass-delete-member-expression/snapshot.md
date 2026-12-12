## tokenizes: tokens

```
delete[0,6] name[7,10] .[10,11] name[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: UnaryExpression[0,12] prefix operator="delete"
      argument: MemberExpression[7,12]
        object: Identifier[7,10] name="obj"
        property: Identifier[11,12] name="x"
```

## prints {"mode":"beautify"}: code

```
delete obj.x;
```

## prints {"mode":"copy"}: code

```
delete obj.x

```
