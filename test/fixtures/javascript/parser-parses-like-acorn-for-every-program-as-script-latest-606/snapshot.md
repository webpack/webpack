## tokenizes: tokens

```
name[0,1] =[2,3] new[4,12]="new" error[4,12]:invalid-escaped-reserved-word end=4
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: NewExpression[4,14]
        callee: Identifier[13,14] name="A"
```

## parses: errors

```
warning[4,12]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword new (1:4)
```
