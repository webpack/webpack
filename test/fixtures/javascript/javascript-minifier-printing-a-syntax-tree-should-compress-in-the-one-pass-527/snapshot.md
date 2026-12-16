## tokenizes: tokens

```
name[0,1] ==/!=/===/!==[1,3] null[3,7] &&[7,9] name[9,10] ;[10,11] name[11,12] ==/!=/===/!==[12,14] null[14,18] ||[18,20] name[20,21] ;[21,22] name[22,23] ==/!=/===/!==[23,25] null[25,29] &&[29,31] ([31,32] name[32,33] =[33,34] name[34,35] )[35,36] ;[36,37] null[37,41] ==/!=/===/!==[41,43] name[43,44] &&[44,46] name[46,47] ([47,48] )[48,49] ;[49,50] name[50,51] .[51,52] name[52,53] ==/!=/===/!==[53,55] null[55,59] ||[59,61] ([61,62] name[62,63] =[63,64] {[64,65] }[65,66] ,[66,67] name[67,68] .[68,69] name[69,70] =[70,71] num[71,72] )[72,73] ;[73,74] name[74,75] ==/!=/===/!==[75,78] null[78,82] &&[82,84] name[84,85] ;[85,86] name[86,87] ==/!=/===/!==[87,89] null[89,93] &&[93,95] ([95,96] name[96,97] ||[97,99] name[99,100] )[100,101] ;[101,102] name[102,103] =[103,104] name[104,105] ==/!=/===/!==[105,107] null[107,111] &&[111,113] name[113,114] ;[114,115] name[115,116] ([116,117] )[117,118] ==/!=/===/!==[118,120] null[120,124] &&[124,126] name[126,127] ;[127,128] name[128,129] ==/!=/===/!==[129,131] null[131,135] &&[135,137] !/~[137,138] name[138,139] ;[139,140] name[140,141] ==/!=/===/!==[141,143] null[143,147] &&[147,149] new[149,152] name[153,154] ;[154,155] name[155,156] ==/!=/===/!==[156,158] null[158,162] &&[162,164] name[164,165] +/-[165,166] name[166,167] end=167
```

## parses: tree

```
Program[0,167] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: LogicalExpression[0,10] operator="&&"
      left: BinaryExpression[0,7] operator="=="
        left: Identifier[0,1] name="x"
        right: Literal[3,7] raw="null"
      right: Identifier[9,10] name="y"
  body[1]: ExpressionStatement[11,22]
    expression: LogicalExpression[11,21] operator="||"
      left: BinaryExpression[11,18] operator="!="
        left: Identifier[11,12] name="x"
        right: Literal[14,18] raw="null"
      right: Identifier[20,21] name="y"
  body[2]: ExpressionStatement[22,37]
    expression: LogicalExpression[22,36] operator="&&"
      left: BinaryExpression[22,29] operator="=="
        left: Identifier[22,23] name="a"
        right: Literal[25,29] raw="null"
      right: AssignmentExpression[32,35] operator="="
        left: Identifier[32,33] name="a"
        right: Identifier[34,35] name="b"
  body[3]: ExpressionStatement[37,50]
    expression: LogicalExpression[37,49] operator="&&"
      left: BinaryExpression[37,44] operator="=="
        left: Literal[37,41] raw="null"
        right: Identifier[43,44] name="x"
      right: CallExpression[46,49]
        callee: Identifier[46,47] name="g"
  body[4]: ExpressionStatement[50,74]
    expression: LogicalExpression[50,73] operator="||"
      left: BinaryExpression[50,59] operator="!="
        left: MemberExpression[50,53]
          object: Identifier[50,51] name="o"
          property: Identifier[52,53] name="y"
        right: Literal[55,59] raw="null"
      right: SequenceExpression[62,72]
        expressions[0]: AssignmentExpression[62,66] operator="="
          left: Identifier[62,63] name="o"
          right: ObjectExpression[64,66]
        expressions[1]: AssignmentExpression[67,72] operator="="
          left: MemberExpression[67,70]
            object: Identifier[67,68] name="o"
            property: Identifier[69,70] name="y"
          right: Literal[71,72] value=3 raw="3"
  body[5]: ExpressionStatement[74,86]
    expression: LogicalExpression[74,85] operator="&&"
      left: BinaryExpression[74,82] operator="==="
        left: Identifier[74,75] name="x"
        right: Literal[78,82] raw="null"
      right: Identifier[84,85] name="y"
  body[6]: ExpressionStatement[86,102]
    expression: LogicalExpression[86,101] operator="&&"
      left: BinaryExpression[86,93] operator="=="
        left: Identifier[86,87] name="x"
        right: Literal[89,93] raw="null"
      right: LogicalExpression[96,100] operator="||"
        left: Identifier[96,97] name="y"
        right: Identifier[99,100] name="z"
  body[7]: ExpressionStatement[102,115]
    expression: AssignmentExpression[102,114] operator="="
      left: Identifier[102,103] name="z"
      right: LogicalExpression[104,114] operator="&&"
        left: BinaryExpression[104,111] operator="=="
          left: Identifier[104,105] name="x"
          right: Literal[107,111] raw="null"
        right: Identifier[113,114] name="y"
  body[8]: ExpressionStatement[115,128]
    expression: LogicalExpression[115,127] operator="&&"
      left: BinaryExpression[115,124] operator="=="
        left: CallExpression[115,118]
          callee: Identifier[115,116] name="f"
        right: Literal[120,124] raw="null"
      right: Identifier[126,127] name="y"
  body[9]: ExpressionStatement[128,140]
    expression: LogicalExpression[128,139] operator="&&"
      left: BinaryExpression[128,135] operator="=="
        left: Identifier[128,129] name="x"
        right: Literal[131,135] raw="null"
      right: UnaryExpression[137,139] prefix operator="!"
        argument: Identifier[138,139] name="y"
  body[10]: ExpressionStatement[140,155]
    expression: LogicalExpression[140,154] operator="&&"
      left: BinaryExpression[140,147] operator="=="
        left: Identifier[140,141] name="x"
        right: Literal[143,147] raw="null"
      right: NewExpression[149,154]
        callee: Identifier[153,154] name="Y"
  body[11]: ExpressionStatement[155,167]
    expression: LogicalExpression[155,167] operator="&&"
      left: BinaryExpression[155,162] operator="=="
        left: Identifier[155,156] name="x"
        right: Literal[158,162] raw="null"
      right: BinaryExpression[164,167] operator="+"
        left: Identifier[164,165] name="a"
        right: Identifier[166,167] name="b"
```

## prints {"mode":"beautify"}: code

```
x == null && y;
x != null || y;
a == null && (a = b);
null == x && g();
o.y != null || (o = {}, o.y = 3);
x === null && y;
x == null && (y || z);
z = x == null && y;
f() == null && y;
x == null && !y;
x == null && new Y();
x == null && a + b;
```

## prints {"mode":"minify"}: code

```
x==null&&y;x!=null||y;a==null&&(a=b);null==x&&g();o.y!=null||(o={},o.y=3);x===null&&y;x==null&&(y||z);z=x==null&&y;f()==null&&y;x==null&&!y;x==null&&new Y;x==null&&a+b;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"ecma":2020}: code

```
x??y,x??y,a??(a=b),x??g(),o.y??(o={},o.y=3),x===null&&y,x==null&&(y||z),z=x==null&&y,f()==null&&y,x??y,x??new Y,x??a+b;
```

## prints {"mode":"copy"}: code

```
x==null&&y;x!=null||y;a==null&&(a=b);null==x&&g();o.y!=null||(o={},o.y=3);x===null&&y;x==null&&(y||z);z=x==null&&y;f()==null&&y;x==null&&!y;x==null&&new Y;x==null&&a+b
```
