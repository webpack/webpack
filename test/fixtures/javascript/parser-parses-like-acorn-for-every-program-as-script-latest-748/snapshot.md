## tokenizes: tokens

```
{[0,1] name[2,7] comment[8,15|10,13|8,10]/* name[16,17] =[18,19] name[20,21] ;[21,22] name[23,28] comment[29,33|31,33|29,31]// name[34,35] =[36,37] name[38,39] ;[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: BlockStatement[0,42]
    body[0]: VariableDeclaration[2,22] kind="using"
      declarations: VariableDeclarator[16,21]
        id: Identifier[16,17] name="x"
        init: Identifier[20,21] name="y"
    body[1]: ExpressionStatement[23,28]
      expression: Identifier[23,28] name="using"
    body[2]: ExpressionStatement[34,40]
      expression: AssignmentExpression[34,39] operator="="
        left: Identifier[34,35] name="z"
        right: Identifier[38,39] name="y"
```

## prints {"mode":"beautify"}: code

```
{
  using x = y;
  using;
  z = y;
}
```

## prints {"mode":"minify"}: code

```
{using x=y;using;z=y}
```

## prints {"mode":"copy"}: code

```
{ using /* a */ x = y; using // a
z = y; }
```
