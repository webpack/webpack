## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] ([3,4] name[4,5] ,[5,6] null[6,10] )[10,11] ??[11,13] num[13,14] ,[14,15] ([15,16] name[16,17] ,[17,18] void[18,22] name[23,24] )[24,25] ??[25,27] num[27,28] ,[28,29] ([29,30] name[30,31] ,[31,32] num[32,33] )[33,34] ??[34,36] num[36,37] ,[37,38] ([38,39] name[39,40] ([40,41] )[41,42] ,[42,43] {[43,44] }[44,45] )[45,46] ??[46,48] name[48,49] ([49,50] )[50,51] ,[51,52] name[52,53] ??[53,55] num[55,56] ][56,57] ;[57,58] ([58,59] name[59,60] =[60,61] num[61,62] ,[62,63] null[63,67] )[67,68] ??[68,70] name[70,71] ([71,72] )[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: ExpressionStatement[0,58]
    expression: AssignmentExpression[0,57] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,57]
        elements[0]: LogicalExpression[3,14] operator="??"
          left: SequenceExpression[4,10]
            expressions[0]: Identifier[4,5] name="y"
            expressions[1]: Literal[6,10] raw="null"
          right: Literal[13,14] value=1 raw="1"
        elements[1]: LogicalExpression[15,28] operator="??"
          left: SequenceExpression[16,24]
            expressions[0]: Identifier[16,17] name="y"
            expressions[1]: UnaryExpression[18,24] prefix operator="void"
              argument: Identifier[23,24] name="z"
          right: Literal[27,28] value=1 raw="1"
        elements[2]: LogicalExpression[29,37] operator="??"
          left: SequenceExpression[30,33]
            expressions[0]: Identifier[30,31] name="y"
            expressions[1]: Literal[32,33] value=0 raw="0"
          right: Literal[36,37] value=1 raw="1"
        elements[3]: LogicalExpression[38,51] operator="??"
          left: SequenceExpression[39,45]
            expressions[0]: CallExpression[39,42]
              callee: Identifier[39,40] name="f"
            expressions[1]: ObjectExpression[43,45]
          right: CallExpression[48,51]
            callee: Identifier[48,49] name="g"
        elements[4]: LogicalExpression[52,56] operator="??"
          left: Identifier[52,53] name="y"
          right: Literal[55,56] value=1 raw="1"
  body[1]: ExpressionStatement[58,73]
    expression: LogicalExpression[58,73] operator="??"
      left: SequenceExpression[59,67]
        expressions[0]: AssignmentExpression[59,62] operator="="
          left: Identifier[59,60] name="a"
          right: Literal[61,62] value=1 raw="1"
        expressions[1]: Literal[63,67] raw="null"
      right: CallExpression[70,73]
        callee: Identifier[70,71] name="f"
```

## prints {"mode":"beautify"}: code

```
x = [(y, null) ?? 1, (y, void z) ?? 1, (y, 0) ?? 1, (f(), {}) ?? g(), y ?? 1];
(a = 1, null) ?? f();
```

## prints {"mode":"minify"}: code

```
x=[(y,null)??1,(y,void z)??1,(y,0)??1,(f(),{})??g(),y??1];(a=1,null)??f();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[(y,1),(y,z,1),(y,0),(f(),{}),y??1],a=1,f();
```

## prints {"mode":"copy"}: code

```
x=[(y,null)??1,(y,void z)??1,(y,0)??1,(f(),{})??g(),y??1];(a=1,null)??f()

```
