## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] name[18,19] ?[19,20] name[20,21] =[21,22] num[22,23] :[23,24] name[24,25] =[25,26] num[26,27] ;[27,28] name[28,29] =[29,30] name[30,31] ?[31,32] name[32,33] =[33,34] num[34,35] :[35,36] name[36,37] =[37,38] num[38,39] ;[39,40] name[40,41] ?[41,42] name[42,43] =[43,44] num[44,45] :[45,46] name[46,47] =[47,48] num[48,49] ;[49,50] name[50,51] ?[51,52] name[52,53] .[53,54] name[54,55] =[55,56] num[56,57] :[57,58] name[58,59] .[59,60] name[60,61] =[61,62] num[62,63] ;[63,64] name[64,65] ?[65,66] name[66,67] .[67,68] name[68,69] =[69,70] num[70,71] :[71,72] name[72,73] .[73,74] name[74,75] =[75,76] num[76,77] ;[77,78] name[78,79] ?[79,80] name[80,81] _=[81,83] num[83,84] :[84,85] name[85,86] _=[86,88] num[88,89] ;[89,90] name[90,91] ?[91,92] name[92,93] _=[93,95] num[95,96] :[96,97] name[97,98] _=[98,100] num[100,101] ;[101,102] name[102,103] ?[103,104] name[104,105] _=[105,107] num[107,108] :[108,109] name[109,110] _=[110,112] num[112,113] ;[113,114] name[114,115] ?[115,116] name[116,117] .[117,118] name[118,119] _=[119,121] num[121,122] :[122,123] name[123,124] .[124,125] name[125,126] _=[126,128] num[128,129] }[129,130] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body: FunctionDeclaration[0,130]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="t"
    params[2]: Identifier[15,16] name="a"
    body: BlockStatement[17,130]
      body[0]: ExpressionStatement[18,28]
        expression: ConditionalExpression[18,27]
          test: Identifier[18,19] name="x"
          consequent: AssignmentExpression[20,23] operator="="
            left: Identifier[20,21] name="y"
            right: Literal[22,23] value=3 raw="3"
          alternate: AssignmentExpression[24,27] operator="="
            left: Identifier[24,25] name="y"
            right: Literal[26,27] value=4 raw="4"
      body[1]: ExpressionStatement[28,40]
        expression: AssignmentExpression[28,39] operator="="
          left: Identifier[28,29] name="z"
          right: ConditionalExpression[30,39]
            test: Identifier[30,31] name="x"
            consequent: AssignmentExpression[32,35] operator="="
              left: Identifier[32,33] name="b"
              right: Literal[34,35] value=1 raw="1"
            alternate: AssignmentExpression[36,39] operator="="
              left: Identifier[36,37] name="b"
              right: Literal[38,39] value=2 raw="2"
      body[2]: ExpressionStatement[40,50]
        expression: ConditionalExpression[40,49]
          test: Identifier[40,41] name="x"
          consequent: AssignmentExpression[42,45] operator="="
            left: Identifier[42,43] name="b"
            right: Literal[44,45] value=1 raw="1"
          alternate: AssignmentExpression[46,49] operator="="
            left: Identifier[46,47] name="c"
            right: Literal[48,49] value=2 raw="2"
      body[3]: ExpressionStatement[50,64]
        expression: ConditionalExpression[50,63]
          test: Identifier[50,51] name="t"
          consequent: AssignmentExpression[52,57] operator="="
            left: MemberExpression[52,55]
              object: Identifier[52,53] name="o"
              property: Identifier[54,55] name="b"
            right: Literal[56,57] value=1 raw="1"
          alternate: AssignmentExpression[58,63] operator="="
            left: MemberExpression[58,61]
              object: Identifier[58,59] name="o"
              property: Identifier[60,61] name="b"
            right: Literal[62,63] value=2 raw="2"
      body[4]: ExpressionStatement[64,78]
        expression: ConditionalExpression[64,77]
          test: Identifier[64,65] name="x"
          consequent: AssignmentExpression[66,71] operator="="
            left: MemberExpression[66,69]
              object: Identifier[66,67] name="o"
              property: Identifier[68,69] name="b"
            right: Literal[70,71] value=1 raw="1"
          alternate: AssignmentExpression[72,77] operator="="
            left: MemberExpression[72,75]
              object: Identifier[72,73] name="o"
              property: Identifier[74,75] name="b"
            right: Literal[76,77] value=2 raw="2"
      body[5]: ExpressionStatement[78,90]
        expression: ConditionalExpression[78,89]
          test: Identifier[78,79] name="t"
          consequent: AssignmentExpression[80,84] operator="+="
            left: Identifier[80,81] name="a"
            right: Literal[83,84] value=1 raw="1"
          alternate: AssignmentExpression[85,89] operator="+="
            left: Identifier[85,86] name="a"
            right: Literal[88,89] value=2 raw="2"
      body[6]: ExpressionStatement[90,102]
        expression: ConditionalExpression[90,101]
          test: Identifier[90,91] name="x"
          consequent: AssignmentExpression[92,96] operator="+="
            left: Identifier[92,93] name="a"
            right: Literal[95,96] value=1 raw="1"
          alternate: AssignmentExpression[97,101] operator="+="
            left: Identifier[97,98] name="a"
            right: Literal[100,101] value=2 raw="2"
      body[7]: ExpressionStatement[102,114]
        expression: ConditionalExpression[102,113]
          test: Identifier[102,103] name="t"
          consequent: AssignmentExpression[104,108] operator="+="
            left: Identifier[104,105] name="b"
            right: Literal[107,108] value=1 raw="1"
          alternate: AssignmentExpression[109,113] operator="+="
            left: Identifier[109,110] name="b"
            right: Literal[112,113] value=2 raw="2"
      body[8]: ExpressionStatement[114,129]
        expression: ConditionalExpression[114,129]
          test: Identifier[114,115] name="t"
          consequent: AssignmentExpression[116,122] operator="+="
            left: MemberExpression[116,119]
              object: Identifier[116,117] name="o"
              property: Identifier[118,119] name="b"
            right: Literal[121,122] value=1 raw="1"
          alternate: AssignmentExpression[123,129] operator="+="
            left: MemberExpression[123,126]
              object: Identifier[123,124] name="o"
              property: Identifier[125,126] name="b"
            right: Literal[128,129] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(o, t, a) {
  x ? y = 3 : y = 4;
  z = x ? b = 1 : b = 2;
  x ? b = 1 : c = 2;
  t ? o.b = 1 : o.b = 2;
  x ? o.b = 1 : o.b = 2;
  t ? a += 1 : a += 2;
  x ? a += 1 : a += 2;
  t ? b += 1 : b += 2;
  t ? o.b += 1 : o.b += 2;
}
```

## prints {"mode":"minify"}: code

```
function f(o,t,a){x?y=3:y=4;z=x?b=1:b=2;x?b=1:c=2;t?o.b=1:o.b=2;x?o.b=1:o.b=2;t?a+=1:a+=2;x?a+=1:a+=2;t?b+=1:b+=2;t?o.b+=1:o.b+=2}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o,t,a){y=x?3:4,z=b=x?1:2,x?b=1:c=2,o.b=t?1:2,x?o.b=1:o.b=2,a+=t?1:2,x?a+=1:a+=2,t?b+=1:b+=2,t?o.b+=1:o.b+=2}
```

## prints {"mode":"copy"}: code

```
function f(o,t,a){x?y=3:y=4;z=x?b=1:b=2;x?b=1:c=2;t?o.b=1:o.b=2;x?o.b=1:o.b=2;t?a+=1:a+=2;x?a+=1:a+=2;t?b+=1:b+=2;t?o.b+=1:o.b+=2}
```
