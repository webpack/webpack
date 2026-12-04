## tokenizes: tokens

```
name[0,1] &&[2,4] name[5,6] ??[7,9] name[10,11] ;[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: LogicalExpression[0,11] operator="??"
      left: LogicalExpression[0,6] operator="&&"
        left: Identifier[0,1] name="c"
        right: Identifier[5,6] name="d"
      right: Identifier[10,11] name="e"
```

## parses: errors

```
warning[7,9]:mixing-coalesce-with-logical
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses (1:7)
```
