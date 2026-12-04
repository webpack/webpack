## tokenizes: tokens

```
name[0,1] =[2,3] error[6,6]:unexpected-numeric-separator end=6
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,8] value=10 raw="1__0"
```

## parses: errors

```
warning[6,8]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator must be exactly one underscore (1:6)
```
