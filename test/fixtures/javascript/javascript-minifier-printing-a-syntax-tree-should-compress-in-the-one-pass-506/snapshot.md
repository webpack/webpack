## tokenizes: tokens

```
name[0,1] =[1,2] !/~[2,3] ([3,4] name[4,5] ==/!=/===/!==[5,7] name[7,8] )[8,9] ;[9,10] if[10,12] ([12,13] !/~[13,14] ([14,15] name[15,16] ==/!=/===/!==[16,18] name[18,19] )[19,20] )[20,21] name[21,22] ([22,23] )[23,24] ;[24,25] name[25,26] =[26,27] !/~[27,28] ([28,29] name[29,30] </>/<=/>=[30,31] name[31,32] )[32,33] ;[33,34] name[34,35] =[35,36] !/~[36,37] ([37,38] name[38,39] ==/!=/===/!==[39,41] name[41,42] )[42,43] +/-[43,44] num[44,45] ;[45,46] name[46,47] ([47,48] !/~[48,49] ([49,50] name[50,51] ==/!=/===/!==[51,54] name[54,55] )[55,56] ,[56,57] [[57,58] !/~[58,59] ([59,60] name[60,61] ==/!=/===/!==[61,63] name[63,64] )[64,65] ][65,66] ,[66,67] +/-[67,68] !/~[68,69] ([69,70] name[70,71] ==/!=/===/!==[71,73] name[73,74] )[74,75] )[75,76] ;[76,77] name[77,78] =[78,79] !/~[79,80] ([80,81] name[81,82] ==/!=/===/!==[82,84] name[84,85] )[85,86] &&[86,88] name[88,89] ;[89,90] name[90,91] =[91,92] !/~[92,93] ([93,94] name[94,95] ==/!=/===/!==[95,97] name[97,98] )[98,99] ?[99,100] num[100,101] :[101,102] num[102,103] ;[103,104] name[104,105] =[105,106] name[106,107] ?[107,108] !/~[108,109] ([109,110] name[110,111] ==/!=/===/!==[111,113] name[113,114] )[114,115] :[115,116] !/~[116,117] ([117,118] name[118,119] ==/!=/===/!==[119,122] name[122,123] )[123,124] ;[124,125] name[125,126] =[126,127] ([127,128] )[128,129] =>[129,131] !/~[131,132] ([132,133] name[133,134] ==/!=/===/!==[134,136] name[136,137] )[137,138] ;[138,139] name[139,140] =[140,141] {[141,142] name[142,143] :[143,144] !/~[144,145] ([145,146] name[146,147] ==/!=/===/!==[147,149] name[149,150] )[150,151] }[151,152] ;[152,153] name[153,154] =[154,155] `[155,156] template[156,156] ${[156,158] !/~[158,159] ([159,160] name[160,161] ==/!=/===/!==[161,163] name[163,164] )[164,165] }[165,166] template[166,166] `[166,167] ;[167,168] throw[168,173] !/~[173,174] ([174,175] name[175,176] ==/!=/===/!==[176,178] name[178,179] )[179,180] end=180
```

## parses: tree

```
Program[0,180] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[2,9] prefix operator="!"
        argument: BinaryExpression[4,8] operator="=="
          left: Identifier[4,5] name="a"
          right: Identifier[7,8] name="b"
  body[1]: IfStatement[10,25]
    test: UnaryExpression[13,20] prefix operator="!"
      argument: BinaryExpression[15,19] operator="!="
        left: Identifier[15,16] name="a"
        right: Identifier[18,19] name="b"
    consequent: ExpressionStatement[21,25]
      expression: CallExpression[21,24]
        callee: Identifier[21,22] name="f"
  body[2]: ExpressionStatement[25,34]
    expression: AssignmentExpression[25,33] operator="="
      left: Identifier[25,26] name="x"
      right: UnaryExpression[27,33] prefix operator="!"
        argument: BinaryExpression[29,32] operator="<"
          left: Identifier[29,30] name="a"
          right: Identifier[31,32] name="b"
  body[3]: ExpressionStatement[34,46]
    expression: AssignmentExpression[34,45] operator="="
      left: Identifier[34,35] name="x"
      right: BinaryExpression[36,45] operator="+"
        left: UnaryExpression[36,43] prefix operator="!"
          argument: BinaryExpression[38,42] operator="=="
            left: Identifier[38,39] name="a"
            right: Identifier[41,42] name="b"
        right: Literal[44,45] value=1 raw="1"
  body[4]: ExpressionStatement[46,77]
    expression: CallExpression[46,76]
      callee: Identifier[46,47] name="f"
      arguments[0]: UnaryExpression[48,56] prefix operator="!"
        argument: BinaryExpression[50,55] operator="!=="
          left: Identifier[50,51] name="a"
          right: Identifier[54,55] name="b"
      arguments[1]: ArrayExpression[57,66]
        elements: UnaryExpression[58,65] prefix operator="!"
          argument: BinaryExpression[60,64] operator="=="
            left: Identifier[60,61] name="a"
            right: Identifier[63,64] name="b"
      arguments[2]: UnaryExpression[67,75] prefix operator="-"
        argument: UnaryExpression[68,75] prefix operator="!"
          argument: BinaryExpression[70,74] operator="=="
            left: Identifier[70,71] name="a"
            right: Identifier[73,74] name="b"
  body[5]: ExpressionStatement[77,90]
    expression: AssignmentExpression[77,89] operator="="
      left: Identifier[77,78] name="x"
      right: LogicalExpression[79,89] operator="&&"
        left: UnaryExpression[79,86] prefix operator="!"
          argument: BinaryExpression[81,85] operator="=="
            left: Identifier[81,82] name="a"
            right: Identifier[84,85] name="b"
        right: Identifier[88,89] name="c"
  body[6]: ExpressionStatement[90,104]
    expression: AssignmentExpression[90,103] operator="="
      left: Identifier[90,91] name="x"
      right: ConditionalExpression[92,103]
        test: UnaryExpression[92,99] prefix operator="!"
          argument: BinaryExpression[94,98] operator="=="
            left: Identifier[94,95] name="a"
            right: Identifier[97,98] name="b"
        consequent: Literal[100,101] value=1 raw="1"
        alternate: Literal[102,103] value=2 raw="2"
  body[7]: ExpressionStatement[104,125]
    expression: AssignmentExpression[104,124] operator="="
      left: Identifier[104,105] name="x"
      right: ConditionalExpression[106,124]
        test: Identifier[106,107] name="c"
        consequent: UnaryExpression[108,115] prefix operator="!"
          argument: BinaryExpression[110,114] operator="=="
            left: Identifier[110,111] name="a"
            right: Identifier[113,114] name="b"
        alternate: UnaryExpression[116,124] prefix operator="!"
          argument: BinaryExpression[118,123] operator="==="
            left: Identifier[118,119] name="d"
            right: Identifier[122,123] name="e"
  body[8]: ExpressionStatement[125,139]
    expression: AssignmentExpression[125,138] operator="="
      left: Identifier[125,126] name="x"
      right: ArrowFunctionExpression[127,138] expression
        body: UnaryExpression[131,138] prefix operator="!"
          argument: BinaryExpression[133,137] operator="=="
            left: Identifier[133,134] name="a"
            right: Identifier[136,137] name="b"
  body[9]: ExpressionStatement[139,153]
    expression: AssignmentExpression[139,152] operator="="
      left: Identifier[139,140] name="x"
      right: ObjectExpression[141,152]
        properties: Property[142,151] kind="init"
          key: Identifier[142,143] name="k"
          value: UnaryExpression[144,151] prefix operator="!"
            argument: BinaryExpression[146,150] operator="=="
              left: Identifier[146,147] name="a"
              right: Identifier[149,150] name="b"
  body[10]: ExpressionStatement[153,168]
    expression: AssignmentExpression[153,167] operator="="
      left: Identifier[153,154] name="x"
      right: TemplateLiteral[155,167]
        quasis[0]: TemplateElement[156,156] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[166,166] value={"raw":"","cooked":""} tail
        expressions: UnaryExpression[158,165] prefix operator="!"
          argument: BinaryExpression[160,164] operator="=="
            left: Identifier[160,161] name="a"
            right: Identifier[163,164] name="b"
  body[11]: ThrowStatement[168,180]
    argument: UnaryExpression[173,180] prefix operator="!"
      argument: BinaryExpression[175,179] operator="=="
        left: Identifier[175,176] name="a"
        right: Identifier[178,179] name="b"
```

## prints {"mode":"beautify"}: code

```
x = !(a == b);
if (!(a != b)) f();
x = !(a < b);
x = !(a == b) + 1;
f(!(a !== b), [!(a == b)], -!(a == b));
x = !(a == b) && c;
x = !(a == b) ? 1 : 2;
x = c ? !(a == b) : !(d === e);
x = () => !(a == b);
x = { k: !(a == b) };
x = `${!(a == b)}`;
throw !(a == b);
```

## prints {"mode":"minify"}: code

```
x=!(a==b);if(!(a!=b))f();x=!(a<b);x=!(a==b)+1;f(!(a!==b),[!(a==b)],-!(a==b));x=!(a==b)&&c;x=!(a==b)?1:2;x=c?!(a==b):!(d===e);x=()=>!(a==b);x={k:!(a==b)};x=`${!(a==b)}`;throw!(a==b);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=a!=b,a==b&&f(),x=!(a<b),x=!(a==b)+1,f(a===b,[a!=b],-!(a==b)),x=a!=b&&c,x=a==b?2:1,x=c?a!=b:d!==e,x=()=>a!=b,x={k:a!=b},x=`${a!=b}`;throw a!=b;
```

## prints {"mode":"copy"}: code

```
x=!(a==b);if(!(a!=b))f();x=!(a<b);x=!(a==b)+1;f(!(a!==b),[!(a==b)],-!(a==b));x=!(a==b)&&c;x=!(a==b)?1:2;x=c?!(a==b):!(d===e);x=()=>!(a==b);x={k:!(a==b)};x=`${!(a==b)}`;throw!(a==b)
```
