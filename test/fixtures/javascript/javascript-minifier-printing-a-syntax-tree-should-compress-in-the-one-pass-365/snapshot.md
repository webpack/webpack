## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] name[18,19] .[19,20] name[20,24] =[24,25] name[25,26] .[26,27] name[27,31] +/-[31,32] ([32,33] name[33,34] +/-[34,35] num[35,36] )[36,37] ;[37,38] name[38,39] =[39,40] name[40,41] *[41,42] ([42,43] name[43,44] +/-[44,45] name[45,46] )[46,47] ;[47,48] name[48,49] =[49,50] name[50,51] +/-[51,52] ([52,53] name[53,54] ?[54,55] num[55,56] :[56,57] num[57,58] )[58,59] ;[59,60] name[60,61] =[61,62] name[62,63] +/-[63,64] ([64,65] name[65,66] =[66,67] num[67,68] )[68,69] ;[69,70] name[70,71] =[71,72] name[72,73] |[73,74] ([74,75] name[75,76] ||[76,78] name[78,79] )[79,80] ;[80,81] name[81,82] =[82,83] name[83,84] +/-[84,85] ([85,86] name[86,87] *[87,88] name[88,89] )[89,90] ;[90,91] name[91,92] =[92,93] name[93,94] +/-[94,95] ([95,96] name[96,97] ,[97,98] name[98,99] )[99,100] ;[100,101] name[101,102] =[102,103] name[103,104] +/-[104,105] ([105,106] name[106,107] ||[107,109] name[109,110] )[110,111] ([111,112] num[112,113] )[113,114] ;[114,115] name[115,116] =[116,117] name[117,118] +/-[118,119] comment[119,124|121,122|119,121]/* ([124,125] name[125,126] +/-[126,127] name[127,128] )[128,129] ;[129,130] name[130,131] ([131,132] name[132,133] )[133,134] }[134,135] function[135,143] *[143,144] name[144,145] ([145,146] name[146,147] )[147,148] {[148,149] name[149,150] =[150,151] name[151,152] +/-[152,153] ([153,154] name[154,159] )[159,160] ;[160,161] name[161,162] ([162,163] name[163,164] )[164,165] }[165,166] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
  body[0]: FunctionDeclaration[0,135]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[13,14] name="t"
    params[2]: Identifier[15,16] name="x"
    body: BlockStatement[17,135]
      body[0]: ExpressionStatement[18,38]
        expression: AssignmentExpression[18,37] operator="="
          left: MemberExpression[18,24]
            object: Identifier[18,19] name="e"
            property: Identifier[20,24] name="name"
          right: BinaryExpression[25,37] operator="+"
            left: MemberExpression[25,31]
              object: Identifier[25,26] name="e"
              property: Identifier[27,31] name="name"
            right: BinaryExpression[33,36] operator="-"
              left: Identifier[33,34] name="t"
              right: Literal[35,36] value=1 raw="1"
      body[1]: ExpressionStatement[38,48]
        expression: AssignmentExpression[38,47] operator="="
          left: Identifier[38,39] name="x"
          right: BinaryExpression[40,47] operator="*"
            left: Identifier[40,41] name="x"
            right: BinaryExpression[43,46] operator="+"
              left: Identifier[43,44] name="a"
              right: Identifier[45,46] name="b"
      body[2]: ExpressionStatement[48,60]
        expression: AssignmentExpression[48,59] operator="="
          left: Identifier[48,49] name="x"
          right: BinaryExpression[50,59] operator="+"
            left: Identifier[50,51] name="x"
            right: ConditionalExpression[53,58]
              test: Identifier[53,54] name="c"
              consequent: Literal[55,56] value=1 raw="1"
              alternate: Literal[57,58] value=2 raw="2"
      body[3]: ExpressionStatement[60,70]
        expression: AssignmentExpression[60,69] operator="="
          left: Identifier[60,61] name="x"
          right: BinaryExpression[62,69] operator="+"
            left: Identifier[62,63] name="x"
            right: AssignmentExpression[65,68] operator="="
              left: Identifier[65,66] name="y"
              right: Literal[67,68] value=2 raw="2"
      body[4]: ExpressionStatement[70,81]
        expression: AssignmentExpression[70,80] operator="="
          left: Identifier[70,71] name="x"
          right: BinaryExpression[72,80] operator="|"
            left: Identifier[72,73] name="x"
            right: LogicalExpression[75,79] operator="||"
              left: Identifier[75,76] name="a"
              right: Identifier[78,79] name="b"
      body[5]: ExpressionStatement[81,91]
        expression: AssignmentExpression[81,90] operator="="
          left: Identifier[81,82] name="x"
          right: BinaryExpression[83,90] operator="+"
            left: Identifier[83,84] name="x"
            right: BinaryExpression[86,89] operator="*"
              left: Identifier[86,87] name="a"
              right: Identifier[88,89] name="b"
      body[6]: ExpressionStatement[91,101]
        expression: AssignmentExpression[91,100] operator="="
          left: Identifier[91,92] name="x"
          right: BinaryExpression[93,100] operator="+"
            left: Identifier[93,94] name="x"
            right: SequenceExpression[96,99]
              expressions[0]: Identifier[96,97] name="a"
              expressions[1]: Identifier[98,99] name="b"
      body[7]: ExpressionStatement[101,115]
        expression: AssignmentExpression[101,114] operator="="
          left: Identifier[101,102] name="x"
          right: BinaryExpression[103,114] operator="+"
            left: Identifier[103,104] name="x"
            right: CallExpression[105,114]
              callee: LogicalExpression[106,110] operator="||"
                left: Identifier[106,107] name="f"
                right: Identifier[109,110] name="g"
              arguments: Literal[112,113] value=1 raw="1"
      body[8]: ExpressionStatement[115,130]
        expression: AssignmentExpression[115,129] operator="="
          left: Identifier[115,116] name="x"
          right: BinaryExpression[117,129] operator="+"
            left: Identifier[117,118] name="x"
            right: BinaryExpression[125,128] operator="-"
              left: Identifier[125,126] name="a"
              right: Identifier[127,128] name="b"
      body[9]: ExpressionStatement[130,134]
        expression: CallExpression[130,134]
          callee: Identifier[130,131] name="h"
          arguments: Identifier[132,133] name="x"
  body[1]: FunctionDeclaration[135,166] generator
    id: Identifier[144,145] name="g"
    params: Identifier[146,147] name="x"
    body: BlockStatement[148,166]
      body[0]: ExpressionStatement[149,161]
        expression: AssignmentExpression[149,160] operator="="
          left: Identifier[149,150] name="x"
          right: BinaryExpression[151,160] operator="+"
            left: Identifier[151,152] name="x"
            right: YieldExpression[154,159]
      body[1]: ExpressionStatement[161,165]
        expression: CallExpression[161,165]
          callee: Identifier[161,162] name="h"
          arguments: Identifier[163,164] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(e, t, x) {
  e.name = e.name + (t - 1);
  x = x * (a + b);
  x = x + (c ? 1 : 2);
  x = x + (y = 2);
  x = x | (a || b);
  x = x + a * b;
  x = x + (a, b);
  x = x + (f || g)(1);
  x = x + (a - b);
  h(x);
}
function* g(x) {
  x = x + (yield);
  h(x);
}
```

## prints {"mode":"minify"}: code

```
function f(e,t,x){e.name=e.name+(t-1);x=x*(a+b);x=x+(c?1:2);x=x+(y=2);x=x|(a||b);x=x+a*b;x=x+(a,b);x=x+(f||g)(1);x=x+(a-b);h(x)}function*g(x){x=x+(yield);h(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x,e,n){x.name+=e-1,n*=a+b,n+=c?1:2,n+=y=2,n|=a||b,n+=a*b,n+=(a,b),n+=(f||g)(1),h(n+=a-b)}function*g(x){x+=yield,h(x)}
```

## prints {"mode":"copy"}: code

```
function f(e,t,x){e.name=e.name+(t-1);x=x*(a+b);x=x+(c?1:2);x=x+(y=2);x=x|(a||b);x=x+(a*b);x=x+(a,b);x=x+(f||g)(1);x=x+/*k*/(a-b);h(x)}function*g(x){x=x+(yield);h(x)}
```
