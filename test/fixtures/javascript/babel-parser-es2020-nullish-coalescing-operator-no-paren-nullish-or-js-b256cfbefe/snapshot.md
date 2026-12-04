## tokenizes: tokens

```
name[0,1] ??[2,4] name[5,6] ??[7,9] name[10,11] ||[12,14] name[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: LogicalExpression[0,16] operator="||"
      left: LogicalExpression[0,11] operator="??"
        left: LogicalExpression[0,6] operator="??"
          left: Identifier[0,1] name="e"
          right: Identifier[5,6] name="f"
        right: Identifier[10,11] name="g"
      right: Identifier[15,16] name="h"
```

## parses: errors

```
warning[12,14]:mixing-coalesce-with-logical
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses (1:12)
```
