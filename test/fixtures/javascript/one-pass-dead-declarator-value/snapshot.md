## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[12,13] =[14,15] num[16,17] ;[17,18] if[19,21] ([22,23] num[23,24] )[24,25] {[26,27] var[29,32] name[33,34] =[35,36] num[37,38] ,[38,39] [[42,43] name[43,44] ,[44,45] name[46,47] ,[47,48] name[49,50] ][50,51] =[52,53] [[54,55] num[55,56] ,[56,57] num[58,59] ,[59,60] num[61,62] ][62,63] ,[63,64] name[67,68] =[69,70] num[71,72] ;[72,73] }[74,75] name[76,83] .[83,84] name[84,87] ([87,88] name[88,89] ,[89,90] name[91,92] ,[92,93] name[94,95] ,[95,96] name[97,98] ,[98,99] name[100,101] )[101,102] ;[102,103] function[104,112] name[113,118] ([118,119] )[119,120] {[121,122] var[124,127] name[128,129] =[130,131] num[132,133] ;[133,134] if[136,138] ([139,140] false[140,145] )[145,146] {[147,148] var[151,154] name[155,156] =[157,158] num[159,160] ;[160,161] }[163,164] return[166,172] name[173,174] ;[174,175] }[176,177] function[178,186] name[187,196] ([196,197] name[197,198] )[198,199] {[200,201] var[203,206] name[207,208] =[209,210] num[211,212] ;[212,213] if[215,217] ([218,219] !/~[219,220] num[220,221] )[221,222] {[223,224] var[227,230] [[231,232] name[232,233] =[234,235] name[236,237] ([237,238] )[238,239] ][239,240] =[241,242] [[243,244] ][244,245] ;[245,246] }[248,249] return[251,257] name[258,259] ;[259,260] }[261,262] function[263,271] name[272,277] ([277,278] )[278,279] {[280,281] var[283,286] name[287,288] =[289,290] string[291,294|292,293]="s" ;[294,295] return[297,303] name[304,305] +/-[306,307] name[308,309] ;[309,310] var[312,315] name[316,317] =[318,319] num[320,321] ;[321,322] }[323,324] function[325,333] name[334,341] ([341,342] )[342,343] {[344,345] var[347,350] name[351,352] =[353,354] num[355,356] ;[356,357] if[359,361] ([362,363] num[363,364] )[364,365] {[366,367] var[370,373] name[374,375] =[376,377] num[378,379] ;[379,380] }[382,383] name[385,386] ++/--[386,388] ;[388,389] return[391,397] name[398,399] ;[399,400] }[401,402] name[403,410] .[410,411] name[411,414] ([414,415] name[415,420] ([420,421] )[421,422] ,[422,423] name[424,433] ([433,434] )[434,435] ,[435,436] name[437,442] ([442,443] )[443,444] ,[444,445] name[446,453] ([453,454] )[454,455] )[455,456] ;[456,457] end=458
```

## parses: tree

```
Program[0,458] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Literal[8,9] value=7 raw="7"
    declarations[1]: VariableDeclarator[12,17]
      id: Identifier[12,13] name="y"
      init: Literal[16,17] value=8 raw="8"
  body[1]: IfStatement[19,75]
    test: Literal[23,24] value=0 raw="0"
    consequent: BlockStatement[26,75]
      body: VariableDeclaration[29,73] kind="var"
        declarations[0]: VariableDeclarator[33,38]
          id: Identifier[33,34] name="a"
          init: Literal[37,38] value=1 raw="1"
        declarations[1]: VariableDeclarator[42,63]
          id: ArrayPattern[42,51]
            elements[0]: Identifier[43,44] name="x"
            elements[1]: Identifier[46,47] name="y"
            elements[2]: Identifier[49,50] name="z"
          init: ArrayExpression[54,63]
            elements[0]: Literal[55,56] value=2 raw="2"
            elements[1]: Literal[58,59] value=3 raw="3"
            elements[2]: Literal[61,62] value=4 raw="4"
        declarations[2]: VariableDeclarator[67,72]
          id: Identifier[67,68] name="b"
          init: Literal[71,72] value=5 raw="5"
  body[2]: ExpressionStatement[76,103]
    expression: CallExpression[76,102]
      callee: MemberExpression[76,87]
        object: Identifier[76,83] name="console"
        property: Identifier[84,87] name="log"
      arguments[0]: Identifier[88,89] name="a"
      arguments[1]: Identifier[91,92] name="x"
      arguments[2]: Identifier[94,95] name="y"
      arguments[3]: Identifier[97,98] name="z"
      arguments[4]: Identifier[100,101] name="b"
  body[3]: FunctionDeclaration[104,177]
    id: Identifier[113,118] name="named"
    body: BlockStatement[121,177]
      body[0]: VariableDeclaration[124,134] kind="var"
        declarations: VariableDeclarator[128,133]
          id: Identifier[128,129] name="c"
          init: Literal[132,133] value=1 raw="1"
      body[1]: IfStatement[136,164]
        test: Literal[140,145] value=false raw="false"
        consequent: BlockStatement[147,164]
          body: VariableDeclaration[151,161] kind="var"
            declarations: VariableDeclarator[155,160]
              id: Identifier[155,156] name="c"
              init: Literal[159,160] value=2 raw="2"
      body[2]: ReturnStatement[166,175]
        argument: Identifier[173,174] name="c"
  body[4]: FunctionDeclaration[178,262]
    id: Identifier[187,196] name="patterned"
    params: Identifier[197,198] name="k"
    body: BlockStatement[200,262]
      body[0]: VariableDeclaration[203,213] kind="var"
        declarations: VariableDeclarator[207,212]
          id: Identifier[207,208] name="d"
          init: Literal[211,212] value=3 raw="3"
      body[1]: IfStatement[215,249]
        test: UnaryExpression[219,221] prefix operator="!"
          argument: Literal[220,221] value=1 raw="1"
        consequent: BlockStatement[223,249]
          body: VariableDeclaration[227,246] kind="var"
            declarations: VariableDeclarator[231,245]
              id: ArrayPattern[231,240]
                elements: AssignmentPattern[232,239]
                  left: Identifier[232,233] name="d"
                  right: CallExpression[236,239]
                    callee: Identifier[236,237] name="k"
              init: ArrayExpression[243,245]
      body[2]: ReturnStatement[251,260]
        argument: Identifier[258,259] name="d"
  body[5]: FunctionDeclaration[263,324]
    id: Identifier[272,277] name="after"
    body: BlockStatement[280,324]
      body[0]: VariableDeclaration[283,295] kind="var"
        declarations: VariableDeclarator[287,294]
          id: Identifier[287,288] name="e"
          init: Literal[291,294] value="s" raw="\"s\""
      body[1]: ReturnStatement[297,310]
        argument: BinaryExpression[304,309] operator="+"
          left: Identifier[304,305] name="e"
          right: Identifier[308,309] name="e"
      body[2]: VariableDeclaration[312,322] kind="var"
        declarations: VariableDeclarator[316,321]
          id: Identifier[316,317] name="e"
          init: Literal[320,321] value=4 raw="4"
  body[6]: FunctionDeclaration[325,402]
    id: Identifier[334,341] name="counted"
    body: BlockStatement[344,402]
      body[0]: VariableDeclaration[347,357] kind="var"
        declarations: VariableDeclarator[351,356]
          id: Identifier[351,352] name="f"
          init: Literal[355,356] value=1 raw="1"
      body[1]: IfStatement[359,383]
        test: Literal[363,364] value=0 raw="0"
        consequent: BlockStatement[366,383]
          body: VariableDeclaration[370,380] kind="var"
            declarations: VariableDeclarator[374,379]
              id: Identifier[374,375] name="f"
              init: Literal[378,379] value=2 raw="2"
      body[2]: ExpressionStatement[385,389]
        expression: UpdateExpression[385,388] operator="++"
          argument: Identifier[385,386] name="f"
      body[3]: ReturnStatement[391,400]
        argument: Identifier[398,399] name="f"
  body[7]: ExpressionStatement[403,457]
    expression: CallExpression[403,456]
      callee: MemberExpression[403,414]
        object: Identifier[403,410] name="console"
        property: Identifier[411,414] name="log"
      arguments[0]: CallExpression[415,422]
        callee: Identifier[415,420] name="named"
      arguments[1]: CallExpression[424,435]
        callee: Identifier[424,433] name="patterned"
      arguments[2]: CallExpression[437,444]
        callee: Identifier[437,442] name="after"
      arguments[3]: CallExpression[446,455]
        callee: Identifier[446,453] name="counted"
```

## prints {"mode":"beautify"}: code

```
var b = 7, y = 8;
if (0) {
  var a = 1, [x, y, z] = [2, 3, 4], b = 5;
}
console.log(a, x, y, z, b);
function named() {
  var c = 1;
  if (false) {
    var c = 2;
  }
  return c;
}
function patterned(k) {
  var d = 3;
  if (!1) {
    var [d = k()] = [];
  }
  return d;
}
function after() {
  var e = "s";
  return e + e;
  var e = 4;
}
function counted() {
  var f = 1;
  if (0) {
    var f = 2;
  }
  f++;
  return f;
}
console.log(named(), patterned(), after(), counted());
```

## prints {"mode":"minify"}: code

```
var b=7,y=8;if(0){var a=1,[x,y,z]=[2,3,4],b=5}console.log(a,x,y,z,b);function named(){var c=1;if(false){var c=2}return c}function patterned(k){var d=3;if(!1){var[d=k()]=[]}return d}function after(){var e="s";return e+e;var e=4}function counted(){var f=1;if(0){var f=2}f++;return f}console.log(named(),patterned(),after(),counted());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(void 0,void 0,8,void 0,7),console.log(1,3,"ss",function(){var f=1;return++f}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var b=7,y=8,a,x,z;console.log(a,x,y,z,b);function named(){return 1}function patterned(k){return 3}function after(){return"ss"}function counted(){var f=1;return++f}console.log(named(),patterned(),after(),counted());
```

## prints {"mode":"copy"}: code

```
var b = 7,
	y = 8;
if (0) {
	var a = 1,
		[x, y, z] = [2, 3, 4],
		b = 5;
}
console.log(a, x, y, z, b);
function named() {
	var c = 1;
	if (false) {
		var c = 2;
	}
	return c;
}
function patterned(k) {
	var d = 3;
	if (!1) {
		var [d = k()] = [];
	}
	return d;
}
function after() {
	var e = "s";
	return e + e;
	var e = 4;
}
function counted() {
	var f = 1;
	if (0) {
		var f = 2;
	}
	f++;
	return f;
}
console.log(named(), patterned(), after(), counted());

```
