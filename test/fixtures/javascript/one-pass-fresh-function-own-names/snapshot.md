## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,10] ;[10,11] !/~[12,13] ([13,14] function[14,22] ([23,24] name[24,25] )[25,26] {[27,28] name[30,37] .[37,38] name[38,41] ([41,42] name[42,43] ([43,44] )[44,45] )[45,46] ;[46,47] }[48,49] )[49,50] ([50,51] function[51,59] ([60,61] name[61,62] )[62,63] {[64,65] return[67,73] name[74,75] ;[75,76] }[77,78] )[78,79] ;[79,80] !/~[81,82] ([82,83] function[83,91] ([92,93] name[93,94] )[94,95] {[96,97] name[99,106] .[106,107] name[107,110] ([110,111] name[111,112] ([112,113] num[113,114] )[114,115] )[115,116] ;[116,117] }[118,119] )[119,120] ([120,121] function[121,129] ([130,131] name[131,132] )[132,133] {[134,135] var[137,140] name[141,142] =[143,144] name[145,146] +/-[147,148] num[149,150] ;[150,151] return[153,159] name[160,161] ;[161,162] }[163,164] )[164,165] ;[165,166] !/~[167,168] ([168,169] function[169,177] ([178,179] name[179,180] )[180,181] {[182,183] name[185,192] .[192,193] name[193,196] ([196,197] name[197,198] ([198,199] num[199,200] )[200,201] )[201,202] ;[202,203] }[204,205] )[205,206] ([206,207] function[207,215] name[216,217] ([217,218] name[218,219] )[219,220] {[221,222] return[224,230] name[231,232] ?[233,234] name[235,236] ([236,237] name[237,238] +/-[239,240] num[241,242] )[242,243] +/-[244,245] num[246,247] :[248,249] num[250,251] ;[251,252] }[253,254] )[254,255] ;[255,256] name[257,264] .[264,265] name[265,268] ([268,269] name[269,270] )[270,271] ;[271,272] end=273
```

## parses: tree

```
Program[0,273] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="a"
      init: Literal[8,10] value=42 raw="42"
  body[1]: ExpressionStatement[12,80]
    expression: UnaryExpression[12,79] prefix operator="!"
      argument: CallExpression[13,79]
        callee: FunctionExpression[14,49]
          params: Identifier[24,25] name="a"
          body: BlockStatement[27,49]
            body: ExpressionStatement[30,47]
              expression: CallExpression[30,46]
                callee: MemberExpression[30,41]
                  object: Identifier[30,37] name="console"
                  property: Identifier[38,41] name="log"
                arguments: CallExpression[42,45]
                  callee: Identifier[42,43] name="a"
        arguments: FunctionExpression[51,78]
          params: Identifier[61,62] name="a"
          body: BlockStatement[64,78]
            body: ReturnStatement[67,76]
              argument: Identifier[74,75] name="a"
  body[2]: ExpressionStatement[81,166]
    expression: UnaryExpression[81,165] prefix operator="!"
      argument: CallExpression[82,165]
        callee: FunctionExpression[83,119]
          params: Identifier[93,94] name="a"
          body: BlockStatement[96,119]
            body: ExpressionStatement[99,117]
              expression: CallExpression[99,116]
                callee: MemberExpression[99,110]
                  object: Identifier[99,106] name="console"
                  property: Identifier[107,110] name="log"
                arguments: CallExpression[111,115]
                  callee: Identifier[111,112] name="a"
                  arguments: Literal[113,114] value=3 raw="3"
        arguments: FunctionExpression[121,164]
          params: Identifier[131,132] name="b"
          body: BlockStatement[134,164]
            body[0]: VariableDeclaration[137,151] kind="var"
              declarations: VariableDeclarator[141,150]
                id: Identifier[141,142] name="a"
                init: BinaryExpression[145,150] operator="+"
                  left: Identifier[145,146] name="b"
                  right: Literal[149,150] value=1 raw="1"
            body[1]: ReturnStatement[153,162]
              argument: Identifier[160,161] name="a"
  body[3]: ExpressionStatement[167,256]
    expression: UnaryExpression[167,255] prefix operator="!"
      argument: CallExpression[168,255]
        callee: FunctionExpression[169,205]
          params: Identifier[179,180] name="a"
          body: BlockStatement[182,205]
            body: ExpressionStatement[185,203]
              expression: CallExpression[185,202]
                callee: MemberExpression[185,196]
                  object: Identifier[185,192] name="console"
                  property: Identifier[193,196] name="log"
                arguments: CallExpression[197,201]
                  callee: Identifier[197,198] name="a"
                  arguments: Literal[199,200] value=4 raw="4"
        arguments: FunctionExpression[207,254]
          id: Identifier[216,217] name="a"
          params: Identifier[218,219] name="b"
          body: BlockStatement[221,254]
            body: ReturnStatement[224,252]
              argument: ConditionalExpression[231,251]
                test: Identifier[231,232] name="b"
                consequent: BinaryExpression[235,247] operator="+"
                  left: CallExpression[235,243]
                    callee: Identifier[235,236] name="a"
                    arguments: BinaryExpression[237,242] operator="-"
                      left: Identifier[237,238] name="b"
                      right: Literal[241,242] value=1 raw="1"
                  right: Literal[246,247] value=1 raw="1"
                alternate: Literal[250,251] value=0 raw="0"
  body[4]: ExpressionStatement[257,272]
    expression: CallExpression[257,271]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments: Identifier[269,270] name="a"
```

## prints {"mode":"beautify"}: code

```
var a = 42;
!function(a) {
  console.log(a());
}(
  function(a) {
    return a;
  }
);
!function(a) {
  console.log(a(3));
}(
  function(b) {
    var a = b + 1;
    return a;
  }
);
!function(a) {
  console.log(a(4));
}(
  function a(b) {
    return b ? a(b - 1) + 1 : 0;
  }
);
console.log(a);
```

## prints {"mode":"minify"}: code

```
var a=42;!function(a){console.log(a())}(function(a){return a});!function(a){console.log(a(3))}(function(b){var a=b+1;return a});!function(a){console.log(a(4))}(function a(b){return b?a(b-1)+1:0});console.log(a);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(void 0),console.log(4),console.log(function a(b){return b?a(b-1)+1:0}(4)),console.log(42);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=42;console.log(void 0),console.log(4),console.log(function a(b){return b?a(b-1)+1:0}(4)),console.log(a);
```

## prints {"mode":"copy"}: code

```
var a = 42;
!(function (a) {
	console.log(a());
})(function (a) {
	return a;
});
!(function (a) {
	console.log(a(3));
})(function (b) {
	var a = b + 1;
	return a;
});
!(function (a) {
	console.log(a(4));
})(function a(b) {
	return b ? a(b - 1) + 1 : 0;
});
console.log(a);

```
