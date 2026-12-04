## tokenizes: tokens

```
name[0,3] comment[4,11|6,9|4,6]/* ++/--[12,14] </>/<=/>=[14,15] name[16,17] name[18,19] =[20,21] num[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: BinaryExpression[0,17] operator=">"
      left: UpdateExpression[0,14] operator="--"
        argument: Identifier[0,3] name="let"
      right: Identifier[16,17] name="c"
  body[1]: ExpressionStatement[18,24]
    expression: AssignmentExpression[18,23] operator="="
      left: Identifier[18,19] name="x"
      right: Literal[22,23] value=1 raw="1"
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
