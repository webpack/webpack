## tokenizes: tokens

```
name[0,1] ([1,2] !/~[2,3] ([3,4] name[4,5] ==/!=/===/!==[5,7] name[7,8] ||[8,10] name[10,11] ==/!=/===/!==[11,13] name[13,14] )[14,15] )[15,16] ;[16,17] name[17,18] ([18,19] !/~[19,20] ([20,21] name[21,22] &&[22,24] name[24,25] )[25,26] )[26,27] ;[27,28] name[28,29] ([29,30] !/~[30,31] ([31,32] name[32,33] ==/!=/===/!==[33,35] name[35,36] ||[36,38] name[38,39] ([39,40] name[40,41] )[41,42] )[42,43] )[43,44] ;[44,45] name[45,46] ([46,47] !/~[47,48] ([48,49] name[49,50] &&[50,52] !/~[52,53] ([53,54] name[54,55] ||[55,57] name[57,58] )[58,59] )[59,60] )[60,61] ;[61,62] name[62,63] =[63,64] !/~[64,65] ([65,66] name[66,67] ==/!=/===/!==[67,69] name[69,70] ||[70,72] name[72,73] ==/!=/===/!==[73,75] name[75,76] )[76,77] &&[77,79] name[79,80] ;[80,81] name[81,82] =[82,83] !/~[83,84] ([84,85] name[85,86] ==/!=/===/!==[86,88] name[88,89] &&[89,91] name[91,92] ==/!=/===/!==[92,94] name[94,95] )[95,96] &&[96,98] name[98,99] ;[99,100] name[100,101] =[101,102] !/~[102,103] ([103,104] name[104,105] ==/!=/===/!==[105,107] name[107,108] &&[108,110] name[110,111] ==/!=/===/!==[111,113] name[113,114] )[114,115] ||[115,117] name[117,118] ;[118,119] name[119,120] =[120,121] name[121,122] ??[122,124] !/~[124,125] ([125,126] name[126,127] ==/!=/===/!==[127,129] name[129,130] ||[130,132] name[132,133] ==/!=/===/!==[133,135] name[135,136] )[136,137] ;[137,138] name[138,139] =[139,140] +/-[140,141] !/~[141,142] ([142,143] name[143,144] ==/!=/===/!==[144,146] name[146,147] ||[147,149] name[149,150] ==/!=/===/!==[150,152] name[152,153] )[153,154] ;[154,155] name[155,156] =[156,157] !/~[157,158] ([158,159] name[159,160] ==/!=/===/!==[160,162] name[162,163] ||[163,165] name[165,166] ==/!=/===/!==[166,168] name[168,169] )[169,170] ?[170,171] num[171,172] :[172,173] num[173,174] ;[174,175] name[175,176] =[176,177] !/~[177,178] ([178,179] name[179,180] ||[180,182] name[182,183] )[183,184] ?[184,185] name[185,186] :[186,187] name[187,188] ;[188,189] name[189,190] ([190,191] !/~[191,192] ([192,193] !/~[193,194] name[194,195] ||[195,197] name[197,198] )[198,199] )[199,200] ;[200,201] while[201,206] ([206,207] !/~[207,208] ([208,209] !/~[209,210] name[210,211] &&[211,213] !/~[213,214] name[214,215] )[215,216] )[216,217] name[217,218] ([218,219] )[219,220] ;[220,221] for[221,224] ([224,225] ;[225,226] !/~[226,227] ([227,228] name[228,229] ||[229,231] name[231,232] )[232,233] ;[233,234] )[234,235] name[235,236] ([236,237] )[237,238] ;[238,239] if[239,241] ([241,242] !/~[242,243] ([243,244] name[244,245] ==/!=/===/!==[245,247] name[247,248] ||[248,250] name[250,251] ==/!=/===/!==[251,253] name[253,254] )[254,255] )[255,256] throw[256,261] name[262,263] end=263
```

## parses: tree

```
Program[0,263] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: CallExpression[0,16]
      callee: Identifier[0,1] name="f"
      arguments: UnaryExpression[2,15] prefix operator="!"
        argument: LogicalExpression[4,14] operator="||"
          left: BinaryExpression[4,8] operator="=="
            left: Identifier[4,5] name="a"
            right: Identifier[7,8] name="b"
          right: BinaryExpression[10,14] operator="=="
            left: Identifier[10,11] name="c"
            right: Identifier[13,14] name="d"
  body[1]: ExpressionStatement[17,28]
    expression: CallExpression[17,27]
      callee: Identifier[17,18] name="f"
      arguments: UnaryExpression[19,26] prefix operator="!"
        argument: LogicalExpression[21,25] operator="&&"
          left: Identifier[21,22] name="a"
          right: Identifier[24,25] name="b"
  body[2]: ExpressionStatement[28,45]
    expression: CallExpression[28,44]
      callee: Identifier[28,29] name="f"
      arguments: UnaryExpression[30,43] prefix operator="!"
        argument: LogicalExpression[32,42] operator="||"
          left: BinaryExpression[32,36] operator="=="
            left: Identifier[32,33] name="a"
            right: Identifier[35,36] name="b"
          right: CallExpression[38,42]
            callee: Identifier[38,39] name="g"
            arguments: Identifier[40,41] name="c"
  body[3]: ExpressionStatement[45,62]
    expression: CallExpression[45,61]
      callee: Identifier[45,46] name="f"
      arguments: UnaryExpression[47,60] prefix operator="!"
        argument: LogicalExpression[49,59] operator="&&"
          left: Identifier[49,50] name="x"
          right: UnaryExpression[52,59] prefix operator="!"
            argument: LogicalExpression[54,58] operator="||"
              left: Identifier[54,55] name="a"
              right: Identifier[57,58] name="b"
  body[4]: ExpressionStatement[62,81]
    expression: AssignmentExpression[62,80] operator="="
      left: Identifier[62,63] name="x"
      right: LogicalExpression[64,80] operator="&&"
        left: UnaryExpression[64,77] prefix operator="!"
          argument: LogicalExpression[66,76] operator="||"
            left: BinaryExpression[66,70] operator="=="
              left: Identifier[66,67] name="a"
              right: Identifier[69,70] name="b"
            right: BinaryExpression[72,76] operator="=="
              left: Identifier[72,73] name="c"
              right: Identifier[75,76] name="d"
        right: Identifier[79,80] name="e"
  body[5]: ExpressionStatement[81,100]
    expression: AssignmentExpression[81,99] operator="="
      left: Identifier[81,82] name="x"
      right: LogicalExpression[83,99] operator="&&"
        left: UnaryExpression[83,96] prefix operator="!"
          argument: LogicalExpression[85,95] operator="&&"
            left: BinaryExpression[85,89] operator="=="
              left: Identifier[85,86] name="a"
              right: Identifier[88,89] name="b"
            right: BinaryExpression[91,95] operator="=="
              left: Identifier[91,92] name="c"
              right: Identifier[94,95] name="d"
        right: Identifier[98,99] name="e"
  body[6]: ExpressionStatement[100,119]
    expression: AssignmentExpression[100,118] operator="="
      left: Identifier[100,101] name="x"
      right: LogicalExpression[102,118] operator="||"
        left: UnaryExpression[102,115] prefix operator="!"
          argument: LogicalExpression[104,114] operator="&&"
            left: BinaryExpression[104,108] operator="=="
              left: Identifier[104,105] name="a"
              right: Identifier[107,108] name="b"
            right: BinaryExpression[110,114] operator="=="
              left: Identifier[110,111] name="c"
              right: Identifier[113,114] name="d"
        right: Identifier[117,118] name="e"
  body[7]: ExpressionStatement[119,138]
    expression: AssignmentExpression[119,137] operator="="
      left: Identifier[119,120] name="x"
      right: LogicalExpression[121,137] operator="??"
        left: Identifier[121,122] name="e"
        right: UnaryExpression[124,137] prefix operator="!"
          argument: LogicalExpression[126,136] operator="||"
            left: BinaryExpression[126,130] operator="=="
              left: Identifier[126,127] name="a"
              right: Identifier[129,130] name="b"
            right: BinaryExpression[132,136] operator="=="
              left: Identifier[132,133] name="c"
              right: Identifier[135,136] name="d"
  body[8]: ExpressionStatement[138,155]
    expression: AssignmentExpression[138,154] operator="="
      left: Identifier[138,139] name="x"
      right: UnaryExpression[140,154] prefix operator="-"
        argument: UnaryExpression[141,154] prefix operator="!"
          argument: LogicalExpression[143,153] operator="||"
            left: BinaryExpression[143,147] operator="=="
              left: Identifier[143,144] name="a"
              right: Identifier[146,147] name="b"
            right: BinaryExpression[149,153] operator="=="
              left: Identifier[149,150] name="c"
              right: Identifier[152,153] name="d"
  body[9]: ExpressionStatement[155,175]
    expression: AssignmentExpression[155,174] operator="="
      left: Identifier[155,156] name="x"
      right: ConditionalExpression[157,174]
        test: UnaryExpression[157,170] prefix operator="!"
          argument: LogicalExpression[159,169] operator="||"
            left: BinaryExpression[159,163] operator="=="
              left: Identifier[159,160] name="a"
              right: Identifier[162,163] name="b"
            right: BinaryExpression[165,169] operator="=="
              left: Identifier[165,166] name="c"
              right: Identifier[168,169] name="d"
        consequent: Literal[171,172] value=1 raw="1"
        alternate: Literal[173,174] value=2 raw="2"
  body[10]: ExpressionStatement[175,189]
    expression: AssignmentExpression[175,188] operator="="
      left: Identifier[175,176] name="x"
      right: ConditionalExpression[177,188]
        test: UnaryExpression[177,184] prefix operator="!"
          argument: LogicalExpression[179,183] operator="||"
            left: Identifier[179,180] name="a"
            right: Identifier[182,183] name="b"
        consequent: Identifier[185,186] name="c"
        alternate: Identifier[187,188] name="d"
  body[11]: ExpressionStatement[189,201]
    expression: CallExpression[189,200]
      callee: Identifier[189,190] name="f"
      arguments: UnaryExpression[191,199] prefix operator="!"
        argument: LogicalExpression[193,198] operator="||"
          left: UnaryExpression[193,195] prefix operator="!"
            argument: Identifier[194,195] name="a"
          right: Identifier[197,198] name="b"
  body[12]: WhileStatement[201,221]
    test: UnaryExpression[207,216] prefix operator="!"
      argument: LogicalExpression[209,215] operator="&&"
        left: UnaryExpression[209,211] prefix operator="!"
          argument: Identifier[210,211] name="x"
        right: UnaryExpression[213,215] prefix operator="!"
          argument: Identifier[214,215] name="y"
    body: ExpressionStatement[217,221]
      expression: CallExpression[217,220]
        callee: Identifier[217,218] name="g"
  body[13]: ForStatement[221,239]
    test: UnaryExpression[226,233] prefix operator="!"
      argument: LogicalExpression[228,232] operator="||"
        left: Identifier[228,229] name="a"
        right: Identifier[231,232] name="b"
    body: ExpressionStatement[235,239]
      expression: CallExpression[235,238]
        callee: Identifier[235,236] name="g"
  body[14]: IfStatement[239,263]
    test: UnaryExpression[242,255] prefix operator="!"
      argument: LogicalExpression[244,254] operator="||"
        left: BinaryExpression[244,248] operator="=="
          left: Identifier[244,245] name="a"
          right: Identifier[247,248] name="b"
        right: BinaryExpression[250,254] operator="=="
          left: Identifier[250,251] name="c"
          right: Identifier[253,254] name="d"
    consequent: ThrowStatement[256,263]
      argument: Identifier[262,263] name="x"
```

## prints {"mode":"beautify"}: code

```
f(!(a == b || c == d));
f(!(a && b));
f(!(a == b || g(c)));
f(!(x && !(a || b)));
x = !(a == b || c == d) && e;
x = !(a == b && c == d) && e;
x = !(a == b && c == d) || e;
x = e ?? !(a == b || c == d);
x = -!(a == b || c == d);
x = !(a == b || c == d) ? 1 : 2;
x = !(a || b) ? c : d;
f(!(!a || b));
while (!(!x && !y)) g();
for (;!(a || b);) g();
if (!(a == b || c == d)) throw x;
```

## prints {"mode":"minify"}: code

```
f(!(a==b||c==d));f(!(a&&b));f(!(a==b||g(c)));f(!(x&&!(a||b)));x=!(a==b||c==d)&&e;x=!(a==b&&c==d)&&e;x=!(a==b&&c==d)||e;x=e??!(a==b||c==d);x=-!(a==b||c==d);x=!(a==b||c==d)?1:2;x=!(a||b)?c:d;f(!(!a||b));while(!(!x&&!y))g();for(;!(a||b);)g();if(!(a==b||c==d))throw x;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(f(a!=b&&c!=d),f(!a||!b),f(a!=b&&!g(c)),f(!(x&&!a&&!b)),x=a!=b&&c!=d&&e,x=(a!=b||c!=d)&&e,x=a!=b||c!=d||e,x=e??!(a==b||c==d),x=-(a!=b&&c!=d),x=a!=b&&c!=d?1:2,x=a||b?d:c,f(!(!a||b));x||y;)g();for(;!a&&!b;)g();if(a!=b&&c!=d)throw x;
```

## prints {"mode":"copy"}: code

```
f(!(a==b||c==d));f(!(a&&b));f(!(a==b||g(c)));f(!(x&&!(a||b)));x=!(a==b||c==d)&&e;x=!(a==b&&c==d)&&e;x=!(a==b&&c==d)||e;x=e??!(a==b||c==d);x=-!(a==b||c==d);x=!(a==b||c==d)?1:2;x=!(a||b)?c:d;f(!(!a||b));while(!(!x&&!y))g();for(;!(a||b);)g();if(!(a==b||c==d))throw x
```
