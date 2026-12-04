## tokenizes: tokens

```
name[0,1] =[2,3] class[4,14]="class" error[4,14]:invalid-escaped-reserved-word end=4
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: ClassExpression[4,17]
        body: ClassBody[15,17]
```

## parses: errors

```
warning[4,14]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword class (1:4)
```
