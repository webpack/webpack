## tokenizes: tokens

```
name[0,3] .[3,4] name[4,7] ;[7,8] name[9,12] .[12,13] name[13,16] ;[16,17] new[18,21] name[22,25] ([25,26] )[26,27] ;[27,28] ([29,30] {[30,31] name[32,35] :[35,36] string[37,42|38,41]="foo" }[43,44] )[44,45] ;[45,46] ([47,48] name[48,51] ,[51,52] string[53,58|54,57]="foo" )[58,59] ;[59,60] void[61,65] name[66,69] ;[69,70] var[71,74] name[75,78] =[79,80] string[81,86|82,85]="foo" ;[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="script"
  body[0]: ExpressionStatement[0,8]
    expression: MemberExpression[0,7]
      object: Identifier[0,3] name="foo"
      property: Identifier[4,7] name="let"
  body[1]: ExpressionStatement[9,17]
    expression: MemberExpression[9,16]
      object: Identifier[9,12] name="let"
      property: Identifier[13,16] name="foo"
  body[2]: ExpressionStatement[18,28]
    expression: NewExpression[18,27]
      callee: Identifier[22,25] name="let"
  body[3]: ExpressionStatement[29,46]
    expression: ObjectExpression[30,44]
      properties: Property[32,42] kind="init"
        key: Identifier[32,35] name="let"
        value: Literal[37,42] value="foo" raw="\"foo\""
  body[4]: ExpressionStatement[47,60]
    expression: SequenceExpression[48,58]
      expressions[0]: Identifier[48,51] name="let"
      expressions[1]: Literal[53,58] value="foo" raw="\"foo\""
  body[5]: ExpressionStatement[61,70]
    expression: UnaryExpression[61,69] prefix operator="void"
      argument: Identifier[66,69] name="let"
  body[6]: VariableDeclaration[71,87] kind="var"
    declarations: VariableDeclarator[75,86]
      id: Identifier[75,78] name="let"
      init: Literal[81,86] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (2:0)
```
