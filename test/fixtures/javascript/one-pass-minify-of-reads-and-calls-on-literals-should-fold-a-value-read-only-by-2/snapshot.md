## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,16] name[17,18] =[18,19] name[19,20] +/-[20,21] name[21,22] ;[22,23] return[23,29] name[30,31] ==/!=/===/!==[31,33] null[33,37] ?[37,38] name[38,39] .[39,40] name[40,41] :[41,42] void[42,46] num[47,48] }[48,49] function[49,57] name[58,59] ([59,60] )[60,61] {[61,62] name[62,65] name[66,67] =[67,68] name[68,69] ([69,70] )[70,71] ;[71,72] return[72,78] name[79,80] ==/!=/===/!==[80,82] null[82,86] ?[86,87] name[87,88] .[88,89] name[89,90] :[90,91] num[91,92] }[92,93] function[93,101] name[102,103] ([103,104] )[104,105] {[105,106] name[106,109] name[110,111] =[111,112] name[112,113] ([113,114] )[114,115] ;[115,116] return[116,122] name[123,124] ==/!=/===/!==[124,126] null[126,130] ?[130,131] name[131,132] .[132,133] name[133,134] ([134,135] name[135,136] )[136,137] :[137,138] void[138,142] num[143,144] }[144,145] function[145,153] name[154,155] ([155,156] )[156,157] {[157,158] name[158,161] name[162,163] =[163,164] name[164,165] ([165,166] )[166,167] ;[167,168] return[168,174] name[175,176] ==/!=/===/!==[176,178] null[178,182] &&[182,184] name[184,185] ?[185,186] name[186,187] .[187,188] name[188,189] :[189,190] void[190,194] num[195,196] }[196,197] function[197,205] name[206,207] ([207,208] )[208,209] {[209,210] name[210,213] name[214,215] =[215,216] name[216,217] ([217,218] )[218,219] ;[219,220] return[220,226] name[227,228] ==/!=/===/!==[228,230] null[230,234] ?[234,235] name[235,236] :[236,237] void[237,241] num[242,243] }[243,244] function[244,252] name[253,254] ([254,255] )[255,256] {[256,257] name[257,260] name[261,262] =[262,263] name[263,264] ([264,265] )[265,266] ;[266,267] return[267,273] name[274,275] ==/!=/===/!==[275,277] null[277,281] ?[281,282] name[282,283] .[283,284] name[284,285] ([285,286] name[286,287] )[287,288] :[288,289] void[289,293] num[294,295] }[295,296] function[296,304] name[305,306] ([306,307] )[307,308] {[308,309] name[309,312] name[313,314] =[314,315] name[315,316] ([316,317] )[317,318] ;[318,319] return[319,325] name[326,327] ==/!=/===/!==[327,330] name[330,331] ?[331,332] name[332,333] .[333,334] name[334,335] :[335,336] void[336,340] num[341,342] }[342,343] end=343
```

## parses: tree

```
Program[0,343] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="s"
    body: BlockStatement[12,49]
      body[0]: VariableDeclaration[13,23] kind="let"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="a"
          init: BinaryExpression[19,22] operator="+"
            left: Identifier[19,20] name="x"
            right: Identifier[21,22] name="y"
      body[1]: ReturnStatement[23,48]
        argument: ConditionalExpression[30,48]
          test: BinaryExpression[30,37] operator="!="
            left: Identifier[30,31] name="a"
            right: Literal[33,37] raw="null"
          consequent: MemberExpression[38,41]
            object: Identifier[38,39] name="a"
            property: Identifier[40,41] name="b"
          alternate: UnaryExpression[42,48] prefix operator="void"
            argument: Literal[47,48] value=0 raw="0"
  body[1]: FunctionDeclaration[49,93]
    id: Identifier[58,59] name="t"
    body: BlockStatement[61,93]
      body[0]: VariableDeclaration[62,72] kind="let"
        declarations: VariableDeclarator[66,71]
          id: Identifier[66,67] name="a"
          init: CallExpression[68,71]
            callee: Identifier[68,69] name="g"
      body[1]: ReturnStatement[72,92]
        argument: ConditionalExpression[79,92]
          test: BinaryExpression[79,86] operator="!="
            left: Identifier[79,80] name="a"
            right: Literal[82,86] raw="null"
          consequent: MemberExpression[87,90]
            object: Identifier[87,88] name="a"
            property: Identifier[89,90] name="b"
          alternate: Literal[91,92] value=1 raw="1"
  body[2]: FunctionDeclaration[93,145]
    id: Identifier[102,103] name="u"
    body: BlockStatement[105,145]
      body[0]: VariableDeclaration[106,116] kind="let"
        declarations: VariableDeclarator[110,115]
          id: Identifier[110,111] name="a"
          init: CallExpression[112,115]
            callee: Identifier[112,113] name="g"
      body[1]: ReturnStatement[116,144]
        argument: ConditionalExpression[123,144]
          test: BinaryExpression[123,130] operator="!="
            left: Identifier[123,124] name="a"
            right: Literal[126,130] raw="null"
          consequent: CallExpression[131,137]
            callee: MemberExpression[131,134]
              object: Identifier[131,132] name="b"
              property: Identifier[133,134] name="c"
            arguments: Identifier[135,136] name="a"
          alternate: UnaryExpression[138,144] prefix operator="void"
            argument: Literal[143,144] value=0 raw="0"
  body[3]: FunctionDeclaration[145,197]
    id: Identifier[154,155] name="v"
    body: BlockStatement[157,197]
      body[0]: VariableDeclaration[158,168] kind="let"
        declarations: VariableDeclarator[162,167]
          id: Identifier[162,163] name="a"
          init: CallExpression[164,167]
            callee: Identifier[164,165] name="g"
      body[1]: ReturnStatement[168,196]
        argument: ConditionalExpression[175,196]
          test: LogicalExpression[175,185] operator="&&"
            left: BinaryExpression[175,182] operator="!="
              left: Identifier[175,176] name="a"
              right: Literal[178,182] raw="null"
            right: Identifier[184,185] name="x"
          consequent: MemberExpression[186,189]
            object: Identifier[186,187] name="a"
            property: Identifier[188,189] name="b"
          alternate: UnaryExpression[190,196] prefix operator="void"
            argument: Literal[195,196] value=0 raw="0"
  body[4]: FunctionDeclaration[197,244]
    id: Identifier[206,207] name="w"
    body: BlockStatement[209,244]
      body[0]: VariableDeclaration[210,220] kind="let"
        declarations: VariableDeclarator[214,219]
          id: Identifier[214,215] name="a"
          init: CallExpression[216,219]
            callee: Identifier[216,217] name="g"
      body[1]: ReturnStatement[220,243]
        argument: ConditionalExpression[227,243]
          test: BinaryExpression[227,234] operator="!="
            left: Identifier[227,228] name="a"
            right: Literal[230,234] raw="null"
          consequent: Identifier[235,236] name="a"
          alternate: UnaryExpression[237,243] prefix operator="void"
            argument: Literal[242,243] value=0 raw="0"
  body[5]: FunctionDeclaration[244,296]
    id: Identifier[253,254] name="y"
    body: BlockStatement[256,296]
      body[0]: VariableDeclaration[257,267] kind="let"
        declarations: VariableDeclarator[261,266]
          id: Identifier[261,262] name="a"
          init: CallExpression[263,266]
            callee: Identifier[263,264] name="g"
      body[1]: ReturnStatement[267,295]
        argument: ConditionalExpression[274,295]
          test: BinaryExpression[274,281] operator="!="
            left: Identifier[274,275] name="b"
            right: Literal[277,281] raw="null"
          consequent: CallExpression[282,288]
            callee: MemberExpression[282,285]
              object: Identifier[282,283] name="a"
              property: Identifier[284,285] name="b"
            arguments: Identifier[286,287] name="a"
          alternate: UnaryExpression[289,295] prefix operator="void"
            argument: Literal[294,295] value=0 raw="0"
  body[6]: FunctionDeclaration[296,343]
    id: Identifier[305,306] name="z"
    body: BlockStatement[308,343]
      body[0]: VariableDeclaration[309,319] kind="let"
        declarations: VariableDeclarator[313,318]
          id: Identifier[313,314] name="a"
          init: CallExpression[315,318]
            callee: Identifier[315,316] name="g"
      body[1]: ReturnStatement[319,342]
        argument: ConditionalExpression[326,342]
          test: BinaryExpression[326,331] operator="==="
            left: Identifier[326,327] name="a"
            right: Identifier[330,331] name="b"
          consequent: MemberExpression[332,335]
            object: Identifier[332,333] name="a"
            property: Identifier[334,335] name="b"
          alternate: UnaryExpression[336,342] prefix operator="void"
            argument: Literal[341,342] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function s() {
  let a = x + y;
  return a != null ? a.b : void 0;
}
function t() {
  let a = g();
  return a != null ? a.b : 1;
}
function u() {
  let a = g();
  return a != null ? b.c(a) : void 0;
}
function v() {
  let a = g();
  return a != null && x ? a.b : void 0;
}
function w() {
  let a = g();
  return a != null ? a : void 0;
}
function y() {
  let a = g();
  return b != null ? a.b(a) : void 0;
}
function z() {
  let a = g();
  return a === b ? a.b : void 0;
}
```

## prints {"mode":"minify"}: code

```
function s(){let a=x+y;return a!=null?a.b:void 0}function t(){let a=g();return a!=null?a.b:1}function u(){let a=g();return a!=null?b.c(a):void 0}function v(){let a=g();return a!=null&&x?a.b:void 0}function w(){let a=g();return a!=null?a:void 0}function y(){let a=g();return b!=null?a.b(a):void 0}function z(){let a=g();return a===b?a.b:void 0}
```

## prints {"mode":"copy"}: code

```
function s(){let a=x+y;return a!=null?a.b:void 0}function t(){let a=g();return a!=null?a.b:1}function u(){let a=g();return a!=null?b.c(a):void 0}function v(){let a=g();return a!=null&&x?a.b:void 0}function w(){let a=g();return a!=null?a:void 0}function y(){let a=g();return b!=null?a.b(a):void 0}function z(){let a=g();return a===b?a.b:void 0}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function s(){let a=x+y;return a?.b}function t(){let a=g();return a!=null?a.b:1}function u(){let a=g();return a!=null?b.c(a):void 0}function v(){let a=g();return a!=null&&x?a.b:void 0}function w(){let a=g();return a??void 0}function y(){let a=g();return b!=null?a.b(a):void 0}function z(){let a=g();if(a===b)return a.b}
```
