## tokenizes: tokens

```
name[0,1] =[2,3] this[4,13]="this" error[4,13]:invalid-escaped-reserved-word end=4
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: ThisExpression[4,13]
```

## parses: errors

```
warning[4,13]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword this (1:4)
```
