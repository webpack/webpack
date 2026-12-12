## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[12,13] =[14,15] num[16,17] ;[17,18] var[19,22] name[23,24] =[25,26] ([27,28] name[28,29] &[30,31] num[32,33] )[33,34] ==/!=/===/!==[35,38] num[39,40] ,[40,41] name[43,44] =[45,46] num[47,48] ==/!=/===/!==[49,51] ([52,53] name[53,54] &[55,56] num[57,58] )[58,59] ,[59,60] name[62,63] =[64,65] name[66,67] ?[68,69] ([70,71] name[71,72] &[73,74] num[75,76] )[76,77] ==/!=/===/!==[78,80] num[81,82] :[83,84] ([85,86] name[86,87] &[88,89] num[90,91] )[91,92] ==/!=/===/!==[93,95] num[96,97] ;[97,98] function[99,107] name[108,109] ([109,110] name[110,111] )[111,112] {[113,114] return[116,122] ([123,124] name[124,125] .[125,126] name[126,131] &[132,133] num[134,135] )[135,136] ==/!=/===/!==[137,140] num[141,142] ;[142,143] }[144,145] name[146,153] .[153,154] name[154,157] ([157,158] ([158,159] name[159,160] &[161,162] num[163,164] )[164,165] ==/!=/===/!==[166,168] num[169,170] ,[170,171] ([172,173] name[173,174] <</>>/>>>[175,177] num[178,179] )[179,180] ==/!=/===/!==[181,183] num[184,185] ,[185,186] name[187,188] ,[188,189] name[190,191] ,[191,192] name[193,194] ,[194,195] ([196,197] ([197,198] name[198,199] &[200,201] num[202,203] )[203,204] ==/!=/===/!==[205,207] num[208,209] )[209,210] +/-[211,212] num[213,214] ,[214,215] ([216,217] name[217,218] &[219,220] num[221,222] )[222,223] ==/!=/===/!==[224,226] num[227,228] ?[229,230] num[231,232] :[233,234] num[235,236] )[236,237] ;[237,238] name[239,246] .[246,247] name[247,250] ([250,251] name[251,252] ([252,253] {[253,254] name[255,260] :[260,261] num[262,263] }[264,265] )[265,266] ,[266,267] name[268,269] ([269,270] {[270,271] name[272,277] :[277,278] num[279,280] }[281,282] )[282,283] )[283,284] ;[284,285] end=286
```

## parses: tree

```
Program[0,286] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=5 raw="5"
    declarations[1]: VariableDeclarator[12,17]
      id: Identifier[12,13] name="n"
      init: Literal[16,17] value=0 raw="0"
  body[1]: VariableDeclaration[19,98] kind="var"
    declarations[0]: VariableDeclarator[23,40]
      id: Identifier[23,24] name="v"
      init: BinaryExpression[27,40] operator="!=="
        left: BinaryExpression[28,33] operator="&"
          left: Identifier[28,29] name="a"
          right: Literal[32,33] value=8 raw="8"
        right: Literal[39,40] value=0 raw="0"
    declarations[1]: VariableDeclarator[43,59]
      id: Identifier[43,44] name="w"
      init: BinaryExpression[47,59] operator="!="
        left: Literal[47,48] value=0 raw="0"
        right: BinaryExpression[53,58] operator="&"
          left: Identifier[53,54] name="n"
          right: Literal[57,58] value=1 raw="1"
    declarations[2]: VariableDeclarator[62,97]
      id: Identifier[62,63] name="q"
      init: ConditionalExpression[66,97]
        test: Identifier[66,67] name="n"
        consequent: BinaryExpression[70,82] operator="!="
          left: BinaryExpression[71,76] operator="&"
            left: Identifier[71,72] name="a"
            right: Literal[75,76] value=1 raw="1"
          right: Literal[81,82] value=0 raw="0"
        alternate: BinaryExpression[85,97] operator="!="
          left: BinaryExpression[86,91] operator="&"
            left: Identifier[86,87] name="a"
            right: Literal[90,91] value=2 raw="2"
          right: Literal[96,97] value=0 raw="0"
  body[2]: FunctionDeclaration[99,145]
    id: Identifier[108,109] name="f"
    params: Identifier[110,111] name="m"
    body: BlockStatement[113,145]
      body: ReturnStatement[116,143]
        argument: BinaryExpression[123,142] operator="!=="
          left: BinaryExpression[124,135] operator="&"
            left: MemberExpression[124,131]
              object: Identifier[124,125] name="m"
              property: Identifier[126,131] name="flags"
            right: Literal[134,135] value=4 raw="4"
          right: Literal[141,142] value=0 raw="0"
  body[3]: ExpressionStatement[146,238]
    expression: CallExpression[146,237]
      callee: MemberExpression[146,157]
        object: Identifier[146,153] name="console"
        property: Identifier[154,157] name="log"
      arguments[0]: BinaryExpression[158,170] operator="!="
        left: BinaryExpression[159,164] operator="&"
          left: Identifier[159,160] name="a"
          right: Literal[163,164] value=1 raw="1"
        right: Literal[169,170] value=0 raw="0"
      arguments[1]: BinaryExpression[172,185] operator="!="
        left: BinaryExpression[173,179] operator=">>"
          left: Identifier[173,174] name="a"
          right: Literal[178,179] value=1 raw="1"
        right: Literal[184,185] value=0 raw="0"
      arguments[2]: Identifier[187,188] name="v"
      arguments[3]: Identifier[190,191] name="w"
      arguments[4]: Identifier[193,194] name="q"
      arguments[5]: BinaryExpression[196,214] operator="+"
        left: BinaryExpression[197,209] operator="!="
          left: BinaryExpression[198,203] operator="&"
            left: Identifier[198,199] name="a"
            right: Literal[202,203] value=4 raw="4"
          right: Literal[208,209] value=0 raw="0"
        right: Literal[213,214] value=1 raw="1"
      arguments[6]: ConditionalExpression[216,236]
        test: BinaryExpression[216,228] operator="!="
          left: BinaryExpression[217,222] operator="&"
            left: Identifier[217,218] name="a"
            right: Literal[221,222] value=1 raw="1"
          right: Literal[227,228] value=0 raw="0"
        consequent: Literal[231,232] value=1 raw="1"
        alternate: Literal[235,236] value=2 raw="2"
  body[4]: ExpressionStatement[239,285]
    expression: CallExpression[239,284]
      callee: MemberExpression[239,250]
        object: Identifier[239,246] name="console"
        property: Identifier[247,250] name="log"
      arguments[0]: CallExpression[251,266]
        callee: Identifier[251,252] name="f"
        arguments: ObjectExpression[253,265]
          properties: Property[255,263] kind="init"
            key: Identifier[255,260] name="flags"
            value: Literal[262,263] value=4 raw="4"
      arguments[1]: CallExpression[268,283]
        callee: Identifier[268,269] name="f"
        arguments: ObjectExpression[270,282]
          properties: Property[272,280] kind="init"
            key: Identifier[272,277] name="flags"
            value: Literal[279,280] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var a = 5, n = 0;
var v = (a & 8) !== 0, w = 0 != (n & 1), q = n ? (a & 1) != 0 : (a & 2) != 0;
function f(m) {
  return (m.flags & 4) !== 0;
}
console.log(
  (a & 1) != 0,
  a >> 1 != 0,
  v,
  w,
  q,
  ((a & 4) != 0) + 1,
  (a & 1) != 0 ? 1 : 2
);
console.log(f({ flags: 4 }), f({ flags: 1 }));
```

## prints {"mode":"minify"}: code

```
var a=5,n=0;var v=(a&8)!==0,w=0!=(n&1),q=n?(a&1)!=0:(a&2)!=0;function f(m){return(m.flags&4)!==0}console.log((a&1)!=0,a>>1!=0,v,w,q,((a&4)!=0)+1,(a&1)!=0?1:2);console.log(f({flags:4}),f({flags:1}));
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
var a=5,n=0,v=!!(a&8),w=!!(n&1),q=n?(a&1)!=0:(a&2)!=0;function f(m){return!!(m.flags&4)}console.log(!!(a&1),a>>1!=0,v,w,q,((a&4)!=0)+1,a&1?1:2),console.log(f({flags:4}),f({flags:1}));
```

## prints {"mode":"copy"}: code

```
var a = 5,
	n = 0;
var v = (a & 8) !== 0,
	w = 0 != (n & 1),
	q = n ? (a & 1) != 0 : (a & 2) != 0;
function f(m) {
	return (m.flags & 4) !== 0;
}
console.log((a & 1) != 0, (a >> 1) != 0, v, w, q, ((a & 4) != 0) + 1, (a & 1) != 0 ? 1 : 2);
console.log(f({ flags: 4 }), f({ flags: 1 }));

```
