## tokenizes: tokens

```
name[0,3] ([3,4] )[4,5] ;[5,6] name[6,9] ([9,10] )[10,11] ;[11,12] for[12,15] ([15,16] ;[16,17] name[17,18] </>/<=/>=[18,19] num[19,20] ;[20,21] )[21,22] name[22,23] ([23,24] )[24,25] ;[25,26] name[26,27] =[27,28] ([28,29] name[29,30] in[31,33] name[34,35] )[35,36] ;[36,37] for[37,40] ([40,41] ;[41,42] name[42,43] </>/<=/>=[43,44] num[44,45] ;[45,46] )[46,47] name[47,48] ([48,49] )[49,50] ;[50,51] name[51,52] =[52,53] num[53,54] ;[54,55] for[55,58] ([58,59] ;[59,60] num[60,61] ;[61,62] )[62,63] name[63,64] ([64,65] )[65,66] ;[66,67] name[67,68] =[68,69] num[69,70] ;[70,71] for[71,74] ([74,75] ;[75,76] name[76,77] </>/<=/>=[77,78] num[78,79] ;[79,80] )[80,81] name[81,82] ([82,83] )[83,84] ;[84,85] name[85,86] =[86,87] function[87,95] ([95,96] )[96,97] {[97,98] name[98,99] in[100,102] name[103,104] }[104,105] ;[105,106] for[106,109] ([109,110] ;[110,111] name[111,112] </>/<=/>=[112,113] num[113,114] ;[114,115] )[115,116] name[116,117] ([117,118] )[118,119] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: CallExpression[0,5]
      callee: Identifier[0,3] name="foo"
  body[1]: ExpressionStatement[6,12]
    expression: CallExpression[6,11]
      callee: Identifier[6,9] name="bar"
  body[2]: ForStatement[12,26]
    test: BinaryExpression[17,20] operator="<"
      left: Identifier[17,18] name="i"
      right: Literal[19,20] value=1 raw="1"
    body: ExpressionStatement[22,26]
      expression: CallExpression[22,25]
        callee: Identifier[22,23] name="g"
  body[3]: ExpressionStatement[26,37]
    expression: AssignmentExpression[26,36] operator="="
      left: Identifier[26,27] name="x"
      right: BinaryExpression[29,35] operator="in"
        left: Identifier[29,30] name="a"
        right: Identifier[34,35] name="b"
  body[4]: ForStatement[37,51]
    test: BinaryExpression[42,45] operator="<"
      left: Identifier[42,43] name="i"
      right: Literal[44,45] value=1 raw="1"
    body: ExpressionStatement[47,51]
      expression: CallExpression[47,50]
        callee: Identifier[47,48] name="g"
  body[5]: ExpressionStatement[51,55]
    expression: AssignmentExpression[51,54] operator="="
      left: Identifier[51,52] name="x"
      right: Literal[53,54] value=1 raw="1"
  body[6]: ForStatement[55,67]
    test: Literal[60,61] value=0 raw="0"
    body: ExpressionStatement[63,67]
      expression: CallExpression[63,66]
        callee: Identifier[63,64] name="g"
  body[7]: ExpressionStatement[67,71]
    expression: AssignmentExpression[67,70] operator="="
      left: Identifier[67,68] name="y"
      right: Literal[69,70] value=1 raw="1"
  body[8]: ForStatement[71,85]
    test: BinaryExpression[76,79] operator="<"
      left: Identifier[76,77] name="i"
      right: Literal[78,79] value=1 raw="1"
    body: ExpressionStatement[81,85]
      expression: CallExpression[81,84]
        callee: Identifier[81,82] name="g"
  body[9]: ExpressionStatement[85,106]
    expression: AssignmentExpression[85,105] operator="="
      left: Identifier[85,86] name="z"
      right: FunctionExpression[87,105]
        body: BlockStatement[97,105]
          body: ExpressionStatement[98,104]
            expression: BinaryExpression[98,104] operator="in"
              left: Identifier[98,99] name="a"
              right: Identifier[103,104] name="b"
  body[10]: ForStatement[106,119]
    test: BinaryExpression[111,114] operator="<"
      left: Identifier[111,112] name="i"
      right: Literal[113,114] value=1 raw="1"
    body: ExpressionStatement[116,119]
      expression: CallExpression[116,119]
        callee: Identifier[116,117] name="g"
```

## prints {"mode":"beautify"}: code

```
foo();
bar();
for (;i < 1;) g();
x = a in b;
for (;i < 1;) g();
x = 1;
for (;0;) g();
y = 1;
for (;i < 1;) g();
z =
  function() {
    a in b;
  };
for (;i < 1;) g();
```

## prints {"mode":"minify"}: code

```
foo();bar();for(;i<1;)g();x=a in b;for(;i<1;)g();x=1;for(;0;)g();y=1;for(;i<1;)g();z=function(){a in b};for(;i<1;)g();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(foo(),bar();i<1;)g();x=a in b;for(;i<1;)g();for(x=1,y=1;i<1;)g();for(z=function(){a in b};i<1;)g();
```

## prints {"mode":"copy"}: code

```
foo();bar();for(;i<1;)g();x=(a in b);for(;i<1;)g();x=1;for(;0;)g();y=1;for(;i<1;)g();z=function(){a in b};for(;i<1;)g()
```
