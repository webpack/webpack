## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] return[19,25] ([26,27] num[27,28] |[29,30] !/~[31,32] ([32,33] name[33,34] </>/<=/>=[35,36] num[37,38] )[38,39] )[39,40] ^[41,42] name[43,44] ;[44,45] }[46,47] function[48,56] name[57,58] ([58,59] name[59,60] ,[60,61] name[62,63] )[63,64] {[65,66] return[67,73] name[74,75] ^[76,77] ([78,79] num[79,80] |[81,82] !/~[83,84] name[84,85] )[85,86] ;[86,87] }[88,89] function[90,98] name[99,100] ([100,101] name[101,102] )[102,103] {[104,105] return[106,112] ([113,114] num[114,115] |[116,117] !/~[118,119] name[119,120] )[120,121] &[122,123] num[124,125] ;[125,126] }[127,128] function[129,137] name[138,139] ([139,140] name[140,141] ,[141,142] name[143,144] )[144,145] {[146,147] return[148,154] ([155,156] num[156,157] |[158,159] name[160,161] *[162,163] name[164,165] )[165,166] ^[167,168] num[169,170] ;[170,171] }[172,173] function[174,182] name[183,184] ([184,185] name[185,186] ,[186,187] name[188,189] )[189,190] {[191,192] return[193,199] ([200,201] num[201,202] |[203,204] name[205,206] )[206,207] ^[208,209] name[210,211] ;[211,212] }[213,214] function[215,223] name[224,225] ([225,226] name[226,227] )[227,228] {[229,230] return[231,237] ([238,239] num[239,240] |[241,242] name[243,244] )[244,245] ^[246,247] num[248,250]=1n ;[250,251] }[252,253] function[254,262] name[263,264] ([264,265] name[265,266] ,[266,267] name[268,269] )[269,270] {[271,272] return[273,279] ([280,281] num[281,282] |[283,284] +/-[285,286] name[286,287] )[287,288] <</>>/>>>[289,291] name[292,293] ;[293,294] }[295,296] end=297
```

## parses: tree

```
Program[0,297] sourceType="module"
  body[0]: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="a"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[14,15] name="y"
    body: BlockStatement[17,47]
      body: ReturnStatement[19,45]
        argument: BinaryExpression[26,44] operator="^"
          left: BinaryExpression[27,39] operator="|"
            left: Literal[27,28] value=0 raw="0"
            right: UnaryExpression[31,39] prefix operator="!"
              argument: BinaryExpression[33,38] operator="<"
                left: Identifier[33,34] name="x"
                right: Literal[37,38] value=0 raw="0"
          right: Identifier[43,44] name="y"
  body[1]: FunctionDeclaration[48,89]
    id: Identifier[57,58] name="b"
    params[0]: Identifier[59,60] name="x"
    params[1]: Identifier[62,63] name="y"
    body: BlockStatement[65,89]
      body: ReturnStatement[67,87]
        argument: BinaryExpression[74,86] operator="^"
          left: Identifier[74,75] name="y"
          right: BinaryExpression[79,85] operator="|"
            left: Literal[79,80] value=0 raw="0"
            right: UnaryExpression[83,85] prefix operator="!"
              argument: Identifier[84,85] name="x"
  body[2]: FunctionDeclaration[90,128]
    id: Identifier[99,100] name="c"
    params: Identifier[101,102] name="x"
    body: BlockStatement[104,128]
      body: ReturnStatement[106,126]
        argument: BinaryExpression[113,125] operator="&"
          left: BinaryExpression[114,120] operator="|"
            left: Literal[114,115] value=0 raw="0"
            right: UnaryExpression[118,120] prefix operator="!"
              argument: Identifier[119,120] name="x"
          right: Literal[124,125] value=1 raw="1"
  body[3]: FunctionDeclaration[129,173]
    id: Identifier[138,139] name="d"
    params[0]: Identifier[140,141] name="x"
    params[1]: Identifier[143,144] name="y"
    body: BlockStatement[146,173]
      body: ReturnStatement[148,171]
        argument: BinaryExpression[155,170] operator="^"
          left: BinaryExpression[156,165] operator="|"
            left: Literal[156,157] value=0 raw="0"
            right: BinaryExpression[160,165] operator="*"
              left: Identifier[160,161] name="x"
              right: Identifier[164,165] name="y"
          right: Literal[169,170] value=1 raw="1"
  body[4]: FunctionDeclaration[174,214]
    id: Identifier[183,184] name="e"
    params[0]: Identifier[185,186] name="x"
    params[1]: Identifier[188,189] name="y"
    body: BlockStatement[191,214]
      body: ReturnStatement[193,212]
        argument: BinaryExpression[200,211] operator="^"
          left: BinaryExpression[201,206] operator="|"
            left: Literal[201,202] value=0 raw="0"
            right: Identifier[205,206] name="x"
          right: Identifier[210,211] name="y"
  body[5]: FunctionDeclaration[215,253]
    id: Identifier[224,225] name="f"
    params: Identifier[226,227] name="x"
    body: BlockStatement[229,253]
      body: ReturnStatement[231,251]
        argument: BinaryExpression[238,250] operator="^"
          left: BinaryExpression[239,244] operator="|"
            left: Literal[239,240] value=0 raw="0"
            right: Identifier[243,244] name="x"
          right: Literal[248,250] value=1n raw="1n"
  body[6]: FunctionDeclaration[254,296]
    id: Identifier[263,264] name="g"
    params[0]: Identifier[265,266] name="x"
    params[1]: Identifier[268,269] name="y"
    body: BlockStatement[271,296]
      body: ReturnStatement[273,294]
        argument: BinaryExpression[280,293] operator="<<"
          left: BinaryExpression[281,287] operator="|"
            left: Literal[281,282] value=0 raw="0"
            right: UnaryExpression[285,287] prefix operator="-"
              argument: Identifier[286,287] name="x"
          right: Identifier[292,293] name="y"
```

## prints {"mode":"beautify"}: code

```
function a(x, y) {
  return (0 | !(x < 0)) ^ y;
}
function b(x, y) {
  return y ^ (0 | !x);
}
function c(x) {
  return (0 | !x) & 1;
}
function d(x, y) {
  return (0 | x * y) ^ 1;
}
function e(x, y) {
  return (0 | x) ^ y;
}
function f(x) {
  return (0 | x) ^ 1n;
}
function g(x, y) {
  return (0 | -x) << y;
}
```

## prints {"mode":"minify"}: code

```
function a(x,y){return(0|!(x<0))^y}function b(x,y){return y^(0|!x)}function c(x){return(0|!x)&1}function d(x,y){return(0|x*y)^1}function e(x,y){return(0|x)^y}function f(x){return(0|x)^1n}function g(x,y){return(0|-x)<<y}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(n,r){return!(n<0)^r}function b(n,r){return r^!n}function c(n){return!n&1}function d(n,r){return n*r^1}function e(n,r){return(0|n)^r}function f(n){return(0|n)^1n}function g(n,r){return(0|-n)<<r}
```

## prints {"mode":"copy"}: code

```
function a(x, y) { return (0 | !(x < 0)) ^ y; }
function b(x, y) { return y ^ (0 | !x); }
function c(x) { return (0 | !x) & 1; }
function d(x, y) { return (0 | x * y) ^ 1; }
function e(x, y) { return (0 | x) ^ y; }
function f(x) { return (0 | x) ^ 1n; }
function g(x, y) { return (0 | -x) << y; }

```
