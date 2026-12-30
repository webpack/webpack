## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] var[20,23] name[24,27] =[28,29] [[30,31] ][31,32] ;[32,33] switch[35,41] ([42,43] name[43,44] )[44,45] {[46,47] case[50,54] num[55,56] :[56,57] name[61,64] .[64,65] name[65,69] ([69,70] string[70,75|71,74]="one" )[75,76] ;[76,77] break[81,86] ;[86,87] name[91,94] .[94,95] name[95,99] ([99,100] string[100,106|101,105]="dead" )[106,107] ;[107,108] default[111,118] :[118,119] name[123,126] .[126,127] name[127,131] ([131,132] string[132,139|133,138]="other" )[139,140] ;[140,141] }[143,144] return[146,152] name[153,156] .[156,157] name[157,161] ([161,162] )[162,163] ;[163,164] }[165,166] function[167,175] name[176,180] ([180,181] name[181,182] )[182,183] {[184,185] var[187,190] name[191,194] =[195,196] string[197,199|198,198]="" ;[199,200] switch[202,208] ([209,210] name[210,211] )[211,212] {[213,214] case[217,221] string[222,227|223,226]="bar" :[227,228] break[232,237] ;[237,238] name[242,245] _=[246,248] string[249,255|250,254]="dead" ;[255,256] default[259,266] :[266,267] name[271,274] _=[275,277] string[278,285|279,284]="other" ;[285,286] }[288,289] return[291,297] name[298,301] ;[301,302] }[303,304] function[305,313] name[314,320] ([320,321] name[321,322] )[322,323] {[324,325] var[327,330] name[331,334] =[335,336] string[337,339|338,338]="" ;[339,340] switch[342,348] ([349,350] name[350,351] )[351,352] {[353,354] case[357,361] num[362,363] :[363,364] name[368,371] _=[372,374] string[375,378|376,377]="a" ;[378,379] break[383,388] ;[388,389] var[393,396] name[397,402] =[403,404] num[405,406] ;[406,407] default[410,417] :[417,418] name[422,425] _=[426,428] name[429,434] ;[434,435] }[437,438] return[440,446] name[447,450] ;[450,451] }[452,453] function[454,462] name[463,467] ([467,468] name[468,469] )[469,470] {[471,472] var[474,477] name[478,481] =[482,483] string[484,486|485,485]="" ;[486,487] switch[489,495] ([496,497] name[497,498] )[498,499] {[500,501] case[504,508] num[509,510] :[510,511] name[515,518] _=[519,521] string[522,525|523,524]="a" ;[525,526] break[530,535] ;[535,536] case[539,543] num[544,545] :[545,546] name[550,553] _=[554,556] string[557,560|558,559]="b" ;[560,561] break[565,570] ;[570,571] name[575,578] _=[579,581] string[582,588|583,587]="dead" ;[588,589] }[591,592] return[594,600] name[601,604] ;[604,605] }[606,607] name[608,615] .[615,616] name[616,619] ([619,620] name[620,624] ([624,625] num[625,626] )[626,627] ,[627,628] name[629,633] ([633,634] num[634,635] )[635,636] ,[636,637] name[638,642] ([642,643] string[643,648|644,647]="bar" )[648,649] ,[649,650] name[651,655] ([655,656] num[656,657] )[657,658] ,[658,659] name[660,666] ([666,667] num[667,668] )[668,669] ,[669,670] name[671,677] ([677,678] num[678,679] )[679,680] )[680,681] ;[681,682] name[683,690] .[690,691] name[691,694] ([694,695] name[695,699] ([699,700] num[700,701] )[701,702] ,[702,703] name[704,708] ([708,709] num[709,710] )[710,711] ,[711,712] name[713,717] ([717,718] num[718,719] )[719,720] )[720,721] ;[721,722] end=723
```

## parses: tree

```
Program[0,723] sourceType="module"
  body[0]: FunctionDeclaration[0,166]
    id: Identifier[9,13] name="pick"
    params: Identifier[14,15] name="x"
    body: BlockStatement[17,166]
      body[0]: VariableDeclaration[20,33] kind="var"
        declarations: VariableDeclarator[24,32]
          id: Identifier[24,27] name="log"
          init: ArrayExpression[30,32]
      body[1]: SwitchStatement[35,144]
        discriminant: Identifier[43,44] name="x"
        cases[0]: SwitchCase[50,108]
          test: Literal[55,56] value=1 raw="1"
          consequent[0]: ExpressionStatement[61,77]
            expression: CallExpression[61,76]
              callee: MemberExpression[61,69]
                object: Identifier[61,64] name="log"
                property: Identifier[65,69] name="push"
              arguments: Literal[70,75] value="one" raw="\"one\""
          consequent[1]: BreakStatement[81,87]
          consequent[2]: ExpressionStatement[91,108]
            expression: CallExpression[91,107]
              callee: MemberExpression[91,99]
                object: Identifier[91,94] name="log"
                property: Identifier[95,99] name="push"
              arguments: Literal[100,106] value="dead" raw="\"dead\""
        cases[1]: SwitchCase[111,141]
          consequent: ExpressionStatement[123,141]
            expression: CallExpression[123,140]
              callee: MemberExpression[123,131]
                object: Identifier[123,126] name="log"
                property: Identifier[127,131] name="push"
              arguments: Literal[132,139] value="other" raw="\"other\""
      body[2]: ReturnStatement[146,164]
        argument: CallExpression[153,163]
          callee: MemberExpression[153,161]
            object: Identifier[153,156] name="log"
            property: Identifier[157,161] name="join"
  body[1]: FunctionDeclaration[167,304]
    id: Identifier[176,180] name="only"
    params: Identifier[181,182] name="x"
    body: BlockStatement[184,304]
      body[0]: VariableDeclaration[187,200] kind="var"
        declarations: VariableDeclarator[191,199]
          id: Identifier[191,194] name="out"
          init: Literal[197,199] raw="\"\""
      body[1]: SwitchStatement[202,289]
        discriminant: Identifier[210,211] name="x"
        cases[0]: SwitchCase[217,256]
          test: Literal[222,227] value="bar" raw="\"bar\""
          consequent[0]: BreakStatement[232,238]
          consequent[1]: ExpressionStatement[242,256]
            expression: AssignmentExpression[242,255] operator="+="
              left: Identifier[242,245] name="out"
              right: Literal[249,255] value="dead" raw="\"dead\""
        cases[1]: SwitchCase[259,286]
          consequent: ExpressionStatement[271,286]
            expression: AssignmentExpression[271,285] operator="+="
              left: Identifier[271,274] name="out"
              right: Literal[278,285] value="other" raw="\"other\""
      body[2]: ReturnStatement[291,302]
        argument: Identifier[298,301] name="out"
  body[2]: FunctionDeclaration[305,453]
    id: Identifier[314,320] name="hoists"
    params: Identifier[321,322] name="x"
    body: BlockStatement[324,453]
      body[0]: VariableDeclaration[327,340] kind="var"
        declarations: VariableDeclarator[331,339]
          id: Identifier[331,334] name="out"
          init: Literal[337,339] raw="\"\""
      body[1]: SwitchStatement[342,438]
        discriminant: Identifier[350,351] name="x"
        cases[0]: SwitchCase[357,407]
          test: Literal[362,363] value=1 raw="1"
          consequent[0]: ExpressionStatement[368,379]
            expression: AssignmentExpression[368,378] operator="+="
              left: Identifier[368,371] name="out"
              right: Literal[375,378] value="a" raw="\"a\""
          consequent[1]: BreakStatement[383,389]
          consequent[2]: VariableDeclaration[393,407] kind="var"
            declarations: VariableDeclarator[397,406]
              id: Identifier[397,402] name="later"
              init: Literal[405,406] value=1 raw="1"
        cases[1]: SwitchCase[410,435]
          consequent: ExpressionStatement[422,435]
            expression: AssignmentExpression[422,434] operator="+="
              left: Identifier[422,425] name="out"
              right: Identifier[429,434] name="later"
      body[2]: ReturnStatement[440,451]
        argument: Identifier[447,450] name="out"
  body[3]: FunctionDeclaration[454,607]
    id: Identifier[463,467] name="last"
    params: Identifier[468,469] name="x"
    body: BlockStatement[471,607]
      body[0]: VariableDeclaration[474,487] kind="var"
        declarations: VariableDeclarator[478,486]
          id: Identifier[478,481] name="out"
          init: Literal[484,486] raw="\"\""
      body[1]: SwitchStatement[489,592]
        discriminant: Identifier[497,498] name="x"
        cases[0]: SwitchCase[504,536]
          test: Literal[509,510] value=1 raw="1"
          consequent[0]: ExpressionStatement[515,526]
            expression: AssignmentExpression[515,525] operator="+="
              left: Identifier[515,518] name="out"
              right: Literal[522,525] value="a" raw="\"a\""
          consequent[1]: BreakStatement[530,536]
        cases[1]: SwitchCase[539,589]
          test: Literal[544,545] value=2 raw="2"
          consequent[0]: ExpressionStatement[550,561]
            expression: AssignmentExpression[550,560] operator="+="
              left: Identifier[550,553] name="out"
              right: Literal[557,560] value="b" raw="\"b\""
          consequent[1]: BreakStatement[565,571]
          consequent[2]: ExpressionStatement[575,589]
            expression: AssignmentExpression[575,588] operator="+="
              left: Identifier[575,578] name="out"
              right: Literal[582,588] value="dead" raw="\"dead\""
      body[2]: ReturnStatement[594,605]
        argument: Identifier[601,604] name="out"
  body[4]: ExpressionStatement[608,682]
    expression: CallExpression[608,681]
      callee: MemberExpression[608,619]
        object: Identifier[608,615] name="console"
        property: Identifier[616,619] name="log"
      arguments[0]: CallExpression[620,627]
        callee: Identifier[620,624] name="pick"
        arguments: Literal[625,626] value=1 raw="1"
      arguments[1]: CallExpression[629,636]
        callee: Identifier[629,633] name="pick"
        arguments: Literal[634,635] value=2 raw="2"
      arguments[2]: CallExpression[638,649]
        callee: Identifier[638,642] name="only"
        arguments: Literal[643,648] value="bar" raw="\"bar\""
      arguments[3]: CallExpression[651,658]
        callee: Identifier[651,655] name="only"
        arguments: Literal[656,657] value=1 raw="1"
      arguments[4]: CallExpression[660,669]
        callee: Identifier[660,666] name="hoists"
        arguments: Literal[667,668] value=1 raw="1"
      arguments[5]: CallExpression[671,680]
        callee: Identifier[671,677] name="hoists"
        arguments: Literal[678,679] value=2 raw="2"
  body[5]: ExpressionStatement[683,722]
    expression: CallExpression[683,721]
      callee: MemberExpression[683,694]
        object: Identifier[683,690] name="console"
        property: Identifier[691,694] name="log"
      arguments[0]: CallExpression[695,702]
        callee: Identifier[695,699] name="last"
        arguments: Literal[700,701] value=1 raw="1"
      arguments[1]: CallExpression[704,711]
        callee: Identifier[704,708] name="last"
        arguments: Literal[709,710] value=2 raw="2"
      arguments[2]: CallExpression[713,720]
        callee: Identifier[713,717] name="last"
        arguments: Literal[718,719] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function pick(x) {
  var log = [];
  switch (x) {
    case 1:
      log.push("one");
      break;
      log.push("dead");
    default:
      log.push("other");
  }
  return log.join();
}
function only(x) {
  var out = "";
  switch (x) {
    case "bar":
      break;
      out += "dead";
    default:
      out += "other";
  }
  return out;
}
function hoists(x) {
  var out = "";
  switch (x) {
    case 1:
      out += "a";
      break;
      var later = 1;
    default:
      out += later;
  }
  return out;
}
function last(x) {
  var out = "";
  switch (x) {
    case 1:
      out += "a";
      break;
    case 2:
      out += "b";
      break;
      out += "dead";
  }
  return out;
}
console.log(pick(1), pick(2), only("bar"), only(1), hoists(1), hoists(2));
console.log(last(1), last(2), last(3));
```

## prints {"mode":"minify"}: code

```
function pick(x){var log=[];switch(x){case 1:log.push("one");break;log.push("dead");default:log.push("other")}return log.join()}function only(x){var out="";switch(x){case"bar":break;out+="dead";default:out+="other"}return out}function hoists(x){var out="";switch(x){case 1:out+="a";break;var later=1;default:out+=later}return out}function last(x){var out="";switch(x){case 1:out+="a";break;case 2:out+="b";break;out+="dead"}return out}console.log(pick(1),pick(2),only("bar"),only(1),hoists(1),hoists(2));console.log(last(1),last(2),last(3));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function pick(x){var log=[];return log.push(x===1?"one":"other"),log.join()}function only(x){var out="";if(x!=="bar")out+="other";return out}function hoists(x){var out="";switch(x){case 1:out+="a";break;var later;default:out+=later}return out}function last(x){var out="";switch(x){case 1:out+="a";break;case 2:out+="b"}return out}console.log(pick(1),pick(2),only("bar"),only(1),hoists(1),hoists(2)),console.log(last(1),last(2),last(3));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function pick(x){var log=[];return log.push(x===1?"one":"other"),log.join()}function only(x){var out="";if(x!=="bar")out+="other";return out}function hoists(x){var out="";switch(x){case 1:out+="a";break;var later;default:out+=later}return out}function last(x){var out="";switch(x){case 1:out+="a";break;case 2:out+="b"}return out}console.log(pick(1),pick(2),only("bar"),only(1),hoists(1),hoists(2)),console.log(last(1),last(2),last(3));
```

## prints {"mode":"copy"}: code

```
function pick(x) {
	var log = [];
	switch (x) {
		case 1:
			log.push("one");
			break;
			log.push("dead");
		default:
			log.push("other");
	}
	return log.join();
}
function only(x) {
	var out = "";
	switch (x) {
		case "bar":
			break;
			out += "dead";
		default:
			out += "other";
	}
	return out;
}
function hoists(x) {
	var out = "";
	switch (x) {
		case 1:
			out += "a";
			break;
			var later = 1;
		default:
			out += later;
	}
	return out;
}
function last(x) {
	var out = "";
	switch (x) {
		case 1:
			out += "a";
			break;
		case 2:
			out += "b";
			break;
			out += "dead";
	}
	return out;
}
console.log(pick(1), pick(2), only("bar"), only(1), hoists(1), hoists(2));
console.log(last(1), last(2), last(3));

```
