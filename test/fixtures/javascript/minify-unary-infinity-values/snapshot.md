## tokenizes: tokens

```
name[0,10] .[10,11] name[11,24] =[25,26] function[27,35] ([36,37] )[37,38] {[39,40] return[42,48] +/-[49,50] ([50,51] ([51,52] num[52,53] /[54,55] num[56,57] )[57,58] *[59,60] num[61,62] )[62,63] ;[63,64] }[65,66] ;[66,67] name[68,78] .[78,79] name[79,93] =[94,95] function[96,104] ([105,106] )[106,107] {[108,109] return[111,117] +/-[118,119] name[119,123] .[123,124] name[124,127] ([127,128] )[128,129] ;[129,130] }[131,132] ;[132,133] name[134,144] .[144,145] name[145,161] =[162,163] function[164,172] ([173,174] )[174,175] {[176,177] return[179,185] +/-[186,187] ([187,188] num[188,189] **[190,192] num[193,197] )[197,198] ;[198,199] }[200,201] ;[201,202] name[203,213] .[213,214] name[214,233] =[234,235] function[236,244] ([245,246] )[246,247] {[248,249] return[251,257] +/-[258,259] ([259,260] num[260,261] /[262,263] num[264,265] )[265,266] ;[266,267] }[268,269] ;[269,270] name[271,281] .[281,282] name[282,297] =[298,299] function[300,308] ([309,310] )[310,311] {[312,313] return[315,321] +/-[322,323] name[323,331] ;[331,332] }[333,334] ;[334,335] end=336
```

## parses: tree

```
Program[0,336] sourceType="module"
  body[0]: ExpressionStatement[0,67]
    expression: AssignmentExpression[0,66] operator="="
      left: MemberExpression[0,24]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,24] name="infinityUnary"
      right: FunctionExpression[27,66]
        body: BlockStatement[39,66]
          body: ReturnStatement[42,64]
            argument: UnaryExpression[49,63] prefix operator="-"
              argument: BinaryExpression[51,62] operator="*"
                left: BinaryExpression[52,57] operator="/"
                  left: Literal[52,53] value=3 raw="3"
                  right: Literal[56,57] value=0 raw="0"
                right: Literal[61,62] value=2 raw="2"
  body[1]: ExpressionStatement[68,133]
    expression: AssignmentExpression[68,132] operator="="
      left: MemberExpression[68,93]
        object: Identifier[68,78] name="globalThis"
        property: Identifier[79,93] name="infinityNative"
      right: FunctionExpression[96,132]
        body: BlockStatement[108,132]
          body: ReturnStatement[111,130]
            argument: UnaryExpression[118,129] prefix operator="-"
              argument: CallExpression[119,129]
                callee: MemberExpression[119,127]
                  object: Identifier[119,123] name="Math"
                  property: Identifier[124,127] name="max"
  body[2]: ExpressionStatement[134,202]
    expression: AssignmentExpression[134,201] operator="="
      left: MemberExpression[134,161]
        object: Identifier[134,144] name="globalThis"
        property: Identifier[145,161] name="infinityOverflow"
      right: FunctionExpression[164,201]
        body: BlockStatement[176,201]
          body: ReturnStatement[179,199]
            argument: UnaryExpression[186,198] prefix operator="-"
              argument: BinaryExpression[188,197] operator="**"
                left: Literal[188,189] value=2 raw="2"
                right: Literal[193,197] value=1024 raw="1024"
  body[3]: ExpressionStatement[203,270]
    expression: AssignmentExpression[203,269] operator="="
      left: MemberExpression[203,233]
        object: Identifier[203,213] name="globalThis"
        property: Identifier[214,233] name="infinityRawDivision"
      right: FunctionExpression[236,269]
        body: BlockStatement[248,269]
          body: ReturnStatement[251,267]
            argument: UnaryExpression[258,266] prefix operator="-"
              argument: BinaryExpression[260,265] operator="/"
                left: Literal[260,261] value=2 raw="2"
                right: Literal[264,265] value=0 raw="0"
  body[4]: ExpressionStatement[271,335]
    expression: AssignmentExpression[271,334] operator="="
      left: MemberExpression[271,297]
        object: Identifier[271,281] name="globalThis"
        property: Identifier[282,297] name="infinityLiteral"
      right: FunctionExpression[300,334]
        body: BlockStatement[312,334]
          body: ReturnStatement[315,332]
            argument: UnaryExpression[322,331] prefix operator="-"
              argument: Identifier[323,331] name="Infinity"
```

## prints {"mode":"beautify"}: code

```
globalThis.infinityUnary = function () {
  return -(3 / 0 * 2);
};
globalThis.infinityNative = function () {
  return -Math.max();
};
globalThis.infinityOverflow = function () {
  return -(2 ** 1024);
};
globalThis.infinityRawDivision = function () {
  return -(2 / 0);
};
globalThis.infinityLiteral = function () {
  return -Infinity;
};
```

## prints {"mode":"minify"}: code

```
globalThis.infinityUnary=function(){return-(3/0*2)};globalThis.infinityNative=function(){return-Math.max()};globalThis.infinityOverflow=function(){return-(2**1024)};globalThis.infinityRawDivision=function(){return-(2/0)};globalThis.infinityLiteral=function(){return-Infinity};
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{"toplevel":true}}: code

```
globalThis.infinityUnary=function(){return-1/0},globalThis.infinityNative=function(){return 1/0},globalThis.infinityOverflow=function(){return-1/0},globalThis.infinityRawDivision=function(){return-1/0},globalThis.infinityLiteral=function(){return-1/0};
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{"toplevel":true}}: code

```
globalThis.infinityUnary=function(){return-1/0},globalThis.infinityNative=function(){return 1/0},globalThis.infinityOverflow=function(){return-1/0},globalThis.infinityRawDivision=function(){return-1/0},globalThis.infinityLiteral=function(){return-1/0};
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
globalThis.infinityUnary=function(){return-1/0},globalThis.infinityNative=function(){return 1/0},globalThis.infinityOverflow=function(){return-1/0},globalThis.infinityRawDivision=function(){return-1/0},globalThis.infinityLiteral=function(){return-1/0};
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 globalThis.infinityUnary= <- 1:0 globalThis
1:25 function(){ <- 1:27
1:36 return <- 2:1
1:42 -1/0}, <- 2:8
1:48 globalThis.infinityNative= <- 4:0 globalThis
1:74 function(){ <- 4:28
1:85 return  <- 5:1
1:92 1/0}, <- 5:8
1:97 globalThis.infinityOverflow= <- 7:0 globalThis
1:125 function(){ <- 7:30
1:136 return <- 8:1
1:142 -1/0}, <- 8:8
1:148 globalThis.infinityRawDivision= <- 10:0 globalThis
1:179 function(){ <- 10:33
1:190 return <- 11:1
1:196 -1/0}, <- 11:8
1:202 globalThis.infinityLiteral= <- 13:0 globalThis
1:229 function(){ <- 13:29
1:240 return <- 14:1
1:246 -1/0}; <- 14:8
```

## prints {"mode":"copy"}: code

```
globalThis.infinityUnary = function () {
	return -((3 / 0) * 2);
};
globalThis.infinityNative = function () {
	return -Math.max();
};
globalThis.infinityOverflow = function () {
	return -(2 ** 1024);
};
globalThis.infinityRawDivision = function () {
	return -(2 / 0);
};
globalThis.infinityLiteral = function () {
	return -Infinity;
};

```
