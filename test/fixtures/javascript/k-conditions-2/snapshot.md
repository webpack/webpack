## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] name[3,4] &[5,6] num[7,8] )[8,9] ==/!=/===/!==[10,12] num[13,14] )[14,15] ;[15,16] name[17,18] ([18,19] ([19,20] name[20,21] |[22,23] name[24,25] )[25,26] ==/!=/===/!==[27,30] num[31,32] )[32,33] ;[33,34] name[35,36] ([36,37] !/~[37,38] name[38,39] ==/!=/===/!==[40,42] num[43,44] )[44,45] ;[45,46] name[47,48] ([48,49] name[49,50] <</>>/>>>[51,53] num[54,55] ==/!=/===/!==[56,58] num[59,60] )[60,61] ;[61,62] name[63,64] =[65,66] name[67,68] +/-[69,70] ([71,72] ([72,73] name[73,74] &[75,76] num[77,78] )[78,79] ==/!=/===/!==[80,82] num[83,84] )[84,85] ;[85,86] name[87,88] =[89,90] name[91,92] ?[93,94] ([95,96] name[96,97] &[98,99] num[100,101] )[101,102] ==/!=/===/!==[103,105] num[106,107] :[108,109] ([110,111] name[111,112] &[113,114] num[115,116] )[116,117] ==/!=/===/!==[118,120] num[121,122] ;[122,123] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: CallExpression[0,15]
      callee: Identifier[0,1] name="f"
      arguments: BinaryExpression[2,14] operator="!="
        left: BinaryExpression[3,8] operator="&"
          left: Identifier[3,4] name="a"
          right: Literal[7,8] value=1 raw="1"
        right: Literal[13,14] value=0 raw="0"
  body[1]: ExpressionStatement[17,34]
    expression: CallExpression[17,33]
      callee: Identifier[17,18] name="f"
      arguments: BinaryExpression[19,32] operator="!=="
        left: BinaryExpression[20,25] operator="|"
          left: Identifier[20,21] name="a"
          right: Identifier[24,25] name="b"
        right: Literal[31,32] value=0 raw="0"
  body[2]: ExpressionStatement[35,46]
    expression: CallExpression[35,45]
      callee: Identifier[35,36] name="f"
      arguments: BinaryExpression[37,44] operator="!="
        left: UnaryExpression[37,39] prefix operator="~"
          argument: Identifier[38,39] name="a"
        right: Literal[43,44] value=0 raw="0"
  body[3]: ExpressionStatement[47,62]
    expression: CallExpression[47,61]
      callee: Identifier[47,48] name="f"
      arguments: BinaryExpression[49,60] operator="!="
        left: BinaryExpression[49,55] operator="<<"
          left: Identifier[49,50] name="a"
          right: Literal[54,55] value=1 raw="1"
        right: Literal[59,60] value=0 raw="0"
  body[4]: ExpressionStatement[63,86]
    expression: AssignmentExpression[63,85] operator="="
      left: Identifier[63,64] name="x"
      right: BinaryExpression[67,85] operator="+"
        left: Identifier[67,68] name="y"
        right: BinaryExpression[72,84] operator="!="
          left: BinaryExpression[73,78] operator="&"
            left: Identifier[73,74] name="a"
            right: Literal[77,78] value=1 raw="1"
          right: Literal[83,84] value=0 raw="0"
  body[5]: ExpressionStatement[87,123]
    expression: AssignmentExpression[87,122] operator="="
      left: Identifier[87,88] name="x"
      right: ConditionalExpression[91,122]
        test: Identifier[91,92] name="c"
        consequent: BinaryExpression[95,107] operator="!="
          left: BinaryExpression[96,101] operator="&"
            left: Identifier[96,97] name="a"
            right: Literal[100,101] value=1 raw="1"
          right: Literal[106,107] value=0 raw="0"
        alternate: BinaryExpression[110,122] operator="!="
          left: BinaryExpression[111,116] operator="&"
            left: Identifier[111,112] name="b"
            right: Literal[115,116] value=1 raw="1"
          right: Literal[121,122] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
f((a & 1) != 0);
f((a | b) !== 0);
f(~a != 0);
f(a << 1 != 0);
x = y + ((a & 1) != 0);
x = c ? (a & 1) != 0 : (b & 1) != 0;
```

## prints {"mode":"minify"}: code

```
f((a&1)!=0);f((a|b)!==0);f(~a!=0);f(a<<1!=0);x=y+((a&1)!=0);x=c?(a&1)!=0:(b&1)!=0;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(!!(a&1)),f((a|b)!==0),f(!!~a),f(a<<1!=0),x=y+((a&1)!=0),x=c?(a&1)!=0:(b&1)!=0;
```

## prints {"mode":"copy"}: code

```
f((a & 1) != 0);
f((a | b) !== 0);
f(~a != 0);
f(a << 1 != 0);
x = y + ((a & 1) != 0);
x = c ? (a & 1) != 0 : (b & 1) != 0;

```
