## tokenizes: tokens

```
name[0,1] ([1,2] class[2,7] {[7,8] }[8,9] ??[9,11] num[11,12] )[12,13] ;[13,14] name[14,15] ([15,16] function[16,24] ([24,25] )[25,26] {[26,27] }[27,28] ??[28,30] num[30,31] )[31,32] ;[32,33] name[33,34] ([34,35] void[35,39] num[40,41] ??[41,43] num[43,44] )[44,45] ;[45,46] ([46,47] void[47,51] num[52,53] ??[53,55] name[55,56] .[56,57] name[57,58] )[58,59] ([59,60] )[60,61] ;[61,62] name[62,63] =[63,64] ([64,65] {[65,66] }[66,67] ??[67,69] num[69,70] )[70,71] .[71,72] name[72,73] ;[73,74] name[74,75] =[75,76] ([76,77] void[77,81] num[82,83] ??[83,85] name[85,86] )[86,87] +/-[87,88] num[88,89] ;[89,90] name[90,91] =[91,92] void[92,96] num[97,98] ??[98,100] ([100,101] name[101,102] ,[102,103] name[103,104] )[104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: CallExpression[0,13]
      callee: Identifier[0,1] name="x"
      arguments: LogicalExpression[2,12] operator="??"
        left: ClassExpression[2,9]
          body: ClassBody[7,9]
        right: Literal[11,12] value=1 raw="1"
  body[1]: ExpressionStatement[14,33]
    expression: CallExpression[14,32]
      callee: Identifier[14,15] name="x"
      arguments: LogicalExpression[16,31] operator="??"
        left: FunctionExpression[16,28]
          body: BlockStatement[26,28]
        right: Literal[30,31] value=1 raw="1"
  body[2]: ExpressionStatement[33,46]
    expression: CallExpression[33,45]
      callee: Identifier[33,34] name="x"
      arguments: LogicalExpression[35,44] operator="??"
        left: UnaryExpression[35,41] prefix operator="void"
          argument: Literal[40,41] value=0 raw="0"
        right: Literal[43,44] value=1 raw="1"
  body[3]: ExpressionStatement[46,62]
    expression: CallExpression[46,61]
      callee: LogicalExpression[47,58] operator="??"
        left: UnaryExpression[47,53] prefix operator="void"
          argument: Literal[52,53] value=0 raw="0"
        right: MemberExpression[55,58]
          object: Identifier[55,56] name="a"
          property: Identifier[57,58] name="b"
  body[4]: ExpressionStatement[62,74]
    expression: AssignmentExpression[62,73] operator="="
      left: Identifier[62,63] name="x"
      right: MemberExpression[64,73]
        object: LogicalExpression[65,70] operator="??"
          left: ObjectExpression[65,67]
          right: Literal[69,70] value=1 raw="1"
        property: Identifier[72,73] name="y"
  body[5]: ExpressionStatement[74,90]
    expression: AssignmentExpression[74,89] operator="="
      left: Identifier[74,75] name="x"
      right: BinaryExpression[76,89] operator="+"
        left: LogicalExpression[77,86] operator="??"
          left: UnaryExpression[77,83] prefix operator="void"
            argument: Literal[82,83] value=0 raw="0"
          right: Identifier[85,86] name="a"
        right: Literal[88,89] value=1 raw="1"
  body[6]: ExpressionStatement[90,105]
    expression: AssignmentExpression[90,105] operator="="
      left: Identifier[90,91] name="y"
      right: LogicalExpression[92,105] operator="??"
        left: UnaryExpression[92,98] prefix operator="void"
          argument: Literal[97,98] value=0 raw="0"
        right: SequenceExpression[101,104]
          expressions[0]: Identifier[101,102] name="a"
          expressions[1]: Identifier[103,104] name="b"
```

## prints {"mode":"beautify"}: code

```
x(class {} ?? 1);
x(function () {} ?? 1);
x(void 0 ?? 1);
(void 0 ?? a.b)();
x = ({} ?? 1).y;
x = (void 0 ?? a) + 1;
y = void 0 ?? (a, b);
```

## prints {"mode":"minify"}: code

```
x(class{}??1);x(function(){}??1);x(void 0??1);(void 0??a.b)();x=({}??1).y;x=(void 0??a)+1;y=void 0??(a,b);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x(class{}),x(function(){}),x(1),(0,a.b)(),x={}.y,x=a+1,y=(a,b);
```

## prints {"mode":"copy"}: code

```
x(class{}??1);x(function(){}??1);x(void 0??1);(void 0??a.b)();x=({}??1).y;x=(void 0??a)+1;y=void 0??(a,b)
```
