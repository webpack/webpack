## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] +/-[23,24] string[24,27|25,26]="a" +/-[27,28] +/-[28,29] name[29,30] ;[30,31] name[31,32] _=[32,34] name[34,35] +/-[35,36] string[36,39|37,38]="b" +/-[39,40] +/-[40,41] name[41,42] ;[42,43] var[43,46] name[47,48] =[48,49] {[49,50] name[50,51] :[51,52] name[52,53] +/-[53,54] string[54,57|55,56]="c" +/-[57,58] +/-[58,59] name[59,60] }[60,61] ,[61,62] name[62,63] =[63,64] name[64,65] ?[65,66] name[66,67] +/-[67,68] string[68,71|69,70]="e" +/-[71,72] +/-[72,73] name[73,74] :[74,75] name[75,76] +/-[76,77] string[77,80|78,79]="f" +/-[80,81] +/-[81,82] name[82,83] ,[83,84] name[84,85] =[85,86] name[86,87] &&[87,89] name[89,90] +/-[90,91] string[91,94|92,93]="g" +/-[94,95] +/-[95,96] name[96,97] ,[97,98] name[98,99] =[99,100] name[100,101] +/-[101,102] string[102,105|103,104]="h" +/-[105,106] +/-[106,107] name[107,108] </>/<=/>=[108,109] name[109,110] ,[110,111] name[111,112] =[112,113] `[113,114] template[114,114] ${[114,116] name[116,117] +/-[117,118] string[118,121|119,120]="i" +/-[121,122] +/-[122,123] name[123,124] }[124,125] template[125,126] `[126,127] ;[127,128] return[128,134] name[135,142] .[142,143] name[143,146] ([146,147] name[147,148] ,[148,149] name[149,150] .[150,151] name[151,152] ,[152,153] name[153,154] +/-[154,155] string[155,158|156,157]="d" +/-[158,159] +/-[159,160] name[160,161] ,[161,162] name[162,163] ,[163,164] name[164,165] ,[165,166] name[166,167] ,[167,168] name[168,169] ,[169,170] [[170,171] name[171,172] +/-[172,173] string[173,176|174,175]="j" +/-[176,177] +/-[177,178] name[178,179] ][179,180] ,[180,181] new[181,184] name[185,191] ([191,192] name[192,193] +/-[193,194] string[194,197|195,196]="k" +/-[197,198] +/-[198,199] name[199,200] )[200,201] +/-[201,202] string[202,204|203,203]="" )[204,205] ,[205,206] name[206,207] +/-[207,208] string[208,211|209,210]="l" +/-[211,212] +/-[212,213] name[213,214] +/-[214,215] ([215,216] name[216,217] +/-[217,218] string[218,221|219,220]="m" +/-[221,222] +/-[222,223] name[223,224] )[224,225] }[225,226] name[226,233] .[233,234] name[234,237] ([237,238] name[238,239] ([239,240] num[240,241] ,[241,242] num[242,243] )[243,244] )[244,245] ;[245,246] end=246
```

## parses: tree

```
Program[0,246] sourceType="module"
  body[0]: FunctionDeclaration[0,226]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    body: BlockStatement[15,226]
      body[0]: VariableDeclaration[16,31] kind="var"
        declarations: VariableDeclarator[20,30]
          id: Identifier[20,21] name="a"
          init: BinaryExpression[22,30] operator="+"
            left: BinaryExpression[22,27] operator="+"
              left: Identifier[22,23] name="x"
              right: Literal[24,27] value="a" raw="\"a\""
            right: UnaryExpression[28,30] prefix operator="-"
              argument: Identifier[29,30] name="y"
      body[1]: ExpressionStatement[31,43]
        expression: AssignmentExpression[31,42] operator="+="
          left: Identifier[31,32] name="a"
          right: BinaryExpression[34,42] operator="+"
            left: BinaryExpression[34,39] operator="+"
              left: Identifier[34,35] name="x"
              right: Literal[36,39] value="b" raw="\"b\""
            right: UnaryExpression[40,42] prefix operator="-"
              argument: Identifier[41,42] name="y"
      body[2]: VariableDeclaration[43,128] kind="var"
        declarations[0]: VariableDeclarator[47,61]
          id: Identifier[47,48] name="o"
          init: ObjectExpression[49,61]
            properties: Property[50,60] kind="init"
              key: Identifier[50,51] name="k"
              value: BinaryExpression[52,60] operator="+"
                left: BinaryExpression[52,57] operator="+"
                  left: Identifier[52,53] name="x"
                  right: Literal[54,57] value="c" raw="\"c\""
                right: UnaryExpression[58,60] prefix operator="-"
                  argument: Identifier[59,60] name="y"
        declarations[1]: VariableDeclarator[62,83]
          id: Identifier[62,63] name="c"
          init: ConditionalExpression[64,83]
            test: Identifier[64,65] name="y"
            consequent: BinaryExpression[66,74] operator="+"
              left: BinaryExpression[66,71] operator="+"
                left: Identifier[66,67] name="x"
                right: Literal[68,71] value="e" raw="\"e\""
              right: UnaryExpression[72,74] prefix operator="-"
                argument: Identifier[73,74] name="y"
            alternate: BinaryExpression[75,83] operator="+"
              left: BinaryExpression[75,80] operator="+"
                left: Identifier[75,76] name="x"
                right: Literal[77,80] value="f" raw="\"f\""
              right: UnaryExpression[81,83] prefix operator="-"
                argument: Identifier[82,83] name="y"
        declarations[2]: VariableDeclarator[84,97]
          id: Identifier[84,85] name="l"
          init: LogicalExpression[86,97] operator="&&"
            left: Identifier[86,87] name="y"
            right: BinaryExpression[89,97] operator="+"
              left: BinaryExpression[89,94] operator="+"
                left: Identifier[89,90] name="x"
                right: Literal[91,94] value="g" raw="\"g\""
              right: UnaryExpression[95,97] prefix operator="-"
                argument: Identifier[96,97] name="y"
        declarations[3]: VariableDeclarator[98,110]
          id: Identifier[98,99] name="b"
          init: BinaryExpression[100,110] operator="<"
            left: BinaryExpression[100,108] operator="+"
              left: BinaryExpression[100,105] operator="+"
                left: Identifier[100,101] name="x"
                right: Literal[102,105] value="h" raw="\"h\""
              right: UnaryExpression[106,108] prefix operator="-"
                argument: Identifier[107,108] name="y"
            right: Identifier[109,110] name="y"
        declarations[4]: VariableDeclarator[111,127]
          id: Identifier[111,112] name="t"
          init: TemplateLiteral[113,127]
            quasis[0]: TemplateElement[114,114] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[125,126] value={"raw":"!","cooked":"!"} tail
            expressions: BinaryExpression[116,124] operator="+"
              left: BinaryExpression[116,121] operator="+"
                left: Identifier[116,117] name="x"
                right: Literal[118,121] value="i" raw="\"i\""
              right: UnaryExpression[122,124] prefix operator="-"
                argument: Identifier[123,124] name="y"
      body[3]: ReturnStatement[128,225]
        argument: SequenceExpression[135,225]
          expressions[0]: CallExpression[135,205]
            callee: MemberExpression[135,146]
              object: Identifier[135,142] name="console"
              property: Identifier[143,146] name="log"
            arguments[0]: Identifier[147,148] name="a"
            arguments[1]: MemberExpression[149,152]
              object: Identifier[149,150] name="o"
              property: Identifier[151,152] name="k"
            arguments[2]: BinaryExpression[153,161] operator="+"
              left: BinaryExpression[153,158] operator="+"
                left: Identifier[153,154] name="x"
                right: Literal[155,158] value="d" raw="\"d\""
              right: UnaryExpression[159,161] prefix operator="-"
                argument: Identifier[160,161] name="y"
            arguments[3]: Identifier[162,163] name="c"
            arguments[4]: Identifier[164,165] name="l"
            arguments[5]: Identifier[166,167] name="b"
            arguments[6]: Identifier[168,169] name="t"
            arguments[7]: ArrayExpression[170,180]
              elements: BinaryExpression[171,179] operator="+"
                left: BinaryExpression[171,176] operator="+"
                  left: Identifier[171,172] name="x"
                  right: Literal[173,176] value="j" raw="\"j\""
                right: UnaryExpression[177,179] prefix operator="-"
                  argument: Identifier[178,179] name="y"
            arguments[8]: BinaryExpression[181,204] operator="+"
              left: NewExpression[181,201]
                callee: Identifier[185,191] name="String"
                arguments: BinaryExpression[192,200] operator="+"
                  left: BinaryExpression[192,197] operator="+"
                    left: Identifier[192,193] name="x"
                    right: Literal[194,197] value="k" raw="\"k\""
                  right: UnaryExpression[198,200] prefix operator="-"
                    argument: Identifier[199,200] name="y"
              right: Literal[202,204] raw="\"\""
          expressions[1]: BinaryExpression[206,225] operator="+"
            left: BinaryExpression[206,214] operator="+"
              left: BinaryExpression[206,211] operator="+"
                left: Identifier[206,207] name="x"
                right: Literal[208,211] value="l" raw="\"l\""
              right: UnaryExpression[212,214] prefix operator="-"
                argument: Identifier[213,214] name="y"
            right: BinaryExpression[216,224] operator="+"
              left: BinaryExpression[216,221] operator="+"
                left: Identifier[216,217] name="x"
                right: Literal[218,221] value="m" raw="\"m\""
              right: UnaryExpression[222,224] prefix operator="-"
                argument: Identifier[223,224] name="y"
  body[1]: ExpressionStatement[226,246]
    expression: CallExpression[226,245]
      callee: MemberExpression[226,237]
        object: Identifier[226,233] name="console"
        property: Identifier[234,237] name="log"
      arguments: CallExpression[238,244]
        callee: Identifier[238,239] name="f"
        arguments[0]: Literal[240,241] value=1 raw="1"
        arguments[1]: Literal[242,243] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(x, y) {
  var a = x + "a" + -y;
  a += x + "b" + -y;
  var o = { k: x + "c" + -y },
  c = y ? x + "e" + -y : x + "f" + -y,
  l = y && x + "g" + -y,
  b = x + "h" + -y < y,
  t = `${x + "i" + -y}!`;
  return console.log(
    a,
    o.k,
    x + "d" + -y,
    c,
    l,
    b,
    t,
    [x + "j" + -y],
    new String(x + "k" + -y) + ""
  ),
  x + "l" + -y + (x + "m" + -y);
}
console.log(f(1, 2));
```

## prints {"mode":"minify"}: code

```
function f(x,y){var a=x+"a"+-y;a+=x+"b"+-y;var o={k:x+"c"+-y},c=y?x+"e"+-y:x+"f"+-y,l=y&&x+"g"+-y,b=x+"h"+-y<y,t=`${x+"i"+-y}!`;return console.log(a,o.k,x+"d"+-y,c,l,b,t,[x+"j"+-y],new String(x+"k"+-y)+""),x+"l"+-y+(x+"m"+-y)}console.log(f(1,2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y){var a=x+"a"+-y;a+=x+"b"+-y;var o={k:x+"c"+-y},c=y?x+"e"+-y:x+"f"+-y,l=y&&x+"g"+-y,b=x+"h"+-y<y,t=`${x+"i"+-y}!`;return console.log(a,o.k,x+"d"+-y,c,l,b,t,[x+"j"+-y],new String(x+"k"+-y)+""),x+"l"+-y+(x+"m"+-y)}console.log(f(1,2));
```

## prints {"mode":"copy"}: code

```
function f(x,y){var a=x+"a"+-y;a+=x+"b"+-y;var o={k:x+"c"+-y},c=y?x+"e"+-y:x+"f"+-y,l=y&&x+"g"+-y,b=x+"h"+-y<y,t=`${x+"i"+-y}!`;return console.log(a,o.k,x+"d"+-y,c,l,b,t,[x+"j"+-y],new String(x+"k"+-y)+""),x+"l"+-y+(x+"m"+-y)}console.log(f(1,2));
```
