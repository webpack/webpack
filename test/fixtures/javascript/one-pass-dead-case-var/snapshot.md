## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] switch[21,27] ([28,29] num[29,30] )[30,31] {[32,33] case[36,40] num[41,42] :[42,43] var[47,50] name[51,52] =[53,54] true[55,59] ;[59,60] break[64,69] ;[69,70] default[73,80] :[80,81] if[85,87] ([88,89] typeof[89,95] name[96,97] ==/!=/===/!==[98,101] string[102,113|103,112]="undefined" )[113,114] name[115,122] .[122,123] name[123,126] ([126,127] string[127,133|128,132]="PASS" )[133,134] ;[134,135] else[139,143] name[144,151] .[151,152] name[152,155] ([155,156] string[156,162|157,161]="FAIL" )[162,163] ;[163,164] }[166,167] }[168,169] function[170,178] name[179,186] ([186,187] )[187,188] {[189,190] switch[192,198] ([199,200] string[200,203|201,202]="x" )[203,204] {[205,206] case[209,213] string[214,217|215,216]="y" :[217,218] var[222,225] name[226,227] =[228,229] num[230,231] ;[231,232] break[236,241] ;[241,242] case[245,249] string[250,253|251,252]="x" :[253,254] name[258,265] .[265,266] name[266,269] ([269,270] name[270,271] )[271,272] ;[272,273] }[275,276] }[277,278] function[279,287] name[288,300] ([300,301] )[301,302] {[303,304] switch[306,312] ([313,314] num[314,315] )[315,316] {[317,318] case[321,325] num[326,327] :[327,328] var[332,335] name[336,337] =[338,339] num[340,341] ;[341,342] default[345,352] :[352,353] name[357,364] .[364,365] name[365,368] ([368,369] name[369,370] )[370,371] ;[371,372] case[375,379] num[380,381] :[381,382] var[386,389] name[390,391] =[392,393] num[394,395] ;[395,396] }[398,399] name[401,408] .[408,409] name[409,412] ([412,413] name[413,414] ,[414,415] name[416,417] )[417,418] ;[418,419] }[420,421] function[422,430] name[431,440] ([440,441] )[441,442] {[443,444] switch[446,452] ([453,454] num[454,455] )[455,456] {[457,458] default[461,468] :[468,469] var[473,476] name[477,478] =[479,480] num[481,482] ;[482,483] case[486,490] num[491,492] :[492,493] name[497,504] .[504,505] name[505,508] ([508,509] name[509,510] ,[510,511] name[512,513] )[513,514] ;[514,515] }[517,518] }[519,520] name[521,527] ([527,528] )[528,529] ;[529,530] name[531,538] ([538,539] )[539,540] ;[540,541] name[542,554] ([554,555] )[555,556] ;[556,557] name[558,567] ([567,568] )[568,569] ;[569,570] end=571
```

## parses: tree

```
Program[0,571] sourceType="module"
  body[0]: FunctionDeclaration[0,169]
    id: Identifier[9,15] name="before"
    body: BlockStatement[18,169]
      body: SwitchStatement[21,167]
        discriminant: Literal[29,30] value=1 raw="1"
        cases[0]: SwitchCase[36,70]
          test: Literal[41,42] value=0 raw="0"
          consequent[0]: VariableDeclaration[47,60] kind="var"
            declarations: VariableDeclarator[51,59]
              id: Identifier[51,52] name="a"
              init: Literal[55,59] value=true raw="true"
          consequent[1]: BreakStatement[64,70]
        cases[1]: SwitchCase[73,164]
          consequent: IfStatement[85,164]
            test: BinaryExpression[89,113] operator="==="
              left: UnaryExpression[89,97] prefix operator="typeof"
                argument: Identifier[96,97] name="a"
              right: Literal[102,113] value="undefined" raw="\"undefined\""
            consequent: ExpressionStatement[115,135]
              expression: CallExpression[115,134]
                callee: MemberExpression[115,126]
                  object: Identifier[115,122] name="console"
                  property: Identifier[123,126] name="log"
                arguments: Literal[127,133] value="PASS" raw="\"PASS\""
            alternate: ExpressionStatement[144,164]
              expression: CallExpression[144,163]
                callee: MemberExpression[144,155]
                  object: Identifier[144,151] name="console"
                  property: Identifier[152,155] name="log"
                arguments: Literal[156,162] value="FAIL" raw="\"FAIL\""
  body[1]: FunctionDeclaration[170,278]
    id: Identifier[179,186] name="matched"
    body: BlockStatement[189,278]
      body: SwitchStatement[192,276]
        discriminant: Literal[200,203] value="x" raw="\"x\""
        cases[0]: SwitchCase[209,242]
          test: Literal[214,217] value="y" raw="\"y\""
          consequent[0]: VariableDeclaration[222,232] kind="var"
            declarations: VariableDeclarator[226,231]
              id: Identifier[226,227] name="b"
              init: Literal[230,231] value=1 raw="1"
          consequent[1]: BreakStatement[236,242]
        cases[1]: SwitchCase[245,273]
          test: Literal[250,253] value="x" raw="\"x\""
          consequent: ExpressionStatement[258,273]
            expression: CallExpression[258,272]
              callee: MemberExpression[258,269]
                object: Identifier[258,265] name="console"
                property: Identifier[266,269] name="log"
              arguments: Identifier[270,271] name="b"
  body[2]: FunctionDeclaration[279,421]
    id: Identifier[288,300] name="fallsThrough"
    body: BlockStatement[303,421]
      body[0]: SwitchStatement[306,399]
        discriminant: Literal[314,315] value=9 raw="9"
        cases[0]: SwitchCase[321,342]
          test: Literal[326,327] value=1 raw="1"
          consequent: VariableDeclaration[332,342] kind="var"
            declarations: VariableDeclarator[336,341]
              id: Identifier[336,337] name="c"
              init: Literal[340,341] value=1 raw="1"
        cases[1]: SwitchCase[345,372]
          consequent: ExpressionStatement[357,372]
            expression: CallExpression[357,371]
              callee: MemberExpression[357,368]
                object: Identifier[357,364] name="console"
                property: Identifier[365,368] name="log"
              arguments: Identifier[369,370] name="c"
        cases[2]: SwitchCase[375,396]
          test: Literal[380,381] value=2 raw="2"
          consequent: VariableDeclaration[386,396] kind="var"
            declarations: VariableDeclarator[390,395]
              id: Identifier[390,391] name="d"
              init: Literal[394,395] value=2 raw="2"
      body[1]: ExpressionStatement[401,419]
        expression: CallExpression[401,418]
          callee: MemberExpression[401,412]
            object: Identifier[401,408] name="console"
            property: Identifier[409,412] name="log"
          arguments[0]: Identifier[413,414] name="c"
          arguments[1]: Identifier[416,417] name="d"
  body[3]: FunctionDeclaration[422,520]
    id: Identifier[431,440] name="readTwice"
    body: BlockStatement[443,520]
      body: SwitchStatement[446,518]
        discriminant: Literal[454,455] value=2 raw="2"
        cases[0]: SwitchCase[461,483]
          consequent: VariableDeclaration[473,483] kind="var"
            declarations: VariableDeclarator[477,482]
              id: Identifier[477,478] name="e"
              init: Literal[481,482] value=1 raw="1"
        cases[1]: SwitchCase[486,515]
          test: Literal[491,492] value=2 raw="2"
          consequent: ExpressionStatement[497,515]
            expression: CallExpression[497,514]
              callee: MemberExpression[497,508]
                object: Identifier[497,504] name="console"
                property: Identifier[505,508] name="log"
              arguments[0]: Identifier[509,510] name="e"
              arguments[1]: Identifier[512,513] name="e"
  body[4]: ExpressionStatement[521,530]
    expression: CallExpression[521,529]
      callee: Identifier[521,527] name="before"
  body[5]: ExpressionStatement[531,541]
    expression: CallExpression[531,540]
      callee: Identifier[531,538] name="matched"
  body[6]: ExpressionStatement[542,557]
    expression: CallExpression[542,556]
      callee: Identifier[542,554] name="fallsThrough"
  body[7]: ExpressionStatement[558,570]
    expression: CallExpression[558,569]
      callee: Identifier[558,567] name="readTwice"
```

## prints {"mode":"beautify"}: code

```
function before() {
  switch (1) {
    case 0:
      var a = true;
      break;
    default:
      if (typeof a === "undefined") console.log("PASS"); else console.log(
        "FAIL"
      );
  }
}
function matched() {
  switch ("x") {
    case "y":
      var b = 1;
      break;
    case "x":
      console.log(b);
  }
}
function fallsThrough() {
  switch (9) {
    case 1:
      var c = 1;
    default:
      console.log(c);
    case 2:
      var d = 2;
  }
  console.log(c, d);
}
function readTwice() {
  switch (2) {
    default:
      var e = 1;
    case 2:
      console.log(e, e);
  }
}
before();
matched();
fallsThrough();
readTwice();
```

## prints {"mode":"minify"}: code

```
function before(){switch(1){case 0:var a=true;break;default:if(typeof a==="undefined")console.log("PASS");else console.log("FAIL")}}function matched(){switch("x"){case"y":var b=1;break;case"x":console.log(b)}}function fallsThrough(){switch(9){case 1:var c=1;default:console.log(c);case 2:var d=2}console.log(c,d)}function readTwice(){switch(2){default:var e=1;case 2:console.log(e,e)}}before();matched();fallsThrough();readTwice();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("PASS");console.log(void 0);var c,e;console.log(c);console.log(c,2);console.log(e,e);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function before(){console.log("PASS")}function matched(){console.log(void 0)}function fallsThrough(){var c;console.log(c);console.log(c,2)}function readTwice(){console.log(e,e);var e}before();matched();fallsThrough();readTwice();
```

## prints {"mode":"copy"}: code

```
function before() {
	switch (1) {
		case 0:
			var a = true;
			break;
		default:
			if (typeof a === "undefined") console.log("PASS");
			else console.log("FAIL");
	}
}
function matched() {
	switch ("x") {
		case "y":
			var b = 1;
			break;
		case "x":
			console.log(b);
	}
}
function fallsThrough() {
	switch (9) {
		case 1:
			var c = 1;
		default:
			console.log(c);
		case 2:
			var d = 2;
	}
	console.log(c, d);
}
function readTwice() {
	switch (2) {
		default:
			var e = 1;
		case 2:
			console.log(e, e);
	}
}
before();
matched();
fallsThrough();
readTwice();

```
