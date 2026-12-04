## tokenizes: tokens

```
delete[0,6] name[7,8] ?.[8,10] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: UnaryExpression[0,11] prefix operator="delete"
      argument: ChainExpression[7,11]
        expression: MemberExpression[7,11] optional
          object: Identifier[7,8] name="a"
          property: Identifier[10,11] name="b"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
delete a?.b;
```
