## tokenizes: tokens

```
name[0,3] .[3,4] name[4,9] ;[9,10] name[11,16] .[16,17] name[17,20] ;[20,21] new[22,25] name[26,31] ([31,32] )[32,33] ;[33,34] ([35,36] {[36,37] name[38,43] :[43,44] string[45,50|46,49]="foo" }[51,52] )[52,53] ;[53,54] ([55,56] name[56,61] ,[61,62] string[63,68|64,67]="foo" )[68,69] ;[69,70] void[71,75] name[76,81] ;[81,82] var[83,86] name[87,92] =[93,94] string[95,100|96,99]="foo" ;[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="script"
  body[0]: ExpressionStatement[0,10]
    expression: MemberExpression[0,9]
      object: Identifier[0,3] name="foo"
      property: Identifier[4,9] name="yield"
  body[1]: ExpressionStatement[11,21]
    expression: MemberExpression[11,20]
      object: Identifier[11,16] name="yield"
      property: Identifier[17,20] name="foo"
  body[2]: ExpressionStatement[22,34]
    expression: NewExpression[22,33]
      callee: Identifier[26,31] name="yield"
  body[3]: ExpressionStatement[35,54]
    expression: ObjectExpression[36,52]
      properties: Property[38,50] kind="init"
        key: Identifier[38,43] name="yield"
        value: Literal[45,50] value="foo" raw="\"foo\""
  body[4]: ExpressionStatement[55,70]
    expression: SequenceExpression[56,68]
      expressions[0]: Identifier[56,61] name="yield"
      expressions[1]: Literal[63,68] value="foo" raw="\"foo\""
  body[5]: ExpressionStatement[71,82]
    expression: UnaryExpression[71,81] prefix operator="void"
      argument: Identifier[76,81] name="yield"
  body[6]: VariableDeclaration[83,101] kind="var"
    declarations: VariableDeclarator[87,100]
      id: Identifier[87,92] name="yield"
      init: Literal[95,100] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (2:0)
```
