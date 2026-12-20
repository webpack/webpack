## tokenizes: tokens

```
name[0,1] =[2,3] error[5,7]:invalid-regular-expression end=5
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: AssignmentExpression[0,7] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,7] raw="/(/"
```

## parses: errors

```
warning[5,7]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /(/: Unterminated group (1:5)
```
