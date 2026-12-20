## tokenizes: tokens

```
name[0,1] =[2,3] !/~[4,5] name[5,6] ;[6,7] name[8,9] =[10,11] !/~[12,13] name[13,14] ;[14,15] name[16,17] =[18,19] +/-[20,21] name[21,22] ;[22,23] name[24,25] =[26,27] +/-[28,29] name[29,30] ;[30,31] name[32,33] =[34,35] typeof[36,42] name[43,44] ;[44,45] name[46,47] =[48,49] void[50,54] name[55,56] ;[56,57] name[58,59] =[60,61] delete[62,68] name[69,70] .[70,71] name[71,72] ;[72,73] name[74,75] =[76,77] ++/--[78,80] name[80,81] ;[81,82] name[83,84] =[85,86] name[87,88] ++/--[88,90] ;[90,91] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: AssignmentExpression[0,6] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[4,6] prefix operator="!"
        argument: Identifier[5,6] name="a"
  body[1]: ExpressionStatement[8,15]
    expression: AssignmentExpression[8,14] operator="="
      left: Identifier[8,9] name="x"
      right: UnaryExpression[12,14] prefix operator="~"
        argument: Identifier[13,14] name="a"
  body[2]: ExpressionStatement[16,23]
    expression: AssignmentExpression[16,22] operator="="
      left: Identifier[16,17] name="x"
      right: UnaryExpression[20,22] prefix operator="+"
        argument: Identifier[21,22] name="a"
  body[3]: ExpressionStatement[24,31]
    expression: AssignmentExpression[24,30] operator="="
      left: Identifier[24,25] name="x"
      right: UnaryExpression[28,30] prefix operator="-"
        argument: Identifier[29,30] name="a"
  body[4]: ExpressionStatement[32,45]
    expression: AssignmentExpression[32,44] operator="="
      left: Identifier[32,33] name="x"
      right: UnaryExpression[36,44] prefix operator="typeof"
        argument: Identifier[43,44] name="a"
  body[5]: ExpressionStatement[46,57]
    expression: AssignmentExpression[46,56] operator="="
      left: Identifier[46,47] name="x"
      right: UnaryExpression[50,56] prefix operator="void"
        argument: Identifier[55,56] name="a"
  body[6]: ExpressionStatement[58,73]
    expression: AssignmentExpression[58,72] operator="="
      left: Identifier[58,59] name="x"
      right: UnaryExpression[62,72] prefix operator="delete"
        argument: MemberExpression[69,72]
          object: Identifier[69,70] name="a"
          property: Identifier[71,72] name="b"
  body[7]: ExpressionStatement[74,82]
    expression: AssignmentExpression[74,81] operator="="
      left: Identifier[74,75] name="x"
      right: UpdateExpression[78,81] prefix operator="++"
        argument: Identifier[80,81] name="a"
  body[8]: ExpressionStatement[83,91]
    expression: AssignmentExpression[83,90] operator="="
      left: Identifier[83,84] name="x"
      right: UpdateExpression[87,90] operator="--"
        argument: Identifier[87,88] name="a"
```

## prints {"mode":"beautify"}: code

```
x = !a;
x = ~a;
x = +a;
x = -a;
x = typeof a;
x = void a;
x = delete a.b;
x = ++a;
x = a--;
```

## prints {"mode":"minify"}: code

```
x=!a;x=~a;x=+a;x=-a;x=typeof a;x=void a;x=delete a.b;x=++a;x=a--;
```

## prints {"mode":"copy"}: code

```
x = !a; x = ~a; x = +a; x = -a; x = typeof a; x = void a; x = delete a.b; x = ++a; x = a--;
```
