## tokenizes: tokens

```
name[0,3] comment[4,14|6,14|4,6]// this[15,19] .[19,20] name[20,21] =[22,23] num[24,25] ;[25,26] name[27,30] comment[31,36|33,34|31,33]/* true[37,41] ;[41,42] name[43,46] null[47,51] ;[51,52] name[53,56] typeof[57,63] name[64,65] ;[65,66] name[67,70] new[71,74] name[75,76] ([76,77] )[77,78] ;[78,79] name[80,83] void[84,88] num[89,90] ;[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="script"
  body[0]: ExpressionStatement[0,3]
    expression: Identifier[0,3] name="let"
  body[1]: ExpressionStatement[15,26]
    expression: AssignmentExpression[15,25] operator="="
      left: MemberExpression[15,21]
        object: ThisExpression[15,19]
        property: Identifier[20,21] name="x"
      right: Literal[24,25] value=1 raw="1"
  body[2]: ExpressionStatement[27,30]
    expression: Identifier[27,30] name="let"
  body[3]: ExpressionStatement[37,42]
    expression: Literal[37,41] value=true raw="true"
  body[4]: ExpressionStatement[43,46]
    expression: Identifier[43,46] name="let"
  body[5]: ExpressionStatement[47,52]
    expression: Literal[47,51] raw="null"
  body[6]: ExpressionStatement[53,56]
    expression: Identifier[53,56] name="let"
  body[7]: ExpressionStatement[57,66]
    expression: UnaryExpression[57,65] prefix operator="typeof"
      argument: Identifier[64,65] name="x"
  body[8]: ExpressionStatement[67,70]
    expression: Identifier[67,70] name="let"
  body[9]: ExpressionStatement[71,79]
    expression: NewExpression[71,78]
      callee: Identifier[75,76] name="X"
  body[10]: ExpressionStatement[80,83]
    expression: Identifier[80,83] name="let"
  body[11]: ExpressionStatement[84,91]
    expression: UnaryExpression[84,90] prefix operator="void"
      argument: Literal[89,90] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
