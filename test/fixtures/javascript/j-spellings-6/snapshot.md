## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] var[20,23] name[24,25] ,[25,26] name[27,32] ;[32,33] name[35,36] =[37,38] ([39,40] name[40,41] </>/<=/>=[42,43] num[44,50]=65535 )[50,51] <</>>/>>>[52,54] num[55,56] ;[56,57] name[59,60] _=[61,65] name[66,67] ;[67,68] name[70,75] =[76,77] ([78,79] name[79,80] </>/<=/>=[81,82] num[83,87]=255 )[87,88] <</>>/>>>[89,91] num[92,93] ;[93,94] name[96,97] _=[98,102] name[103,108] ;[108,109] name[111,112] _=[113,115] name[116,121] ;[121,122] return[124,130] name[131,132] |[133,134] ([135,136] name[136,137] <</>>/>>>[138,140] num[141,142] )[142,143] ;[143,144] }[145,146] function[147,155] name[156,160] ([160,161] name[161,162] )[162,163] {[164,165] var[167,170] name[171,172] =[173,174] name[175,176] +/-[177,178] num[179,180] ,[180,181] name[182,183] ;[183,184] name[186,187] =[188,189] name[190,191] ;[191,192] var[194,197] name[198,199] ,[199,200] name[201,202] =[203,204] name[205,206] ;[206,207] name[209,210] =[211,212] name[213,214] ;[214,215] return[217,223] [[224,225] name[225,226] ,[226,227] name[228,229] ,[229,230] name[231,232] ,[232,233] name[234,235] ][235,236] ;[236,237] }[238,239] name[240,247] .[247,248] name[248,251] ([251,252] name[252,256] ([256,257] num[257,262] )[262,263] ,[263,264] name[265,269] ([269,270] num[270,271] )[271,272] )[272,273] ;[273,274] end=275
```

## parses: tree

```
Program[0,275] sourceType="module"
  body[0]: FunctionDeclaration[0,146]
    id: Identifier[9,13] name="log2"
    params: Identifier[14,15] name="v"
    body: BlockStatement[17,146]
      body[0]: VariableDeclaration[20,33] kind="var"
        declarations[0]: VariableDeclarator[24,25]
          id: Identifier[24,25] name="r"
        declarations[1]: VariableDeclarator[27,32]
          id: Identifier[27,32] name="shift"
      body[1]: ExpressionStatement[35,57]
        expression: AssignmentExpression[35,56] operator="="
          left: Identifier[35,36] name="r"
          right: BinaryExpression[39,56] operator="<<"
            left: BinaryExpression[40,50] operator=">"
              left: Identifier[40,41] name="v"
              right: Literal[44,50] value=65535 raw="0xffff"
            right: Literal[55,56] value=4 raw="4"
      body[2]: ExpressionStatement[59,68]
        expression: AssignmentExpression[59,67] operator=">>>="
          left: Identifier[59,60] name="v"
          right: Identifier[66,67] name="r"
      body[3]: ExpressionStatement[70,94]
        expression: AssignmentExpression[70,93] operator="="
          left: Identifier[70,75] name="shift"
          right: BinaryExpression[78,93] operator="<<"
            left: BinaryExpression[79,87] operator=">"
              left: Identifier[79,80] name="v"
              right: Literal[83,87] value=255 raw="0xff"
            right: Literal[92,93] value=3 raw="3"
      body[4]: ExpressionStatement[96,109]
        expression: AssignmentExpression[96,108] operator=">>>="
          left: Identifier[96,97] name="v"
          right: Identifier[103,108] name="shift"
      body[5]: ExpressionStatement[111,122]
        expression: AssignmentExpression[111,121] operator="|="
          left: Identifier[111,112] name="r"
          right: Identifier[116,121] name="shift"
      body[6]: ReturnStatement[124,144]
        argument: BinaryExpression[131,143] operator="|"
          left: Identifier[131,132] name="r"
          right: BinaryExpression[136,142] operator=">>"
            left: Identifier[136,137] name="v"
            right: Literal[141,142] value=1 raw="1"
  body[1]: FunctionDeclaration[147,239]
    id: Identifier[156,160] name="keep"
    params: Identifier[161,162] name="v"
    body: BlockStatement[164,239]
      body[0]: VariableDeclaration[167,184] kind="var"
        declarations[0]: VariableDeclarator[171,180]
          id: Identifier[171,172] name="a"
          init: BinaryExpression[175,180] operator="+"
            left: Identifier[175,176] name="v"
            right: Literal[179,180] value=1 raw="1"
        declarations[1]: VariableDeclarator[182,183]
          id: Identifier[182,183] name="b"
      body[1]: ExpressionStatement[186,192]
        expression: AssignmentExpression[186,191] operator="="
          left: Identifier[186,187] name="b"
          right: Identifier[190,191] name="a"
      body[2]: VariableDeclaration[194,207] kind="var"
        declarations[0]: VariableDeclarator[198,199]
          id: Identifier[198,199] name="c"
        declarations[1]: VariableDeclarator[201,206]
          id: Identifier[201,202] name="d"
          init: Identifier[205,206] name="v"
      body[3]: ExpressionStatement[209,215]
        expression: AssignmentExpression[209,214] operator="="
          left: Identifier[209,210] name="c"
          right: Identifier[213,214] name="d"
      body[4]: ReturnStatement[217,237]
        argument: ArrayExpression[224,236]
          elements[0]: Identifier[225,226] name="a"
          elements[1]: Identifier[228,229] name="b"
          elements[2]: Identifier[231,232] name="c"
          elements[3]: Identifier[234,235] name="d"
  body[2]: ExpressionStatement[240,274]
    expression: CallExpression[240,273]
      callee: MemberExpression[240,251]
        object: Identifier[240,247] name="console"
        property: Identifier[248,251] name="log"
      arguments[0]: CallExpression[252,263]
        callee: Identifier[252,256] name="log2"
        arguments: Literal[257,262] value=65536 raw="65536"
      arguments[1]: CallExpression[265,272]
        callee: Identifier[265,269] name="keep"
        arguments: Literal[270,271] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function log2(v) {
  var r, shift;
  r = (v > 65535) << 4;
  v >>>= r;
  shift = (v > 255) << 3;
  v >>>= shift;
  r |= shift;
  return r | v >> 1;
}
function keep(v) {
  var a = v + 1, b;
  b = a;
  var c, d = v;
  c = d;
  return [a, b, c, d];
}
console.log(log2(65536), keep(1));
```

## prints {"mode":"minify"}: code

```
function log2(v){var r,shift;r=(v>65535)<<4;v>>>=r;shift=(v>255)<<3;v>>>=shift;r|=shift;return r|v>>1}function keep(v){var a=v+1,b;b=a;var c,d=v;c=d;return[a,b,c,d]}console.log(log2(65536),keep(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function log2(v){var r=(v>65535)<<4,shift;return v>>>=r,v>>>=shift=(v>255)<<3,r|=shift,r|v>>1}function keep(v){var a=v+1;return[a,a,v,v]}console.log(log2(65536),keep(1));
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
console.log(function(r){var v=(r>65535)<<4,t;return r>>>=v,r>>>=t=(r>255)<<3,v|=t,v|r>>1}(65536),function(){var v=2;return[v,v,1,1]}());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"ownedArrayReturns"}}: code

```
console.log(function(r){var v=(r>65535)<<4,t;return r>>>=v,r>>>=t=(r>255)<<3,v|=t,v|r>>1}(65536),function(){var v=2;return[v,v,1,1]}());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"ownedArrayReturns"}}: check

```
throws: index.js still needs a compression pass
```

## prints {"mode":"copy"}: code

```
function log2(v) {
	var r, shift;
	r = (v > 0xffff) << 4;
	v >>>= r;
	shift = (v > 0xff) << 3;
	v >>>= shift;
	r |= shift;
	return r | (v >> 1);
}
function keep(v) {
	var a = v + 1, b;
	b = a;
	var c, d = v;
	c = d;
	return [a, b, c, d];
}
console.log(log2(65536), keep(1));

```
