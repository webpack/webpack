## tokenizes: tokens

```
name[0,1] =[2,3] typeof[4,15]="typeof" error[4,15]:invalid-escaped-reserved-word end=4
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[4,17] prefix operator="typeof"
        argument: Identifier[16,17] name="a"
```

## parses: errors

```
warning[4,15]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword typeof (1:4)
```
