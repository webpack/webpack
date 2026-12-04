## tokenizes: tokens

```
++/--[0,2] name[2,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: UpdateExpression[0,3] prefix operator="--"
      argument: Identifier[2,3] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
--a;
```
