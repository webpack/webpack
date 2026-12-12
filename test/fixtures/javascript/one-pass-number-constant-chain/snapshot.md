## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] const[20,25] name[26,27] =[28,29] num[30,39] ;[39,40] const[42,47] name[48,49] =[50,51] num[52,61] +/-[62,63] name[64,65] ;[65,66] const[68,73] name[74,75] =[76,77] num[78,79] +/-[80,81] name[82,83] +/-[84,85] name[86,87] ;[87,88] const[90,95] name[96,97] =[98,99] num[100,101] +/-[102,103] name[104,105] +/-[106,107] name[108,109] ;[109,110] return[112,118] name[119,120] +/-[121,122] name[123,124] ;[124,125] }[126,127] function[128,136] name[137,147] ([147,148] )[148,149] {[150,151] name[153,156] name[157,158] =[159,160] num[161,162] ,[162,163] name[164,165] =[166,167] num[168,169] ,[169,170] name[171,172] =[173,174] num[175,176] +/-[177,178] name[179,180] +/-[181,182] name[183,184] ;[184,185] return[187,193] name[194,195] *[196,197] name[198,199] ;[199,200] }[201,202] function[203,211] name[212,223] ([223,224] )[224,225] {[226,227] const[229,234] name[235,236] =[237,238] num[239,248] ;[248,249] const[251,256] name[257,258] =[259,260] name[261,262] +/-[263,264] num[265,266] ;[266,267] return[269,275] [[276,277] name[277,278] ,[278,279] name[280,281] ,[281,282] name[283,284] ,[284,285] name[286,287] ][287,288] ;[288,289] }[290,291] function[292,300] name[301,308] ([308,309] )[309,310] {[311,312] const[314,319] name[320,321] =[322,323] string[324,347|325,346]="a long string literal" ;[347,348] const[350,355] name[356,357] =[358,359] name[360,361] +/-[362,363] string[364,367|365,366]="!" ;[367,368] const[370,375] name[376,377] =[378,379] name[380,381] +/-[382,383] string[384,387|385,386]="?" ;[387,388] return[390,396] name[397,398] +/-[399,400] name[401,402] ;[402,403] }[404,405] function[406,414] name[415,422] ([422,423] )[423,424] {[425,426] name[428,431] name[432,433] =[434,435] num[436,445] ;[445,446] const[448,453] name[454,455] =[456,457] name[458,459] +/-[460,461] num[462,463] ;[463,464] name[466,467] ++/--[467,469] ;[469,470] return[472,478] [[479,480] name[480,481] ,[481,482] name[483,484] ,[484,485] name[486,487] ][487,488] ;[488,489] }[490,491] name[492,499] .[499,500] name[500,503] ([503,504] name[504,509] ([509,510] )[510,511] ,[511,512] name[513,523] ([523,524] )[524,525] ,[525,526] name[527,538] ([538,539] )[539,540] ,[540,541] name[542,549] ([549,550] )[550,551] ,[551,552] name[553,560] ([560,561] )[561,562] )[562,563] ;[563,564] end=565
```

## parses: tree

```
Program[0,565] sourceType="module"
  body[0]: FunctionDeclaration[0,127]
    id: Identifier[9,14] name="chain"
    body: BlockStatement[17,127]
      body[0]: VariableDeclaration[20,40] kind="const"
        declarations: VariableDeclarator[26,39]
          id: Identifier[26,27] name="a"
          init: Literal[30,39] value=131755649 raw="131755649"
      body[1]: VariableDeclaration[42,66] kind="const"
        declarations: VariableDeclarator[48,65]
          id: Identifier[48,49] name="b"
          init: BinaryExpression[52,65] operator="+"
            left: Literal[52,61] value=213185123 raw="213185123"
            right: Identifier[64,65] name="a"
      body[2]: VariableDeclaration[68,88] kind="const"
        declarations: VariableDeclarator[74,87]
          id: Identifier[74,75] name="c"
          init: BinaryExpression[78,87] operator="+"
            left: BinaryExpression[78,83] operator="+"
              left: Literal[78,79] value=7 raw="7"
              right: Identifier[82,83] name="b"
            right: Identifier[86,87] name="a"
      body[3]: VariableDeclaration[90,110] kind="const"
        declarations: VariableDeclarator[96,109]
          id: Identifier[96,97] name="d"
          init: BinaryExpression[100,109] operator="+"
            left: BinaryExpression[100,105] operator="+"
              left: Literal[100,101] value=6 raw="6"
              right: Identifier[104,105] name="c"
            right: Identifier[108,109] name="b"
      body[4]: ReturnStatement[112,125]
        argument: BinaryExpression[119,124] operator="+"
          left: Identifier[119,120] name="d"
          right: Identifier[123,124] name="c"
  body[1]: FunctionDeclaration[128,202]
    id: Identifier[137,147] name="shortChain"
    body: BlockStatement[150,202]
      body[0]: VariableDeclaration[153,185] kind="let"
        declarations[0]: VariableDeclarator[157,162]
          id: Identifier[157,158] name="a"
          init: Literal[161,162] value=1 raw="1"
        declarations[1]: VariableDeclarator[164,169]
          id: Identifier[164,165] name="b"
          init: Literal[168,169] value=2 raw="2"
        declarations[2]: VariableDeclarator[171,184]
          id: Identifier[171,172] name="c"
          init: BinaryExpression[175,184] operator="+"
            left: BinaryExpression[175,180] operator="+"
              left: Literal[175,176] value=7 raw="7"
              right: Identifier[179,180] name="b"
            right: Identifier[183,184] name="a"
      body[1]: ReturnStatement[187,200]
        argument: BinaryExpression[194,199] operator="*"
          left: Identifier[194,195] name="c"
          right: Identifier[198,199] name="c"
  body[2]: FunctionDeclaration[203,291]
    id: Identifier[212,223] name="readOutside"
    body: BlockStatement[226,291]
      body[0]: VariableDeclaration[229,249] kind="const"
        declarations: VariableDeclarator[235,248]
          id: Identifier[235,236] name="a"
          init: Literal[239,248] value=123456789 raw="123456789"
      body[1]: VariableDeclaration[251,267] kind="const"
        declarations: VariableDeclarator[257,266]
          id: Identifier[257,258] name="b"
          init: BinaryExpression[261,266] operator="+"
            left: Identifier[261,262] name="a"
            right: Literal[265,266] value=1 raw="1"
      body[2]: ReturnStatement[269,289]
        argument: ArrayExpression[276,288]
          elements[0]: Identifier[277,278] name="b"
          elements[1]: Identifier[280,281] name="a"
          elements[2]: Identifier[283,284] name="a"
          elements[3]: Identifier[286,287] name="a"
  body[3]: FunctionDeclaration[292,405]
    id: Identifier[301,308] name="strings"
    body: BlockStatement[311,405]
      body[0]: VariableDeclaration[314,348] kind="const"
        declarations: VariableDeclarator[320,347]
          id: Identifier[320,321] name="a"
          init: Literal[324,347] value="a long string literal" raw="\"a long string literal\""
      body[1]: VariableDeclaration[350,368] kind="const"
        declarations: VariableDeclarator[356,367]
          id: Identifier[356,357] name="b"
          init: BinaryExpression[360,367] operator="+"
            left: Identifier[360,361] name="a"
            right: Literal[364,367] value="!" raw="\"!\""
      body[2]: VariableDeclaration[370,388] kind="const"
        declarations: VariableDeclarator[376,387]
          id: Identifier[376,377] name="c"
          init: BinaryExpression[380,387] operator="+"
            left: Identifier[380,381] name="b"
            right: Literal[384,387] value="?" raw="\"?\""
      body[3]: ReturnStatement[390,403]
        argument: BinaryExpression[397,402] operator="+"
          left: Identifier[397,398] name="c"
          right: Identifier[401,402] name="b"
  body[4]: FunctionDeclaration[406,491]
    id: Identifier[415,422] name="written"
    body: BlockStatement[425,491]
      body[0]: VariableDeclaration[428,446] kind="let"
        declarations: VariableDeclarator[432,445]
          id: Identifier[432,433] name="a"
          init: Literal[436,445] value=123456789 raw="123456789"
      body[1]: VariableDeclaration[448,464] kind="const"
        declarations: VariableDeclarator[454,463]
          id: Identifier[454,455] name="b"
          init: BinaryExpression[458,463] operator="+"
            left: Identifier[458,459] name="a"
            right: Literal[462,463] value=1 raw="1"
      body[2]: ExpressionStatement[466,470]
        expression: UpdateExpression[466,469] operator="++"
          argument: Identifier[466,467] name="a"
      body[3]: ReturnStatement[472,489]
        argument: ArrayExpression[479,488]
          elements[0]: Identifier[480,481] name="a"
          elements[1]: Identifier[483,484] name="b"
          elements[2]: Identifier[486,487] name="b"
  body[5]: ExpressionStatement[492,564]
    expression: CallExpression[492,563]
      callee: MemberExpression[492,503]
        object: Identifier[492,499] name="console"
        property: Identifier[500,503] name="log"
      arguments[0]: CallExpression[504,511]
        callee: Identifier[504,509] name="chain"
      arguments[1]: CallExpression[513,525]
        callee: Identifier[513,523] name="shortChain"
      arguments[2]: CallExpression[527,540]
        callee: Identifier[527,538] name="readOutside"
      arguments[3]: CallExpression[542,551]
        callee: Identifier[542,549] name="strings"
      arguments[4]: CallExpression[553,562]
        callee: Identifier[553,560] name="written"
```

## prints {"mode":"beautify"}: code

```
function chain() {
  const a = 131755649;
  const b = 213185123 + a;
  const c = 7 + b + a;
  const d = 6 + c + b;
  return d + c;
}
function shortChain() {
  let a = 1, b = 2, c = 7 + b + a;
  return c * c;
}
function readOutside() {
  const a = 123456789;
  const b = a + 1;
  return [b, a, a, a];
}
function strings() {
  const a = "a long string literal";
  const b = a + "!";
  const c = b + "?";
  return c + b;
}
function written() {
  let a = 123456789;
  const b = a + 1;
  a++;
  return [a, b, b];
}
console.log(chain(), shortChain(), readOutside(), strings(), written());
```

## prints {"mode":"minify"}: code

```
function chain(){const a=131755649;const b=213185123+a;const c=7+b+a;const d=6+c+b;return d+c}function shortChain(){let a=1,b=2,c=7+b+a;return c*c}function readOutside(){const a=123456789;const b=a+1;return[b,a,a,a]}function strings(){const a="a long string literal";const b=a+"!";const c=b+"?";return c+b}function written(){let a=123456789;const b=a+1;a++;return[a,b,b]}console.log(chain(),shortChain(),readOutside(),strings(),written());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log(1298333634,100,function(){let n=123456789;return[n+1,n,n,n]}(),function(){let n="a long string literal!";return n+"?"+n}(),function(){let t=123456790;return[123456790,t,t]}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function chain(){return 1298333634}function shortChain(){return 100}function readOutside(){let a=123456789;return[a+1,a,a,a]}function strings(){let b="a long string literal!";return b+"?"+b}function written(){let b=123456790;return[123456790,b,b]}console.log(chain(),shortChain(),readOutside(),strings(),written());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
function chain(){return 1298333634}function shortChain(){return 100}function readOutside(){let a=123456789;return[a+1,a,a,a]}function strings(){let b="a long string literal!";return b+"?"+b}function written(){let b=123456790;return[123456790,b,b]}console.log(chain(),shortChain(),readOutside(),strings(),written());
```

## prints {"mode":"copy"}: code

```
function chain() {
	const a = 131755649;
	const b = 213185123 + a;
	const c = 7 + b + a;
	const d = 6 + c + b;
	return d + c;
}
function shortChain() {
	let a = 1, b = 2, c = 7 + b + a;
	return c * c;
}
function readOutside() {
	const a = 123456789;
	const b = a + 1;
	return [b, a, a, a];
}
function strings() {
	const a = "a long string literal";
	const b = a + "!";
	const c = b + "?";
	return c + b;
}
function written() {
	let a = 123456789;
	const b = a + 1;
	a++;
	return [a, b, b];
}
console.log(chain(), shortChain(), readOutside(), strings(), written());

```
