## tokenizes: tokens

```
name[0,3] .[3,4] name[4,13] ;[13,14] name[15,24] .[24,25] name[25,28] ;[28,29] new[30,33] name[34,43] ([43,44] )[44,45] ;[45,46] ([47,48] {[48,49] name[50,59] :[59,60] string[61,66|62,65]="foo" }[67,68] )[68,69] ;[69,70] ([71,72] name[72,81] ,[81,82] string[83,88|84,87]="foo" )[88,89] ;[89,90] void[91,95] name[96,105] ;[105,106] var[107,110] name[111,120] =[121,122] string[123,128|124,127]="foo" ;[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="script"
  body[0]: ExpressionStatement[0,14]
    expression: MemberExpression[0,13]
      object: Identifier[0,3] name="foo"
      property: Identifier[4,13] name="interface"
  body[1]: ExpressionStatement[15,29]
    expression: MemberExpression[15,28]
      object: Identifier[15,24] name="interface"
      property: Identifier[25,28] name="foo"
  body[2]: ExpressionStatement[30,46]
    expression: NewExpression[30,45]
      callee: Identifier[34,43] name="interface"
  body[3]: ExpressionStatement[47,70]
    expression: ObjectExpression[48,68]
      properties: Property[50,66] kind="init"
        key: Identifier[50,59] name="interface"
        value: Literal[61,66] value="foo" raw="\"foo\""
  body[4]: ExpressionStatement[71,90]
    expression: SequenceExpression[72,88]
      expressions[0]: Identifier[72,81] name="interface"
      expressions[1]: Literal[83,88] value="foo" raw="\"foo\""
  body[5]: ExpressionStatement[91,106]
    expression: UnaryExpression[91,105] prefix operator="void"
      argument: Identifier[96,105] name="interface"
  body[6]: VariableDeclaration[107,129] kind="var"
    declarations: VariableDeclarator[111,128]
      id: Identifier[111,120] name="interface"
      init: Literal[123,128] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (2:0)
```
