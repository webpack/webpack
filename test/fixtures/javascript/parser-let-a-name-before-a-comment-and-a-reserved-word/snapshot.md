## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] num[10,11] ,[11,12] name[13,14] =[15,16] num[17,18] ;[18,19] name[20,23] if[24,26] ([27,28] name[28,29] )[29,30] {[31,32] }[32,33] name[34,37] comment[38,44|42,44|38,42]<!-- if[45,47] ([48,49] name[49,50] )[50,51] {[52,53] }[53,54] name[55,58] comment[59,66|61,64|59,61]/* ++/--[67,69] </>/<=/>=[69,70] name[71,72] ;[72,73] name[74,75] =[76,77] num[78,79] ;[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="script"
  body[0]: VariableDeclaration[0,19] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,7] name="let"
      init: Literal[10,11] value=1 raw="1"
    declarations[1]: VariableDeclarator[13,18]
      id: Identifier[13,14] name="x"
      init: Literal[17,18] value=2 raw="2"
  body[1]: ExpressionStatement[20,23]
    expression: Identifier[20,23] name="let"
  body[2]: IfStatement[24,33]
    test: Identifier[28,29] name="x"
    consequent: BlockStatement[31,33]
  body[3]: ExpressionStatement[34,37]
    expression: Identifier[34,37] name="let"
  body[4]: IfStatement[45,54]
    test: Identifier[49,50] name="x"
    consequent: BlockStatement[52,54]
  body[5]: ExpressionStatement[55,73]
    expression: BinaryExpression[55,72] operator=">"
      left: UpdateExpression[55,69] operator="--"
        argument: Identifier[55,58] name="let"
      right: Identifier[71,72] name="x"
  body[6]: ExpressionStatement[74,80]
    expression: AssignmentExpression[74,79] operator="="
      left: Identifier[74,75] name="x"
      right: Literal[78,79] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:4)
```
