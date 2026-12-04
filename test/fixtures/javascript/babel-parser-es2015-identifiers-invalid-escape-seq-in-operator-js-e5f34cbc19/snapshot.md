## tokenizes: tokens

```
name[0,1] in[2,9]="in" error[2,9]:invalid-escaped-reserved-word end=2
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator="in"
      left: Identifier[0,1] name="a"
      right: Identifier[10,11] name="b"
  body[1]: ExpressionStatement[13,33]
    expression: BinaryExpression[13,32] operator="instanceof"
      left: Identifier[13,14] name="a"
      right: Identifier[31,32] name="b"
```

## parses: errors

```
warning[2,9]:invalid-escaped-reserved-word warning[15,30]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword in (1:2)
```
