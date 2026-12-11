## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] !/~[19,20] name[20,21] )[21,22] throw[22,27] name[28,29] ;[29,30] throw[30,35] num[36,37] }[37,38] function[38,46] name[47,48] ([48,49] )[49,50] {[50,51] if[51,53] ([53,54] name[54,55] )[55,56] throw[56,61] name[62,63] ([63,64] )[64,65] ;[65,66] else[66,70] throw[71,76] name[77,78] ([78,79] )[79,80] }[80,81] function[81,89] name[90,91] ([91,92] )[92,93] {[93,94] if[94,96] ([96,97] name[97,98] )[98,99] throw[99,104] name[105,106] ;[106,107] if[107,109] ([109,110] name[110,111] )[111,112] throw[112,117] name[118,119] ;[119,120] throw[120,125] name[126,127] }[127,128] function[128,136] name[137,138] ([138,139] )[139,140] {[140,141] if[141,143] ([143,144] name[144,145] )[145,146] {[146,147] throw[147,152] name[153,154] }[154,155] throw[155,160] name[161,162] }[162,163] function[163,171] name[172,173] ([173,174] )[174,175] {[175,176] if[176,178] ([178,179] name[179,180] )[180,181] throw[181,186] name[187,188] ,[188,189] name[189,190] ;[190,191] throw[191,196] name[197,198] }[198,199] function[199,207] name[208,209] ([209,210] )[210,211] {[211,212] if[212,214] ([214,215] name[215,216] )[216,217] throw[217,222] name[223,224] ;[224,225] else[225,229] throw[230,235] name[236,237] }[237,238] name[238,239] =[239,240] ([240,241] )[241,242] =>[242,244] {[244,245] if[245,247] ([247,248] name[248,249] )[249,250] throw[250,255] name[256,257] ;[257,258] throw[258,263] name[264,265] }[265,266] end=266
```

## parses: tree

```
Program[0,266] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,38]
      body[0]: IfStatement[16,30]
        test: UnaryExpression[19,21] prefix operator="!"
          argument: Identifier[20,21] name="a"
        consequent: ThrowStatement[22,30]
          argument: Identifier[28,29] name="b"
      body[1]: ThrowStatement[30,37]
        argument: Literal[36,37] value=1 raw="1"
  body[1]: FunctionDeclaration[38,81]
    id: Identifier[47,48] name="g"
    body: BlockStatement[50,81]
      body: IfStatement[51,80]
        test: Identifier[54,55] name="a"
        consequent: ThrowStatement[56,66]
          argument: CallExpression[62,65]
            callee: Identifier[62,63] name="b"
        alternate: ThrowStatement[71,80]
          argument: CallExpression[77,80]
            callee: Identifier[77,78] name="c"
  body[2]: FunctionDeclaration[81,128]
    id: Identifier[90,91] name="h"
    body: BlockStatement[93,128]
      body[0]: IfStatement[94,107]
        test: Identifier[97,98] name="a"
        consequent: ThrowStatement[99,107]
          argument: Identifier[105,106] name="b"
      body[1]: IfStatement[107,120]
        test: Identifier[110,111] name="c"
        consequent: ThrowStatement[112,120]
          argument: Identifier[118,119] name="d"
      body[2]: ThrowStatement[120,127]
        argument: Identifier[126,127] name="e"
  body[3]: FunctionDeclaration[128,163]
    id: Identifier[137,138] name="i"
    body: BlockStatement[140,163]
      body[0]: IfStatement[141,155]
        test: Identifier[144,145] name="a"
        consequent: BlockStatement[146,155]
          body: ThrowStatement[147,154]
            argument: Identifier[153,154] name="b"
      body[1]: ThrowStatement[155,162]
        argument: Identifier[161,162] name="c"
  body[4]: FunctionDeclaration[163,199]
    id: Identifier[172,173] name="j"
    body: BlockStatement[175,199]
      body[0]: IfStatement[176,191]
        test: Identifier[179,180] name="a"
        consequent: ThrowStatement[181,191]
          argument: SequenceExpression[187,190]
            expressions[0]: Identifier[187,188] name="b"
            expressions[1]: Identifier[189,190] name="c"
      body[1]: ThrowStatement[191,198]
        argument: Identifier[197,198] name="d"
  body[5]: FunctionDeclaration[199,238]
    id: Identifier[208,209] name="k"
    body: BlockStatement[211,238]
      body: IfStatement[212,237]
        test: Identifier[215,216] name="a"
        consequent: ThrowStatement[217,225]
          argument: Identifier[223,224] name="b"
        alternate: ThrowStatement[230,237]
          argument: Identifier[236,237] name="b"
  body[6]: ExpressionStatement[238,266]
    expression: AssignmentExpression[238,266] operator="="
      left: Identifier[238,239] name="f"
      right: ArrowFunctionExpression[240,266]
        body: BlockStatement[244,266]
          body[0]: IfStatement[245,258]
            test: Identifier[248,249] name="a"
            consequent: ThrowStatement[250,258]
              argument: Identifier[256,257] name="b"
          body[1]: ThrowStatement[258,265]
            argument: Identifier[264,265] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (!a) throw b;
  throw 1;
}
function g() {
  if (a) throw b(); else throw c();
}
function h() {
  if (a) throw b;
  if (c) throw d;
  throw e;
}
function i() {
  if (a) {
    throw b;
  }
  throw c;
}
function j() {
  if (a) throw b, c;
  throw d;
}
function k() {
  if (a) throw b; else throw b;
}
f =
  () => {
    if (a) throw b;
    throw c;
  };
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(!a)throw b;throw 1}function g(){if(a)throw b();else throw c()}function h(){if(a)throw b;if(c)throw d;throw e}function i(){if(a){throw b}throw c}function j(){if(a)throw b,c;throw d}function k(){if(a)throw b;else throw b}f=()=>{if(a)throw b;throw c};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o,t){throw o?1:t}function g(){throw a?b():c()}function h(){throw a?b:c?d:e}function i(){throw a?b:c}function j(){throw a?(b,c):d}function k(){throw a,b}f=()=>{throw a?b:c};
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(!a)throw b;throw 1}function g(){if(a)throw b();else throw c()}function h(){if(a)throw b;if(c)throw d;throw e}function i(){if(a){throw b}throw c}function j(){if(a)throw b,c;throw d}function k(){if(a)throw b;else throw b}f=()=>{if(a)throw b;throw c}
```
