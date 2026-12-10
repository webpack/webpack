## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ++/--[5,7] </>/<=/>=[7,8] num[8,10] ;[10,11] comment[13,24|16,24|13,16]--> end=24
```

## parses: tree

```
Program[0,24] sourceType="script"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,10] operator=">"
        left: UpdateExpression[4,7] operator="--"
          argument: Identifier[4,5] name="y"
        right: Literal[8,10] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:3)
```
