## tokenizes: tokens

```
name[0,1] =[2,3] true[4,13]="true" error[4,13]:invalid-escaped-reserved-word end=4
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,13] value=true raw="true"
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
throws: Escape sequence in keyword true (1:4)
```
