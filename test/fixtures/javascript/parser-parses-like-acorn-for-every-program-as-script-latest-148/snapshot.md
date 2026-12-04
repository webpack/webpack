## tokenizes: tokens

```
name[0,1] =[2,3] error[5,18]:invalid-regular-expression end=5
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,18] raw="/(?<n>a)\\k<m>/"
```

## parses: errors

```
warning[5,18]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /(?<n>a)\k<m>/: Invalid named capture referenced (1:5)
```
