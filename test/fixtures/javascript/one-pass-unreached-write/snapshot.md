## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] )[21,22] {[23,24] var[26,29] name[30,31] =[32,33] num[34,35] ,[35,36] name[39,40] =[41,42] num[43,44] ;[44,45] !/~[47,48] ([48,49] function[49,57] ([58,59] )[59,60] {[61,62] name[65,66] ++/--[66,68] ;[68,69] return[72,78] ;[78,79] name[82,83] =[84,85] num[86,87] ;[87,88] }[90,91] )[91,92] ([92,93] )[93,94] ;[94,95] name[97,104] .[104,105] name[105,108] ([108,109] name[109,110] )[110,111] ;[111,112] }[113,114] function[115,123] name[124,131] ([131,132] )[132,133] {[134,135] var[137,140] name[141,142] ;[142,143] void[145,149] num[150,151] &&[152,154] ([155,156] name[156,157] =[158,159] num[160,161] )[161,162] ;[162,163] name[165,172] .[172,173] name[173,176] ([176,177] name[177,178] )[178,179] ;[179,180] }[181,182] function[183,191] name[192,202] ([202,203] )[203,204] {[205,206] var[208,211] name[212,213] =[214,215] string[216,222|217,221]="kept" ;[222,223] if[225,227] ([228,229] num[229,230] )[230,231] name[232,233] =[234,235] string[236,243|237,242]="never" ;[243,244] else[246,250] name[251,258] .[258,259] name[259,262] ([262,263] name[263,264] )[264,265] ;[265,266] return[268,274] num[275,276] ?[277,278] name[279,280] :[281,282] ([283,284] name[284,285] =[286,287] string[288,295|289,294]="never" )[295,296] ;[296,297] }[298,299] function[300,308] name[309,319] ([319,320] )[320,321] {[322,323] var[325,328] name[329,330] =[331,332] num[333,334] ;[334,335] if[337,339] ([340,341] num[341,342] )[342,343] {[344,345] comment[348,363|350,361|348,350]/* name[364,365] ++/--[365,367] ;[367,368] }[370,371] return[373,379] name[380,381] ;[381,382] }[383,384] function[385,393] name[394,403] ([403,404] )[404,405] {[406,407] var[409,412] name[413,414] =[415,416] num[417,418] ;[418,419] if[421,423] ([424,425] name[425,429] .[429,430] name[430,436] ([436,437] )[437,438] </>/<=/>=[439,440] num[441,442] )[442,443] name[444,445] =[446,447] num[448,449] ;[449,450] return[452,458] name[459,460] ;[460,461] }[462,463] name[464,475] ([475,476] )[476,477] ;[477,478] name[479,486] ([486,487] )[487,488] ;[488,489] name[490,497] .[497,498] name[498,501] ([501,502] name[502,512] ([512,513] )[513,514] ,[514,515] name[516,526] ([526,527] )[527,528] ,[528,529] name[530,539] ([539,540] )[540,541] )[541,542] ;[542,543] end=544
```

## parses: tree

```
Program[0,544] sourceType="module"
  body[0]: FunctionDeclaration[0,114]
    id: Identifier[9,20] name="afterReturn"
    body: BlockStatement[23,114]
      body[0]: VariableDeclaration[26,45] kind="var"
        declarations[0]: VariableDeclarator[30,35]
          id: Identifier[30,31] name="a"
          init: Literal[34,35] value=1 raw="1"
        declarations[1]: VariableDeclarator[39,44]
          id: Identifier[39,40] name="b"
          init: Literal[43,44] value=0 raw="0"
      body[1]: ExpressionStatement[47,95]
        expression: UnaryExpression[47,94] prefix operator="!"
          argument: CallExpression[48,94]
            callee: FunctionExpression[49,91]
              body: BlockStatement[61,91]
                body[0]: ExpressionStatement[65,69]
                  expression: UpdateExpression[65,68] operator="++"
                    argument: Identifier[65,66] name="b"
                body[1]: ReturnStatement[72,79]
                body[2]: ExpressionStatement[82,88]
                  expression: AssignmentExpression[82,87] operator="="
                    left: Identifier[82,83] name="a"
                    right: Literal[86,87] value=2 raw="2"
      body[2]: ExpressionStatement[97,112]
        expression: CallExpression[97,111]
          callee: MemberExpression[97,108]
            object: Identifier[97,104] name="console"
            property: Identifier[105,108] name="log"
          arguments: Identifier[109,110] name="a"
  body[1]: FunctionDeclaration[115,182]
    id: Identifier[124,131] name="deadAnd"
    body: BlockStatement[134,182]
      body[0]: VariableDeclaration[137,143] kind="var"
        declarations: VariableDeclarator[141,142]
          id: Identifier[141,142] name="a"
      body[1]: ExpressionStatement[145,163]
        expression: LogicalExpression[145,162] operator="&&"
          left: UnaryExpression[145,151] prefix operator="void"
            argument: Literal[150,151] value=0 raw="0"
          right: AssignmentExpression[156,161] operator="="
            left: Identifier[156,157] name="a"
            right: Literal[160,161] value=1 raw="1"
      body[2]: ExpressionStatement[165,180]
        expression: CallExpression[165,179]
          callee: MemberExpression[165,176]
            object: Identifier[165,172] name="console"
            property: Identifier[173,176] name="log"
          arguments: Identifier[177,178] name="a"
  body[2]: FunctionDeclaration[183,299]
    id: Identifier[192,202] name="deadBranch"
    body: BlockStatement[205,299]
      body[0]: VariableDeclaration[208,223] kind="var"
        declarations: VariableDeclarator[212,222]
          id: Identifier[212,213] name="a"
          init: Literal[216,222] value="kept" raw="\"kept\""
      body[1]: IfStatement[225,266]
        test: Literal[229,230] value=0 raw="0"
        consequent: ExpressionStatement[232,244]
          expression: AssignmentExpression[232,243] operator="="
            left: Identifier[232,233] name="a"
            right: Literal[236,243] value="never" raw="\"never\""
        alternate: ExpressionStatement[251,266]
          expression: CallExpression[251,265]
            callee: MemberExpression[251,262]
              object: Identifier[251,258] name="console"
              property: Identifier[259,262] name="log"
            arguments: Identifier[263,264] name="a"
      body[2]: ReturnStatement[268,297]
        argument: ConditionalExpression[275,296]
          test: Literal[275,276] value=1 raw="1"
          consequent: Identifier[279,280] name="a"
          alternate: AssignmentExpression[284,295] operator="="
            left: Identifier[284,285] name="a"
            right: Literal[288,295] value="never" raw="\"never\""
  body[3]: FunctionDeclaration[300,384]
    id: Identifier[309,319] name="keptTarget"
    body: BlockStatement[322,384]
      body[0]: VariableDeclaration[325,335] kind="var"
        declarations: VariableDeclarator[329,334]
          id: Identifier[329,330] name="a"
          init: Literal[333,334] value=3 raw="3"
      body[1]: IfStatement[337,371]
        test: Literal[341,342] value=0 raw="0"
        consequent: BlockStatement[344,371]
          body: ExpressionStatement[364,368]
            expression: UpdateExpression[364,367] operator="++"
              argument: Identifier[364,365] name="a"
      body[2]: ReturnStatement[373,382]
        argument: Identifier[380,381] name="a"
  body[4]: FunctionDeclaration[385,463]
    id: Identifier[394,403] name="liveWrite"
    body: BlockStatement[406,463]
      body[0]: VariableDeclaration[409,419] kind="var"
        declarations: VariableDeclarator[413,418]
          id: Identifier[413,414] name="a"
          init: Literal[417,418] value=1 raw="1"
      body[1]: IfStatement[421,450]
        test: BinaryExpression[425,442] operator="<"
          left: CallExpression[425,438]
            callee: MemberExpression[425,436]
              object: Identifier[425,429] name="Math"
              property: Identifier[430,436] name="random"
          right: Literal[441,442] value=2 raw="2"
        consequent: ExpressionStatement[444,450]
          expression: AssignmentExpression[444,449] operator="="
            left: Identifier[444,445] name="a"
            right: Literal[448,449] value=2 raw="2"
      body[2]: ReturnStatement[452,461]
        argument: Identifier[459,460] name="a"
  body[5]: ExpressionStatement[464,478]
    expression: CallExpression[464,477]
      callee: Identifier[464,475] name="afterReturn"
  body[6]: ExpressionStatement[479,489]
    expression: CallExpression[479,488]
      callee: Identifier[479,486] name="deadAnd"
  body[7]: ExpressionStatement[490,543]
    expression: CallExpression[490,542]
      callee: MemberExpression[490,501]
        object: Identifier[490,497] name="console"
        property: Identifier[498,501] name="log"
      arguments[0]: CallExpression[502,514]
        callee: Identifier[502,512] name="deadBranch"
      arguments[1]: CallExpression[516,528]
        callee: Identifier[516,526] name="keptTarget"
      arguments[2]: CallExpression[530,541]
        callee: Identifier[530,539] name="liveWrite"
```

## prints {"mode":"beautify"}: code

```
function afterReturn() {
  var a = 1, b = 0;
  !function () {
    b++;
    return;
    a = 2;
  }();
  console.log(a);
}
function deadAnd() {
  var a;
  void 0 && (a = 1);
  console.log(a);
}
function deadBranch() {
  var a = "kept";
  if (0) a = "never"; else console.log(a);
  return 1 ? a : a = "never";
}
function keptTarget() {
  var a = 3;
  if (0) {
    a++;
  }
  return a;
}
function liveWrite() {
  var a = 1;
  if (Math.random() < 2) a = 2;
  return a;
}
afterReturn();
deadAnd();
console.log(deadBranch(), keptTarget(), liveWrite());
```

## prints {"mode":"minify"}: code

```
function afterReturn(){var a=1,b=0;!function(){b++;return;a=2}();console.log(a)}function deadAnd(){var a;void 0&&(a=1);console.log(a)}function deadBranch(){var a="kept";if(0)a="never";else console.log(a);return 1?a:a="never"}function keptTarget(){var a=3;if(0){a++}return a}function liveWrite(){var a=1;if(Math.random()<2)a=2;return a}afterReturn();deadAnd();console.log(deadBranch(),keptTarget(),liveWrite());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1),console.log(void 0),console.log(function(){var a="kept";return console.log(a),a}(),3,function(){var a=1;if(Math.random()<2)a=2;return a}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function afterReturn(){console.log(1)}function deadAnd(){console.log(void 0)}function deadBranch(){var a="kept";return console.log(a),a}function keptTarget(){return 3}function liveWrite(){var a=1;if(Math.random()<2)a=2;return a}afterReturn(),deadAnd(),console.log(deadBranch(),keptTarget(),liveWrite());
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false}: code

```
function afterReturn(){console.log(1)}function deadAnd(){console.log(void 0)}function deadBranch(){var a="kept";return 0?a="never":console.log(a),1?a:"never"}function keptTarget(){return 0&&a++,3}function liveWrite(){var a=1;if(Math.random()<2)a=2;return a}afterReturn(),deadAnd(),console.log(deadBranch(),keptTarget(),liveWrite());
```

## prints {"mode":"copy"}: code

```
function afterReturn() {
	var a = 1,
		b = 0;
	!(function () {
		b++;
		return;
		a = 2;
	})();
	console.log(a);
}
function deadAnd() {
	var a;
	void 0 && (a = 1);
	console.log(a);
}
function deadBranch() {
	var a = "kept";
	if (0) a = "never";
	else console.log(a);
	return 1 ? a : (a = "never");
}
function keptTarget() {
	var a = 3;
	if (0) {
		/* @__KEEP__ */ a++;
	}
	return a;
}
function liveWrite() {
	var a = 1;
	if (Math.random() < 2) a = 2;
	return a;
}
afterReturn();
deadAnd();
console.log(deadBranch(), keptTarget(), liveWrite());

```
