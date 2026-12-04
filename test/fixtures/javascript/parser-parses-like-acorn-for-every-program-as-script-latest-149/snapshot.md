## tokenizes: tokens

```
name[0,1] =[2,3] error[5,17]:invalid-regular-expression end=5
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,17] raw="/\\u{110000}/u"
```

## parses: errors

```
warning[5,17]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /\u{110000}/: Invalid unicode escape (1:5)
```
