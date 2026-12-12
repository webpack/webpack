## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] =[15,16] name[16,17] ==/!=/===/!==[17,19] null[19,23] ?[23,24] name[24,25] :[25,26] name[26,27] ;[27,28] name[28,29] =[29,30] name[30,31] ==/!=/===/!==[31,33] null[33,37] ?[37,38] name[38,39] :[39,40] name[40,41] ;[41,42] name[42,43] =[43,44] name[44,45] ==/!=/===/!==[45,47] null[47,51] ?[51,52] name[52,53] .[53,54] name[54,55] .[55,56] name[56,57] [[57,58] name[58,59] ][59,60] ([60,61] name[61,62] )[62,63] :[63,64] void[64,68] num[69,70] ;[70,71] name[71,72] =[72,73] name[73,74] ==/!=/===/!==[74,76] null[76,80] ?[80,81] void[81,85] num[86,87] :[87,88] name[88,89] ([89,90] )[90,91] ;[91,92] name[92,93] =[93,94] name[94,95] ==/!=/===/!==[95,97] null[97,101] ?[101,102] name[102,103] :[103,104] name[104,105] ||[105,107] name[107,108] ;[108,109] name[109,110] =[110,111] name[111,112] ==/!=/===/!==[112,114] null[114,118] ?[118,119] name[119,120] :[120,121] ([121,122] name[122,123] ,[123,124] name[124,125] )[125,126] ;[126,127] name[127,128] =[128,129] ([129,130] name[130,131] ==/!=/===/!==[131,133] null[133,137] ?[137,138] name[138,139] :[139,140] name[140,141] )[141,142] ||[142,144] name[144,145] ;[145,146] name[146,147] =[147,148] name[148,149] ==/!=/===/!==[149,151] null[151,155] ?[155,156] name[156,157] .[157,158] name[158,159] :[159,160] name[160,161] ;[161,162] name[162,163] =[163,164] name[164,165] ==/!=/===/!==[165,167] null[167,171] ?[171,172] name[172,173] .[173,174] name[174,175] :[175,176] void[176,180] num[181,182] }[182,183] end=183
```

## parses: tree

```
Program[0,183] sourceType="module"
  body: FunctionDeclaration[0,183]
    id: Identifier[9,10] name="k"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,183]
      body[0]: ExpressionStatement[14,28]
        expression: AssignmentExpression[14,27] operator="="
          left: Identifier[14,15] name="x"
          right: ConditionalExpression[16,27]
            test: BinaryExpression[16,23] operator="!="
              left: Identifier[16,17] name="a"
              right: Literal[19,23] raw="null"
            consequent: Identifier[24,25] name="a"
            alternate: Identifier[26,27] name="b"
      body[1]: ExpressionStatement[28,42]
        expression: AssignmentExpression[28,41] operator="="
          left: Identifier[28,29] name="x"
          right: ConditionalExpression[30,41]
            test: BinaryExpression[30,37] operator="=="
              left: Identifier[30,31] name="a"
              right: Literal[33,37] raw="null"
            consequent: Identifier[38,39] name="b"
            alternate: Identifier[40,41] name="a"
      body[2]: ExpressionStatement[42,71]
        expression: AssignmentExpression[42,70] operator="="
          left: Identifier[42,43] name="x"
          right: ConditionalExpression[44,70]
            test: BinaryExpression[44,51] operator="!="
              left: Identifier[44,45] name="a"
              right: Literal[47,51] raw="null"
            consequent: CallExpression[52,63]
              callee: MemberExpression[52,60] computed
                object: MemberExpression[52,57]
                  object: MemberExpression[52,55]
                    object: Identifier[52,53] name="a"
                    property: Identifier[54,55] name="b"
                  property: Identifier[56,57] name="c"
                property: Identifier[58,59] name="d"
              arguments: Identifier[61,62] name="e"
            alternate: UnaryExpression[64,70] prefix operator="void"
              argument: Literal[69,70] value=0 raw="0"
      body[3]: ExpressionStatement[71,92]
        expression: AssignmentExpression[71,91] operator="="
          left: Identifier[71,72] name="x"
          right: ConditionalExpression[73,91]
            test: BinaryExpression[73,80] operator="=="
              left: Identifier[73,74] name="a"
              right: Literal[76,80] raw="null"
            consequent: UnaryExpression[81,87] prefix operator="void"
              argument: Literal[86,87] value=0 raw="0"
            alternate: CallExpression[88,91]
              callee: Identifier[88,89] name="a"
      body[4]: ExpressionStatement[92,109]
        expression: AssignmentExpression[92,108] operator="="
          left: Identifier[92,93] name="x"
          right: ConditionalExpression[94,108]
            test: BinaryExpression[94,101] operator="!="
              left: Identifier[94,95] name="a"
              right: Literal[97,101] raw="null"
            consequent: Identifier[102,103] name="a"
            alternate: LogicalExpression[104,108] operator="||"
              left: Identifier[104,105] name="b"
              right: Identifier[107,108] name="c"
      body[5]: ExpressionStatement[109,127]
        expression: AssignmentExpression[109,126] operator="="
          left: Identifier[109,110] name="x"
          right: ConditionalExpression[111,126]
            test: BinaryExpression[111,118] operator="!="
              left: Identifier[111,112] name="a"
              right: Literal[114,118] raw="null"
            consequent: Identifier[119,120] name="a"
            alternate: SequenceExpression[122,125]
              expressions[0]: Identifier[122,123] name="b"
              expressions[1]: Identifier[124,125] name="c"
      body[6]: ExpressionStatement[127,146]
        expression: AssignmentExpression[127,145] operator="="
          left: Identifier[127,128] name="x"
          right: LogicalExpression[129,145] operator="||"
            left: ConditionalExpression[130,141]
              test: BinaryExpression[130,137] operator="!="
                left: Identifier[130,131] name="a"
                right: Literal[133,137] raw="null"
              consequent: Identifier[138,139] name="a"
              alternate: Identifier[140,141] name="b"
            right: Identifier[144,145] name="c"
      body[7]: ExpressionStatement[146,162]
        expression: AssignmentExpression[146,161] operator="="
          left: Identifier[146,147] name="x"
          right: ConditionalExpression[148,161]
            test: BinaryExpression[148,155] operator="!="
              left: Identifier[148,149] name="a"
              right: Literal[151,155] raw="null"
            consequent: MemberExpression[156,159]
              object: Identifier[156,157] name="a"
              property: Identifier[158,159] name="b"
            alternate: Identifier[160,161] name="c"
      body[8]: ExpressionStatement[162,182]
        expression: AssignmentExpression[162,182] operator="="
          left: Identifier[162,163] name="x"
          right: ConditionalExpression[164,182]
            test: BinaryExpression[164,171] operator="!="
              left: Identifier[164,165] name="a"
              right: Literal[167,171] raw="null"
            consequent: MemberExpression[172,175]
              object: Identifier[172,173] name="b"
              property: Identifier[174,175] name="c"
            alternate: UnaryExpression[176,182] prefix operator="void"
              argument: Literal[181,182] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function k(a) {
  x = a != null ? a : b;
  x = a == null ? b : a;
  x = a != null ? a.b.c[d](e) : void 0;
  x = a == null ? void 0 : a();
  x = a != null ? a : b || c;
  x = a != null ? a : (b, c);
  x = (a != null ? a : b) || c;
  x = a != null ? a.b : c;
  x = a != null ? b.c : void 0;
}
```

## prints {"mode":"minify"}: code

```
function k(a){x=a!=null?a:b;x=a==null?b:a;x=a!=null?a.b.c[d](e):void 0;x=a==null?void 0:a();x=a!=null?a:b||c;x=a!=null?a:(b,c);x=(a!=null?a:b)||c;x=a!=null?a.b:c;x=a!=null?b.c:void 0}
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
function k(a){x=a??b,x=a??b,x=a?.b.c[d](e),x=a?.(),x=a!=null?a:b||c,x=a??(b,c),x=(a??b)||c,x=a!=null?a.b:c,x=a!=null?b.c:void 0}
```

## prints {"mode":"copy"}: code

```
function k(a){x=a!=null?a:b;x=a==null?b:a;x=a!=null?a.b.c[d](e):void 0;x=a==null?void 0:a();x=a!=null?a:b||c;x=a!=null?a:(b,c);x=(a!=null?a:b)||c;x=a!=null?a.b:c;x=a!=null?b.c:void 0}
```
