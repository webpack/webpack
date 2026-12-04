## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ??[6,8] name[9,10] ||[11,13] name[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: LogicalExpression[4,15] operator="||"
        left: LogicalExpression[4,10] operator="??"
          left: Identifier[4,5] name="a"
          right: Identifier[9,10] name="b"
        right: Identifier[14,15] name="c"
```

## parses: errors

```
warning[11,13]:mixing-coalesce-with-logical
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses (1:11)
```
