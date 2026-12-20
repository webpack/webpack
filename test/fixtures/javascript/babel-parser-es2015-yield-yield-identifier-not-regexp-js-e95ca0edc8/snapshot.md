## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] name[18,23] /[24,25] num[26,27] /[28,29] name[29,30] name[33,38] /[41,42] num[43,44] /[45,46] name[46,47] }[48,49] function[50,58] name[59,61] ([61,62] )[62,63] {[64,65] name[68,73] _=[74,76] num[76,77] /[78,79] name[79,80] name[83,88] _=[91,93] num[93,94] /[95,96] name[96,97] }[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="script"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,11] name="f1"
    body: BlockStatement[14,49]
      body[0]: ExpressionStatement[18,30]
        expression: BinaryExpression[18,30] operator="/"
          left: BinaryExpression[18,27] operator="/"
            left: Identifier[18,23] name="yield"
            right: Literal[26,27] value=1 raw="1"
          right: Identifier[29,30] name="g"
      body[1]: ExpressionStatement[33,47]
        expression: BinaryExpression[33,47] operator="/"
          left: BinaryExpression[33,44] operator="/"
            left: Identifier[33,38] name="yield"
            right: Literal[43,44] value=1 raw="1"
          right: Identifier[46,47] name="g"
  body[1]: FunctionDeclaration[50,99]
    id: Identifier[59,61] name="f2"
    body: BlockStatement[64,99]
      body[0]: ExpressionStatement[68,80]
        expression: AssignmentExpression[68,80] operator="/="
          left: Identifier[68,73] name="yield"
          right: BinaryExpression[76,80] operator="/"
            left: Literal[76,77] value=2 raw="2"
            right: Identifier[79,80] name="i"
      body[1]: ExpressionStatement[83,97]
        expression: AssignmentExpression[83,97] operator="/="
          left: Identifier[83,88] name="yield"
          right: BinaryExpression[93,97] operator="/"
            left: Literal[93,94] value=2 raw="2"
            right: Identifier[96,97] name="i"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (2:2)
```
