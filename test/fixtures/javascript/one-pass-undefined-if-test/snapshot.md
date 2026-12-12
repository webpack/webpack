## tokenizes: tokens

```
comment[0,80|2,80|0,2]// function[81,89] name[90,95] ([95,96] name[96,97] )[97,98] {[99,100] var[102,105] name[106,107] ;[107,108] if[110,112] ([113,114] name[114,115] )[115,116] {[117,118] name[121,128] .[128,129] name[129,132] ([132,133] string[133,140|134,139]="never" )[140,141] ;[141,142] }[144,145] else[146,150] {[151,152] name[155,162] .[162,163] name[163,166] ([166,167] string[167,173|168,172]="else" ,[173,174] name[175,176] )[176,177] ;[177,178] }[180,181] }[182,183] name[184,189] ([189,190] num[190,191] )[191,192] ;[192,193] name[194,199] ([199,200] num[200,201] )[201,202] ;[202,203] function[204,212] name[213,221] ([221,222] name[222,223] )[223,224] {[225,226] var[228,231] name[232,233] ;[233,234] if[236,238] ([239,240] name[240,241] )[241,242] {[243,244] var[247,250] name[251,255] =[256,257] num[258,259] ;[259,260] name[263,270] .[270,271] name[271,274] ([274,275] string[275,282|276,281]="never" ,[282,283] name[284,288] )[288,289] ;[289,290] }[292,293] else[294,298] {[299,300] name[303,310] .[310,311] name[311,314] ([314,315] string[315,321|316,320]="else" ,[321,322] name[323,324] )[324,325] ;[325,326] }[328,329] }[330,331] name[332,340] ([340,341] num[341,342] )[342,343] ;[343,344] name[345,353] ([353,354] num[354,355] )[355,356] ;[356,357] function[358,366] name[367,375] ([375,376] name[376,377] )[377,378] {[379,380] if[382,384] ([385,386] name[386,387] )[387,388] name[389,396] .[396,397] name[397,400] ([400,401] string[401,404|402,403]="a" )[404,405] ;[405,406] else[408,412] {[413,414] var[417,420] name[421,422] =[423,424] num[425,426] ;[426,427] name[430,437] .[437,438] name[438,441] ([441,442] string[442,448|443,447]="no a" ,[448,449] name[450,451] )[451,452] ;[452,453] }[455,456] }[457,458] name[459,467] ([467,468] )[468,469] ;[469,470] name[471,479] ([479,480] )[480,481] ;[481,482] function[483,491] name[492,498] ([498,499] name[499,500] )[500,501] {[502,503] if[505,507] ([508,509] name[509,510] )[510,511] {[512,513] var[516,519] name[520,521] =[522,523] num[524,525] ;[525,526] name[529,536] .[536,537] name[537,540] ([540,541] string[541,544|542,543]="a" ,[544,545] name[546,547] )[547,548] ;[548,549] }[551,552] else[553,557] name[558,565] .[565,566] name[566,569] ([569,570] string[570,576|571,575]="no a" )[576,577] ;[577,578] }[579,580] name[581,587] ([587,588] num[588,589] )[589,590] ;[590,591] name[592,598] ([598,599] num[599,600] )[600,601] ;[601,602] end=603
```

## parses: tree

```
Program[0,603] sourceType="module"
  body[0]: FunctionDeclaration[81,183]
    id: Identifier[90,95] name="unset"
    params: Identifier[96,97] name="y"
    body: BlockStatement[99,183]
      body[0]: VariableDeclaration[102,108] kind="var"
        declarations: VariableDeclarator[106,107]
          id: Identifier[106,107] name="x"
      body[1]: IfStatement[110,181]
        test: Identifier[114,115] name="x"
        consequent: BlockStatement[117,145]
          body: ExpressionStatement[121,142]
            expression: CallExpression[121,141]
              callee: MemberExpression[121,132]
                object: Identifier[121,128] name="console"
                property: Identifier[129,132] name="log"
              arguments: Literal[133,140] value="never" raw="\"never\""
        alternate: BlockStatement[151,181]
          body: ExpressionStatement[155,178]
            expression: CallExpression[155,177]
              callee: MemberExpression[155,166]
                object: Identifier[155,162] name="console"
                property: Identifier[163,166] name="log"
              arguments[0]: Literal[167,173] value="else" raw="\"else\""
              arguments[1]: Identifier[175,176] name="y"
  body[1]: ExpressionStatement[184,193]
    expression: CallExpression[184,192]
      callee: Identifier[184,189] name="unset"
      arguments: Literal[190,191] value=1 raw="1"
  body[2]: ExpressionStatement[194,203]
    expression: CallExpression[194,202]
      callee: Identifier[194,199] name="unset"
      arguments: Literal[200,201] value=2 raw="2"
  body[3]: FunctionDeclaration[204,331]
    id: Identifier[213,221] name="declared"
    params: Identifier[222,223] name="y"
    body: BlockStatement[225,331]
      body[0]: VariableDeclaration[228,234] kind="var"
        declarations: VariableDeclarator[232,233]
          id: Identifier[232,233] name="x"
      body[1]: IfStatement[236,329]
        test: Identifier[240,241] name="x"
        consequent: BlockStatement[243,293]
          body[0]: VariableDeclaration[247,260] kind="var"
            declarations: VariableDeclarator[251,259]
              id: Identifier[251,255] name="kept"
              init: Literal[258,259] value=1 raw="1"
          body[1]: ExpressionStatement[263,290]
            expression: CallExpression[263,289]
              callee: MemberExpression[263,274]
                object: Identifier[263,270] name="console"
                property: Identifier[271,274] name="log"
              arguments[0]: Literal[275,282] value="never" raw="\"never\""
              arguments[1]: Identifier[284,288] name="kept"
        alternate: BlockStatement[299,329]
          body: ExpressionStatement[303,326]
            expression: CallExpression[303,325]
              callee: MemberExpression[303,314]
                object: Identifier[303,310] name="console"
                property: Identifier[311,314] name="log"
              arguments[0]: Literal[315,321] value="else" raw="\"else\""
              arguments[1]: Identifier[323,324] name="y"
  body[4]: ExpressionStatement[332,344]
    expression: CallExpression[332,343]
      callee: Identifier[332,340] name="declared"
      arguments: Literal[341,342] value=1 raw="1"
  body[5]: ExpressionStatement[345,357]
    expression: CallExpression[345,356]
      callee: Identifier[345,353] name="declared"
      arguments: Literal[354,355] value=2 raw="2"
  body[6]: FunctionDeclaration[358,458]
    id: Identifier[367,375] name="unpassed"
    params: Identifier[376,377] name="a"
    body: BlockStatement[379,458]
      body: IfStatement[382,456]
        test: Identifier[386,387] name="a"
        consequent: ExpressionStatement[389,406]
          expression: CallExpression[389,405]
            callee: MemberExpression[389,400]
              object: Identifier[389,396] name="console"
              property: Identifier[397,400] name="log"
            arguments: Literal[401,404] value="a" raw="\"a\""
        alternate: BlockStatement[413,456]
          body[0]: VariableDeclaration[417,427] kind="var"
            declarations: VariableDeclarator[421,426]
              id: Identifier[421,422] name="b"
              init: Literal[425,426] value=2 raw="2"
          body[1]: ExpressionStatement[430,453]
            expression: CallExpression[430,452]
              callee: MemberExpression[430,441]
                object: Identifier[430,437] name="console"
                property: Identifier[438,441] name="log"
              arguments[0]: Literal[442,448] value="no a" raw="\"no a\""
              arguments[1]: Identifier[450,451] name="b"
  body[7]: ExpressionStatement[459,470]
    expression: CallExpression[459,469]
      callee: Identifier[459,467] name="unpassed"
  body[8]: ExpressionStatement[471,482]
    expression: CallExpression[471,481]
      callee: Identifier[471,479] name="unpassed"
  body[9]: FunctionDeclaration[483,580]
    id: Identifier[492,498] name="passed"
    params: Identifier[499,500] name="a"
    body: BlockStatement[502,580]
      body: IfStatement[505,578]
        test: Identifier[509,510] name="a"
        consequent: BlockStatement[512,552]
          body[0]: VariableDeclaration[516,526] kind="var"
            declarations: VariableDeclarator[520,525]
              id: Identifier[520,521] name="c"
              init: Literal[524,525] value=3 raw="3"
          body[1]: ExpressionStatement[529,549]
            expression: CallExpression[529,548]
              callee: MemberExpression[529,540]
                object: Identifier[529,536] name="console"
                property: Identifier[537,540] name="log"
              arguments[0]: Literal[541,544] value="a" raw="\"a\""
              arguments[1]: Identifier[546,547] name="c"
        alternate: ExpressionStatement[558,578]
          expression: CallExpression[558,577]
            callee: MemberExpression[558,569]
              object: Identifier[558,565] name="console"
              property: Identifier[566,569] name="log"
            arguments: Literal[570,576] value="no a" raw="\"no a\""
  body[10]: ExpressionStatement[581,591]
    expression: CallExpression[581,590]
      callee: Identifier[581,587] name="passed"
      arguments: Literal[588,589] value=1 raw="1"
  body[11]: ExpressionStatement[592,602]
    expression: CallExpression[592,601]
      callee: Identifier[592,598] name="passed"
      arguments: Literal[599,600] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function unset(y) {
  var x;
  if (x) {
    console.log("never");
  } else {
    console.log("else", y);
  }
}
unset(1);
unset(2);
function declared(y) {
  var x;
  if (x) {
    var kept = 1;
    console.log("never", kept);
  } else {
    console.log("else", y);
  }
}
declared(1);
declared(2);
function unpassed(a) {
  if (a) console.log("a"); else {
    var b = 2;
    console.log("no a", b);
  }
}
unpassed();
unpassed();
function passed(a) {
  if (a) {
    var c = 3;
    console.log("a", c);
  } else console.log("no a");
}
passed(1);
passed(0);
```

## prints {"mode":"minify"}: code

```
function unset(y){var x;if(x){console.log("never")}else{console.log("else",y)}}unset(1);unset(2);function declared(y){var x;if(x){var kept=1;console.log("never",kept)}else{console.log("else",y)}}declared(1);declared(2);function unpassed(a){if(a)console.log("a");else{var b=2;console.log("no a",b)}}unpassed();unpassed();function passed(a){if(a){var c=3;console.log("a",c)}else console.log("no a")}passed(1);passed(0);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function unset(y){console.log("else",y)}unset(1),unset(2);function declared(y){console.log("else",y)}declared(1),declared(2);function unpassed(a){a?console.log("a"):console.log("no a",2)}unpassed(),unpassed();function passed(a){a?console.log("a",3):console.log("no a")}passed(1),passed(0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function unset(y){console.log("else",y)}unset(1),unset(2);function declared(y){console.log("else",y)}declared(1),declared(2);function unpassed(a){a?console.log("a"):console.log("no a",2)}unpassed(),unpassed();function passed(a){a?console.log("a",3):console.log("no a")}passed(1),passed(0);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e){console.log("else",e)}e(1),e(2);function o(e){console.log("else",e)}o(1),o(2);function s(e){e?console.log("a"):console.log("no a",2)}s(),s();function n(e){e?console.log("a",3):console.log("no a")}n(1),n(0);
```

## prints {"mode":"copy"}: code

```
// An `if` testing a local nothing sets runs its `else`, its other branch going.
function unset(y) {
	var x;
	if (x) {
		console.log("never");
	} else {
		console.log("else", y);
	}
}
unset(1);
unset(2);
function declared(y) {
	var x;
	if (x) {
		var kept = 1;
		console.log("never", kept);
	} else {
		console.log("else", y);
	}
}
declared(1);
declared(2);
function unpassed(a) {
	if (a) console.log("a");
	else {
		var b = 2;
		console.log("no a", b);
	}
}
unpassed();
unpassed();
function passed(a) {
	if (a) {
		var c = 3;
		console.log("a", c);
	} else console.log("no a");
}
passed(1);
passed(0);

```
