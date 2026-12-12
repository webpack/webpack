## tokenizes: tokens

```
comment[0,91|2,91|0,2]// function[92,100] name[101,108] ([108,109] name[109,110] )[110,111] {[112,113] var[115,118] name[119,120] =[121,122] name[123,124] +/-[125,126] num[127,128] ,[128,129] name[132,133] =[134,135] string[136,142|137,141]="FAIL" ;[142,143] name[145,146] =[147,148] name[149,150] ;[150,151] name[153,160] .[160,161] name[161,164] ([164,165] name[165,166] ,[166,167] name[168,169] )[169,170] ;[170,171] return[173,179] [[180,181] name[181,182] ,[182,183] name[184,185] ][185,186] ;[186,187] }[188,189] function[190,198] name[199,207] ([207,208] )[208,209] {[210,211] var[213,216] name[217,218] =[219,220] [[221,222] ][222,223] ,[223,224] name[227,228] =[229,230] num[231,232] ;[232,233] name[235,236] =[237,238] string[239,244|240,243]="two" ;[244,245] return[247,253] [[254,255] name[255,256] ,[256,257] name[258,259] ,[259,260] name[261,262] ][262,263] ;[263,264] }[265,266] function[267,275] name[276,281] ([281,282] name[282,283] )[283,284] {[285,286] var[288,291] name[292,293] =[294,295] num[296,297] ;[297,298] name[300,301] =[302,303] name[304,305] +/-[306,307] name[308,309] ;[309,310] return[312,318] [[319,320] name[320,321] ,[321,322] name[323,324] ][324,325] ;[325,326] }[327,328] function[329,337] name[338,342] ([342,343] name[343,344] )[344,345] {[346,347] var[349,352] name[353,354] =[355,356] num[357,358] ;[358,359] name[361,362] =[363,364] name[365,366] ([366,367] )[367,368] ;[368,369] return[371,377] [[378,379] name[379,380] ,[380,381] name[382,383] ][383,384] ;[384,385] }[386,387] name[388,395] .[395,396] name[396,399] ([399,400] name[400,407] ([407,408] num[408,409] )[409,410] ,[410,411] name[412,419] ([419,420] num[420,421] )[421,422] ,[422,423] name[424,432] ([432,433] )[433,434] ,[434,435] name[436,444] ([444,445] )[445,446] ,[446,447] name[448,453] ([453,454] num[454,455] )[455,456] ,[456,457] name[458,463] ([463,464] num[464,465] )[465,466] )[466,467] ;[467,468] name[469,476] .[476,477] name[477,480] ([480,481] name[483,487] ([487,488] function[488,496] ([497,498] )[498,499] {[500,501] return[504,510] num[511,512] ;[512,513] }[515,516] )[516,517] ,[517,518] name[520,524] ([524,525] function[525,533] ([534,535] )[535,536] {[537,538] return[541,547] num[548,549] ;[549,550] }[552,553] )[553,554] )[555,556] ;[556,557] end=558
```

## parses: tree

```
Program[0,558] sourceType="module"
  body[0]: FunctionDeclaration[92,189]
    id: Identifier[101,108] name="earlier"
    params: Identifier[109,110] name="b"
    body: BlockStatement[112,189]
      body[0]: VariableDeclaration[115,143] kind="var"
        declarations[0]: VariableDeclarator[119,128]
          id: Identifier[119,120] name="a"
          init: BinaryExpression[123,128] operator="+"
            left: Identifier[123,124] name="b"
            right: Literal[127,128] value=1 raw="1"
        declarations[1]: VariableDeclarator[132,142]
          id: Identifier[132,133] name="c"
          init: Literal[136,142] value="FAIL" raw="\"FAIL\""
      body[1]: ExpressionStatement[145,151]
        expression: AssignmentExpression[145,150] operator="="
          left: Identifier[145,146] name="c"
          right: Identifier[149,150] name="a"
      body[2]: ExpressionStatement[153,171]
        expression: CallExpression[153,170]
          callee: MemberExpression[153,164]
            object: Identifier[153,160] name="console"
            property: Identifier[161,164] name="log"
          arguments[0]: Identifier[165,166] name="a"
          arguments[1]: Identifier[168,169] name="c"
      body[3]: ReturnStatement[173,187]
        argument: ArrayExpression[180,186]
          elements[0]: Identifier[181,182] name="a"
          elements[1]: Identifier[184,185] name="c"
  body[1]: FunctionDeclaration[190,266]
    id: Identifier[199,207] name="constant"
    body: BlockStatement[210,266]
      body[0]: VariableDeclaration[213,233] kind="var"
        declarations[0]: VariableDeclarator[217,223]
          id: Identifier[217,218] name="a"
          init: ArrayExpression[221,223]
        declarations[1]: VariableDeclarator[227,232]
          id: Identifier[227,228] name="c"
          init: Literal[231,232] value=1 raw="1"
      body[1]: ExpressionStatement[235,245]
        expression: AssignmentExpression[235,244] operator="="
          left: Identifier[235,236] name="c"
          right: Literal[239,244] value="two" raw="\"two\""
      body[2]: ReturnStatement[247,264]
        argument: ArrayExpression[254,263]
          elements[0]: Identifier[255,256] name="a"
          elements[1]: Identifier[258,259] name="c"
          elements[2]: Identifier[261,262] name="c"
  body[2]: FunctionDeclaration[267,328]
    id: Identifier[276,281] name="reads"
    params: Identifier[282,283] name="b"
    body: BlockStatement[285,328]
      body[0]: VariableDeclaration[288,298] kind="var"
        declarations: VariableDeclarator[292,297]
          id: Identifier[292,293] name="a"
          init: Literal[296,297] value=1 raw="1"
      body[1]: ExpressionStatement[300,310]
        expression: AssignmentExpression[300,309] operator="="
          left: Identifier[300,301] name="a"
          right: BinaryExpression[304,309] operator="+"
            left: Identifier[304,305] name="a"
            right: Identifier[308,309] name="b"
      body[2]: ReturnStatement[312,326]
        argument: ArrayExpression[319,325]
          elements[0]: Identifier[320,321] name="a"
          elements[1]: Identifier[323,324] name="a"
  body[3]: FunctionDeclaration[329,387]
    id: Identifier[338,342] name="runs"
    params: Identifier[343,344] name="g"
    body: BlockStatement[346,387]
      body[0]: VariableDeclaration[349,359] kind="var"
        declarations: VariableDeclarator[353,358]
          id: Identifier[353,354] name="a"
          init: Literal[357,358] value=1 raw="1"
      body[1]: ExpressionStatement[361,369]
        expression: AssignmentExpression[361,368] operator="="
          left: Identifier[361,362] name="a"
          right: CallExpression[365,368]
            callee: Identifier[365,366] name="g"
      body[2]: ReturnStatement[371,385]
        argument: ArrayExpression[378,384]
          elements[0]: Identifier[379,380] name="a"
          elements[1]: Identifier[382,383] name="a"
  body[4]: ExpressionStatement[388,468]
    expression: CallExpression[388,467]
      callee: MemberExpression[388,399]
        object: Identifier[388,395] name="console"
        property: Identifier[396,399] name="log"
      arguments[0]: CallExpression[400,410]
        callee: Identifier[400,407] name="earlier"
        arguments: Literal[408,409] value=1 raw="1"
      arguments[1]: CallExpression[412,422]
        callee: Identifier[412,419] name="earlier"
        arguments: Literal[420,421] value=2 raw="2"
      arguments[2]: CallExpression[424,434]
        callee: Identifier[424,432] name="constant"
      arguments[3]: CallExpression[436,446]
        callee: Identifier[436,444] name="constant"
      arguments[4]: CallExpression[448,456]
        callee: Identifier[448,453] name="reads"
        arguments: Literal[454,455] value=3 raw="3"
      arguments[5]: CallExpression[458,466]
        callee: Identifier[458,463] name="reads"
        arguments: Literal[464,465] value=4 raw="4"
  body[5]: ExpressionStatement[469,557]
    expression: CallExpression[469,556]
      callee: MemberExpression[469,480]
        object: Identifier[469,476] name="console"
        property: Identifier[477,480] name="log"
      arguments[0]: CallExpression[483,517]
        callee: Identifier[483,487] name="runs"
        arguments: FunctionExpression[488,516]
          body: BlockStatement[500,516]
            body: ReturnStatement[504,513]
              argument: Literal[511,512] value=5 raw="5"
      arguments[1]: CallExpression[520,554]
        callee: Identifier[520,524] name="runs"
        arguments: FunctionExpression[525,553]
          body: BlockStatement[537,553]
            body: ReturnStatement[541,550]
              argument: Literal[548,549] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function earlier(b) {
  var a = b + 1, c = "FAIL";
  c = a;
  console.log(a, c);
  return [a, c];
}
function constant() {
  var a = [], c = 1;
  c = "two";
  return [a, c, c];
}
function reads(b) {
  var a = 1;
  a = a + b;
  return [a, a];
}
function runs(g) {
  var a = 1;
  a = g();
  return [a, a];
}
console.log(earlier(1), earlier(2), constant(), constant(), reads(3), reads(4));
console.log(
  runs(
    function() {
      return 5;
    }
  ),
  runs(
    function() {
      return 6;
    }
  )
);
```

## prints {"mode":"minify"}: code

```
function earlier(b){var a=b+1,c="FAIL";c=a;console.log(a,c);return[a,c]}function constant(){var a=[],c=1;c="two";return[a,c,c]}function reads(b){var a=1;a=a+b;return[a,a]}function runs(g){var a=1;a=g();return[a,a]}console.log(earlier(1),earlier(2),constant(),constant(),reads(3),reads(4));console.log(runs(function(){return 5}),runs(function(){return 6}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function earlier(b){var a=b+1,c=a;console.log(a,c);return[a,c]}function constant(){return[[],"two","two"]}function reads(b){var a=1;return[a+=b,a]}function runs(g){var a=1;return[a=g(),a]}console.log(earlier(1),earlier(2),constant(),constant(),reads(3),reads(4)),console.log(runs(function(){return 5}),runs(function(){return 6}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function earlier(b){var a=b+1,c=a;console.log(a,c);return[a,c]}function constant(){return[[],"two","two"]}function reads(b){var a=1;return[a+=b,a]}function runs(g){var a=1;return[a=g(),a]}console.log(earlier(1),earlier(2),constant(),constant(),reads(3),reads(4)),console.log(runs(function(){return 5}),runs(function(){return 6}));
```

## prints {"mode":"copy"}: code

```
// A `var`'s value running no code goes where the next statement sets the name again first.
function earlier(b) {
	var a = b + 1,
		c = "FAIL";
	c = a;
	console.log(a, c);
	return [a, c];
}
function constant() {
	var a = [],
		c = 1;
	c = "two";
	return [a, c, c];
}
function reads(b) {
	var a = 1;
	a = a + b;
	return [a, a];
}
function runs(g) {
	var a = 1;
	a = g();
	return [a, a];
}
console.log(earlier(1), earlier(2), constant(), constant(), reads(3), reads(4));
console.log(
	runs(function () {
		return 5;
	}),
	runs(function () {
		return 6;
	})
);

```
