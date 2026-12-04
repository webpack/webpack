## tokenizes: tokens

```
name[0,3] ++/--[4,6] </>/<=/>=[6,7] num[8,9] name[10,11] =[12,13] num[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: BinaryExpression[0,9] operator=">"
      left: UpdateExpression[0,6] operator="--"
        argument: Identifier[0,3] name="let"
      right: Literal[8,9] value=0 raw="0"
  body[1]: ExpressionStatement[10,15]
    expression: AssignmentExpression[10,15] operator="="
      left: Identifier[10,11] name="x"
      right: Literal[14,15] value=1 raw="1"
```

## parses: errors

```
warning[0,3]:unexpected-reserved-word warning[0,3]:strict-eval-arguments
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
