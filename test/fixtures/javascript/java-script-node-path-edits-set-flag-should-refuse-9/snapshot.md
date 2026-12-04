## tokenizes: tokens

```
!/~[0,1] name[1,2] ;[2,3] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: UnaryExpression[0,2] prefix operator="!"
      argument: Identifier[1,2] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
!a;
```
