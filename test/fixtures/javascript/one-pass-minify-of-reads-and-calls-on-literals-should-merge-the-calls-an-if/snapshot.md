## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] name[21,22] ][22,23] }[23,24] function[24,32] name[33,34] ([34,35] name[35,36] )[36,37] {[37,38] if[38,40] ([40,41] name[41,42] )[42,43] return[43,49] name[50,51] ([51,52] num[52,53] )[53,54] ;[54,55] else[55,59] return[60,66] name[67,68] ([68,69] num[69,70] )[70,71] }[71,72] function[72,80] name[81,82] ([82,83] name[83,84] )[84,85] {[85,86] if[86,88] ([88,89] name[89,90] )[90,91] {[91,92] throw[92,97] name[98,99] ([99,100] num[100,101] )[101,102] }[102,103] else[103,107] {[107,108] throw[108,113] name[114,115] ([115,116] num[116,117] )[117,118] }[118,119] }[119,120] function[120,128] name[129,130] ([130,131] name[131,132] )[132,133] {[133,134] if[134,136] ([136,137] !/~[137,138] name[138,139] )[139,140] return[140,146] new[147,150] name[151,152] ([152,153] num[153,154] )[154,155] ;[155,156] else[156,160] return[161,167] new[168,171] name[172,173] ([173,174] num[174,175] )[175,176] }[176,177] function[177,185] name[186,187] ([187,188] name[188,189] ,[189,190] name[190,191] )[191,192] {[192,193] if[193,195] ([195,196] name[196,197] )[197,198] return[198,204] num[205,206] ;[206,207] else[207,211] if[212,214] ([214,215] name[215,216] )[216,217] return[217,223] name[224,225] ([225,226] num[226,227] ,[227,228] name[228,229] )[229,230] ;[230,231] else[231,235] return[236,242] name[243,244] ([244,245] num[245,246] ,[246,247] name[247,248] )[248,249] }[249,250] name[250,251] ([251,252] name[252,253] ,[253,254] name[254,255] ,[255,256] name[256,257] ,[257,258] name[258,259] )[259,260] ;[260,261] end=261
```

## parses: tree

```
Program[0,261] sourceType="module"
  body[0]: FunctionDeclaration[0,24]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,24]
      body: ReturnStatement[14,23]
        argument: ArrayExpression[20,23]
          elements: Identifier[21,22] name="a"
  body[1]: FunctionDeclaration[24,72]
    id: Identifier[33,34] name="r"
    params: Identifier[35,36] name="x"
    body: BlockStatement[37,72]
      body: IfStatement[38,71]
        test: Identifier[41,42] name="x"
        consequent: ReturnStatement[43,55]
          argument: CallExpression[50,54]
            callee: Identifier[50,51] name="f"
            arguments: Literal[52,53] value=1 raw="1"
        alternate: ReturnStatement[60,71]
          argument: CallExpression[67,71]
            callee: Identifier[67,68] name="f"
            arguments: Literal[69,70] value=2 raw="2"
  body[2]: FunctionDeclaration[72,120]
    id: Identifier[81,82] name="t"
    params: Identifier[83,84] name="x"
    body: BlockStatement[85,120]
      body: IfStatement[86,119]
        test: Identifier[89,90] name="x"
        consequent: BlockStatement[91,103]
          body: ThrowStatement[92,102]
            argument: CallExpression[98,102]
              callee: Identifier[98,99] name="f"
              arguments: Literal[100,101] value=1 raw="1"
        alternate: BlockStatement[107,119]
          body: ThrowStatement[108,118]
            argument: CallExpression[114,118]
              callee: Identifier[114,115] name="f"
              arguments: Literal[116,117] value=2 raw="2"
  body[3]: FunctionDeclaration[120,177]
    id: Identifier[129,130] name="n"
    params: Identifier[131,132] name="x"
    body: BlockStatement[133,177]
      body: IfStatement[134,176]
        test: UnaryExpression[137,139] prefix operator="!"
          argument: Identifier[138,139] name="x"
        consequent: ReturnStatement[140,156]
          argument: NewExpression[147,155]
            callee: Identifier[151,152] name="f"
            arguments: Literal[153,154] value=1 raw="1"
        alternate: ReturnStatement[161,176]
          argument: NewExpression[168,176]
            callee: Identifier[172,173] name="f"
            arguments: Literal[174,175] value=2 raw="2"
  body[4]: FunctionDeclaration[177,250]
    id: Identifier[186,187] name="c"
    params[0]: Identifier[188,189] name="x"
    params[1]: Identifier[190,191] name="y"
    body: BlockStatement[192,250]
      body: IfStatement[193,249]
        test: Identifier[196,197] name="x"
        consequent: ReturnStatement[198,207]
          argument: Literal[205,206] value=0 raw="0"
        alternate: IfStatement[212,249]
          test: Identifier[215,216] name="y"
          consequent: ReturnStatement[217,231]
            argument: CallExpression[224,230]
              callee: Identifier[224,225] name="f"
              arguments[0]: Literal[226,227] value=1 raw="1"
              arguments[1]: Identifier[228,229] name="y"
          alternate: ReturnStatement[236,249]
            argument: CallExpression[243,249]
              callee: Identifier[243,244] name="f"
              arguments[0]: Literal[245,246] value=2 raw="2"
              arguments[1]: Identifier[247,248] name="y"
  body[5]: ExpressionStatement[250,261]
    expression: CallExpression[250,260]
      callee: Identifier[250,251] name="g"
      arguments[0]: Identifier[252,253] name="r"
      arguments[1]: Identifier[254,255] name="t"
      arguments[2]: Identifier[256,257] name="n"
      arguments[3]: Identifier[258,259] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [a];
}
function r(x) {
  if (x) return f(1); else return f(2);
}
function t(x) {
  if (x) {
    throw f(1);
  } else {
    throw f(2);
  }
}
function n(x) {
  if (!x) return new f(1); else return new f(2);
}
function c(x, y) {
  if (x) return 0; else if (y) return f(1, y); else return f(2, y);
}
g(r, t, n, c);
```

## prints {"mode":"minify"}: code

```
function f(a){return[a]}function r(x){if(x)return f(1);else return f(2)}function t(x){if(x){throw f(1)}else{throw f(2)}}function n(x){if(!x)return new f(1);else return new f(2)}function c(x,y){if(x)return 0;else if(y)return f(1,y);else return f(2,y)}g(r,t,n,c);
```

## prints {"mode":"copy"}: code

```
function f(a){return[a]}function r(x){if(x)return f(1);else return f(2)}function t(x){if(x){throw f(1)}else{throw f(2)}}function n(x){if(!x)return new f(1);else return new f(2)}function c(x,y){if(x)return 0;else if(y)return f(1,y);else return f(2,y)}g(r,t,n,c);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){return[a]}function r(x){return f(x?1:2)}function t(x){throw f(x?1:2)}function n(x){return new f(x?2:1)}function c(x,y){return x?0:f(y?1:2)}g(r,t,n,c);
```
