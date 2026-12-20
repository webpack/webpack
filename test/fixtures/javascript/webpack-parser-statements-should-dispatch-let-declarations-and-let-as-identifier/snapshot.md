## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,14] =[15,16] num[17,18] ;[18,19] name[20,23] .[23,24] name[24,25] ;[25,26] name[27,30] ([30,31] num[31,32] )[32,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="script"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,19]
    expression: AssignmentExpression[11,18] operator="="
      left: Identifier[11,14] name="let"
      right: Literal[17,18] value=2 raw="2"
  body[2]: ExpressionStatement[20,26]
    expression: MemberExpression[20,25]
      object: Identifier[20,23] name="let"
      property: Identifier[24,25] name="x"
  body[3]: ExpressionStatement[27,34]
    expression: CallExpression[27,33]
      callee: Identifier[27,30] name="let"
      arguments: Literal[31,32] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:11)
```
